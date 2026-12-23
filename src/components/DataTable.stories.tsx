import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DataTable } from './DataTable'

const meta = { title: 'Componentes/DataTable', component: DataTable, tags: ['autodocs'] } satisfies Meta<typeof DataTable>
export default meta
type Story = StoryObj

const COLUMNS = [{ name: 'Día', role: 'Etiqueta' }, { name: 'Cafés', role: 'Valor', numeric: true }, { name: 'Tés', role: 'Sin usar', numeric: true }]
const ROWS = [['Lunes', '42', '18'], ['Martes', '38', '21'], ['Miércoles', '51', '16'], ['Jueves', 'doce', '24']]
const issues = (rows: string[][]) => Object.fromEntries(rows.flatMap((r, i) => (Number.isNaN(Number(r[1])) ? [[`${i}:1`, 'Hay un texto donde va un número']] : [])))

export const Editable: Story = {
  render: () => {
    const [cols, setCols] = useState(COLUMNS)
    const [rows, setRows] = useState(ROWS)
    return (
      <DataTable
        label="Cafés por día" columns={cols} rows={rows} issues={issues(rows)}
        onCell={(r, c, v) => setRows(rs => rs.map((row, i) => (i === r ? row.map((x, j) => (j === c ? v : x)) : row)))}
        onRename={(c, name) => setCols(cs => cs.map((col, j) => (j === c ? { ...col, name } : col)))}
        onRemoveRow={r => setRows(rs => rs.filter((_, i) => i !== r))}
      />
    )
  },
}
export const SoloLectura: Story = { render: () => <DataTable readOnly label="Vista previa" columns={COLUMNS} rows={ROWS} issues={issues(ROWS)} /> }
