import type { Ref } from 'react'
import SmileMark from 'src/core/components/Logos/SmileMark.tsx'

interface PageCurtainProps {
  ref: Ref<HTMLDivElement>
}

/** Closes over the old page and opens on the new one. usePageTransition animates it. */
const PageCurtain = ({ ref }: PageCurtainProps) => (
  <div ref={ref} aria-hidden='true' className='page-curtain'>
    <div className='page-curtain-back' />
    <div className='page-curtain-front'>
      <div className='page-curtain-logo flex flex-col items-center gap-4'>
        <SmileMark className='h-24 w-auto text-white' />
        <span lang='en' className='flex flex-col items-center font-heading leading-none'>
          <span className='text-xs font-semibold tracking-[0.5em] text-white/60 uppercase [text-indent:0.5em]'>Gldani’s</span>
          <span className='mt-1 text-4xl font-extrabold tracking-tight'>smile</span>
        </span>
      </div>
    </div>
  </div>
)

export default PageCurtain
