const letters = {
  a: ['.....', '.###.', '....#', '.####', '#...#', '#...#', '.####'],
  n: ['.....', '####.', '#...#', '#...#', '#...#', '#...#', '#...#'],
  d: ['....#', '....#', '.####', '#...#', '#...#', '#...#', '.####'],
  r: ['.....', '#.###', '##...', '#....', '#....', '#....', '#....'],
  e: ['.....', '.###.', '#...#', '#####', '#....', '#...#', '.###.'],
  w: ['.....', '#...#', '#...#', '#...#', '#.#.#', '##.##', '#...#'],
}

export default function PixelName({ word = 'andrew', label = 'andrew' }) {
  const cells = []
  ;[...word].forEach((ch, i) => {
    letters[ch]?.forEach((row, y) => {
      ;[...row].forEach((c, x) => {
        if (c === '#') cells.push([i * 6 + x, y])
      })
    })
  })
  const cols = word.length * 6 - 1

  return (
    <svg className="pixel-name" viewBox={`0 0 ${cols} 7`} role="img" aria-label={label} shapeRendering="crispEdges">
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" />
      ))}
    </svg>
  )
}
