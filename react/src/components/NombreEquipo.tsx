const VERDE_OSCURO = '#166534'

export function NombreEquipo({ nombre, esGanador }: { nombre: string; esGanador: boolean }) {
  if (!esGanador) return <span>{nombre}</span>
  return <strong style={{ color: VERDE_OSCURO }}>{`${nombre} (Ganó)`}</strong>
}
