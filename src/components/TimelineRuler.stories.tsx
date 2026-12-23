import type { Meta, StoryObj } from '@storybook/react-vite'
import { TimelineRuler } from './TimelineRuler'

const meta = {
  title: 'Componentes/TimelineRuler',
  component: TimelineRuler,
  args: { pxPerSecond: 60, duration: 6, view: { left: 0, width: 600 }, offset: 16 },
  argTypes: { pxPerSecond: { control: { type: 'range', min: 5, max: 240 } }, view: { control: false } },
  decorators: [Story => <div style={{ width: 600, background: 'var(--color-bg-inset)' }}><Story /></div>],
  parameters: { docs: { description: { component: 'Regla de tiempo. Las marcas se separan más o menos según el zoom, y las que quedan después del final salen atenuadas. Figma: `timeline-ruler`.' } } },
} satisfies Meta<typeof TimelineRuler>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Cerca: Story = { args: { pxPerSecond: 200 } }
export const Lejos: Story = { args: { pxPerSecond: 6, duration: 70 } }
