import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { LoopBar } from './LoopBar'

const meta = {
  title: 'Componentes/LoopBar',
  component: LoopBar,
  args: { frame: 18, frames: 48, onSeek: () => {} },
  decorators: [Story => <div style={{ width: 420, padding: 12, background: 'var(--color-bg-surface)' }}><Story /></div>],
  parameters: { docs: { description: { component: 'Barra de un bucle: enseña por dónde va y deja arrastrar o moverse con las flechas. Lleva una marca por fotograma (hasta 150). Al pasarse por un lado con el teclado se entra por el otro. Figma: `loop-bar`.' } } },
  render: function Render(args) {
    const [, update] = useArgs()
    return <LoopBar {...args} onSeek={frame => update({ frame })} />
  },
} satisfies Meta<typeof LoopBar>
export default meta
type Story = StoryObj<typeof meta>

export const Normal: Story = {}
export const Principio: Story = { args: { frame: 0 } }
export const Final: Story = { args: { frame: 47 } }
export const MuchosFotogramas: Story = { name: 'Muchos fotogramas (sin marcas)', args: { frame: 100, frames: 288 } }
