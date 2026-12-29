import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { Circle, Square } from '@phosphor-icons/react'
import { Group } from './Group'
import { Slider } from './Slider'
import { Segmented } from './Segmented'
import { Icon } from './Icon'

const meta = {
  title: 'Componentes/Group',
  component: Group,
  args: { title: 'Inflar', hint: 'Engorda las letras como un globo.', on: true, toggleDelay: 0, onToggle: () => {}, children: null },
  argTypes: { children: { control: false }, head: { control: false } },
  decorators: [Story => <div style={{ width: 320, padding: 'var(--space-4)', borderRadius: 'var(--radius-xl)', background: 'var(--color-bg-surface)' }}><Story /></div>],
  parameters: { docs: { description: { component: 'Bloque con interruptor que despliega sus controles. En escritorio solo tiene fondo encendido; en táctil es una tarjeta con borde. En LunaType Lab es cada efecto. `hint` añade un (i) con tooltip; `head` coloca un control pequeño junto al título.' } } },
  render: function Render(args) {
    const [, update] = useArgs()
    return (
      <Group {...args} onToggle={v => update({ on: v })}>
        <Slider label="Cantidad" value={40} min={0} max={100} onChange={() => {}} />
      </Group>
    )
  },
} satisfies Meta<typeof Group>
export default meta
type Story = StoryObj<typeof meta>

export const Encendido: Story = {}
export const Apagado: Story = { args: { on: false } }
export const ConSelector: Story = {
  name: 'Con selector en cabecera',
  args: {
    head: (
      <Segmented label="Forma" value="c" icons compact onChange={() => {}} options={[
        { value: 'c', label: <Icon icon={Circle} size={15} />, title: 'Redondo' },
        { value: 's', label: <Icon icon={Square} size={15} />, title: 'Cuadrado' },
      ]} />
    ),
  },
}
