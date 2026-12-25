import type { Meta, StoryObj } from '@storybook/react-vite'
import { DiceButton } from './DiceButton'

const meta = {
  title: 'Componentes/DiceButton',
  component: DiceButton,
  args: { size: 'md', text: 'Sorpréndeme', onClick: () => {} },
  parameters: { docs: { description: { component: 'Pone valores al azar y gira en cada tirada. `md`, con borde, en el pie de un panel; `sm`, sin borde, en la cabecera de un `Group`. Figma: `dice-button`.' } } },
} satisfies Meta<typeof DiceButton>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Pequeno: Story = { name: 'Pequeño', args: { size: 'sm' } }
export const Tactil: Story = { name: 'Táctil', args: { size: 'lg' } }
