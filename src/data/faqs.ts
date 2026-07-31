import { FAQItem, SupportedLocale } from '../types';

export function getToolFaqs(toolKey: string, locale: SupportedLocale): FAQItem[] {
  const isBaltic = locale === 'lv' || locale === 'lt' || locale === 'et';

  const defaultFaqs: Record<SupportedLocale, FAQItem[]> = {
    en: [
      {
        question: 'Is BalticPDF completely free to use?',
        answer:
          'Yes, BalticPDF is 100% free with no registration required during our launch phase for all standard PDF operations.',
      },
      {
        question: 'Are my uploaded PDF files safe and secure?',
        answer:
          'Yes. All uploaded files are processed in isolated temporary memory and automatically deleted immediately after download or within 60 minutes.',
      },
      {
        question: 'What is the maximum file size limit?',
        answer:
          'You can upload PDF files up to 50MB per batch completely free.',
      },
      {
        question: 'Does this tool work on mobile devices and tablets?',
        answer:
          'Yes, BalticPDF runs smoothly in any mobile or desktop web browser including iOS Safari, Android Chrome, Edge, and Firefox.',
      },
      {
        question: 'Do I need to install any software or browser extensions?',
        answer:
          'No installation is required. Everything runs securely online inside your web browser.',
      },
    ],
    lv: [
      {
        question: 'Vai BalticPDF ir pilnībā bezmaksas?',
        answer:
          'Jā, BalticPDF ir 100% bezmaksas bez nepieciešamības reģistrēties visām standarta PDF darbībām.',
      },
      {
        question: 'Vai mani augšupielādētie PDF faili ir drošībā?',
        answer:
          'Jā. Visi augšupielādētie faili tiek apstrādāti izolētā atmiņā un automātiski izdzēsti tūlīt pēc lejupielādes vai 60 minūšu laikā.',
      },
      {
        question: 'Kāds ir maksimālais faila izmēra ierobežojums?',
        answer:
          'Jūs varat augšupielādēt PDF failus līdz 50MB vienā reizē pilnīgi bez maksas.',
      },
      {
        question: 'Vai šis rīks darbojos mobilajās ierīcēs?',
        answer:
          'Jā, BalticPDF darbojas jebkurā mobilajā un datora pārlūkprogrammā (Safari, Chrome, Firefox, Edge).',
      },
      {
        question: 'Vai man ir jāinstalē kāda programmatūra?',
        answer:
          'Nē, nekāda instalēšana nav nepieciešama. Viss notiek droši tiešsaistē.',
      },
    ],
    lt: [
      {
        question: 'Ar BalticPDF yra visiškai nemokamas?',
        answer:
          'Taip, BalticPDF yra 100% nemokamas be jokios registracijos visoms standartinėms PDF operacijoms.',
      },
      {
        question: 'Ar mano įkelti PDF failai yra saugūs?',
        answer:
          'Taip. Visi įkelti failai apdorojami izoliuotoje atmintyje ir automatiškai ištrinami iškart po atsisiuntimo arba per 60 minučių.',
      },
      {
        question: 'Koks yra maksimalus failo dydžio limitas?',
        answer:
          'Galite įkelti iki 50MB dydžio PDF failus visiškai nemokamai.',
      },
      {
        question: 'Ar šis įrankis veikia mobiliuosiuose įrenginiuose?',
        answer:
          'Taip, BalticPDF sklandžiai veikia visose išmaniųjų telefonų ir kompiuterių naršyklėse.',
      },
      {
        question: 'Ar reikia įdiegti kokią nors programinę įrangą?',
        answer:
          'Jokio diegimo nereikia. Viskas veikia saugiai internetu.',
      },
    ],
    et: [
      {
        question: 'Kas BalticPDF on täiesti tasuta?',
        answer:
          'Jah, BalticPDF on 100% tasuta ilma registreerimiseta kõigi tavapäraste PDF-toimingute jaoks.',
      },
      {
        question: 'Kas minu üleslaaditud PDF-failid on turvalised?',
        answer:
          'Jah. Kõik üleslaaditud failid töödeldakse isoleeritud mälus ja kustutatakse automaatselt kohe pärast allalaadimist või 60 minuti jooksul.',
      },
      {
        question: 'Mis on maksimaalne faili suuruse piirang?',
        answer:
          'Saate üles laadida kuni 50MB suuruseid PDF-faile täiesti tasuta.',
      },
      {
        question: 'Kas see tööriist töötab mobiilseadmetes?',
        answer:
          'Jah, BalticPDF töötab sujuvalt kõigis mobiili- ja lauaarvutibrauserites.',
      },
      {
        question: 'Kas ma pean tarkvara installima?',
        answer:
          'Installimist pole vaja. Kõik töötab turvaliselt veebis.',
      },
    ],
  };

  return defaultFaqs[locale] || defaultFaqs.en;
}
