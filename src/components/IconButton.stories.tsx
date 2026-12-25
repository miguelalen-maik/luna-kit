import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowCounterClockwise, Plus, Trash, X } from '@phosphor-icons/react'
import { IconButton } from './IconButton'

const meta = {
  title: 'Componentes/IconButton',
  component: IconButton,
  args: { icon: Plus, label: 'Añadir', size: 'md', ghost: false, danger: false },
  argTypes: { icon: { control: false }, size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  parameters: { docs: { description: { component: 'Botón cuadrado solo con icono (28 px; `sm` 24 px; `lg` 44 px, el tamaño táctil para móvil). `label` es obligatorio para lectores de pantalla. Para que se vea el nombre al pasar el ratón, usa `ToolButton`.' } } },
} satisfies Meta<typeof IconButton>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Ghost: Story = { args: { ghost: true, icon: X, label: 'Cerrar' } }
export const Peligro: Story = { args: { danger: true, ghost: true, icon: Trash, label: 'Borrar' } }
/** 44 px: lo mínimo cómodo para el dedo. */
export const Tactil: Story = { name: 'Táctil', args: { size: 'lg', ghost: true, icon: X, label: 'Cerrar' } }
export const Barra: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 4 }}>
      <IconButton icon={ArrowCounterClockwise} label="Deshacer" ghost size="sm" />
      <IconButton icon={Plus} label="Añadir" ghost size="sm" />
      <IconButton icon={Trash} label="Borrar" ghost size="sm" danger />
      <IconButton icon={X} label="Cerrar" ghost size="sm" disabled />
    </div>
  ),
}
