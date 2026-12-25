import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { Checkbox } from './Checkbox'

const meta = {
  title: 'Componentes/Checkbox',
  component: Checkbox,
  args: { checked: false, disabled: false, children: 'Tengo derechos para usar esta fuente', onChange: () => {} },
  parameters: { docs: { description: { component: 'Casilla con input nativo oculto (accesible con teclado). Marcada en rosa. Figma: `checkbox` (11:51).' } } },
  render: function Render(args) {
    const [, update] = useArgs()
    return <Checkbox {...args} onChange={v => update({ checked: v })} />
  },
} satisfies Meta<typeof Checkbox>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Marcado: Story = { args: { checked: true } }
export const Desactivado: Story = { args: { disabled: true } }
/** Para móvil: se ve igual y responde en 44 px de alto. */
export const Grande: Story = { args: { checked: true, size: 'lg', children: 'Conservar masas negras' } }
