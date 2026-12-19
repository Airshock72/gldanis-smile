import { HeartHandshakeIcon, type LucideIcon, MapPinIcon, ScrollTextIcon } from 'lucide-react'
import AppImage from 'src/core/components/Images/AppImage.tsx'
import SectionHeading from 'src/core/components/Typography/SectionHeading.tsx'
import useLocale from 'src/hooks/useLocale.ts'

/** Same order as t.about.points. */
const ICONS: Array<LucideIcon> = [ScrollTextIcon, HeartHandshakeIcon, MapPinIcon]

const AboutSection = () => {
  const { t } = useLocale()

  return (
    <section id='about' aria-labelledby='about-title' className='section-y relative'>
      <div className='container-page relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10'>
        {/* Two photos, offset, so the column has depth without a frame. */}
        <div className='relative lg:col-span-6 lg:order-last'>
          <div data-reveal-image data-parallax-image className='image-frame aspect-4/5 rounded-2xl shadow-hover sm:aspect-5/4 lg:aspect-4/5'>
            <AppImage image='clinicRoom' sizes='(min-width: 1024px) 45vw, 100vw' />
          </div>
          <div data-parallax='-70' className='absolute -bottom-10 -left-4 w-[46%] sm:-left-8 lg:-left-16'>
            <div data-reveal-image className='image-frame aspect-square rounded-xl border-4 border-(--glass-border) shadow-hover'>
              <AppImage image='treatmentRoom' sizes='(min-width: 1024px) 20vw, 45vw' />
            </div>
          </div>
          <span aria-hidden='true' className='glow-line absolute -top-6 right-0 w-1/2' />
        </div>

        <div className='lg:col-span-6 lg:pr-6'>
          <SectionHeading id='about-title' eyebrow={t.about.eyebrow} title={t.about.title} />
          <p data-reveal className='mt-8 text-lead text-ink'>{t.about.lead}</p>
          <p data-reveal className='mt-5 text-ink-muted'>{t.about.text}</p>

          <ul data-reveal-group className='mt-10 grid gap-3'>
            {t.about.points.map(({ title, text }, index) => {
              const Icon = ICONS[index]
              return (
                <li key={title} className='card-neon group flex items-start gap-4 rounded-xl border border-line p-4 transition-colors hover:border-transparent'>
                  <span aria-hidden='true' className='icon-badge size-11! rounded-xl!'><Icon size={19} strokeWidth={1.8} /></span>
                  <div>
                    <h3 className='text-button font-semibold'>{title}</h3>
                    <p className='mt-1 text-button text-ink-muted'>{text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
