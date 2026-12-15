import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextField } from './TextField'

const meta = {
  title: 'Componentes/TextField',
  component: TextField,
  args: { label: 'Nombre de la fuente', placeholder: 'Mi fuente Remix' },
  decorators: [Story => <div style={{ width: 280 }}><Story /></div>],
  parameters: { docs: { description: { component: 'Campo de texto con etiqueta encima. Acepta cualquier prop de `<input>`.' } } },
} satisfies Meta<typeof TextField>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const ConValor: Story = { name: 'Con valor', args: { defaultValue: 'Areal Remix' } }
