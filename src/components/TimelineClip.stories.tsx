import type { Meta, StoryObj } from '@storybook/react-vite'
import { TimelineClip } from './TimelineClip'
import { DEMO_CLIPS } from '../stories/blocks/clips'

const [clip, muted] = DEMO_CLIPS

const meta = {
  title: 'Componentes/TimelineClip',
  component: TimelineClip,
  args: { clip, pxPerSecond: 60, selected: false, dragging: null },
  argTypes: { clip: { control: false }, visible: { control: false }, style: { control: false }, dragging: { control: 'inline-radio', options: [null, 'move', 'trim'] } },
  parameters: { docs: { description: { component: 'Clip de la línea de tiempo: nombre, miniaturas y, al seleccionarlo, tiradores para recortar. Normalmente no se usa suelto: lo pinta `Timeline`. Figma: `timeline-clip`.' } } },
} satisfies Meta<typeof TimelineClip>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Seleccionado: Story = { args: { selected: true } }
export const Silenciado: Story = { args: { clip: muted } }
/** Mientras se recorta, el nombre deja sitio a la duración. */
export const Recortando: Story = { args: { selected: true, dragging: 'trim' } }
export const SinMiniaturas: Story = { name: 'Sin miniaturas', args: { clip: { ...clip, thumbs: undefined } } }
/** Para móvil: tiradores de 20 px con zona táctil de 44. */
export const Tactil: Story = { name: 'Táctil', args: { touch: true, selected: true } }
export const TactilLevantado: Story = { name: 'Táctil, levantado', args: { touch: true, selected: true, dragging: 'move' } }
/** Con menos de 56 px no cabe el nombre y se quita. */
export const Estrecho: Story = { args: { pxPerSecond: 8, selected: true } }
