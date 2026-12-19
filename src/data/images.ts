import type { Localized } from 'src/core/types'

export interface ImageAsset {
  /** File name in /public/images without the "-<width>.webp" suffix. */
  file: string
  widths: Array<number>
  /** Intrinsic height / width. */
  ratio: number
  alt: Localized
}

const LANDSCAPE = { widths: [640, 1400], ratio: 2 / 3 }

/** Stock photos, downloaded by build/images.ts. Replace a photo by exporting "<file>-<width>.webp" and updating its alt text. */
export const images = {
  hero: {
    file: 'hero-clinic',
    widths: [640, 1080],
    ratio: 5 / 4,
    alt: { ka: 'ნათელი, თანამედროვე სტომატოლოგიური კაბინეტი', en: 'A bright, modern dental treatment room' }
  },
  smile: {
    ...LANDSCAPE,
    file: 'smile-closeup',
    alt: { ka: 'ჯანსაღი, ბუნებრივი ღიმილი ახლო ხედით', en: 'Close-up of a healthy, natural smile' }
  },
  smileResult: {
    file: 'smile-result',
    widths: [640, 1200],
    ratio: 1,
    alt: { ka: 'თეთრი, თანაბარი კბილები და ჯანსაღი ღრძილები ახლო ხედით', en: 'Close-up of even white teeth and healthy gums' }
  },
  alignerCase: {
    ...LANDSCAPE,
    file: 'aligner-case',
    alt: { ka: 'ხელები ელაინერის ყუთითა და მოვლის საშუალებებით', en: 'Hands holding an aligner case and care products' }
  },
  toothbrush: {
    file: 'toothbrush',
    widths: [400],
    ratio: 1,
    alt: { ka: 'კბილის ჯაგრისი ყვითელ ფონზე', en: 'A toothbrush on a yellow background' }
  },
  clinicRoom: {
    ...LANDSCAPE,
    file: 'clinic-room',
    alt: { ka: 'სტომატოლოგიური სავარძელი ფართო, ნათელ კაბინეტში', en: 'A dental chair in a spacious, light-filled room' }
  },
  treatmentRoom: {
    ...LANDSCAPE,
    file: 'treatment-room',
    alt: { ka: 'სტომატოლოგიური სავარძელი და განათება', en: 'A dental chair with its overhead light' }
  },
  equipment: {
    ...LANDSCAPE,
    file: 'dental-equipment',
    alt: { ka: 'სტომატოლოგიური აპარატურა', en: 'Dental equipment' }
  },
  exam: {
    ...LANDSCAPE,
    file: 'dental-exam',
    alt: { ka: 'პირის ღრუს დათვალიერება სტომატოლოგიური სარკით', en: 'A dental examination with a mouth mirror' }
  },
  tools: {
    ...LANDSCAPE,
    file: 'dental-tools',
    alt: { ka: 'სტომატოლოგი დათვალიერების ინსტრუმენტებით', en: 'A dentist holding examination instruments' }
  },
  xrayReview: {
    ...LANDSCAPE,
    file: 'xray-review',
    alt: { ka: 'კბილების რენტგენის სურათების განხილვა', en: 'Reviewing dental X-rays' }
  },
  aligners: {
    ...LANDSCAPE,
    file: 'clear-aligners',
    alt: { ka: 'გამჭვირვალე ელაინერი', en: 'A clear aligner' }
  },
  implantModel: {
    ...LANDSCAPE,
    file: 'implant-model',
    alt: { ka: 'კბილის იმპლანტის სადემონსტრაციო მოდელი', en: 'A demonstration model of a dental implant' }
  },
  preventive: {
    ...LANDSCAPE,
    file: 'preventive-care',
    alt: { ka: 'კბილის ჯაგრისები მინის ჭურჭელში', en: 'Toothbrushes in a glass jar' }
  },
  prostheticModel: {
    ...LANDSCAPE,
    file: 'prosthetic-model',
    alt: { ka: 'კბილების მოდელზე მუშაობა', en: 'Work on a dental model' }
  },
  imaging: {
    ...LANDSCAPE,
    file: 'dental-imaging',
    alt: { ka: 'კბილების სკანირების სურათები პლანშეტზე', en: 'Dental scans on a tablet' }
  },
  patientTreatment: {
    ...LANDSCAPE,
    file: 'patient-treatment',
    alt: { ka: 'პაციენტი მკურნალობის დროს', en: 'A patient during treatment' }
  },
  consultation: {
    ...LANDSCAPE,
    file: 'consultation',
    alt: { ka: 'სტომატოლოგი პაციენტს რენტგენის სურათს უხსნის', en: 'A dentist explaining an X-ray to a patient' }
  }
} satisfies Record<string, ImageAsset>

export type ImageKey = keyof typeof images
