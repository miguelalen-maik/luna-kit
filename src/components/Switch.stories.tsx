import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { Switch } from './Switch'

const meta = {
  title: 'Componentes/Switch',
  component: Switch,
  args: { on: false, label: 'Activar efecto', disabled: false, onChange: () => {} },
  parameters: { docs: { description: { component: 'Interruptor de encendido. Azul cuando está activo. Figma: `switch` (12:100).' } } },
  render: function Render(args) {
    const [, update] = useArgs()
    return <Switch {...args} onChange={v => update({ on: v })} />
  },
} satisfies Meta<typeof Switch>
export default meta
type Story = StoryObj<typeof meta>

export const Apagado: Story = {}
export const Encendido: Story = { args: { on: true } }
/** Encendido solo en parte de lo que se edita a la vez. Al pulsarlo se enciende en todo. */
export const Mixto: Story = { args: { mixed: true } }
/** Para móvil: se ve igual, pegado a la derecha, y responde en 44 × 44 px. */
export const Grande: Story = { args: { on: true, size: 'lg' } }
