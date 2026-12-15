import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowCounterClockwise } from '@phosphor-icons/react'
import { Tooltip } from './Tooltip'
import { Icon } from './Icon'

const meta = {
  title: 'Componentes/Tooltip',
  component: Tooltip,
  args: { text: 'Engorda las letras como un globo.' },
  parameters: { docs: { description: { component: 'Se abre al pasar el ratón (con 450 ms de retardo) o al enfocar con teclado; Esc lo cierra. Sin hijos muestra un icono (i). Oscuro en tema oscuro y claro en tema claro. Figma: `tooltip`.' } } },
} satisfies Meta<typeof Tooltip>
export default meta
type Story = StoryObj<typeof meta>

export const Informacion: Story = { name: 'Información (i)' }
export const BotonConAtajo: Story = {
  name: 'Botón con atajo',
  args: { text: 'Deshacer', shortcut: '⌘Z', className: 'lk-icon-btn lk-icon-btn--sm lk-icon-btn--ghost', children: <Icon icon={ArrowCounterClockwise} size={14} /> },
}
