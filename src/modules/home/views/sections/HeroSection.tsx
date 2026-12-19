import { ArrowDownIcon, MapPinIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import ExternalLink from 'src/core/components/Buttons/ExternalLink.tsx'
import SmileArc from 'src/core/components/Decor/SmileArc.tsx'
import { WhatsAppIcon } from 'src/core/components/Icons/BrandIcons.tsx'
import AppImage from 'src/core/components/Images/AppImage.tsx'
import { clinic } from 'src/data/clinic.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useHeroAnimation from 'src/modules/home/hooks/useHeroAnimation.ts'

/** Exactly one screen high, with the floating header on top of it. It only grows when the text does not fit. */
const HeroSection = () => {
  const { t, to, locale } = useLocale()
  const ref = useHeroAnimation()
  const lastLine = t.hero.titleLines.length - 1

  return (
    <section ref={ref} id='home' className='relative flex min-h-dvh overflow-hidden'>
      {/* Fades out at the bottom, so the next section starts without an edge. */}
      <div aria-hidden='true' className='absolute inset-0 mask-b-from-55%'>
        <div className='hero-grid bg-grid absolute inset-0' />
        <div className='hero-aurora aurora -top-1/4 -right-1/6 size-[55vmax] bg-[#3cf2dc] opacity-20 dark:opacity-15' />
        <div className='hero-aurora aurora -bottom-1/3 -left-1/5 size-[45vmax] bg-[#8b7dff] opacity-15 dark:opacity-20' />
      </div>

      <div className='container-page relative grid grid-rows-[auto_minmax(20rem,1fr)] gap-10 pt-[calc(var(--header-space)+12px)] pb-10 lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)] lg:gap-8 lg:pb-14'>
        <div className='hero-content flex flex-col justify-center lg:col-span-7 lg:pr-4'>
          <p className='hero-chip chip self-start'>
            <span aria-hidden='true' className='live-dot' />
            {t.hero.eyebrow}
          </p>

          <h1 className='mt-6 text-[min(var(--text-hero),11dvh)] leading-(--text-hero--line-height) lg:mt-8'>
            {t.hero.titleLines.map((line, index) => index === lastLine
              ? (
                <span key={line} className='hero-smile relative inline-block'>
                  <span className='hero-title-line text-neon block'>{line}</span>
                  <SmileArc className='absolute -bottom-[0.18em] left-0 h-[0.32em] w-full' />
                </span>
              )
              : <span key={line} className='hero-title-line text-gradient block'>{line} </span>)}
          </h1>

          <p className='hero-description mt-8 max-w-130 text-lead text-ink-muted lg:mt-10'>{t.hero.description}</p>

          <div className='hero-actions mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-10'>
            <AppButton href={to('/#appointment')} isMagnetic>{t.actions.book}</AppButton>
            <AppButton href={clinic.whatsAppUrl} variant='secondary' isMagnetic>
              <WhatsAppIcon size={18} className='text-[#25d366]' />
              WhatsApp
            </AppButton>
          </div>

          <div className='mt-8 hidden items-center gap-6 lg:flex'>
            <ExternalLink href={clinic.googleMapsUrl} className='hero-detail inline-flex min-h-11 items-center gap-2.5 text-button font-medium text-ink-muted transition-colors hover:text-heading'>
              <MapPinIcon size={18} strokeWidth={1.8} className='shrink-0 text-accent' />
              {clinic.addressShort[locale]}
            </ExternalLink>
            <span aria-hidden='true' className='hero-detail h-5 w-px bg-line' />
            <Link to={to('/#about')} className='hero-detail group inline-flex min-h-11 items-center gap-2 text-button font-medium text-ink-muted transition-colors hover:text-heading'>
              <span className='grid size-8 place-items-center rounded-full border border-line transition-colors group-hover:border-accent'>
                <ArrowDownIcon size={15} strokeWidth={1.8} className='motion-safe:animate-bounce' />
              </span>
              {t.hero.scroll}
            </Link>
          </div>
        </div>

        <div className='hero-photos relative min-h-0 lg:col-span-5'>
          <div className='hero-image image-frame absolute inset-0 rounded-2xl shadow-hover ring-1 ring-(--card-border)'>
            <AppImage image='hero' sizes='(min-width: 1360px) 520px, (min-width: 1024px) 40vw, 100vw' isPriority />
            <div aria-hidden='true' className='absolute inset-0 bg-linear-to-t from-[#05080f]/45 via-transparent to-transparent' />
          </div>

          {/* A glass note about WhatsApp, low on the photo. */}
          <div className='hero-card absolute -bottom-4 left-4 z-10 sm:left-6 lg:bottom-10 lg:-left-14'>
            <div className='hero-card-float chip gap-3 rounded-2xl! py-3! pr-5! pl-3! shadow-hover'>
              <span aria-hidden='true' className='grid size-11 shrink-0 place-items-center rounded-xl bg-[#25d366] text-white shadow-[0_0_20px_rgba(37,211,102,0.45)]'>
                <WhatsAppIcon size={22} />
              </span>
              <span className='flex flex-col leading-tight'>
                <span className='font-heading text-button font-semibold text-heading'>{t.hero.cardTitle}</span>
                <span className='text-caption text-ink-muted'>{t.hero.cardText}</span>
              </span>
            </div>
          </div>

          {/* A small smile, high on the right. */}
          <div className='hero-card absolute -top-4 right-4 z-10 hidden w-32 sm:block lg:top-8 lg:-right-6 lg:w-40'>
            <div className='hero-card-float image-frame aspect-square rotate-3 rounded-xl border-4 border-(--glass-border) shadow-hover'>
              <AppImage image='toothbrush' sizes='176px' isDecorative />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
