import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Chip } from './Chip'

const meta = {
  title: 'Componentes/Chip',
  component: Chip,
  args: { children: 'Pangrama', on: false },
  parameters: { docs: { description: { component: 'Píldora seleccionable para elegir entre muestras rápidas (p. ej. textos de ejemplo).' } } },
} satisfies Meta<typeof Chip>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Activo: Story = { args: { on: true } }
export const Grupo: Story = {
  render: function Render() {
    const items = ['Pangrama', 'Alfabeto', 'Números', 'Titular']
    const [on, setOn] = useState(items[0])
    return (
      <div style={{ display: 'flex', gap: 4 }}>
        {items.map(i => <Chip key={i} on={on === i} onClick={() => setOn(i)}>{i}</Chip>)}
      </div>
    )
  },
}
