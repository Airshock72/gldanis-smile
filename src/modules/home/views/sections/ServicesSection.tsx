import SectionHeading from 'src/core/components/Typography/SectionHeading.tsx'
import { services } from 'src/data/services.ts'
import useLocale from 'src/hooks/useLocale.ts'
import ServiceCard from 'src/modules/services/views/items/ServiceCard.tsx'

const ServicesSection = () => {
  const { t } = useLocale()

  return (
    <section id='services' aria-labelledby='services-title' className='section-y bg-(image:--gradient-section)'>
      <div className='container-page'>
        <div className='flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between'>
          <SectionHeading id='services-title' eyebrow={t.services.eyebrow} title={t.services.title} />
          <p data-reveal className='max-w-sm text-lead text-ink-muted'>{t.services.description}</p>
        </div>

        {/* Dense flow lets single cards fill the gaps that the wide featured cards leave. */}
        <div data-reveal-group className='mt-12 grid gap-5 md:grid-flow-dense md:grid-cols-2 lg:mt-16 lg:grid-cols-3'>
          {services.map((service, index) => (
            <ServiceCard
              key={service.slug}
              service={service}
              index={index}
              isWide={service.isFeatured}
            />
          ))}
        </div>

        <p data-reveal className='mt-8 max-w-2xl text-button leading-relaxed text-ink-muted'>{t.services.availability}</p>
      </div>
    </section>
  )
}

export default ServicesSection
