import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowCounterClockwise, DownloadSimple } from '@phosphor-icons/react'
import { Accordion } from './Accordion'
import { Brand } from './Brand'
import { Button } from './Button'
import { DiceButton } from './DiceButton'
import { Group } from './Group'
import { Icon } from './Icon'
import { Slider } from './Slider'
import { Panel, Workspace } from './Workspace'

const meta = {
  title: 'Componentes/Workspace',
  component: Workspace,
  args: { left: null, right: null, tabs: ['Efectos', 'Vista previa'], children: null },
  argTypes: { left: { control: false }, right: { control: false }, dock: { control: false }, children: { control: false } },
  parameters: {
    layout: 'fullscreen',
    docs: { story: { inline: false, height: '640px' }, description: { component: 'Esqueleto de editor de las apps Luna: panel, lienzo y panel. En tableta el lienzo sube arriba; en móvil los paneles van en pestañas y Exportar se ve siempre. Estrecha la ventana para verlo.' } },
  },
  render: function Render(args) {
    const [on, setOn] = useState(true)
    const [grain, setGrain] = useState(40)
    const [size, setSize] = useState(96)
    return (
      <Workspace
        {...args}
        left={
          <Panel
            label="Efectos"
            head={<Brand app="Luna Image Lab" />}
            foot={<><DiceButton onClick={() => setGrain(Math.round(Math.random() * 100))} /><Button onClick={() => setGrain(40)}><Icon icon={ArrowCounterClockwise} size={14} /> Reiniciar</Button></>}
          >
            <Group title="Riso" on={on} onToggle={setOn}>
              <Slider label="Grano" value={grain} min={0} max={100} onChange={setGrain} />
            </Group>
          </Panel>
        }
        right={
          <Panel label="Vista previa y exportación" foot={<Button variant="primary"><Icon icon={DownloadSimple} size={16} /> Exportar</Button>}>
            <Accordion title="Vista previa" open onToggle={() => {}}>
              <Slider label="Tamaño" value={size} min={16} max={320} unit="px" onChange={setSize} />
            </Accordion>
          </Panel>
        }
      >
        <div style={{ margin: 'auto', fontSize: size, opacity: on ? 1 - grain / 200 : 1 }}>Luna</div>
      </Workspace>
    )
  },
} satisfies Meta<typeof Workspace>
export default meta
type Story = StoryObj<typeof meta>

export const Editor: Story = {}
export const ConBarraInferior: Story = { name: 'Con barra inferior', args: { dock: <div style={{ height: 96, display: 'grid', placeItems: 'center' }}>Línea de tiempo</div> } }
