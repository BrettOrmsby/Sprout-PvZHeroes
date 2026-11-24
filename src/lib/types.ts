export type Deck = {
  id: string
  creator: string
  name: string
  is_private: boolean
  is_complete: boolean
  hero: string
  list: Record<string, number>
  created_at: string
  last_updated: string
  description: string
  hearts: number
  sparks: number
}

export type Hero = {
  name: string
  image: string
  class: string[]
  mainSuperPower: string
  altSuperPowers: string[]
  description: string
}

export type Card = {
  name: string
  image: string
  set: string
  rarity: string
  class: string
  type: string
  tribes: string[]
  cost: number
  strength: number | null
  health: number | null
  abilities: string
  flavour: string
}

export type User = {
  username: string
  profile_image: string
  id: string
  created_at: string
  hearts: string[]
}

export type UserSettings = {
  card_view: 'text' | 'image' | 'full_text'
  show_set: boolean
  show_cost: boolean
  show_stats: boolean
  show_real_stats: boolean
}

export type Notification = {
  id: string
  is_read: boolean
  recipient_id: string
  actor_id: string
  actor_name: string
  deck_id: string
  deck_name: string
  created_at: string
  type: 'heart'
}

export type Query = {
  includeTokens: boolean
  includeRemoved: boolean
  includeSuperpowers: boolean
  query: SubQuery
}

export type SubQuery = (
  | {
      property: 'strength' | 'health' | 'cost'
      compare: '=' | ':' | '<' | '>' | '<=' | '>='
      value: number
      isNegated: boolean
    }
  | {
      property: 'tribe' | 't' | 'abilities' | 'flavour' | 'name'
      value: string
      isNegated: boolean
    }
  | {
      property: 'set'
      value: 'basic' | 'premium' | 'galactic' | 'colossal' | 'triassic'

      isNegated: boolean
    }
  | {
      property: 'rarity'
      value: 'common' | 'uncommon' | 'rare' | 'superrare' | 'legendary' | 'event' | 'token'

      isNegated: boolean
    }
  | {
      property: 'class'
      value:
        | 'guardian'
        | 'kabloom'
        | 'megagrow'
        | 'smarty'
        | 'solar'
        | 'beastly'
        | 'brainy'
        | 'crazy'
        | 'hearty'
        | 'sneaky'
      isNegated: boolean
    }
  | {
      property: 'type'
      value: 'plant' | 'trick' | 'environment' | 'zombie' | 'fighter'
      isNegated: boolean
    }
  | {
      property: 'is'
      value: 'plant' | 'zombie'
      isNegated: boolean
    }
  | {
      property: 'or'
      orSections: SubQuery[]
    }
)[]

export type StrengthImage =
  | 'anti-hero'
  | 'deadly'
  | 'doublestrike'
  | 'frenzy'
  | 'overshoot'
  | 'star'
  | 'strength'
  | 'strikethrough'
  | 'truestrike'
export type HealthImage = 'armored' | 'heart' | 'star' | 'untrickable' | 'strength-heart'
export type ClassName =
  | 'beastly'
  | 'brainy'
  | 'crazy'
  | 'guardian'
  | 'hearty'
  | 'kabloom'
  | 'mega-grow'
  | 'smarty'
  | 'sneaky'
  | 'solar'
  | 'unknown'
export type Rarity = 'uncommon' | 'rare' | 'super-rare' | 'legendary' | 'common' | 'event' | 'token'
export type CardType = 'fighter' | 'trick' | 'environment'
export type CardRenderData = {
  className: ClassName
  name: string
  type: CardType
  tribes: string[]
  abilities: string
  set: string
  rarity: Rarity
  flavour: string
  cost: number | string
  strength: number | string
  health: number | string
  strengthImg: StrengthImage
  healthImg: HealthImage
  img: string
  imgWidth: number
  imgXOffset: number
  imgYOffset: number
  backgroundColour: string
  overrideShowStats?: boolean
  typeText?: string
  rarityText?: string
}

// For data summary
export type DeckGraphCollection = {
  heroes: {
    plants: Graph
    zombies: Graph
    all: Graph
  }
  classes: {
    plants: Graph
    zombies: Graph
    all: Graph
    cardUsage: Graph
  }
  rarity: Graph
  curve: Graph
  types: Graph
}

export type Graph = {
  type: 'doughnut' | 'bar'
  data: object & {
    labels: string[]
    datasets: {
      data: number[]
    }[]
  }
  options: object
}

export type CardAndUsage = {
  card: string
  usage: number
}
export type BestAndWorst = {
  best: CardAndUsage[]
  worst: CardAndUsage[]
}
export type BestAndWorstCollection = BestAndWorst & {
  classes: Record<string, BestAndWorst>
}

export type DataSummary = {
  completedDecks: number
  sparks: number
  plantDecks: number
  zombieDecks: number
  graphs: DeckGraphCollection
  bestWorst: BestAndWorstCollection
}
