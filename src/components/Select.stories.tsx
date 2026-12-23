import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from './Select'

const meta = { title: 'Componentes/Select', component: Select, tags: ['autodocs'] } satisfies Meta<typeof Select>
export default meta
type Story = StoryObj

const OPTIONS = [{ value: 'dia', label: 'Día' }, { value: 'cafes', label: 'Cafés' }, { value: 'tes', label: 'Tés' }]

export const EnFila: Story = {
  render: () => {
    const [v, setV] = useState('dia')
    return <div style={{ width: 280 }}><Select label="Etiqueta" value={v} options={OPTIONS} onChange={setV} /></div>
  },
}
export const Suelto: Story = {
  render: () => {
    const [v, setV] = useState('cafes')
    return <div style={{ width: 180 }}><Select bare label="Valor" value={v} options={OPTIONS} onChange={setV} /></div>
  },
}
export const Desactivado: Story = {
  render: () => <div style={{ width: 280 }}><Select disabled label="Serie" value="dia" options={OPTIONS} onChange={() => {}} /></div>,
}
