import type { Meta, StoryObj } from '@storybook/react-vite'
import { DropOverlay } from './DropOverlay'

const meta = {
  title: 'Componentes/DropOverlay',
  component: DropOverlay,
  args: { children: 'Suelta los vídeos' },
  // `transform` encierra la posición fija dentro del recuadro de la historia
  decorators: [Story => <div style={{ transform: 'translateZ(0)', width: 420, height: 240 }}><Story /></div>],
  parameters: { docs: { description: { component: 'Aviso mientras se arrastran archivos sobre la app. En uso ocupa toda la ventana; aquí está encerrado en un recuadro. Figma: `drop-overlay`.' } } },
} satisfies Meta<typeof DropOverlay>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
