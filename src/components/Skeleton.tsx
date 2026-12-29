export type SkeletonProps = {
  /** bloque: imagen o campo; text: una línea de texto; circle: avatar o icono */
  shape?: 'block' | 'text' | 'circle'
  /** número en px o cualquier medida CSS. En `circle`, el diámetro */
  width?: number | string
  /** solo en `block` */
  height?: number | string
}

/** Hueco de algo que tarda en cargar, con su forma y su tamaño (Figma: `Skeleton`). El contenedor lleva `aria-busy`. */
export function Skeleton({ shape = 'block', width = shape === 'circle' ? 40 : '100%', height }: SkeletonProps) {
  return <span className={`lk-skeleton lk-skeleton--${shape}`} style={{ width, height: shape === 'block' ? height : undefined }} aria-hidden="true" />
}
