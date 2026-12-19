import { SparkleIcon } from 'lucide-react'

interface MarqueeProps {
  items: Array<string>
  className?: string
}

/** An endless strip. The list is rendered twice and the track slides by half its width, so the loop has no seam. */
const Marquee = ({ items, className = '' }: MarqueeProps) => (
  <div className={`marquee overflow-hidden ${className}`}>
    <ul className='marquee-track'>
      {[0, 1].map(copy => items.map(item => (
        <li key={`${copy}-${item}`} aria-hidden={copy === 1} className='flex shrink-0 items-center gap-8 pr-8'>
          <span className='font-heading text-[clamp(1.5rem,1.1rem+1.6vw,2.5rem)] font-bold tracking-tight whitespace-nowrap text-heading'>{item}</span>
          <SparkleIcon size={22} strokeWidth={1.6} className='shrink-0 text-neon neon-stroke' />
        </li>
      )))}
    </ul>
  </div>
)

export default Marquee
