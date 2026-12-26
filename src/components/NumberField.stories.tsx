import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { NumberField } from './NumberField'

const meta = {
  title: 'Componentes/NumberField',
  component: NumberField,
  args: { label: 'Ancho en píxeles', value: 1920, min: 16, max: 4096, step: 2, onChange: () => {} },
  parameters: { docs: { description: { component: 'Número entero; con `min` negativo admite el menos. `prefix` y `unit` ponen la letra y la unidad cuando va en grupo. Se aplica con Intro o al salir; Esc descarta lo escrito; ↑ y ↓ suben y bajan un paso (con Mayús, diez). Fuera de rango, se queda en el límite. Figma: `number-field`.' } } },
  render: function Render(args) {
    const [, update] = useArgs()
    return <NumberField {...args} onChange={v => update({ value: v })} />
  },
} satisfies Meta<typeof NumberField>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Tactil: Story = { name: 'Táctil', args: { size: 'lg' } }
export const ConLetraYUnidad: Story = { name: 'Con letra y unidad', args: { label: 'Giro en Y', value: -32, min: -360, max: 360, step: 1, prefix: 'Y', unit: '°' } }
