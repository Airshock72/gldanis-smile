import { PlusIcon } from 'lucide-react'
import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import { WhatsAppIcon } from 'src/core/components/Icons/BrandIcons.tsx'
import SectionHeading from 'src/core/components/Typography/SectionHeading.tsx'
import { clinic } from 'src/data/clinic.ts'
import useLocale from 'src/hooks/useLocale.ts'

/** Native details elements: keyboard and screen reader support for free. The same items feed the FAQPage structured data. */
const FaqSection = () => {
  const { t } = useLocale()

  return (
    <section id='faq' aria-labelledby='faq-title' className='section-y bg-(image:--gradient-section)'>
      <div className='container-page grid gap-12 lg:grid-cols-12 lg:gap-8'>
        <div className='lg:col-span-5 lg:pr-8'>
          <div className='lg:sticky lg:top-(--header-space)'>
            <SectionHeading id='faq-title' eyebrow={t.faq.eyebrow} title={t.faq.title} description={t.faq.description} />
            <div data-reveal className='mt-8'>
              <AppButton href={clinic.whatsAppUrl} variant='secondary' isMagnetic>
                <WhatsAppIcon size={18} className='text-[#25d366]' />
                {t.actions.whatsapp}
              </AppButton>
            </div>
          </div>
        </div>

        <div data-reveal-group className='border-t border-line lg:col-span-7'>
          {t.faq.items.map(({ question, answer }, index) => (
            <details key={question} name='faq' open={index === 0} className='faq-item group'>
              <summary className='flex min-h-20 items-center justify-between gap-6 py-5 font-heading text-card font-semibold text-heading'>
                {question}
                <span aria-hidden='true' className='faq-icon grid size-10 shrink-0 place-items-center rounded-full border border-line group-hover:border-accent'>
                  <PlusIcon size={18} strokeWidth={1.8} />
                </span>
              </summary>
              <p className='max-w-2xl pr-16 pb-6 text-ink-muted'>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FaqSection
