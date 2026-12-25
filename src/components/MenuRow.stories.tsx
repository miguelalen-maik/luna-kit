import type { Meta, StoryObj } from '@storybook/react-vite'
import { Note, Palette, Stack } from '@phosphor-icons/react'
import { MenuRow } from './MenuRow'

const meta = {
  title: 'Componentes/MenuRow',
  component: MenuRow,
  args: { icon: Stack, text: 'Orden de los efectos', value: '1 activo', disabled: false, onClick: () => {} },
  argTypes: { icon: { control: false } },
  decorators: [Story => <div style={{ width: 328, maxWidth: '100%' }}><Story /></div>],
  parameters: { docs: { description: { component: 'Fila de un menú en móvil, dentro de `BottomSheet`. A la derecha, si hace falta, lo que hay puesto ahora. Figma: `MenuRow`.' } } },
} satisfies Meta<typeof MenuRow>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const SinValor: Story = { name: 'Sin valor', args: { icon: Palette, text: 'Color', value: undefined } }
export const Desactivada: Story = { args: { disabled: true } }
export const Menu: Story = {
  name: 'Menú',
  render: args => (
    <>
      <MenuRow {...args} />
      <MenuRow {...args} icon={Palette} text="Color" value={undefined} />
      <MenuRow {...args} icon={Note} text="Papel" value="Algodón" />
    </>
  ),
}
