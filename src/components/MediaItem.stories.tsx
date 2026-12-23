import type { Meta, StoryObj } from '@storybook/react-vite'
import { MediaItem } from './MediaItem'
import { DEMO_CLIPS } from '../stories/blocks/clips'

const meta = {
  title: 'Componentes/MediaItem',
  component: MediaItem,
  args: { name: 'amanecer.mov', detail: '00:08,00', thumb: DEMO_CLIPS[0].thumbs![4], onAdd: () => {} },
  argTypes: { thumb: { control: false } },
  decorators: [Story => <div style={{ width: 260 }}><Story /></div>],
  parameters: { docs: { description: { component: 'Archivo de la biblioteca. El botón de añadir solo sale si hay `onAdd`. Figma: `media-item`.' } } },
} satisfies Meta<typeof MediaItem>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const NombreLargo: Story = { name: 'Nombre largo', args: { name: 'grabacion-de-pantalla-ensayo-final.webm' } }
export const SinMiniatura: Story = { name: 'Sin miniatura', args: { thumb: undefined } }
