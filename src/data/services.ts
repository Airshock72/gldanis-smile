import { BoneIcon, CrownIcon, type LucideIcon, ShieldCheckIcon, SparklesIcon, StethoscopeIcon } from 'lucide-react'
import type { Localized } from 'src/core/types'
import type { ImageKey } from 'src/data/images.ts'

export interface Treatment {
  name: Localized
  text: Localized
}

export interface Service {
  slug: string
  icon: LucideIcon
  image: ImageKey
  /** Featured services get a wide card with a photo. */
  isFeatured?: boolean
  title: Localized
  summary: Localized
  intro: Localized
  treatments: Array<Treatment>
}

/** The five services the clinic confirmed on 2026-12-19. Treatment descriptions are general; keep them free of promises. */
export const services: Array<Service> = [
  {
    slug: 'full-arch-rehabilitation',
    icon: CrownIcon,
    image: 'smileResult',
    isFeatured: true,
    title: { ka: 'სრული ყბის რეაბილიტაცია', en: 'Full-arch rehabilitation' },
    summary: {
      ka: 'ზედა ან ქვედა ყბის სრული აღდგენა ტიტან-ცირკონის კერამიკული ან ცირკონის გვირგვინებით.',
      en: 'Restoring a whole upper or lower jaw with titanium-zirconia ceramic or zirconia crowns.'
    },
    intro: {
      ka: 'როცა ბევრი კბილი დაზიანებული ან დაკარგულია, სრული ყბის რეაბილიტაცია ღეჭვის ფუნქციასა და ბუნებრივ ღიმილს ერთად აბრუნებს. მკურნალობა ინდივიდუალური დიაგნოსტიკითა და დაგეგმვით იწყება.',
      en: 'When many teeth are damaged or missing, full-arch rehabilitation brings back both chewing and a natural smile. Treatment starts with individual diagnosis and planning.'
    },
    treatments: [
      {
        name: { ka: 'ზედა ან ქვედა ყბის სრული აღდგენა', en: 'Full upper or lower jaw restoration' },
        text: { ka: 'მთელი კბილთა რკალის აღდგენა იმპლანტებზე დაყრდნობით, თქვენი გეგმის მიხედვით.', en: 'The whole arch is restored on implants, following a plan made for you.' }
      },
      {
        name: { ka: 'ტიტან-ცირკონის კერამიკული გვირგვინები', en: 'Titanium-zirconia ceramic crowns' },
        text: { ka: 'ტიტანის საყრდენი და ცირკონის კერამიკა: სიმტკიცე და ბუნებრივი იერი.', en: 'A titanium framework with zirconia ceramic: strength with a natural look.' }
      },
      {
        name: { ka: 'ცირკონის გვირგვინები', en: 'Zirconia crowns' },
        text: { ka: 'მყარი, ბიოთავსებადი მასალა, რომელიც ბუნებრივი კბილის ფერს იმეორებს.', en: 'A strong, biocompatible material that matches the shade of natural teeth.' }
      }
    ]
  },
  {
    slug: 'implants',
    icon: BoneIcon,
    image: 'implantModel',
    title: { ka: 'იმპლანტაცია', en: 'Dental implants' },
    summary: {
      ka: 'დაკარგული კბილის ჩანაცვლება მყარი და ბუნებრივი იმპლანტით.',
      en: 'Replacing a missing tooth with a firm, natural-looking implant.'
    },
    intro: {
      ka: 'იმპლანტი კბილის ფესვს ანაცვლებს და გვირგვინის მყარ საყრდენად იქცევა. მკურნალობა ეტაპობრივად, ინდივიდუალური შეფასებით იგეგმება.',
      en: 'An implant takes the place of a tooth root and becomes a firm base for a crown. Treatment is planned in stages, around an individual assessment.'
    },
    treatments: [
      {
        name: { ka: 'კონსულტაცია და დაგეგმვა', en: 'Consultation and planning' },
        text: { ka: 'ძვლისა და ღრძილების შეფასება და მკურნალობის ეტაპების განხილვა.', en: 'Assessing the bone and gums, and talking through the stages of treatment.' }
      },
      {
        name: { ka: 'იმპლანტის ჩადგმა', en: 'Implant placement' },
        text: { ka: 'იმპლანტი ყბის ძვალში თავსდება და შეხორცების შემდეგ მასზე გვირგვინი მაგრდება.', en: 'The implant is placed in the jawbone and, once healed, fitted with a crown.' }
      },
      {
        name: { ka: 'გვირგვინი იმპლანტზე', en: 'Implant crown' },
        text: { ka: 'ბუნებრივი კბილის მსგავსი გვირგვინი, რომელიც იმპლანტს ფარავს.', en: 'A natural-looking crown that sits on the implant.' }
      }
    ]
  },
  {
    slug: 'therapeutic-dentistry',
    icon: StethoscopeIcon,
    image: 'exam',
    title: { ka: 'თერაპიული მკურნალობა', en: 'Therapeutic treatment' },
    summary: {
      ka: 'კარიესის მკურნალობა, ესთეტიკური დაბჟენა და კბილის აღდგენა.',
      en: 'Caries treatment, tooth-coloured fillings and restorations.'
    },
    intro: {
      ka: 'თერაპიული მკურნალობა პირის ღრუს ჯანმრთელობის საფუძველია. პრობლემა, რომელიც ადრე აღმოჩნდა, უფრო მარტივად და სწრაფად მკურნალდება.',
      en: 'Therapeutic treatment is the foundation of oral health. A problem found early is usually simpler and quicker to treat.'
    },
    treatments: [
      {
        name: { ka: 'დათვალიერება და კონსულტაცია', en: 'Check-up and consultation' },
        text: { ka: 'კბილებისა და ღრძილების შეფასება და მკურნალობის გეგმის განხილვა.', en: 'An assessment of your teeth and gums, and a conversation about the plan.' }
      },
      {
        name: { ka: 'კარიესის მკურნალობა', en: 'Caries treatment' },
        text: { ka: 'დაზიანებული ქსოვილის მოცილება, სანამ კარიესი ღრმად გავრცელდება.', en: 'Removing decay before it spreads deeper into the tooth.' }
      },
      {
        name: { ka: 'ესთეტიკური დაბჟენა', en: 'Tooth-coloured fillings' },
        text: { ka: 'კბილის ფორმისა და ფერის აღდგენა კომპოზიტური მასალით.', en: 'Composite material restores the shape and shade of the tooth.' }
      }
    ]
  },
  {
    slug: 'professional-cleaning',
    icon: ShieldCheckIcon,
    image: 'preventive',
    title: { ka: 'პროფესიული წმენდა', en: 'Professional cleaning' },
    summary: {
      ka: 'ნადებისა და ქვების მოცილება, გაპრიალება და პრევენცია.',
      en: 'Plaque and tartar removal, polishing and prevention.'
    },
    intro: {
      ka: 'პროფესიული წმენდა სახლის მოვლას ავსებს: ის აცილებს იმას, რასაც ჯაგრისი ვერ წვდება, და ღრძილებს ჯანმრთელს ინარჩუნებს.',
      en: 'Professional cleaning completes your care at home: it removes what a toothbrush cannot reach and keeps your gums healthy.'
    },
    treatments: [
      {
        name: { ka: 'ქვების მოცილება', en: 'Tartar removal' },
        text: { ka: 'ულტრაბგერითი წმენდა, რომელიც ქვებსა და ნადებს აცილებს.', en: 'Ultrasonic cleaning removes tartar and plaque.' }
      },
      {
        name: { ka: 'გაპრიალება', en: 'Polishing' },
        text: { ka: 'კბილის ზედაპირი გლუვი და სუფთა რჩება.', en: 'Leaves the tooth surface smooth and clean.' }
      },
      {
        name: { ka: 'მოვლის რეკომენდაციები', en: 'Home-care advice' },
        text: { ka: 'რჩევები ყოველდღიური მოვლისა და ვიზიტების სიხშირის შესახებ.', en: 'Advice on daily care and how often to visit.' }
      }
    ]
  },
  {
    slug: 'teeth-whitening',
    icon: SparklesIcon,
    image: 'smile',
    title: { ka: 'კბილების გათეთრება', en: 'Teeth whitening' },
    summary: {
      ka: 'კბილის ბუნებრივი ფერის უსაფრთხო გაღიავება.',
      en: 'Safely lightening the natural shade of your teeth.'
    },
    intro: {
      ka: 'გათეთრება ღიმილს სინათლეს მატებს. პროცედურამდე ექიმი ამოწმებს კბილებსა და ღრძილებს, რათა შედეგი იყოს ლამაზი და უსაფრთხო.',
      en: 'Whitening brings light back to your smile. Before the procedure the dentist checks your teeth and gums, so the result is both beautiful and safe.'
    },
    treatments: [
      {
        name: { ka: 'შეფასება პროცედურამდე', en: 'Assessment beforehand' },
        text: { ka: 'კბილებისა და ღრძილების შემოწმება და მოსალოდნელი შედეგის განხილვა.', en: 'Checking your teeth and gums and talking through the expected result.' }
      },
      {
        name: { ka: 'კლინიკური გათეთრება', en: 'In-clinic whitening' },
        text: { ka: 'კბილის ფერის რამდენიმე ტონით გაღიავება ექიმის კონტროლით.', en: 'The shade is lightened by several tones under the dentist’s supervision.' }
      }
    ]
  }
]
