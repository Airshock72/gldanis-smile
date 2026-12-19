import { MailIcon, PhoneIcon } from 'lucide-react'
import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import SmileArc from 'src/core/components/Decor/SmileArc.tsx'
import AnimatedTitle from 'src/core/components/Typography/AnimatedTitle.tsx'
import { clinic } from 'src/data/clinic.ts'
import useLocale from 'src/hooks/useLocale.ts'
import AppointmentForm from 'src/modules/home/views/items/AppointmentForm.tsx'

/** A dark panel in both themes, so the neon carries the call to action. */
const AppointmentSection = () => {
  const { t } = useLocale()

  return (
    <section id='appointment' aria-labelledby='appointment-title' className='relative py-6 md:py-10'>
      <div className='container-page'>
        <div data-theme='dark' className='relative overflow-hidden rounded-[2rem] bg-(image:--gradient-dark) text-white shadow-hover md:rounded-[2.5rem]'>
          <div aria-hidden='true' className='absolute inset-0'>
            <div className='bg-grid absolute inset-0 opacity-60' />
            <div className='aurora -top-1/3 -right-1/4 size-160 bg-[#3cf2dc] opacity-15' />
            <div className='aurora -bottom-1/2 -left-1/4 size-140 bg-[#8b7dff] opacity-15' />
          </div>

          <div className='relative grid gap-12 p-6 py-14 sm:p-10 md:p-14 lg:grid-cols-12 lg:gap-10 xl:p-20'>
            <div data-reveal='left' className='lg:col-span-6 lg:pr-6'>
              <p className='eyebrow mb-5'>{t.appointment.eyebrow}</p>
              <AnimatedTitle id='appointment-title' text={t.appointment.title} className='text-section text-white' />
              <SmileArc className='mt-5 h-6 w-40 md:h-8 md:w-56' />
              <p className='mt-6 max-w-xl text-lead text-white/70'>{t.appointment.text}</p>

              <p className='mt-12 text-button text-white/60'>{t.appointment.orCall}</p>
              <a href={clinic.phoneHref} className='mt-1 inline-block font-heading text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] font-bold tracking-tight whitespace-nowrap text-[#3cf2dc] [text-shadow:0_0_24px_rgba(60,242,220,0.45)] transition-colors hover:text-white'>
                {clinic.phone}
              </a>

              <div className='mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap'>
                <AppButton href={clinic.phoneHref} variant='neon' isMagnetic>
                  <PhoneIcon size={18} strokeWidth={1.8} />
                  {t.actions.call}
                </AppButton>
                <AppButton href={clinic.emailHref} variant='ghost' isMagnetic>
                  <MailIcon size={18} strokeWidth={1.8} />
                  {t.actions.writeEmail}
                </AppButton>
              </div>
            </div>

            <div data-reveal='right' className='lg:col-span-6'>
              <AppointmentForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AppointmentSection
