import { useState } from 'react'
import { Cube } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Chip } from './Chip'
import { NumberField } from './NumberField'
import { Popover } from './Popover'

const VIEWS = ['Tres cuartos', 'Frontal', 'Trasera', 'Cenital']

const meta = {
  title: 'Componentes/Popover',
  component: Popover,
  args: { text: 'Tres cuartos', label: 'Vista y giro', icon: Cube, align: 'start', children: null },
  argTypes: { children: { control: false }, icon: { control: false } },
  parameters: { docs: { description: { component: 'Panel pequeño que se abre desde un botón, para ajustes que hacen falta a ratos. Se cierra con el mismo botón, al pulsar fuera o con Esc. El botón dice el valor de ahora. Figma: `Popover`.' }, story: { height: '180px' } } },
  render: function Render(args) {
    const [view, setView] = useState('Tres cuartos'), [turn, setTurn] = useState([0, 32, 0])
    return (
      <Popover {...args} text={view}>
        <div style={{ display: 'flex', gap: 'var(--space-1-5)' }}>{VIEWS.map(v => <Chip key={v} on={v === view} onClick={() => setView(v)}>{v}</Chip>)}</div>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>{turn.map((n, i) => <NumberField key={i} label={`Giro en ${'XYZ'[i]}`} prefix={'XYZ'[i]} unit="°" min={-360} max={360} value={n} onChange={v => setTurn(turn.map((t, k) => (k === i ? v : t)))} />)}</div>
      </Popover>
    )
  },
} satisfies Meta<typeof Popover>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
