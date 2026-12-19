import SmileArc from 'src/core/components/Decor/SmileArc.tsx'
import StockPhotoNote from 'src/core/components/Decor/StockPhotoNote.tsx'
import AppImage from 'src/core/components/Images/AppImage.tsx'
import type { ImageKey } from 'src/data/images.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useGalleryAnimation from 'src/modules/home/hooks/useGalleryAnimation.ts'

const RESULTS: Array<{ image: ImageKey, className: string }> = [
  { image: 'smileResult', className: 'aspect-square sm:row-span-2 sm:aspect-auto' },
  { image: 'aligners', className: 'aspect-4/3' },
  { image: 'alignerCase', className: 'aspect-4/3' }
]

/**
 * On larger screens the photo stays in place and grows to fill the window while the visitor scrolls.
 * The motion-safe classes give it the room to do that. Otherwise it is a normal photo.
 */
const GallerySection = () => {
  const { t } = useLocale()
  const ref = useGalleryAnimation()

  return (
    <section ref={ref} id='results' aria-labelledby='gallery-title' className='pb-20 md:pb-28 xl:pb-36'>
      <div className='gallery-stage max-md:container-page md:motion-safe:h-[220vh] md:motion-reduce:container-page'>
        <div className='gallery-frame image-frame relative aspect-4/5 max-h-[80dvh] w-full rounded-2xl md:motion-reduce:aspect-video md:motion-safe:sticky md:motion-safe:top-0 md:motion-safe:aspect-auto md:motion-safe:h-dvh md:motion-safe:max-h-none md:motion-safe:rounded-none'>
          <AppImage image='smile' sizes='100vw' />
          <div data-theme='dark' className='gallery-title absolute inset-0 flex items-end bg-linear-to-t from-[#05080f]/90 via-[#05080f]/30 to-transparent pb-10 md:pb-20'>
            <div className='container-page'>
              <p className='eyebrow mb-4'>{t.gallery.eyebrow}</p>
              <h2 id='gallery-title' className='max-w-3xl text-section text-white'>{t.gallery.title}</h2>
              <SmileArc className='mt-4 h-6 w-48 md:h-9 md:w-72' />
            </div>
          </div>
        </div>
      </div>

      <div className='container-page'>
        <div className='mt-6 grid gap-5 md:mt-12 md:grid-cols-12 md:items-end'>
          <p data-reveal className='text-lead text-ink-muted md:col-span-5'>{t.gallery.text}</p>
        </div>
        <div className='mt-8 grid gap-5 sm:grid-cols-2'>
          {RESULTS.map(({ image, className }) => (
            <div key={image} data-reveal-image data-parallax-image className={`image-frame rounded-2xl ${className}`}>
              <AppImage image={image} sizes='(min-width: 640px) 50vw, 100vw' />
            </div>
          ))}
        </div>
        <StockPhotoNote className='mt-5 text-ink-muted' />
      </div>
    </section>
  )
}

export default GallerySection
