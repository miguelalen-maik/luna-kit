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
  parameters: { docs: { description: { component: 'Bloque plegable de panel. Título en versalitas, contador de elementos activos y hueco opcional a la derecha (`extra`). Figma: `accordion`.' } } },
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
