import { useState } from 'react'
import { DiceFive } from '@phosphor-icons/react'
import { Icon } from './Icon'
import { Tooltip } from './Tooltip'

export type DiceButtonProps = {
  onClick: () => void
  /** md: con borde, para el pie de un panel · sm: sin borde, para la cabecera de un `Group` · lg: 44 px, para `BottomSheet` */
  size?: 'sm' | 'md' | 'lg'
  text?: string
  /** nombre accesible, si conviene decir más que el tooltip */
  label?: string
}

/** Dado (Figma: `dice-button`): pone valores al azar y gira media vuelta en cada tirada. */
export function DiceButton({ onClick, size = 'md', text = 'Sorpréndeme', label }: DiceButtonProps) {
  const [rolls, setRolls] = useState(0)
  return (
    <Tooltip
      className={`lk-icon-btn lk-icon-btn--${size} ${size === 'md' ? 'lk-icon-btn--border' : 'lk-icon-btn--ghost'}`}
      text={text}
      label={label}
      onClick={() => {
        setRolls(rolls + 1)
        onClick()
      }}
    >
      <span className="lk-dice" style={{ rotate: `${rolls * 180}deg` }}>
        <Icon icon={DiceFive} size={{ sm: 16, md: 18, lg: 20 }[size]} />
      </span>
    </Tooltip>
  )
}
