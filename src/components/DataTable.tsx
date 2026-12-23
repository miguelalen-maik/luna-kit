import { useRef, type ClipboardEvent, type KeyboardEvent } from 'react'
import { Warning, X } from '@phosphor-icons/react'
import { Icon } from './Icon'

export type DataTableColumn = {
  name: string
  /** para qué se usa la columna: "Etiqueta", "Valor"… */
  role?: string
  /** alinea a la derecha */
  numeric?: boolean
}

export type DataTableProps = {
  /** nombre accesible de la tabla */
  label: string
  columns: DataTableColumn[]
  rows: string[][]
  /** celdas con problema: clave "fila:columna" (desde 0) y explicación */
  issues?: Record<string, string>
  /** solo lectura: para vistas previas */
  readOnly?: boolean
  onCell?: (row: number, column: number, value: string) => void
  onRename?: (column: number, name: string) => void
  /** pegar varias celdas desde una hoja de cálculo, a partir de la celda activa (fila -1 = cabecera) */
  onPaste?: (row: number, column: number, cells: string[][]) => void
  onRemoveRow?: (row: number) => void
  onRemoveColumn?: (column: number) => void
}

/**
 * Tabla de datos editable (Figma: `data-table` y `table-cell`).
 * Intro y las flechas arriba y abajo cambian de fila; Tab, de columna.
 */
export function DataTable({ label, columns, rows, issues = {}, readOnly, onCell, onRename, onPaste, onRemoveRow, onRemoveColumn }: DataTableProps) {
  const ref = useRef<HTMLTableElement>(null)

  const keys = (e: KeyboardEvent<HTMLInputElement>, r: number, c: number) => {
    const step = e.key === 'ArrowUp' || (e.key === 'Enter' && e.shiftKey) ? -1 : e.key === 'ArrowDown' || e.key === 'Enter' ? 1 : 0
    if (!step) return
    const next = ref.current?.querySelector<HTMLInputElement>(`[data-cell="${r + step}:${c}"]`)
    if (!next) return
    e.preventDefault()
    next.focus()
    next.select()
  }
  const paste = (e: ClipboardEvent<HTMLInputElement>, r: number, c: number) => {
    const text = e.clipboardData.getData('text/plain').replace(/\r\n?/g, '\n').replace(/\n$/, '')
    if (!onPaste || !/[\t\n]/.test(text)) return
    e.preventDefault()
    onPaste(r, c, text.split('\n').map(line => line.split('\t')))
  }

  return (
    <div className="lk-table-wrap">
      <table ref={ref} className={`lk-table${readOnly ? ' is-readonly' : ''}`} aria-label={label}>
        <thead>
          <tr>
            <th className="lk-table-num"><span className="lk-visually-hidden">Fila</span></th>
            {columns.map((col, c) => (
              <th key={c} scope="col">
                <div className="lk-table-head">
                  {readOnly ? <span className="lk-table-name">{col.name}</span> : (
                    <input
                      data-cell={`-1:${c}`}
                      value={col.name}
                      aria-label={`Nombre de la columna ${c + 1}`}
                      onChange={e => onRename?.(c, e.target.value)}
                      onKeyDown={e => keys(e, -1, c)}
                      onPaste={e => paste(e, -1, c)}
                    />
                  )}
                  {col.role && <span className="lk-table-role">{col.role}</span>}
                  {!readOnly && onRemoveColumn && columns.length > 1 && (
                    <button type="button" className="lk-table-remove" aria-label={`Borrar la columna ${col.name || c + 1}`} onClick={() => onRemoveColumn(c)}>
                      <Icon icon={X} size={12} />
                    </button>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              <th scope="row" className="lk-table-num">
                <span>{r + 1}</span>
                {!readOnly && onRemoveRow && rows.length > 1 && (
                  <button type="button" className="lk-table-remove" aria-label={`Borrar la fila ${r + 1}`} onClick={() => onRemoveRow(r)}>
                    <Icon icon={X} size={12} />
                  </button>
                )}
              </th>
              {columns.map((col, c) => {
                const issue = issues[`${r}:${c}`]
                return (
                  <td key={c} className={[col.numeric && !issue && 'is-num', issue && 'has-issue'].filter(Boolean).join(' ')} title={issue}>
                    {readOnly ? <span className="lk-table-value">{row[c] ?? ''}</span> : (
                      <input
                        data-cell={`${r}:${c}`}
                        value={row[c] ?? ''}
                        aria-label={`${col.name || `Columna ${c + 1}`}, fila ${r + 1}`}
                        aria-invalid={issue ? true : undefined}
                        onChange={e => onCell?.(r, c, e.target.value)}
                        onKeyDown={e => keys(e, r, c)}
                        onPaste={e => paste(e, r, c)}
                      />
                    )}
                    {issue && <Icon icon={Warning} size={14} />}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
