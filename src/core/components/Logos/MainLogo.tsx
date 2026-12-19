import SmileMark from 'src/core/components/Logos/SmileMark.tsx'

interface MainLogoProps {
  className?: string
}

/** The mark with the name set in two weights: "gldani’s" quiet, "smile" bold. */
const MainLogo = ({ className = '' }: MainLogoProps) => (
  <span className={`group flex items-center gap-2.5 font-heading text-heading whitespace-nowrap ${className}`}>
    <SmileMark className='h-9 w-auto shrink-0 transition-[rotate] duration-500 ease-premium group-hover:-rotate-12' />
    <span lang='en' className='flex flex-col leading-none'>
      <span className='text-[0.625rem] font-semibold tracking-[0.32em] text-ink-muted uppercase'>Gldani’s</span>
      <span className='-mt-0.5 text-[1.375rem] font-extrabold tracking-tight'>smile</span>
    </span>
  </span>
)

export default MainLogo
