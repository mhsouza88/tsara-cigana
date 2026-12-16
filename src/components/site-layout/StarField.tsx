// Fixed positions keep the sky still across renders and route changes.
const stars = Array.from({ length: 125 }, (_, index) => ({
  x: (index * 61.803) % 99,
  y: (index * 41.421 + index * index * 0.73) % 99,
  opacity: 0.14 + (index % 9) * 0.05,
  size: 6 + ((index * 3) % 8),
}))

export function StarField() {
  return (
    <svg
      className="star-field"
      width="100%"
      height="100%"
      aria-hidden="true"
      focusable="false"
    >
      {stars.map(({ x, y, opacity, size }) => (
        <text key={x} x={x + '%'} y={y + '%'} opacity={opacity} fontSize={size}>
          ✦
        </text>
      ))}
    </svg>
  )
}
