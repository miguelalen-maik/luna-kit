import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { SizeField } from './SizeField'

const meta = {
  title: 'Componentes/SizeField',
  component: SizeField,
  args: { value: { width: 1920, height: 1080 }, ratio: 16 / 9, min: 16, max: 4096, step: 2, onChange: () => {} },
  decorators: [Story => <div style={{ width: 200 }}><Story /></div>],
  parameters: { docs: { description: { component: 'Ancho y alto en píxeles. Con el candado puesto, cambiar uno ajusta el otro; con el candado abierto se elige una proporción nueva, que es la que se respeta al volver a cerrarlo. Figma: `size-field`.' } } },
  render: function Render(args) {
    const [, update] = useArgs()
    return <SizeField {...args} onChange={value => update({ value })} onReset={args.onReset && (() => update({ value: { width: 1920, height: 1080 } }))} />
  },
} satisfies Meta<typeof SizeField>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const ConVolver: Story = { name: 'Con volver al original', args: { value: { width: 1280, height: 720 }, onReset: () => {} } }
