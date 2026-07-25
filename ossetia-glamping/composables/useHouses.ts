export interface House {
  id: number
  slug: string
  name: string
  tagline: string
  price: number
  guests: number
  area: number
  view: string
  description: string
  features: string[]
  cover: string
  gallery: string[]
}

const houses: House[] = [
  {
    id: 1,
    slug: 'granit',
    name: 'Купол «Гранит»',
    tagline: 'Панорама ледника из-под одеяла',
    price: 24000,
    guests: 2,
    area: 42,
    view: 'Ледник и северная стена',
    description:
      'Геокупол с панорамным остеклением на две трети сферы. Кровать стоит так, что первое, что вы видите утром — ледник в розовом свете рассвета. Тёплый пол, дровяная печь и ванна с видом на хребет. Ужин привозим к куполу на электрокаре.',
    features: [
      'Панорамное остекление 270°',
      'Ванна у окна',
      'Дровяная печь',
      'Тёплый пол',
      'Завтрак включён',
      'Электрокар до ресторана',
    ],
    cover: 'https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?w=1600&q=85',
      'https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=1200&q=80',
      'https://images.unsplash.com/photo-1478827536114-da961b7f86d2?w=1200&q=80',
    ],
  },
  {
    id: 2,
    slug: 'morena',
    name: 'Шале «Морена»',
    tagline: 'Дерево, камень и своя терраса-обрыв',
    price: 32000,
    guests: 4,
    area: 68,
    view: 'Долина и облака внизу',
    description:
      'Шале из тёмного кедра на краю моренной гряды. Терраса нависает над долиной: облака проходят ниже уровня вашего кофе. Две спальни, гостиная с камином и панорамной стеной, отдельная сауна. Для тех, кто приезжает вдвоём, но живёт на широкую ногу.',
    features: [
      'Терраса над обрывом',
      'Сауна',
      'Камин',
      'Две спальни',
      'Кухня-остров',
      'Завтрак включён',
    ],
    cover: 'https://images.unsplash.com/photo-1518602164578-cd0074062767?w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1518602164578-cd0074062767?w=1600&q=85',
      'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1200&q=80',
      'https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=1200&q=80',
    ],
  },
  {
    id: 3,
    slug: 'sfera',
    name: 'Купол «Сфера»',
    tagline: 'Звёзды вместо потолка',
    price: 18000,
    guests: 2,
    area: 28,
    view: 'Звёздное небо и перевал',
    description:
      'Компактный купол с прозрачным зенитом над кроватью. Ночью — Млечный Путь без единого фонаря на десятки километров: высота 2400 — сертифицированная зона тёмного неба. Идеален для пар и для тех, кто приезжает за фотографиями, которые не требуют фильтров.',
    features: [
      'Прозрачный зенит над кроватью',
      'Зона тёмного неба',
      'Дровяная печь',
      'Душ с горной водой',
      'Завтрак включён',
      'Телескоп по запросу',
    ],
    cover: 'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=1600&q=85',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&q=80',
      'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1200&q=80',
    ],
  },
]

export function useHouses() {
  const getHouses = () => houses
  const getHouseBySlug = (slug: string) => houses.find((h) => h.slug === slug)
  return { getHouses, getHouseBySlug }
}
