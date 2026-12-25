import type { Meta, StoryObj } from '@storybook/react-vite'
import { Plus, Scissors, Sparkle, SpeakerHigh, Trash } from '@phosphor-icons/react'
import { ActionBar, ActionBarItem } from './ActionBar'

const no = () => {}
const items = (off: boolean) => (
  <>
    <ActionBarItem icon={Scissors} text="Cortar" onClick={no} disabled={off} />
    <ActionBarItem icon={Sparkle} text="Efectos" onClick={no} disabled={off} />
    <ActionBarItem icon={SpeakerHigh} text="Sonido" onClick={no} disabled={off} />
    <ActionBarItem icon={Trash} text="Borrar" onClick={no} disabled={off} />
    <ActionBarItem icon={Plus} text="Añadir" onClick={no} />
  </>
)

const meta = {
  title: 'Componentes/ActionBar',
  component: ActionBar,
  subcomponents: { ActionBarItem },
  args: { label: 'Acciones del clip', children: items(false) },
  argTypes: { children: { control: false } },
  decorators: [Story => <div style={{ maxWidth: 360, margin: '0 auto' }}><Story /></div>],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Acciones principales en móvil, al pie de la pantalla. De tres a cinco, con icono y nombre siempre a la vista. En escritorio, usa `ToolButton` en una barra. Figma: `ActionBar` y `ActionBarItem`.' } } },
} satisfies Meta<typeof ActionBar>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
/** Sin clip elegido solo queda Añadir. */
export const Desactivadas: Story = { args: { children: items(true) } }
