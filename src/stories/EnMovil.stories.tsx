import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DotsNine, DotsThree, Note, Palette, PenNib, Printer, Stack } from '@phosphor-icons/react'
import { ActionBar, ActionBarItem } from '../components/ActionBar'
import { BottomSheet } from '../components/BottomSheet'
import { Button } from '../components/Button'
import { Checkbox } from '../components/Checkbox'
import { ColorField } from '../components/ColorField'
import { ColorPicker } from '../components/ColorPicker'
import { DiceButton } from '../components/DiceButton'
import { IconButton } from '../components/IconButton'
import { MenuRow } from '../components/MenuRow'
import { Row } from '../components/Row'
import { Segmented } from '../components/Segmented'
import { Slider } from '../components/Slider'
import { Switch } from '../components/Switch'
import { DEMO_CLIPS } from './blocks/clips'

const SECTIONS = [['Impresión', Printer], ['Línea', PenNib], ['Grano', DotsNine], ['Papel', Note], ['Color', Palette]] as const

const meta = {
  title: 'Ejemplos/En móvil',
  id: 'ejemplos-en-movil',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

/** Todas las piezas móviles juntas. Ábrela en el teléfono: los ajustes suben desde abajo y el dibujo sigue a la vista. */
export const Todo: Story = {
  render: function Render() {
    const [open, setOpen] = useState('Línea')
    const [follow, setFollow] = useState('contorno')
    const [n, setN] = useState({ size: 8, gap: 20, pulse: 35, wave: 10 })
    const [keep, setKeep] = useState(true)
    const [grain, setGrain] = useState(true)
    const [colors, setColors] = useState({ Tinta: '#E89623', 'Tinta 2': '#FF48B0', Papel: '#F4EFE4' })
    const [ink, setInk] = useState<keyof typeof colors>('Tinta')
    const dice = () => setN({ size: 1 + Math.floor(Math.random() * 40), gap: Math.floor(Math.random() * 100), pulse: Math.floor(Math.random() * 100), wave: Math.floor(Math.random() * 100) })
    const close = () => setOpen('')
    return (
      <div style={{ maxWidth: 480, height: '100dvh', margin: '0 auto', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--color-bg-canvas)' }}>
        <div style={{ flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 'var(--space-2)', height: 52, padding: '0 var(--space-4)' }}>
          <IconButton icon={DotsThree} label="Más opciones" size="lg" ghost onClick={() => setOpen('Más opciones')} />
          <Button variant="primary">Exportar</Button>
        </div>
        <div style={{ flex: '1 1 0', minHeight: 120, display: 'grid', placeItems: 'center' }}>
          <img src={DEMO_CLIPS[0].thumbs![5]} alt="" style={{ width: '70%' }} />
        </div>
        {/* como mucho media pantalla: si no cabe, el panel hace scroll y el dibujo se sigue viendo */}
        <div style={{ flex: '0 1 auto', maxHeight: '52%', minHeight: 0, display: 'flex' }}>
          {open === 'Color' ? (
            <BottomSheet key={open} title={open} onClose={close}>
              <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
                {(Object.keys(colors) as (keyof typeof colors)[]).map(k => (
                  <ColorField key={k} size="lg" label={k} value={colors[k]} onChange={() => {}} selected={k === ink} onSelect={() => setInk(k)} />
                ))}
              </div>
              <ColorPicker key={ink} layout="sheet" label={ink} value={colors[ink]} onChange={hex => setColors(c => ({ ...c, [ink]: hex }))} />
            </BottomSheet>
          ) : open === 'Más opciones' ? (
            <BottomSheet key={open} title={open} onClose={close}>
              <div>
                <MenuRow icon={Stack} text="Orden de los efectos" value="1 activo" onClick={close} />
                <MenuRow icon={Palette} text="Color" onClick={() => setOpen('Color')} />
                <MenuRow icon={Note} text="Papel" value="Algodón" onClick={() => setOpen('Papel')} />
                <MenuRow icon={Stack} text="Fila desactivada" disabled onClick={close} />
              </div>
            </BottomSheet>
          ) : open ? (
            <BottomSheet key={open} title={open} onClose={close} action={<DiceButton size="lg" onClick={dice} />}>
              {/* las filas de 44 px van seguidas, sin hueco entre ellas */}
              <div>
                <Segmented size="lg" label="Sigue" value={follow} onChange={setFollow} options={[{ value: 'contorno', label: 'Contorno' }, { value: 'eje', label: 'Eje' }]} />
                <Slider size="lg" label="Tamaño" value={n.size} min={1} max={40} onChange={size => setN({ ...n, size })} />
                <Slider size="lg" label="Separación" value={n.gap} min={0} max={100} onChange={gap => setN({ ...n, gap })} />
                <Slider size="lg" label="Pulso" value={n.pulse} min={0} max={100} onChange={pulse => setN({ ...n, pulse })} />
                <Slider size="lg" label="Onda" value={n.wave} min={0} max={100} unit="%" onChange={wave => setN({ ...n, wave })} />
                <Row size="lg" label="Con grano" control="end"><Switch size="lg" label="Con grano" on={grain} onChange={setGrain} /></Row>
                <Checkbox size="lg" checked={keep} onChange={setKeep}>Conservar masas negras</Checkbox>
              </div>
            </BottomSheet>
          ) : null}
        </div>
        <ActionBar label="Secciones">
          {SECTIONS.map(([t, icon]) => <ActionBarItem key={t} icon={icon} text={t} selected={t === open} onClick={() => setOpen(t === open ? '' : t)} />)}
        </ActionBar>
      </div>
    )
  },
}
