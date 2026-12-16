import englishReadings from '@/data/readings.en.json'
import artIndex from '@/data/art-index.json'
import portugueseReadings from '@/data/readings.pt.json'
import type { Language } from '@/i18n/i18n'

const majorEnglish =
  'The Fool|The Magician|The High Priestess|The Empress|The Emperor|The Hierophant|The Lovers|The Chariot|Strength|The Hermit|Wheel of Fortune|Justice|The Hanged Man|Death|Temperance|The Devil|The Tower|The Star|The Moon|The Sun|Judgement|The World'.split(
    '|',
  )
const majorPortuguese =
  'O Louco|O Mago|A Sacerdotisa|A Imperatriz|O Imperador|O Hierofante|Os Enamorados|O Carro|A Força|O Eremita|A Roda da Fortuna|A Justiça|O Enforcado|A Morte|A Temperança|O Diabo|A Torre|A Estrela|A Lua|O Sol|O Julgamento|O Mundo'.split(
    '|',
  )
const ranksEnglish =
  'Ace|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|Page|Knight|Queen|King'.split(
    '|',
  )
const ranksPortuguese =
  'Ás|Dois|Três|Quatro|Cinco|Seis|Sete|Oito|Nove|Dez|Pajem|Cavaleiro|Rainha|Rei'.split(
    '|',
  )
const suits = [
  { key: 'wands', en: 'Wands', pt: 'Paus' },
  { key: 'cups', en: 'Cups', pt: 'Copas' },
  { key: 'swords', en: 'Swords', pt: 'Espadas' },
  { key: 'pentacles', en: 'Pentacles', pt: 'Ouros' },
] as const
export const groups = ['major', ...suits.map((suit) => suit.key)] as const

function slug(name: string) {
  return name
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replaceAll(' ', '-')
}

export const artUrl = (name: string) => `${import.meta.env.BASE_URL}art/${name}`

export type Card = {
  id: string
  group: (typeof groups)[number]
  names: Record<Language, string>
  image?: string
  index: number
}

export const deck: Card[] = [
  ...majorEnglish.map((name, index) => ({
    group: 'major' as const,
    en: name,
    pt: majorPortuguese[index],
  })),
  ...suits.flatMap((suit) =>
    ranksEnglish.map((rank, index) => ({
      group: suit.key,
      en: `${rank} of ${suit.en}`,
      pt: `${ranksPortuguese[index]} de ${suit.pt}`,
    })),
  ),
].map(({ group, en, pt }, index) => ({
  id: slug(en),
  group,
  names: { en, 'pt-BR': pt.replace('Pajem', 'Valete') },
  index,
  image: artIndex.includes(slug(pt)) ? artUrl(`${slug(pt)}.webp`) : undefined,
}))

export function getReading(card: Card, language: Language) {
  const readings = language === 'en' ? englishReadings : portugueseReadings
  const [keywords, summary, love, career, finances] = readings[card.index]
  return { keywords, summary, love, career, finances }
}

export function drawCards(random = Math.random) {
  const shuffled = [...deck]
  const count = 5
  for (let index = 0; index < count; index += 1) {
    const target = index + Math.floor(random() * (shuffled.length - index))
    const card = shuffled[index]
    shuffled[index] = shuffled[target]
    shuffled[target] = card
  }
  return shuffled.slice(0, count)
}
