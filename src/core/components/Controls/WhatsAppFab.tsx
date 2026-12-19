import { WhatsAppIcon } from 'src/core/components/Icons/BrandIcons.tsx'
import { clinic } from 'src/data/clinic.ts'
import useLocale from 'src/hooks/useLocale.ts'

/** Phones only: the quickest way to reach the clinic, always under the thumb. */
const WhatsAppFab = () => {
  const { t } = useLocale()

  return (
    <a href={clinic.whatsAppUrl} target='_blank' rel='noopener noreferrer' aria-label={`${t.actions.whatsapp} (${t.actions.newTab})`} className='whatsapp-fab'>
      <WhatsAppIcon size={26} />
    </a>
  )
}

export default WhatsAppFab
