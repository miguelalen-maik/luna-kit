import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { Image, Shapes, TextT } from '@phosphor-icons/react'
import { LayerRow } from './LayerRow'

const meta = {
  title: 'Componentes/LayerRow',
  component: LayerRow,
  args: { name: 'Titular', meta: 'Por letras · Temblar', icon: TextT, selected: false, hidden: false, locked: false, dragging: false, grip: {}, onSelect: () => {}, onToggleHidden: () => {}, onToggleLocked: () => {} },
  argTypes: { icon: { control: false }, grip: { control: false } },
  decorators: [Story => <div style={{ width: 280, padding: 12, background: 'var(--color-bg-surface)' }}><Story /></div>],
  parameters: { docs: { description: { component: 'Fila de una lista de capas: tirador para ordenar, tipo, nombre y botones de bloquear y ver. Esos botones salen al pasar el ratón, con la capa elegida o si están puestos. Lo usa Luna Motion. Figma: `layer-row`.' } } },
  render: function Render(args) {
    const [{ selected, hidden, locked }, update] = useArgs()
    return <LayerRow {...args} onSelect={() => update({ selected: !selected })} onToggleHidden={() => update({ hidden: !hidden })} onToggleLocked={() => update({ locked: !locked })} />
  },
} satisfies Meta<typeof LayerRow>
export default meta
type Story = StoryObj<typeof meta>

export const Normal: Story = {}
export const Elegida: Story = { args: { selected: true } }
export const Oculta: Story = { args: { hidden: true } }
export const Bloqueada: Story = { args: { locked: true } }
export const Arrastrando: Story = { args: { dragging: true } }
export const Lista: Story = {
  parameters: { controls: { disable: true } },
  render: args => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <LayerRow {...args} selected />
      <LayerRow {...args} name="Luna" meta="Deformar" icon={Shapes} />
      <LayerRow {...args} name="Textura de papel con un nombre muy largo" meta={undefined} icon={Image} hidden />
      <LayerRow {...args} name="Fondo" meta={undefined} icon={Shapes} locked />
    </div>
  ),
}
