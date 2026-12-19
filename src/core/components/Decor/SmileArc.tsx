interface SmileArcProps {
  className?: string
}

/** The signature curve: a wide neon smile. Pages draw it in by animating the stroke of .smile-arc-path. */
const SmileArc = ({ className = '' }: SmileArcProps) => (
  <svg viewBox='0 0 400 120' fill='none' preserveAspectRatio='none' aria-hidden='true' className={className}>
    <defs>
      <linearGradient id='smile-arc-gradient' x1='0' x2='1'>
        <stop offset='0' stopColor='var(--color-neon)' />
        <stop offset='0.55' stopColor='#3ad7ff' />
        <stop offset='1' stopColor='var(--color-violet)' />
      </linearGradient>
    </defs>
    <path
      d='M8 18C110 120 290 120 392 18'
      pathLength='1'
      stroke='url(#smile-arc-gradient)'
      strokeWidth='6'
      strokeLinecap='round'
      vectorEffect='non-scaling-stroke'
      className='smile-arc-path neon-stroke'
    />
  </svg>
)

export default SmileArc
