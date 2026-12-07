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
  names: { en, 'pt-BR': pt },
  index,
  image: artIndex.includes(slug(pt)) ? artUrl(`${slug(pt)}.webp`) : undefined,
}))

const majorSummaries = [
  'A fresh start invites curiosity and trust.',
  'Turn intention into action with the tools you already have.',
  'Pause and listen to what has yet to become clear.',
  'Growth responds to sustained care.',
  'Structure can protect what matters.',
  'Tradition offers guidance and a chance to examine your values.',
  'Let your values guide an important choice.',
  'Direct competing impulses toward a single goal.',
  'Meet strong feelings with patience and courage.',
  'Make room for quiet reflection.',
  'Change can interrupt a familiar pattern.',
  'Consider the facts and consequences before deciding.',
  'A pause can reveal another perspective.',
  'An ending makes room for change.',
  'Find a pace and balance you can sustain.',
  'Notice where attachment limits your choices.',
  'A disruption may expose a fragile foundation.',
  'Hope returns through small signs of renewal.',
  'Treat uncertainty with patience and curiosity.',
  'Clarity makes room for joy.',
  'Reflect on what you have learned and what calls for a response.',
  'Recognize the completion of a meaningful cycle.',
]
const minorSummaries = [
  [
    'A spark invites action.',
    'Look beyond the familiar.',
    'Early work opens new horizons.',
    'Celebrate a shared milestone.',
    'Competing energies can challenge a group.',
    'Recognize the progress made.',
    'Stand by what you value.',
    'Events are gathering speed.',
    'Protect your energy as you persevere.',
    'Notice what has become too heavy to carry.',
    'Follow a spark of curiosity.',
    'Channel your momentum with care.',
    'Lead with warmth and confidence.',
    'Give a clear direction to your ambitions.',
  ],
  [
    'Make space for a new feeling.',
    'Notice the balance of a mutual connection.',
    'Celebrate friendship and shared joy.',
    'Consider an offer you may have overlooked.',
    'Acknowledge loss and notice what remains.',
    'A memory can offer comfort or perspective.',
    'Sort compelling possibilities from workable choices.',
    'Leave room to walk away from what no longer fits.',
    'Take a moment to appreciate a wish fulfilled.',
    'Shared care can create a sense of belonging.',
    'Stay open to a surprising feeling.',
    'Let imagination guide a thoughtful gesture.',
    'Listen with empathy while honoring your limits.',
    'Respond to emotion with steadiness.',
  ],
  [
    'Clarity can cut through confusion.',
    'Give a difficult decision room to settle.',
    'Name a hurt before trying to move past it.',
    'Rest can restore perspective.',
    'Consider the cost of coming out on top.',
    'A gradual transition can lead to calmer ground.',
    'Consider what a strategy protects and what it costs.',
    'Question the assumptions that narrow your options.',
    'Bring a private worry into the light.',
    'Recognize when a difficult chapter has run its course.',
    'Ask questions and test what you hear.',
    'Let judgment keep pace with urgency.',
    'Be direct and fair about what you need.',
    'Let clear reasoning guide a difficult decision.',
  ],
  [
    'A practical opportunity can grow with care.',
    'Balance changing demands one step at a time.',
    'Build something through shared skill.',
    'Review where security turns into rigidity.',
    'Look for support during a difficult stretch.',
    'Give and receive with attention to balance.',
    'Assess what your effort has produced so far.',
    'Skill grows through deliberate practice.',
    'Appreciate the independence you have built.',
    'Consider what you want to sustain and pass on.',
    'Turn curiosity into practical learning.',
    'Create progress through consistent effort.',
    'Offer practical care for everyday needs.',
    'Steward what you have built with responsibility.',
  ],
]

export function getReading(card: Card, language: Language) {
  if (language === 'pt-BR') {
    const [keywords, summary, love, career, finances] =
      portugueseReadings[card.index]
    return { keywords, summary, love, career, finances }
  }
  const minorIndex = card.index - majorEnglish.length
  return {
    summary:
      minorIndex < 0
        ? majorSummaries[card.index]
        : minorSummaries[Math.floor(minorIndex / 14)][minorIndex % 14],
  }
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
