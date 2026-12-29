import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Accordion } from '../components/Accordion'
import { Button } from '../components/Button'
import { Checkbox } from '../components/Checkbox'
import { Chip } from '../components/Chip'
import { ColorField } from '../components/ColorField'
import { DiceButton } from '../components/DiceButton'
import { Group } from '../components/Group'
import { NumberField } from '../components/NumberField'
import { Row } from '../components/Row'
import { Segmented } from '../components/Segmented'
import { Slider } from '../components/Slider'
import { TextField } from '../components/TextField'

const meta = {
  title: 'Ejemplos/En escritorio',
  id: 'ejemplos-en-escritorio',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

/** Un panel de ajustes con ratón: letra de 12 px, filas de 24 y fondos en vez de bordes. Por debajo de 761 px, o en táctil, los mismos componentes vuelven a su tamaño grande. */
export const Panel: Story = {
  render: function Render() {
    const [blocks, setBlocks] = useState({ Impresión: true, Texto: true, Anatomía: false })
    const [on, setOn] = useState({ Empastado: true, Eco: false, Grano: false })
    const [n, setN] = useState({ amount: 40, detail: 65, size: 96 })
    const [axis, setAxis] = useState('v')
    const [sample, setSample] = useState('Pangrama')
    const [text, setText] = useState('')
    const [ink, setInk] = useState('#181B1B')
    const [keep, setKeep] = useState(true)
    const block = (title: keyof typeof blocks) => ({ title, open: blocks[title], onToggle: () => setBlocks(b => ({ ...b, [title]: !b[title] })) })
    const group = (title: keyof typeof on) => ({ title, on: on[title], onToggle: (v: boolean) => setOn(o => ({ ...o, [title]: v })) })
    return (
      <div style={{ minHeight: '100dvh', boxSizing: 'border-box', padding: 'var(--space-6)', background: 'var(--color-bg-canvas)' }}>
        <div style={{ width: 320, maxWidth: '100%', margin: '0 auto', boxSizing: 'border-box', padding: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', borderRadius: 'var(--radius-xl)', background: 'var(--color-bg-surface)' }}>
          <Accordion {...block('Impresión')} count={Object.values(on).filter(Boolean).length} extra={<DiceButton size="sm" onClick={() => setN(v => ({ ...v, amount: Math.floor(Math.random() * 100), detail: Math.floor(Math.random() * 100) }))} />}>
            <Group {...group('Empastado')} hint="La tinta rellena los huecos.">
              <Slider label="Cantidad" value={n.amount} min={0} max={100} onChange={amount => setN(v => ({ ...v, amount }))} />
              <Slider label="Detalle" value={n.detail} min={0} max={100} unit="%" onChange={detail => setN(v => ({ ...v, detail }))} />
              <Segmented label="Eje" value={axis} onChange={setAxis} options={[{ value: 'v', label: 'Vertical' }, { value: 'd', label: 'Diagonal' }]} />
            </Group>
            <Group {...group('Eco')}><Slider label="Distancia" value={20} min={0} max={100} onChange={() => {}} /></Group>
            <Group {...group('Grano')}><Slider label="Cantidad" value={20} min={0} max={100} onChange={() => {}} /></Group>
          </Accordion>
          <Accordion {...block('Texto')}>
            <div style={{ display: 'flex', gap: 'var(--space-1)' }}>
              {['Pangrama', 'Alfabeto', 'Números'].map(s => <Chip key={s} on={s === sample} onClick={() => setSample(s)}>{s}</Chip>)}
            </div>
            <TextField label="Muestra" placeholder="Escribe algo" value={text} onChange={e => setText(e.target.value)} />
            <Row label="Cuerpo"><NumberField label="Cuerpo" value={n.size} min={8} max={400} unit="px" onChange={size => setN(v => ({ ...v, size }))} /></Row>
            <ColorField label="Tinta" value={ink} onChange={setInk} />
            <Checkbox checked={keep} onChange={setKeep}>Conservar el espaciado</Checkbox>
          </Accordion>
          <Accordion {...block('Anatomía')}><Slider label="Peso" value={30} min={0} max={100} onChange={() => {}} /></Accordion>
          <div style={{ display: 'flex', gap: 'var(--space-2)', paddingTop: 'var(--space-2)' }}>
            <Button block>Reiniciar</Button>
            <Button block variant="primary">Exportar</Button>
          </div>
        </div>
      </div>
    )
  },
}
