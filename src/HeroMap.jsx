import { motion } from 'framer-motion'

// Stylised continent outline (not geographically exact)
const AFRICA =
  'M105 62 L140 36 L190 30 L240 28 L275 46 L330 48 L356 76 L350 112 L372 150 L402 176 L382 206 L352 246 L332 292 L306 342 L276 386 L246 406 L220 396 L206 356 L196 300 L170 272 L140 256 L124 216 L90 202 L60 170 L44 136 L64 100 Z'

const nodes = {
  lagos: [150, 205],
  accra: [128, 212],
  abidjan: [102, 212],
  dakar: [58, 150],
  cairo: [335, 72],
  nairobi: [335, 235],
  kinshasa: [230, 262],
  joburg: [270, 348],
  casablanca: [105, 70],
}

const routes = [
  ['lagos', 'joburg', 'M150 205 C 190 300, 230 330, 270 348', true],
  ['accra', 'lagos', 'M128 212 L150 205'],
  ['abidjan', 'accra', 'M102 212 L128 212'],
  ['dakar', 'abidjan', 'M58 150 C 60 180, 80 200, 102 212'],
  ['lagos', 'nairobi', 'M150 205 C 210 190, 280 200, 335 235'],
  ['nairobi', 'cairo', 'M335 235 C 345 170, 345 120, 335 72'],
  ['kinshasa', 'joburg', 'M230 262 C 245 295, 258 325, 270 348'],
  ['casablanca', 'dakar', 'M105 70 C 80 95, 65 120, 58 150'],
]

export default function HeroMap() {
  return (
    <svg viewBox="0 0 440 440" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="land" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00A86B" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id="route" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#00A86B" />
          <stop offset="100%" stopColor="#F4B400" />
        </linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <motion.path
        d={AFRICA}
        fill="url(#land)"
        stroke="#00A86B"
        strokeOpacity="0.7"
        strokeWidth="1.5"
        initial={{ pathLength: 0, fillOpacity: 0 }}
        animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ duration: 2.4, ease: 'easeInOut' }}
      />
      <motion.ellipse cx="378" cy="330" rx="9" ry="22" fill="url(#land)" stroke="#00A86B" strokeOpacity="0.6"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} />
      {routes.map(([a, b, d, main], i) => (
        <g key={a + b}>
          <path d={d} fill="none" stroke="#fff" strokeOpacity="0.08" strokeWidth="1.5" />
          <motion.path
            d={d}
            fill="none"
            stroke="url(#route)"
            strokeWidth={main ? 2.5 : 1.5}
            strokeLinecap="round"
            strokeDasharray="4 6"
            filter="url(#glow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1, strokeDashoffset: [0, -40] }}
            transition={{
              pathLength: { duration: 1.6, delay: 1 + i * 0.2 },
              opacity: { delay: 1 + i * 0.2 },
              strokeDashoffset: { duration: 2, repeat: Infinity, ease: 'linear' },
            }}
          />
        </g>
      ))}
      {Object.entries(nodes).map(([k, [x, y]], i) => (
        <g key={k}>
          <motion.circle cx={x} cy={y} r="4" fill="#F4B400" filter="url(#glow)"
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.2 + i * 0.12, type: 'spring' }}
            style={{ transformOrigin: `${x}px ${y}px` }} />
          <motion.circle cx={x} cy={y} r="4" fill="none" stroke="#F4B400"
            animate={{ r: [4, 14], opacity: [0.7, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 }} />
        </g>
      ))}
    </svg>
  )
}
