import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { BottomSheet } from './BottomSheet'
import { Button } from './Button'
import { Chip } from './Chip'
import { DiceButton } from './DiceButton'
import { Slider } from './Slider'
import { DEMO_CLIPS } from '../stories/blocks/clips'

const meta = {
  title: 'Componentes/BottomSheet',
  component: BottomSheet,
  args: { title: 'Efectos', onClose: () => {}, children: null },
  argTypes: { children: { control: false }, action: { control: false } },
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Ajustes en móvil. Sube desde abajo y encoge lo de arriba en vez de taparlo, para ver el cambio mientras se ajusta. Si el contenido no cabe, hace scroll y la cabecera se queda. Figma: `BottomSheet`.' } } },
  render: function Render(args) {
    const [open, setOpen] = useState(true)
    const [fx, setFx] = useState('Riso')
    const [grain, setGrain] = useState(60)
    const [shift, setShift] = useState(30)
    return (
      <div style={{ maxWidth: 360, height: 560, margin: '0 auto', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--color-bg-canvas)' }}>
        <div style={{ flex: 1, minHeight: 0, display: 'grid', placeItems: 'center', gap: 12 }}>
          <img src={DEMO_CLIPS[0].thumbs![5]} alt="" style={{ width: 240 }} />
          {!open && <Button onClick={() => setOpen(true)}>Abrir efectos</Button>}
        </div>
        {open && (
          <BottomSheet {...args} onClose={() => setOpen(false)} action={<DiceButton size="lg" onClick={() => setGrain(Math.round(Math.random() * 100))} />}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['Ninguno', 'Riso', 'Semitono', 'Fotocopia', 'Dithering'].map(t => <Chip key={t} on={t === fx} onClick={() => setFx(t)}>{t}</Chip>)}
            </div>
            <Slider label="Registro" value={shift} min={0} max={100} onChange={setShift} />
            <Slider label="Grano" value={grain} min={0} max={100} onChange={setGrain} />
          </BottomSheet>
        )}
      </div>
    )
  },
} satisfies Meta<typeof BottomSheet>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
