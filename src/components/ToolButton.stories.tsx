import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowCounterClockwise, CopySimple, LinkSimple } from '@phosphor-icons/react'
import { ToolButton } from './ToolButton'

const meta = {
  title: 'Componentes/ToolButton',
  component: ToolButton,
  args: { icon: ArrowCounterClockwise, text: 'Deshacer', shortcut: '⌘Z', size: 'md', border: false, disabled: false, onClick: () => {} },
  argTypes: { icon: { control: false } },
  parameters: { docs: { description: { component: 'Botón de icono con tooltip y atajo, para barras de herramientas. Desactivado sigue enseñando el tooltip. Figma: `tool-button`.' } } },
} satisfies Meta<typeof ToolButton>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const ConBorde: Story = { name: 'Con borde', args: { icon: CopySimple, text: 'Aplicar a todos los clips', shortcut: undefined, border: true } }
export const Tactil: Story = { name: 'Táctil', args: { size: 'lg', shortcut: undefined } }
export const Activo: Story = { args: { icon: LinkSimple, text: 'Proporción fija', shortcut: undefined, size: 'sm', active: true } }
export const Desactivado: Story = { args: { disabled: true } }
