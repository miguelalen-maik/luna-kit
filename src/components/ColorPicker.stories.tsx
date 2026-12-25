import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { useState } from 'react'
import { BottomSheet } from './BottomSheet'
import { ColorPicker } from './ColorPicker'
import { ColorField } from './ColorField'

const meta = {
  title: 'Componentes/ColorPicker',
  component: ColorPicker,
  tags: ['!autodocs'],
  args: { value: '#E89623', label: 'Selector de color', onChange: () => {} },
  parameters: { layout: 'centered' },
  decorators: [Story => <div className="lk-color-pop" style={{ position: 'static' }}><Story /></div>],
  render: function Render(args) {
    const [, update] = useArgs()
    return <ColorPicker {...args} onChange={v => update({ value: v })} />
  },
} satisfies Meta<typeof ColorPicker>
export default meta
type Story = StoryObj<typeof meta>

/** El de Figma: naranja #E89623. */
export const Default: Story = {}

/** Con negro o gris el tono no existe; el selector recuerda el último y la barra no salta. */
export const Negro: Story = { args: { value: '#181B1B' } }

/** Los dos temas a la vez, con el mismo color: cambia la superficie, nunca el color elegido. */
export const ClaroYOscuro: Story = {
  decorators: [],
  render: function Render() {
    const [hex, setHex] = useState('#EC97AA')
    return (
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
        {(['dark', 'light'] as const).map(t => (
          <div key={t} data-theme={t} style={{ background: 'var(--color-bg-canvas)', padding: 24, borderRadius: 8 }}>
            <p style={{ margin: '0 0 12px', fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--color-text-secondary)' }}>{t === 'dark' ? 'Oscuro' : 'Claro'}</p>
            <div className="lk-color-pop" style={{ position: 'static' }}>
              <ColorPicker value={hex} onChange={setHex} label={`Selector (${t})`} />
            </div>
          </div>
        ))}
      </div>
    )
  },
}

/** Uso real en LunaType Lab: dos campos (Letras y Fondo) que abren el selector. */
export const CampoDeColor: Story = {
  decorators: [],
  parameters: { layout: 'padded' },
  render: function Render() {
    const [ink, setInk] = useState('#181B1B')
    const [paper, setPaper] = useState('#FAFAFA')
    return (
      <div style={{ minHeight: 480, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', gap: 24 }}>
          <ColorField label="Letras" value={ink} onChange={setInk} />
          <ColorField label="Fondo" value={paper} onChange={setPaper} />
        </div>
        <div style={{ background: paper, color: ink, padding: 24, borderRadius: 6, fontFamily: 'var(--font-sans)', fontSize: 32, width: 320 }}>Aa Remix</div>
      </div>
    )
  },
}

/** Para móvil, dentro de `BottomSheet`: las muestras eligen qué color se edita y el selector va debajo, a todo el ancho. */
export const EnMovil: Story = {
  name: 'En móvil',
  decorators: [],
  parameters: { layout: 'fullscreen' },
  render: function Render() {
    const [colors, setColors] = useState({ Tinta: '#E89623', 'Tinta 2': '#FF48B0', Papel: '#F4EFE4' })
    const [on, setOn] = useState<keyof typeof colors>('Tinta')
    return (
      <div style={{ maxWidth: 360, margin: '0 auto' }}>
        <BottomSheet title="Color" onClose={() => {}}>
          <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
            {(Object.keys(colors) as (keyof typeof colors)[]).map(k => (
              <ColorField key={k} size="lg" label={k} value={colors[k]} onChange={() => {}} selected={k === on} onSelect={() => setOn(k)} />
            ))}
          </div>
          <ColorPicker key={on} layout="sheet" label={on} value={colors[on]} onChange={hex => setColors(c => ({ ...c, [on]: hex }))} />
        </BottomSheet>
      </div>
    )
  },
}
