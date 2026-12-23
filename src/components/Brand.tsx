import { ArrowUpLeft } from '@phosphor-icons/react'
import { Icon } from './Icon'
import { LunaMark } from './LunaMark'

export type BrandProps = {
  /** nombre de la app, p. ej. "Luna Clip Lab" */
  app: string
  /** stacked: en la cabecera del panel izquierdo · inline: en la portada */
  layout?: 'stacked' | 'inline'
  href?: string
  /** texto del enlace */
  site?: string
}

/** Marca de las apps Luna: logo, nombre de la app y vuelta a alendeluna.es. */
export function Brand({ app, layout = 'stacked', href = 'https://www.alendeluna.es', site = 'alendeluna.es' }: BrandProps) {
  const inline = layout === 'inline'
  return (
    <div className={`lk-brand lk-brand--${layout}`}>
      {inline && <LunaMark height={12.5} />}
      {inline && <span className="lk-brand-app">{app}</span>}
      <a className="lk-brand-link" href={href} title={`Volver a ${site}`}>
        {!inline && <LunaMark height={10} />}
        <span>{site}</span>
        <Icon icon={ArrowUpLeft} size={12} className="lk-brand-arrow" />
      </a>
      {!inline && <span className="lk-brand-app">{app}</span>}
    </div>
  )
}
