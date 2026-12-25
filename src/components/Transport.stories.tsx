import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { Transport } from './Transport'

const meta = {
  title: 'Componentes/Transport',
  component: Transport,
  args: { playing: false, time: 3.2, duration: 14.5, disabled: false, onToggle: () => {}, onStart: () => {} },
  argTypes: { time: { control: { type: 'range', min: 0, max: 14.5, step: 0.01 } } },
  parameters: { docs: { description: { component: 'Controles de reproducción: ir al principio, reproducir o pausar, y el reloj. Figma: `transport`.' } } },
  render: function Render(args) {
    const [, update] = useArgs()
    return <Transport {...args} onToggle={() => update({ playing: !args.playing })} onStart={() => update({ time: 0 })} />
  },
} satisfies Meta<typeof Transport>
export default meta
type Story = StoryObj<typeof meta>

export const EnPausa: Story = { name: 'En pausa' }
export const Reproduciendo: Story = { args: { playing: true } }
export const Tactil: Story = { name: 'Táctil', args: { touch: true } }
export const Desactivado: Story = { args: { disabled: true, time: 0, duration: 0 } }
