const palette = [
  'bg-orange-200 text-orange-700',
  'bg-blue-200 text-blue-700',
  'bg-emerald-200 text-emerald-700',
  'bg-rose-200 text-rose-700',
  'bg-violet-200 text-violet-700',
  'bg-amber-200 text-amber-700',
  'bg-cyan-200 text-cyan-700',
]

function hashName(name) {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash)
  return Math.abs(hash)
}

export default function Avatar({ name, size = 40, className = '' }) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  const colorClass = palette[hashName(name) % palette.length]

  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold ${colorClass} ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.38 }}
    >
      {initials}
    </span>
  )
}
