import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Thumb } from './Thumb'

const Circle = () => <svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="var(--color-accent-pink)" /></svg>
const Square = () => <svg viewBox="0 0 40 40"><rect x="6" y="6" width="28" height="28" rx="3" fill="var(--color-accent-blue)" /></svg>
const Wide = () => <svg viewBox="0 0 60 30"><rect x="3" y="3" width="54" height="24" rx="12" fill="var(--color-text-secondary)" /></svg>

const meta = {
  title: 'Componentes/Thumb',
  component: Thumb,
  args: { label: 'Sticker 1, círculo', on: false, children: <Circle /> },
  argTypes: { children: { control: false } },
  parameters: { docs: { description: { component: 'Miniatura que se elige: stickers, objetos o imágenes. La imagen se ve entera. Con el dedo, `size="lg"`. Figma: `Thumb`.' } } },
} satisfies Meta<typeof Thumb>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Elegida: Story = { args: { on: true } }
export const Tactil: Story = { name: 'Táctil', args: { size: 'lg' } }
export const SinImagen: Story = { name: 'Sin imagen', args: { children: undefined } }
export const Grupo: Story = {
  render: function Render() {
    const [on, setOn] = useState(0)
    return (
      <div role="group" aria-label="Stickers" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {[Circle, Square, Wide].map((Image, i) => <Thumb key={i} label={`Sticker ${i + 1}`} on={on === i} onClick={() => setOn(i)}><Image /></Thumb>)}
      </div>
    )
  },
}
