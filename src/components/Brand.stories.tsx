import type { Meta, StoryObj } from '@storybook/react-vite'
import { Brand } from './Brand'

const meta = {
  title: 'Componentes/Brand',
  component: Brand,
  args: { app: 'Luna Clip Lab' },
  parameters: { docs: { description: { component: 'Marca de las apps Luna: logo, nombre y vuelta a alendeluna.es. Es la misma en todas; solo cambia el nombre.' } } },
} satisfies Meta<typeof Brand>
export default meta
type Story = StoryObj<typeof meta>

/** En la cabecera del panel izquierdo del editor. */
export const EnElPanel: Story = { name: 'En el panel', args: { layout: 'stacked' } }
/** Arriba a la izquierda en la portada. */
export const EnLaPortada: Story = { name: 'En la portada', args: { layout: 'inline' } }
