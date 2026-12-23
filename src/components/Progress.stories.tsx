import type { Meta, StoryObj } from '@storybook/react-vite'
import { Progress } from './Progress'

const meta = {
  title: 'Componentes/Progress',
  component: Progress,
  args: { label: 'Exportando', value: 0.42 },
  argTypes: { value: { control: { type: 'range', min: 0, max: 1, step: 0.01 } } },
  decorators: [Story => <div style={{ width: 300 }}><Story /></div>],
  parameters: { docs: { description: { component: 'Avance de una tarea larga, con etiqueta y porcentaje. Figma: `progress`.' } } },
} satisfies Meta<typeof Progress>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Vacio: Story = { name: 'Al empezar', args: { value: 0 } }
export const Completo: Story = { args: { value: 1 } }
