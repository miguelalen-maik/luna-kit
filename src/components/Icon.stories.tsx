import type { Meta, StoryObj } from '@storybook/react-vite'
import { Sparkle } from '@phosphor-icons/react'
import { Icon } from './Icon'

const meta = {
  title: 'Componentes/Icon',
  component: Icon,
  args: { icon: Sparkle, size: 24, weight: 'light' },
  argTypes: { icon: { control: false }, weight: { control: 'inline-radio', options: ['thin', 'light', 'regular', 'bold', 'fill', 'duotone'] } },
  parameters: { docs: { description: { component: 'Envoltorio de iconos Phosphor: caja de tamaño fijo y color heredado (`currentColor`). Ver *Fundamentos › Iconografía*.' } } },
} satisfies Meta<typeof Icon>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Relleno: Story = { args: { weight: 'fill' } }
