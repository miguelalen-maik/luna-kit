import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChartBar, GridNine } from '@phosphor-icons/react'
import { Icon } from './Icon'
import { OptionCard } from './OptionCard'

const meta = { title: 'Componentes/OptionCard', component: OptionCard, tags: ['autodocs'] } satisfies Meta<typeof OptionCard>
export default meta
type Story = StoryObj

const media = (icon: typeof ChartBar) => <span style={{ padding: 24, display: 'grid' }}><Icon icon={icon} size={28} /></span>

export const Seleccion: Story = {
  render: () => {
    const [on, setOn] = useState('barras')
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 180px)', gap: 12 }}>
        <OptionCard title="Barras" note="1 etiqueta y 1 valor" media={media(ChartBar)} on={on === 'barras'} onClick={() => setOn('barras')} />
        <OptionCard title="Waffle" note="1 etiqueta y 1 valor" media={media(GridNine)} on={on === 'waffle'} onClick={() => setOn('waffle')} />
        <OptionCard title="Radar" note="Aún no disponible" media={media(GridNine)} disabled />
      </div>
    )
  },
}
