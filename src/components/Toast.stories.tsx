import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'
import { Toast, useToast, type ToastData } from './Toast'

const box = (width: number, height = 120) => ({ position: 'relative', width, height, borderRadius: 'var(--radius-xl)', background: 'var(--color-bg-canvas)', boxShadow: 'inset 0 0 0 1px var(--color-border-default)' }) as const
const noop = () => {}

const meta = {
  title: 'Componentes/Toast',
  component: Toast,
  args: { toast: null, onClose: noop, size: 'md' },
  argTypes: { size: { control: 'inline-radio', options: ['md', 'lg'] }, toast: { control: false } },
  parameters: { docs: { description: { component: 'Aviso breve de algo que ya ha pasado. Uno cada vez, abajo en el centro del visor. El normal se va solo: 4 s, u 8 s si lleva acción, y espera mientras tengas encima el ratón o el foco. El de error se queda hasta cerrarlo. Los errores de un campo van junto al campo, no aquí. Un `Dialog` abierto lo tapa: enséñalo al cerrar. Figma: `Toast`.' } } },
  render: args => <div style={box(args.size === 'lg' ? 390 : 480)}><Toast {...args} /></div>,
} satisfies Meta<typeof Toast>
export default meta
type Story = StoryObj<typeof meta>

const fijo = (t: Omit<ToastData, 'id'>) => ({ ...t, id: 1 })

export const Probar: Story = {
  render: function Render({ size }) {
    const { toast, show, close } = useToast()
    return (
      <div style={{ ...box(480, 200), display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: 'var(--space-2)', paddingTop: 'var(--space-6)' }}>
        <Button onClick={() => show({ text: 'Imagen descargada' })}>Normal</Button>
        <Button onClick={() => show({ text: 'Ajustes reiniciados', action: { label: 'Deshacer', onClick: () => show({ text: 'Ajustes recuperados' }) } })}>Con acción</Button>
        <Button onClick={() => show({ text: 'No se ha podido recuperar lo guardado', tone: 'error' })}>Error</Button>
        <Toast toast={toast} onClose={close} size={size} />
      </div>
    )
  },
}
// las fijas no se cierran: su onClose no hace nada
export const Normal: Story = { args: { toast: fijo({ text: 'Imagen descargada' }) } }
export const ConAccion: Story = { name: 'Con acción', args: { toast: fijo({ text: 'Ajustes reiniciados', action: { label: 'Deshacer', onClick: noop } }) } }
export const Error: Story = { args: { toast: fijo({ text: 'No se ha podido recuperar lo guardado', tone: 'error' }) } }
export const Movil: Story = { name: 'Móvil', args: { size: 'lg', toast: fijo({ text: 'Ajustes reiniciados', action: { label: 'Deshacer', onClick: noop } }) } }
export const MovilError: Story = { name: 'Móvil, error', args: { size: 'lg', toast: fijo({ text: 'No se ha podido recuperar lo guardado', tone: 'error' }) } }
