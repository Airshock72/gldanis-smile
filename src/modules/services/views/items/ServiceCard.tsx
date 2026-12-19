import { ArrowUpRightIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import AppImage from 'src/core/components/Images/AppImage.tsx'
import type { Service } from 'src/data/services.ts'
import useLocale from 'src/hooks/useLocale.ts'

interface ServiceCardProps {
  service: Service
  /** Position in the list, shown as 01, 02… */
  index: number
  /** Spans two columns and shows the photo. */
  isWide?: boolean
  className?: string
}

const ServiceCard = ({ service, index, isWide = false, className = '' }: ServiceCardProps) => {
  const { t, to, locale } = useLocale()
  const { slug, icon: Icon, image, title, summary } = service

  return (
    <article
      data-tilt
      className={`card-surface card-neon group relative flex flex-col overflow-hidden rounded-xl transition-[box-shadow] duration-300 ease-premium hover:shadow-hover ${isWide ? 'md:col-span-2 md:flex-row' : ''} ${className}`}
    >
      {isWide && (
        <div className='image-frame relative aspect-3/2 shrink-0 md:aspect-auto md:w-1/2'>
          <AppImage image={image} sizes='(min-width: 1360px) 425px, (min-width: 768px) 50vw, 100vw' isDecorative className='md:absolute md:inset-0' />
        </div>
      )}

      <div className='relative flex flex-1 flex-col p-7 md:min-h-72 md:p-8'>
        <div className='flex items-start justify-between'>
          <span aria-hidden='true' className='icon-badge'><Icon size={24} strokeWidth={1.7} /></span>
          <span aria-hidden='true' className='font-heading text-caption font-semibold text-ink-muted tabular-nums transition-colors group-hover:text-accent'>
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <h3 className='mt-8 text-card md:mt-auto md:pt-10'>
          {/* The link covers the whole card, so there is one clear target. */}
          <Link to={to(`/services/${slug}`)} className='after:absolute after:inset-0 after:z-10 after:rounded-xl'>{title[locale]}</Link>
        </h3>
        <p className='mt-3 text-ink-muted'>{summary[locale]}</p>
        <span aria-hidden='true' className='arrow-link mt-3'>
          {t.actions.learnMore}
          <ArrowUpRightIcon size={18} strokeWidth={1.8} className='arrow-icon text-accent' />
        </span>
      </div>
    </article>
  )
}

export default ServiceCard
