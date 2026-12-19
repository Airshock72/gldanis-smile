import type { ReactNode } from 'react'
import { ClockIcon, type LucideIcon, MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react'
import ExternalLink from 'src/core/components/Buttons/ExternalLink.tsx'
import Marquee from 'src/core/components/Decor/Marquee.tsx'
import { clinic } from 'src/data/clinic.ts'
import { services } from 'src/data/services.ts'
import useLocale from 'src/hooks/useLocale.ts'

interface Fact {
  icon: LucideIcon
  label: string
  value: ReactNode
}

const LINK = 'underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent'

/** The services run past in a strip, then the four facts a visitor looks for first. */
const TrustSection = () => {
  const { t, locale } = useLocale()

  const facts: Array<Fact> = [
    {
      icon: MapPinIcon,
      label: t.trust.address,
      value: <ExternalLink href={clinic.googleMapsUrl} className={LINK}>{clinic.addressShort[locale]}</ExternalLink>
    },
    {
      icon: PhoneIcon,
      label: t.trust.whatsapp,
      value: <a href={clinic.phoneHref} className={`${LINK} whitespace-nowrap`}>{clinic.phone}</a>
    },
    {
      icon: MailIcon,
      label: t.trust.email,
      value: <a href={clinic.emailHref} className={`${LINK} break-all`}>{clinic.email}</a>
    },
    {
      icon: ClockIcon,
      label: t.trust.hours,
      value: clinic.openingHours?.[locale] ?? t.trust.hoursByAppointment
    }
  ]

  return (
    <section aria-label={t.trust.title} className='relative pt-6 md:pt-10'>
      <div aria-hidden='true' className='border-y border-line py-6 md:py-8'>
        <Marquee items={services.map(({ title }) => title[locale])} />
      </div>

      <div className='container-page mt-10 md:mt-14'>
        <dl data-reveal-group className='grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.45fr_0.9fr]'>
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} data-tilt className='card-surface card-neon group flex items-center gap-4 rounded-xl p-5'>
              <span aria-hidden='true' className='icon-badge'><Icon size={21} strokeWidth={1.8} /></span>
              <div className='min-w-0'>
                <dt className='text-caption font-medium text-ink-muted'>{label}</dt>
                <dd className='mt-0.5 font-medium leading-snug text-heading'>{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default TrustSection
