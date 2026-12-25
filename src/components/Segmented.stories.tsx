import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { Circle, Square, Triangle } from '@phosphor-icons/react'
import { Segmented } from './Segmented'
import { Icon } from './Icon'

const meta = {
  title: 'Componentes/Segmented',
  component: Segmented,
  args: {
    label: 'Modo',
    value: 'limpio',
    options: [
      { value: 'limpio', label: 'Limpio' },
      { value: 'fotocopia', label: 'Fotocopia' },
      { value: 'riso', label: 'Riso' },
    ],
    onChange: () => {},
  },
  argTypes: { options: { control: false } },
  decorators: [Story => <div style={{ width: 300 }}><Story /></div>],
  parameters: { docs: { description: { component: 'Elige una opción entre pocas (2-5). Con 4 o más opciones de texto se reparte en dos columnas. Figma: `segment` (12:105).' } } },
  render: function Render(args) {
    const [, update] = useArgs()
    return <Segmented {...args} onChange={v => update({ value: v })} />
  },
} satisfies Meta<typeof Segmented>
export default meta
type Story = StoryObj<typeof meta>

export const Texto: Story = {}
export const CuatroOpciones: Story = {
  name: 'Cuatro opciones',
  args: { value: 'a', options: [{ value: 'a', label: 'Limpio' }, { value: 'b', label: 'Fotocopia' }, { value: 'c', label: 'Riso' }, { value: 'd', label: 'Negativo' }] },
}
const iconOptions = [
  { value: 'c', label: <Icon icon={Circle} size={16} />, title: 'Círculo' },
  { value: 's', label: <Icon icon={Square} size={16} />, title: 'Cuadrado' },
  { value: 't', label: <Icon icon={Triangle} size={16} />, title: 'Triángulo' },
]
export const Iconos: Story = { args: { label: 'Forma', value: 'c', icons: true, options: iconOptions } }
export const Compacto: Story = { args: { label: 'Forma', value: 's', icons: true, compact: true, options: iconOptions } }
/** Texto de 12 px, para paneles estrechos y ventanas. */
export const Pequeno: Story = { name: 'Pequeño', args: { size: 'sm' } }
/** Para móvil: 44 px de alto. */
export const Grande: Story = { args: { label: 'Sigue', value: 'contorno', size: 'lg', options: [{ value: 'contorno', label: 'Contorno' }, { value: 'eje', label: 'Eje' }] } }
