import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ZoomControl } from './ZoomControl'

const meta = { title: 'Componentes/ZoomControl', component: ZoomControl, tags: ['autodocs'] } satisfies Meta<typeof ZoomControl>
export default meta
type Story = StoryObj

export const Basico: Story = {
  render: () => {
    const [z, setZ] = useState(1)
    return <ZoomControl zoom={z} onZoomIn={() => setZ(v => v * 1.25)} onZoomOut={() => setZ(v => v / 1.25)} onFit={() => setZ(1)} />
  },
}
