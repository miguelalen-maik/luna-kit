import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DownloadSimple } from '@phosphor-icons/react'
import { Button } from './Button'
import { Dialog } from './Dialog'
import { Icon } from './Icon'
import { Progress } from './Progress'
import { Row } from './Row'
import { Segmented } from './Segmented'
import { SizeField } from './SizeField'

const meta = {
  title: 'Componentes/Dialog',
  component: Dialog,
  args: { open: false, title: 'Exportar MP4', width: 420, locked: false, onClose: () => {}, children: null },
  argTypes: { open: { control: false }, children: { control: false }, status: { control: false }, actions: { control: false } },
  parameters: { docs: { description: { component: 'Ventana modal. Se cierra con Esc o pulsando fuera, salvo con `locked`. En el pie, `status` va a la izquierda y `actions` a la derecha. Figma: `dialog`.' } } },
  render: function Render(args) {
    const [open, setOpen] = useState(false)
    const [preset, setPreset] = useState('web')
    const [size, setSize] = useState({ width: 1920, height: 1080 })
    const close = () => setOpen(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Abrir ventana</Button>
        <Dialog
          {...args}
          open={open}
          onClose={close}
          actions={
            <>
              <Button variant="ghost" onClick={close}>{args.locked ? 'Cancelar' : 'Cerrar'}</Button>
              <Button variant="primary" disabled={args.locked} onClick={close}>
                <Icon icon={DownloadSimple} />
                Exportar
              </Button>
            </>
          }
        >
          <Row label="Para" size="sm">
            <Segmented bare size="sm" label="Para" value={preset} options={[{ value: 'web', label: 'Web' }, { value: 'max', label: 'Archivo' }]} onChange={setPreset} />
          </Row>
          <Row label="Tamaño" size="sm">
            <SizeField value={size} onChange={setSize} ratio={16 / 9} min={16} max={4096} step={2} />
          </Row>
        </Dialog>
      </>
    )
  },
} satisfies Meta<typeof Dialog>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { status: 'Listo, 12,4 MB' } }
/** Mientras exporta no se cierra sin querer: solo con Cancelar. */
export const Ocupada: Story = { args: { locked: true, status: <Progress label="Exportando" value={0.42} /> } }
