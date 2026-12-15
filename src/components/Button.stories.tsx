import type { Meta, StoryObj } from '@storybook/react-vite'
import { DownloadSimple, UploadSimple } from '@phosphor-icons/react'
import { Button } from './Button'
import { Icon } from './Icon'

const meta = {
  title: 'Componentes/Button',
  component: Button,
  args: { children: 'Botón', variant: 'default', size: 'md', disabled: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'ghost', 'primary'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  parameters: { docs: { description: { component: 'Botón de texto. **primary** (rosa) solo para la acción principal de la pantalla; **ghost** para acciones secundarias como Cancelar. Figma: `button` (12:95).' } } },
} satisfies Meta<typeof Button>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Primary: Story = { args: { variant: 'primary', children: 'Exportar fuente' } }
export const Ghost: Story = { args: { variant: 'ghost', children: 'Cancelar' } }
export const ConIcono: Story = {
  name: 'Con icono',
  args: { children: <><Icon icon={UploadSimple} size={14} /> Cargar fuente</> },
}
export const Tamaños: Story = {
  render: args => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button {...args} size="sm">Pequeño</Button>
      <Button {...args} size="md">Mediano</Button>
      <Button {...args} size="lg">Grande</Button>
    </div>
  ),
}
export const Variantes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Button>Default</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="primary"><Icon icon={DownloadSimple} size={14} /> Primary</Button>
      <Button disabled>Desactivado</Button>
    </div>
  ),
}
