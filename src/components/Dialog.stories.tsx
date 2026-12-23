import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'
import { Dialog } from './Dialog'
import { TextField } from './TextField'

const meta = { title: 'Componentes/Dialog', component: Dialog } satisfies Meta<typeof Dialog>
export default meta
type Story = StoryObj

export const Basico: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Abrir ventana</Button>
        {open && (
          <Dialog title="Exportar SVG" onClose={() => setOpen(false)} actions={<><Button onClick={() => setOpen(false)}>Cancelar</Button><Button variant="primary" onClick={() => setOpen(false)}>Exportar</Button></>}>
            <TextField label="Nombre" defaultValue="cafes-por-dia" />
          </Dialog>
        )}
      </>
    )
  },
}
