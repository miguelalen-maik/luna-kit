import type { Meta, StoryObj } from '@storybook/react-vite'
import { ResumePill } from './ResumePill'

const meta = {
  title: 'Componentes/ResumePill',
  component: ResumePill,
  args: { name: 'luna-sube.mp4', detail: '3 clips · 24 dic, 22:33', onResume: () => {}, onDiscard: () => {} },
  parameters: { docs: { description: { component: 'En la portada, para retomar el último trabajo guardado. Se pulsa entera; la X lo descarta. Si no cabe, se recorta el detalle y después el nombre. Figma: `ResumePill`.' } } },
} satisfies Meta<typeof ResumePill>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Estrecha: Story = {
  args: { name: 'grabacion-de-pantalla-ensayo-final.webm' },
  decorators: [Story => <div style={{ width: 280 }}><Story /></div>],
}
