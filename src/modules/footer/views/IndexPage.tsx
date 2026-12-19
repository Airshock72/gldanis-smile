import { MailIcon, MapPinIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import ExternalLink from 'src/core/components/Buttons/ExternalLink.tsx'
import StockPhotoNote from 'src/core/components/Decor/StockPhotoNote.tsx'
import SmileArc from 'src/core/components/Decor/SmileArc.tsx'
import { FacebookIcon, WhatsAppIcon } from 'src/core/components/Icons/BrandIcons.tsx'
import MainLogo from 'src/core/components/Logos/MainLogo.tsx'
import { clinic } from 'src/data/clinic.ts'
import { services } from 'src/data/services.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useScrollReveal from 'src/hooks/useScrollReveal.ts'

const LINK = 'inline-flex min-h-11 items-center gap-2.5 py-1 text-button text-white/65 transition-colors hover:text-white md:min-h-9'
const TITLE = 'mb-3 font-heading text-caption font-semibold tracking-[0.16em] text-white/45 uppercase'
const SOCIAL = 'grid size-11 place-items-center rounded-full border border-white/15 text-white/80 transition-[border-color,color,box-shadow] duration-300 hover:border-[#3cf2dc] hover:text-white hover:shadow-[0_0_20px_rgba(60,242,220,0.35)]'

/** Always dark, in both themes: the page ends on the same note as the curtain it opened with. */
const AppFooter = () => {
  const { t, to, locale } = useLocale()
  const ref = useScrollReveal<HTMLElement>()

  const navItems = [
    { label: t.nav.about, path: to('/#about') },
    { label: t.nav.services, path: to('/#services') },
    { label: t.nav.process, path: to('/#process') },
    { label: t.nav.faq, path: to('/#faq') },
    { label: t.nav.contact, path: to('/#contact') }
  ]

  return (
    <footer ref={ref} data-theme='dark' className='relative overflow-hidden bg-(image:--gradient-dark) text-white'>
      <div aria-hidden='true' className='aurora -right-40 -bottom-60 size-160 bg-[#3cf2dc] opacity-10' />
      <div aria-hidden='true' className='aurora -top-40 -left-40 size-120 bg-[#8b7dff] opacity-10' />

      <div className='container-page relative pt-18 pb-24 md:pt-24 md:pb-8'>
        {/* The name, very large, with the smile drawn under it. */}
        <div data-reveal className='relative mb-16 md:mb-20'>
          <p aria-hidden='true' lang='en' className='font-heading text-[clamp(4.5rem,2rem+14vw,13rem)] leading-[0.85] font-extrabold tracking-[-0.06em] text-white/95'>
            smile<span className='text-[#3cf2dc]'>.</span>
          </p>
          <SmileArc className='mt-2 h-8 w-[min(60%,36rem)] md:h-12' />
        </div>

        <div data-reveal-group className='grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8'>
          <div className='lg:col-span-4'>
            <MainLogo />
            <p className='mt-5 max-w-72 text-button leading-relaxed text-white/65'>{t.footer.tagline}</p>
            <div className='mt-6 flex gap-3'>
              <a href={clinic.whatsAppUrl} target='_blank' rel='noopener noreferrer' aria-label={`WhatsApp (${t.actions.newTab})`} className={SOCIAL}>
                <WhatsAppIcon size={19} />
              </a>
              <a href={clinic.facebookUrl} target='_blank' rel='noopener noreferrer' aria-label={`Facebook (${t.actions.newTab})`} className={SOCIAL}>
                <FacebookIcon size={18} />
              </a>
              <a href={clinic.emailHref} aria-label={t.actions.writeEmail} className={SOCIAL}>
                <MailIcon size={18} strokeWidth={1.8} />
              </a>
            </div>
          </div>

          <nav aria-labelledby='footer-nav' className='lg:col-span-2'>
            <h2 id='footer-nav' className={TITLE}>{t.footer.navigation}</h2>
            <ul>
              {navItems.map(({ label, path }) => (
                <li key={path}><Link to={path} className={LINK}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby='footer-services' className='lg:col-span-3'>
            <h2 id='footer-services' className={TITLE}>{t.footer.services}</h2>
            <ul>
              {services.map(({ slug, title }) => (
                <li key={slug}><Link to={to(`/services/${slug}`)} className={LINK}>{title[locale]}</Link></li>
              ))}
            </ul>
          </nav>

          <div className='lg:col-span-3'>
            <h2 className={TITLE}>{t.footer.contact}</h2>
            <a href={clinic.phoneHref} className={`${LINK} whitespace-nowrap`}>{clinic.phone}</a>
            <a href={clinic.emailHref} className={`${LINK} break-all`}>{clinic.email}</a>
            <ExternalLink href={clinic.googleMapsUrl} className={`${LINK} items-start`}>
              <MapPinIcon size={16} strokeWidth={1.8} className='mt-0.5 shrink-0 text-[#3cf2dc]' />
              <address className='not-italic'>{clinic.address[locale]}</address>
            </ExternalLink>
          </div>
        </div>

        {clinic.isDemo && (
          <p className='mt-14 rounded-xl border border-[#3cf2dc]/25 bg-white/3 px-5 py-3 text-center text-button font-medium text-[#3cf2dc]'>{t.footer.demo}</p>
        )}

        <div className='mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-caption text-white/55 md:flex-row md:justify-between md:gap-8 md:pr-20'>
          <div>
            <p>© {new Date().getFullYear()} {locale === 'ka' ? clinic.nameKa : clinic.name}. {t.footer.rights}</p>
            <p className='mt-1'>{t.footer.madeBy}</p>
          </div>
          <StockPhotoNote className='max-w-md' />
        </div>
      </div>
    </footer>
  )
}

export default AppFooter
