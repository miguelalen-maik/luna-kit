import type { ReactNode } from 'react'
import { Warning } from '@phosphor-icons/react'
import { Icon } from './Icon'

export type NoticeProps = {
  children: ReactNode
  /** botón u otra acción a la derecha */
  action?: ReactNode
}

/** Aviso en línea (Figma: `aviso`). El lector de pantalla lo anuncia sin cortar lo que se esté haciendo. */
export function Notice({ children, action }: NoticeProps) {
  return (
    <div className="lk-notice" role="status">
      <Icon icon={Warning} size={16} />
      <div className="lk-notice-text">{children}</div>
      {action}
    </div>
  )
}
