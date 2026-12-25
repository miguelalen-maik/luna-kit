import type { Meta, StoryObj } from '@storybook/react-vite'
import { Playhead } from './Playhead'

const meta = {
  title: 'Componentes/Playhead',
  component: Playhead,
  args: { time: 2, pxPerSecond: 60, offset: 0 },
  argTypes: { time: { control: { type: 'range', min: 0, max: 5, step: 0.05 } }, scroller: { control: false } },
  decorators: [Story => <div style={{ position: 'relative', width: 300, height: 112, background: 'var(--color-bg-inset)' }}><Story /></div>],
  parameters: { docs: { description: { component: 'Cabezal de la línea de tiempo. Lo pinta `Timeline`; suelto sirve para otra pista con la misma escala. Figma: `playhead`.' } } },
} satisfies Meta<typeof Playhead>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
