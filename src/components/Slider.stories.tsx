import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { Slider } from './Slider'

const meta = {
  title: 'Componentes/Slider',
  component: Slider,
  args: { label: 'Grosor', value: 40, min: 0, max: 100, step: 1, unit: '', bare: false, onChange: () => {} },
  decorators: [Story => <div style={{ width: 300 }}><Story /></div>],
  parameters: { docs: { description: { component: 'Caja con el valor + pista con relleno. Por defecto va en una fila con etiqueta (`Row`); con `bare` sale solo el control. Figma: `slider` (12:114).' } } },
  render: function Render(args) {
    const [, update] = useArgs()
    return <Slider {...args} onChange={v => update({ value: v })} />
  },
} satisfies Meta<typeof Slider>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const ConUnidad: Story = { name: 'Con unidad', args: { label: 'Ángulo', value: 12, min: -45, max: 45, unit: '°' } }
export const SinEtiqueta: Story = { name: 'Sin etiqueta', args: { bare: true } }
/** Cuando el control vale para varias cosas con valores distintos. Al moverlo, se igualan. */
export const Varios: Story = { args: { mixed: true } }
/** Solo la pista, para barras de herramientas: el zoom de la línea de tiempo. */
export const SoloPista: Story = { name: 'Solo pista', args: { label: 'Zoom', bare: true, showValue: false } }
/** Para móvil: se ve igual y responde en 44 px de alto. Si el dedo va en vertical, la página hace scroll y el valor no cambia. */
export const Grande: Story = { args: { label: 'Separación', size: 'lg' } }
