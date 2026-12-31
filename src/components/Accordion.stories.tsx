import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { DiceFive } from '@phosphor-icons/react'
import { Accordion } from './Accordion'
import { Slider } from './Slider'
import { IconButton } from './IconButton'

const meta = {
  title: 'Componentes/Accordion',
  component: Accordion,
  args: { title: 'Anatomía', open: true, count: 2, onToggle: () => {}, children: null },
  argTypes: { children: { control: false }, extra: { control: false } },
  decorators: [Story => <div style={{ width: 320 }}><Story /></div>],
  parameters: { docs: { description: { component: 'Bloque plegable de panel. Título, contador de elementos activos y hueco opcional a la derecha (`extra`). Entre bloques seguidos no hay línea, solo espacio. Figma: `accordion`.' } } },
  render: function Render(args) {
    const [{ open }, update] = useArgs()
    return (
      <Accordion {...args} onToggle={() => update({ open: !open })}>
        <Slider label="Peso" value={30} min={0} max={100} onChange={() => {}} />
        <Slider label="Contraste" value={60} min={0} max={100} onChange={() => {}} />
      </Accordion>
    )
  },
} satisfies Meta<typeof Accordion>
export default meta
type Story = StoryObj<typeof meta>

export const Abierto: Story = {}
export const Cerrado: Story = { args: { open: false } }
export const ConExtra: Story = { name: 'Con control extra', args: { extra: <IconButton icon={DiceFive} label="Sorpréndeme" ghost size="sm" /> } }
export const Seguidos: Story = {
  name: 'Varios seguidos',
  render: () => (
    <div>
      <Accordion title="Anatomía" open onToggle={() => {}}><Slider label="Peso" value={30} min={0} max={100} onChange={() => {}} /></Accordion>
      <Accordion title="Forma" open={false} onToggle={() => {}}>{null}</Accordion>
      <Accordion title="Distorsión" open={false} onToggle={() => {}}>{null}</Accordion>
    </div>
  ),
}
