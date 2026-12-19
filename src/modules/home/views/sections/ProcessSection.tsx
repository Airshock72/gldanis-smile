import AppImage from 'src/core/components/Images/AppImage.tsx'
import AnimatedTitle from 'src/core/components/Typography/AnimatedTitle.tsx'
import type { ImageKey } from 'src/data/images.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useProcessAnimation from 'src/modules/home/hooks/useProcessAnimation.ts'

/** Same order as t.process.steps. */
const IMAGES: Array<ImageKey> = ['treatmentRoom', 'exam', 'consultation', 'patientTreatment']

const ProcessSection = () => {
  const { t } = useLocale()
  const ref = useProcessAnimation()

  return (
    <section ref={ref} id='process' aria-labelledby='process-title'>
      <div className='process-pin flex flex-col justify-center overflow-hidden py-20 md:min-h-dvh md:py-24'>
        <div className='container-page'>
          <div className='flex flex-col gap-6 md:flex-row md:items-end md:justify-between'>
            <div className='max-w-2xl'>
              <p data-reveal className='eyebrow mb-5'>{t.process.eyebrow}</p>
              <AnimatedTitle id='process-title' text={t.process.title} />
            </div>
            <p data-reveal className='max-w-sm text-lead text-ink-muted'>{t.process.text}</p>
          </div>

          <div aria-hidden='true' className='relative mt-10 hidden h-px bg-line md:block'>
            <div className='process-progress glow-line absolute inset-0 origin-left' />
          </div>

          <ol className='process-track mt-10 flex flex-col gap-5 md:flex-row md:gap-6'>
            {t.process.steps.map(({ title, text }, index) => (
              <li
                key={title}
                data-reveal
                className='card-surface card-neon group relative flex shrink-0 flex-col overflow-hidden rounded-2xl md:w-[min(26rem,40vw)] lg:w-[min(26rem,32vw)]'
              >
                {/* The photo sits in the card's own padding, so its corners follow the card. */}
                <div className='p-2.5 pb-0'>
                  <div className='image-frame relative aspect-16/10 rounded-[calc(var(--radius-2xl)-10px)] md:aspect-video'>
                    <AppImage image={IMAGES[index]} sizes='(min-width: 768px) 416px, 100vw' isDecorative />
                    <div aria-hidden='true' className='absolute inset-0 bg-linear-to-t from-[#05080f]/55 via-transparent to-transparent' />
                    <span aria-hidden='true' className='process-number absolute bottom-3 left-4 font-heading text-5xl leading-none font-extrabold tracking-tighter text-transparent [-webkit-text-stroke:1.5px_#3cf2dc] drop-shadow-[0_0_10px_rgba(60,242,220,0.5)] md:text-6xl'>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>
                <div className='p-6 md:p-8'>
                  <h3 className='text-card'>{title}</h3>
                  <p className='mt-2 text-ink-muted'>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default ProcessSection
