import { ArrowLeftIcon } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import SmileArc from 'src/core/components/Decor/SmileArc.tsx'
import { WhatsAppIcon } from 'src/core/components/Icons/BrandIcons.tsx'
import AppImage from 'src/core/components/Images/AppImage.tsx'
import AnimatedTitle from 'src/core/components/Typography/AnimatedTitle.tsx'
import { getPageSeo } from 'src/core/seo'
import { clinic } from 'src/data/clinic.ts'
import { type Service, services } from 'src/data/services.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useScrollReveal from 'src/hooks/useScrollReveal.ts'
import useSeo from 'src/hooks/useSeo.ts'
import NotFoundPage from 'src/modules/notFound/views/IndexPage.tsx'
import ServiceCard from 'src/modules/services/views/items/ServiceCard.tsx'

const OTHER_SERVICES_COUNT = 3

/** The next services in the list, wrapping around at the end. */
const getOtherServices = (slug: string): Array<{ service: Service, index: number }> => {
  const start = services.findIndex(service => service.slug === slug)
  return Array.from({ length: OTHER_SERVICES_COUNT }, (_, offset) => {
    const index = (start + offset + 1) % services.length
    return { service: services[index], index }
  })
}

const ServiceDetails = ({ service }: { service: Service }) => {
  const { t, to, locale } = useLocale()
  const ref = useScrollReveal<HTMLDivElement>()
  const { slug, icon: Icon, image, title, intro, treatments } = service
  useSeo(getPageSeo(`/services/${slug}`, locale))

  return (
    <div ref={ref}>
      <section className='relative overflow-hidden'>
        <div aria-hidden='true' className='absolute inset-0 mask-b-from-50%'>
          <div className='bg-grid absolute inset-0' />
          <div className='aurora -top-1/3 -right-1/4 size-[50vmax] bg-[#3cf2dc] opacity-15' />
        </div>
        <div className='container-page relative grid items-center gap-10 pt-[calc(var(--header-space)+24px)] pb-18 lg:min-h-dvh lg:grid-cols-12 lg:gap-8 lg:pb-16'>
          <div data-reveal-group className='lg:col-span-6 lg:pr-8'>
            <div>
              <Link to={to('/#services')} className='arrow-link text-ink-muted hover:text-heading'>
                <ArrowLeftIcon size={18} strokeWidth={1.8} />
                {t.actions.allServices}
              </Link>
            </div>
            <div className='mt-6'>
              <span aria-hidden='true' className='icon-badge'><Icon size={24} strokeWidth={1.7} /></span>
            </div>
            <AnimatedTitle as='h1' text={title[locale]} className='mt-6 text-section text-gradient' />
            <div><SmileArc className='mt-4 h-5 w-36 md:h-7 md:w-48' /></div>
            <p className='mt-6 text-lead text-ink-muted'>{intro[locale]}</p>
            <div className='mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap'>
              <AppButton href={to('/#appointment')} state={{ service: slug }} isMagnetic>{t.actions.book}</AppButton>
              <AppButton href={clinic.whatsAppUrl} variant='secondary' isMagnetic>
                <WhatsAppIcon size={18} className='text-[#25d366]' />
                {clinic.phone}
              </AppButton>
            </div>
          </div>
          <div data-reveal-image data-parallax-image className='image-frame aspect-3/2 rounded-2xl shadow-hover ring-1 ring-(--card-border) lg:col-span-6 lg:aspect-5/4'>
            <AppImage image={image} sizes='(min-width: 1360px) 630px, (min-width: 1024px) 50vw, 100vw' isPriority />
          </div>
        </div>
      </section>

      <section aria-labelledby='treatments-title' className='bg-(image:--gradient-section) py-18 lg:py-24'>
        <div className='container-page grid gap-8 lg:grid-cols-12'>
          <AnimatedTitle id='treatments-title' text={t.services.treatmentsTitle} className='text-section text-gradient lg:col-span-4' />
          <div className='lg:col-span-8'>
            <dl data-reveal-group className='divide-y divide-line border-y border-line'>
              {treatments.map(({ name, text }, index) => (
                <div key={name.en} className='group grid gap-2 py-7 md:grid-cols-[3rem_1fr_1fr] md:gap-8'>
                  <span aria-hidden='true' className='font-heading text-caption font-semibold text-accent tabular-nums md:pt-1.5'>{String(index + 1).padStart(2, '0')}</span>
                  <dt className='font-heading text-card font-semibold text-heading'>{name[locale]}</dt>
                  <dd className='text-ink-muted'>{text[locale]}</dd>
                </div>
              ))}
            </dl>
            <p data-reveal className='mt-6 text-button leading-relaxed text-ink-muted'>{t.services.availability} {t.services.disclaimer}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby='other-title' className='section-y'>
        <div className='container-page'>
          <AnimatedTitle id='other-title' text={t.services.otherTitle} />
          <div data-reveal-group className='mt-10 grid gap-5 lg:grid-cols-3'>
            {getOtherServices(slug).map(other => <ServiceCard key={other.service.slug} service={other.service} index={other.index} />)}
          </div>
        </div>
      </section>

      <section aria-labelledby='question-title' className='pb-20 md:pb-28'>
        <div className='container-page'>
          <div data-theme='dark' className='relative overflow-hidden rounded-[2rem] bg-(image:--gradient-dark) text-white'>
            <div aria-hidden='true' className='aurora -top-1/2 right-0 size-120 bg-[#3cf2dc] opacity-15' />
            <div className='relative flex flex-col gap-8 p-8 md:p-14 lg:flex-row lg:items-center lg:justify-between'>
              <div>
                <AnimatedTitle id='question-title' text={t.services.ctaTitle} className='text-section text-white' />
                <p data-reveal className='mt-3 text-lead text-white/70'>{t.services.ctaText}</p>
              </div>
              <div data-reveal='right' className='shrink-0'>
                <AppButton href={clinic.whatsAppUrl} variant='neon' isMagnetic className='max-sm:w-full'>
                  <WhatsAppIcon size={18} />
                  {t.actions.whatsapp}
                </AppButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

const ViewService = () => {
  const { slug } = useParams()
  const service = services.find(item => item.slug === slug)

  if (!service) return <NotFoundPage />

  // The key restarts the reveal animations when moving from one service to another.
  return <ServiceDetails key={service.slug} service={service} />
}

export default ViewService
