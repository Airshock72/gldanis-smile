import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import SmileArc from 'src/core/components/Decor/SmileArc.tsx'
import AnimatedTitle from 'src/core/components/Typography/AnimatedTitle.tsx'
import useLocale from 'src/hooks/useLocale.ts'
import useScrollReveal from 'src/hooks/useScrollReveal.ts'
import useSeo from 'src/hooks/useSeo.ts'

/** The 404 frowns: the signature smile, turned upside down. */
const IndexPage = () => {
  const { t, to } = useLocale()
  const ref = useScrollReveal<HTMLElement>()
  useSeo({ title: `${t.notFound.title} | ${t.seo.brand}`, description: t.notFound.text, noIndex: true })

  return (
    <section ref={ref} className='relative container-page flex min-h-dvh flex-col items-center justify-center pt-(--header-space) pb-16 text-center'>
      <div aria-hidden='true' className='bg-grid absolute inset-0 -z-10' />
      <div data-reveal='scale' className='flex flex-col items-center'>
        <p aria-hidden='true' className='font-heading text-[clamp(6rem,4rem+10vw,11rem)] leading-none font-extrabold tracking-tighter text-neon'>404</p>
        <SmileArc className='mt-2 h-8 w-48 rotate-180' />
      </div>
      <AnimatedTitle as='h1' text={t.notFound.title} className='mt-10 text-section text-gradient' />
      <p data-reveal className='mt-4 mb-9 text-lead text-ink-muted'>{t.notFound.text}</p>
      <div data-reveal><AppButton href={to('/')} isMagnetic>{t.actions.backHome}</AppButton></div>
    </section>
  )
}

export default IndexPage
