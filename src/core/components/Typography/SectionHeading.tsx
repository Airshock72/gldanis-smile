import AnimatedTitle from 'src/core/components/Typography/AnimatedTitle.tsx'

interface SectionHeadingProps {
  id: string
  title: string
  eyebrow?: string
  description?: string
  className?: string
}

const SectionHeading = ({ id, title, eyebrow, description, className = '' }: SectionHeadingProps) => (
  <div className={`max-w-2xl ${className}`}>
    {eyebrow && <p data-reveal className='eyebrow mb-5'>{eyebrow}</p>}
    <AnimatedTitle id={id} text={title} />
    {description && <p data-reveal className='mt-5 text-lead text-ink-muted'>{description}</p>}
  </div>
)

export default SectionHeading
