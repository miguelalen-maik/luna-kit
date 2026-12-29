import type { Meta, StoryObj } from '@storybook/react-vite'
import { Skeleton } from './Skeleton'

const meta = {
  title: 'Componentes/Skeleton',
  component: Skeleton,
  args: { shape: 'block', width: 160, height: 96 },
  argTypes: { shape: { control: 'inline-radio', options: ['block', 'text', 'circle'] } },
  parameters: { docs: { description: { component: 'Hueco de lo que está cargando, con su forma y su tamaño. Solo en cargas de más de 1 s; si no, basta la barra de carga. No dice nada a los lectores de pantalla: pon `aria-busy` en el contenedor. Figma: `Skeleton`.' } } },
} satisfies Meta<typeof Skeleton>
export default meta
type Story = StoryObj<typeof meta>

export const Bloque: Story = {}
export const Texto: Story = { args: { shape: 'text', width: 160, height: undefined } }
export const Circulo: Story = { name: 'Círculo', args: { shape: 'circle', width: 40, height: undefined } }
export const Panel: Story = {
  name: 'En un panel',
  render: () => (
    <div aria-busy="true" aria-label="Cargando" style={{ width: 260, display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
      <Skeleton shape="text" width="55%" />
      <Skeleton height={96} />
      <Skeleton height={28} />
      <Skeleton shape="text" width="70%" />
    </div>
  ),
}
