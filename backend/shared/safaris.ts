export const safariCategories = ['Road safari', 'Air safari', 'Safari & beach', 'Beach stay'] as const

export type SafariCategory = (typeof safariCategories)[number]

export const safariStartingPoints = ['Mombasa & Diani', 'Nairobi'] as const

export type SafariStartingPoint = (typeof safariStartingPoints)[number]

export type SafariCard = {
  slug: string
  title: string
  days: string
  place: string
  image: string
  imageAlt: string
  category: SafariCategory
  price: string
  url: string
  featured?: boolean
  startingPoint?: SafariStartingPoint
}

export type DestinationCard = {
  name: string
  detail: string
  image: string
  imageAlt: string
  className: string
}

export type SafariItineraryItem = {
  day: number
  title: string
  description: string
  accommodation?: string
}

export type SafariPricingTier = {
  travelers: number
  pricePerPerson: number
  currency: string
}

export type SafariPricingOption = SafariPricingTier & {
  season?: string
  vehicle?: string
  accommodation?: string
}

export type SafariSeed = SafariCard & {
  summary?: string
  itinerary?: SafariItineraryItem[]
  pricingTiers?: SafariPricingTier[]
  pricingOptions?: SafariPricingOption[]
}

type SafariSeedSource = Omit<SafariSeed, 'slug'>

type SeasonalPriceGrid = {
  vehicle?: string
  accommodation?: string
  seasons?: string[]
  rates: Array<{ travelers: number; prices: number[] }>
}

const media = 'https://www.frenzyadventures.com/wp-content/uploads'

function buildPricingOptions(grids: SeasonalPriceGrid[]): SafariPricingOption[] {
  return grids.flatMap((grid) =>
    grid.rates.flatMap((rate) => {
      const baseOption = {
          travelers: rate.travelers,
          currency: 'USD',
          ...(grid.vehicle ? { vehicle: grid.vehicle } : {}),
          ...(grid.accommodation ? { accommodation: grid.accommodation } : {}),
      }

      if (!grid.seasons?.length) {
        const pricePerPerson = rate.prices[0]
        if (pricePerPerson === undefined) {
          throw new Error(`Missing price for a group of ${rate.travelers}.`)
        }
        return [{ ...baseOption, pricePerPerson }]
      }

      return grid.seasons.map((season, index) => {
        const pricePerPerson = rate.prices[index]
        if (pricePerPerson === undefined) {
          throw new Error(`Missing ${season} price for a group of ${rate.travelers}.`)
        }
        return { ...baseOption, pricePerPerson, season }
      })
    }),
  )
}

const safariSeeds: SafariSeedSource[] = [
  {
    title: 'Lion King Safari',
    days: '3 days',
    place: 'Tsavo East & Ngutuni Sanctuary',
    image: `${media}/2026/05/Big-Five-Safaris-3-650x450.webp`,
    imageAlt: 'Wildlife on safari in Kenya',
    category: 'Road safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $677 per person',
    url: 'https://www.frenzyadventures.com/tour/lion-king-safari-3-days/',
    featured: true,
    summary:
      'A three-day safari from Kenya’s coast to Tsavo East, combining game drives in Ngutuni Sanctuary and Tsavo East National Park with lodge stays and a night game drive.',
    pricingTiers: [
      { travelers: 1, pricePerPerson: 1350, currency: 'USD' },
      { travelers: 2, pricePerPerson: 946, currency: 'USD' },
      { travelers: 3, pricePerPerson: 811, currency: 'USD' },
      { travelers: 4, pricePerPerson: 744, currency: 'USD' },
      { travelers: 5, pricePerPerson: 704, currency: 'USD' },
      { travelers: 6, pricePerPerson: 677, currency: 'USD' },
    ],
    itinerary: [
      {
        day: 1,
        title: 'From the coast to Ngutuni Sanctuary',
        description:
          'Leave your beach hotel early for the 2.5–3 hour drive to Ngutuni Sanctuary. Arrive around 9:00 am for a morning game drive, then have lunch and check into Ngutuni Lodge, overlooking its waterhole. After a rest, head out around 3:30 pm for an afternoon drive among elephants, buffalo, giraffes, waterbucks, lions, and leopards. Return to the lodge before a 7:00 pm night game drive, dinner, and overnight stay.',
        accommodation: 'Ngutuni Lodge',
      },
      {
        day: 2,
        title: 'Explore Tsavo East National Park',
        description:
          'After breakfast, take a packed lunch into Tsavo East for a full day of game viewing. Look for red elephants, buffalo, giraffes, zebras, waterbucks, gazelles, and lions. Visit Lugard’s Falls, known for crocodiles and hippos, and stop for a picnic before continuing your afternoon drive. Return to the lodge for dinner and the night.',
        accommodation: 'Ngutuni Safari Lodge',
      },
      {
        day: 3,
        title: 'Sunrise game drive and return to the coast',
        description:
          'Set out for an early game drive from 6:30 to 8:30 am as the sun rises over Tsavo East. Return to the lodge for breakfast, check out, and travel back to your beach hotel.',
      },
    ],
  },
  {
    title: 'Tsavo East & Ngutuni Sanctuary',
    days: '2 days',
    place: 'Tsavo East & Ngutuni Sanctuary',
    image: `${media}/2026/05/ngutuni-sanctuary-kenya-main-650x450.jpg`,
    imageAlt: 'Elephants in Tsavo East National Park',
    category: 'Road safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $324 per person',
    url: 'https://www.frenzyadventures.com/tour/tsavo-east-national-park-ngutuni-sanctuary-for-2-days/',
    summary:
      'A two-day safari from the coast to Tsavo East, with morning and afternoon game drives, an overnight stay at Ngutuni Lodge, and time to explore the sanctuary.',
    pricingTiers: [
      { travelers: 1, pricePerPerson: 772, currency: 'USD' },
      { travelers: 2, pricePerPerson: 503, currency: 'USD' },
      { travelers: 3, pricePerPerson: 413, currency: 'USD' },
      { travelers: 4, pricePerPerson: 369, currency: 'USD' },
      { travelers: 5, pricePerPerson: 342, currency: 'USD' },
      { travelers: 6, pricePerPerson: 324, currency: 'USD' },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Coast to Tsavo East',
        description:
          'Depart your beach hotel around 6:30–7:00 am and travel inland as the scenery changes from coast to savannah. Arrive in Tsavo East around 9:00 am for a game drive through midday. Check in at Ngutuni Safari Lodge for lunch and a short rest, then head out for an afternoon drive in search of elephants, lions, giraffes, and other wildlife. Return at sunset for dinner and an overnight stay.',
        accommodation: 'Ngutuni Safari Lodge',
      },
      {
        day: 2,
        title: 'Morning game drive and return to the beach',
        description:
          'Start with an early game drive as the sun rises, then return to the lodge for breakfast. Enjoy one last drive through the sanctuary, have lunch, and check out. Travel back to your beach hotel, arriving in the late afternoon.',
      },
    ],
  },
  {
    title: 'Big Five Safari',
    days: '4 days',
    place: 'Tsavo East & Tsavo West',
    image: `${media}/2026/02/mother-elephant-650x450.webp`,
    imageAlt: 'An elephant and her calf in the wild',
    category: 'Road safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $1,234 per person',
    url: 'https://www.frenzyadventures.com/tour/big-five-safaris-for-4-days/',
    summary:
      'A four-day coast-to-savannah safari through Tsavo East and Tsavo West, with game drives at Ngutuni Sanctuary, the Rhino Sanctuary, and Mzima Springs.',
    pricingTiers: [
      { travelers: 1, pricePerPerson: 2157, currency: 'USD' },
      { travelers: 2, pricePerPerson: 1603, currency: 'USD' },
      { travelers: 3, pricePerPerson: 1418, currency: 'USD' },
      { travelers: 4, pricePerPerson: 1326, currency: 'USD' },
      { travelers: 5, pricePerPerson: 1271, currency: 'USD' },
      { travelers: 6, pricePerPerson: 1234, currency: 'USD' },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Coast to Ngutuni Sanctuary',
        description:
          'Travel from your coastal hotel to Ngutuni Sanctuary in Tsavo East, arriving around 9:30 am for a game drive before lunch. Check in at Ngutuni Safari Lodge, then head out again in the afternoon to look for lions, red elephants, buffalo, giraffes, and zebras around the sanctuary and its waterhole. Return to the lodge for dinner and the night.',
        accommodation: 'Ngutuni Safari Lodge',
      },
      {
        day: 2,
        title: 'Discover Tsavo West',
        description:
          'After breakfast, check out and travel to Tsavo West National Park, arriving around lunchtime. In the afternoon, visit the Rhino Sanctuary and explore the park’s varied landscapes and wildlife, including rhinos, giraffes, antelopes, zebras, and birds. Return to your lodge for dinner and overnight.',
      },
      {
        day: 3,
        title: 'Mzima Springs and the savannah',
        description:
          'After breakfast, visit Mzima Springs, a natural oasis known for hippos and crocodiles. Continue to Ashnil Lodge for lunch and check-in, then spend the afternoon on safari looking for dik-diks, Thomson’s gazelles, and waterbucks.',
        accommodation: 'Ashnil Lodge',
      },
      {
        day: 4,
        title: 'Morning drive and return to Mombasa',
        description:
          'Enjoy an early morning game drive from 6:30 to 8:30 am, have breakfast, then check out and begin the return journey to Mombasa.',
      },
    ],
  },
  {
    title: 'Beach to Savannah',
    days: '8 days',
    place: 'Coast, Tsavo, Amboseli & Maasai Mara',
    image: `${media}/2026/05/Great-Kenya-Safari-Beach-to-Savannah-650x450.webp`,
    imageAlt: 'A Kenya safari combining coast and savannah',
    category: 'Safari & beach',
    startingPoint: 'Mombasa & Diani',
    price: 'From $3,298 per person',
    url: 'https://www.frenzyadventures.com/tour/great-kenya-safari-beach-to-savannah-for-8-days/',
    summary:
      'An eight-day journey from the coast through Tsavo East, Amboseli, Lake Naivasha, Maasai Mara, and Lake Nakuru, ending in Nairobi.',
    pricingTiers: [
      { travelers: 1, pricePerPerson: 6119, currency: 'USD' },
      { travelers: 2, pricePerPerson: 4427, currency: 'USD' },
      { travelers: 3, pricePerPerson: 3862, currency: 'USD' },
      { travelers: 4, pricePerPerson: 3580, currency: 'USD' },
      { travelers: 5, pricePerPerson: 3411, currency: 'USD' },
      { travelers: 6, pricePerPerson: 3298, currency: 'USD' },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Coast to Tsavo East',
        description:
          'Leave the coast early and drive to Tsavo East, arriving around 9:00 am for a game drive. Check in at Ngutuni Lodge for lunch and a rest, then head out for an afternoon drive among elephants, buffalo, giraffes, waterbucks, lions, and leopards. Return for a night game drive, dinner, and overnight.',
        accommodation: 'Ngutuni Lodge',
      },
      {
        day: 2,
        title: 'Journey to Amboseli',
        description:
          'After breakfast, travel to Amboseli and check in around lunchtime. Set out for an afternoon game drive beneath views of Mount Kilimanjaro, with chances to see elephants, warthogs, leopards, zebras, and giraffes. Return for dinner and the night.',
        accommodation: 'Kilima Safari Camp',
      },
      {
        day: 3,
        title: 'A full day in Amboseli',
        description:
          'Start with an early game drive as Amboseli wakes, exploring the park for elephants, lions, cheetahs, antelopes, giraffes, zebras, and wildebeest. Enjoy a picnic lunch in the park, continue wildlife viewing through the afternoon, then return to camp for dinner and overnight.',
        accommodation: 'Kilima Safari Camp',
      },
      {
        day: 4,
        title: 'Lake Naivasha and Crescent Island',
        description:
          'After breakfast, travel to Naivasha and check in around lunchtime. Take a boat ride on Lake Naivasha to look for hippos and birdlife, then visit Crescent Island Game Sanctuary for a close-up wildlife walk. Return to the lodge for dinner and overnight.',
        accommodation: 'Naivasha Sopa Lodge',
      },
      {
        day: 5,
        title: 'Into the Maasai Mara',
        description:
          'Travel to the Maasai Mara, arriving in time for lunch and check-in. Head out on your first game drive across the plains, looking for predators such as lions, cheetahs, and hyenas, as well as elephants, giraffes, and zebras. Return for dinner and overnight.',
        accommodation: 'Mara Fig Tree Camp',
      },
      {
        day: 6,
        title: 'Full-day Maasai Mara safari',
        description:
          'Spend the day exploring the Mara on morning and afternoon game drives, with time for breakfast and lunch at camp or in the park. Search for the Big Five and other wildlife across the plains, then enjoy a sunset sundowner before returning to camp for dinner.',
        accommodation: 'Mara Fig Tree Camp',
      },
      {
        day: 7,
        title: 'Maasai Mara to Lake Nakuru',
        description:
          'Travel from the Mara to Lake Nakuru Sopa Lodge. After lunch and check-in, take an afternoon game drive in Lake Nakuru National Park, known for flamingos, rhinos, lions, giraffes, and scenic lake views. Return to the lodge for dinner and overnight.',
        accommodation: 'Lake Nakuru Sopa Lodge',
      },
      {
        day: 8,
        title: 'Morning safari and onward to Nairobi',
        description:
          'Enjoy an early morning game drive before breakfast. Check out and travel to Nairobi, with lunch along the way, arriving in the afternoon for drop-off at your hotel or the airport.',
      },
    ],
  },
  {
    title: 'Jambo Kenya Safari',
    days: '5 days',
    place: 'Tsavo, Amboseli & Ziwani',
    image: `${media}/2026/05/Jambo-Kenya-Safari-Ultimate-Wildlife-Safari-Adventure-650x450.webp`,
    imageAlt: 'A safari vehicle out exploring Kenya',
    category: 'Road safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $1,496 per person',
    url: 'https://www.frenzyadventures.com/tour/jambo-kenya-safari-5-days-ultimate-wildlife-safari-adventure/',
    summary:
      'A five-day safari through Tsavo East, Tsavo West, Amboseli, and Voyager Ziwani, finishing with a return to the beach.',
    pricingTiers: [
      { travelers: 1, pricePerPerson: 2650, currency: 'USD' },
      { travelers: 2, pricePerPerson: 1958, currency: 'USD' },
      { travelers: 3, pricePerPerson: 1727, currency: 'USD' },
      { travelers: 4, pricePerPerson: 1611, currency: 'USD' },
      { travelers: 5, pricePerPerson: 1542, currency: 'USD' },
      { travelers: 6, pricePerPerson: 1496, currency: 'USD' },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Explore Tsavo East',
        description:
          'Depart your hotel or the airport at 6:00 am for Tsavo East and Ngutuni Sanctuary. Look for the Big Five, zebras, giraffes, antelopes, and birds on your game drives. Check in at the lodge for lunch, take a short rest, then head out again in the afternoon before dinner and overnight.',
        accommodation: 'Ngutuni Safari Lodge',
      },
      {
        day: 2,
        title: 'Tsavo East to Tsavo West',
        description:
          'After breakfast, travel toward Tsavo West on a scenic route with a game drive along the way. Check in at Ngulia Safari Lodge for lunch, then visit the Rhino Sanctuary in the afternoon. Return to the lodge for dinner and overnight.',
        accommodation: 'Ngulia Safari Lodge',
      },
      {
        day: 3,
        title: 'Mzima Springs and Amboseli',
        description:
          'After breakfast, check out and game-drive through Tsavo West, stopping at Mzima Springs. Continue to Amboseli and Kilima Camp for lunch and check-in. Take an afternoon game drive with views of Mount Kilimanjaro and opportunities to see elephants, lions, buffalo, leopards, hyenas, cheetahs, and birdlife. Dinner and overnight at camp.',
        accommodation: 'Amboseli Kilima Camp',
      },
      {
        day: 4,
        title: 'Guided nature walk at Voyager Ziwani',
        description:
          'Travel from Amboseli to Voyager Ziwani, arriving around lunchtime. After check-in, join a guided nature walk with a park ranger and look for wildlife such as hippos and crocodiles around the water. Return to the lodge for dinner and overnight.',
        accommodation: 'Voyager Ziwani',
      },
      {
        day: 5,
        title: 'Return to the beach',
        description:
          'After breakfast, check out and begin the scenic drive back to your beach hotel. Arrive in time to relax by the coast and bring your safari to a close.',
      },
    ],
  },
  {
    title: 'Theatre of the Wild',
    days: '3 days',
    place: 'Taita Hills & Tsavo East',
    image: `${media}/2026/06/Tsavo-Elephant2-650x450.webp`,
    imageAlt: 'Elephants roaming across Tsavo',
    category: 'Road safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $833 per person',
    url: 'https://www.frenzyadventures.com/tour/theatre-of-the-wild-3-days-safari-salt-lick-satao/',
    summary:
      'A three-day safari combining Taita Hills Wildlife Sanctuary and Tsavo East, with overnight stays at Salt Lick Lodge and Satao Camp.',
    pricingTiers: [
      { travelers: 1, pricePerPerson: 1250, currency: 'USD' },
      { travelers: 2, pricePerPerson: 1000, currency: 'USD' },
      { travelers: 3, pricePerPerson: 917, currency: 'USD' },
      { travelers: 4, pricePerPerson: 875, currency: 'USD' },
      { travelers: 5, pricePerPerson: 850, currency: 'USD' },
      { travelers: 6, pricePerPerson: 833, currency: 'USD' },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Taita Hills Wildlife Sanctuary',
        description:
          'Depart at 6:00 am for Taita Hills and arrive at Salt Lick Lodge in time for lunch. Spend the afternoon on a game drive in the sanctuary, looking for elephants, buffalo, leopards, lions, cheetahs, giraffes, zebras, antelopes, and birdlife. Visit the lodge’s underground tunnel and viewing bunker beside the waterhole before dinner and overnight.',
        accommodation: 'Salt Lick Lodge',
      },
      {
        day: 2,
        title: 'From Taita Hills to Tsavo East',
        description:
          'Begin with an early morning game drive, then return to the lodge for breakfast and check out. Continue by game drive toward Tsavo East, arriving at Satao Camp for lunch. Head out again in the afternoon to explore the park and look for its diverse wildlife. Dinner and overnight at camp.',
        accommodation: 'Satao Camp',
      },
      {
        day: 3,
        title: 'Morning game drive and return',
        description:
          'Set out early to look for lions, cheetahs, hyenas, and leopards. Return to the lodge for breakfast, check out, and enjoy a final game drive on the way out of the park.',
      },
    ],
  },
  {
    title: 'Swahili Beach Resort',
    days: '9 days',
    place: 'Diani',
    image: `${media}/2025/12/swahili-beach-resort.webp`,
    imageAlt: 'Swahili Beach Resort on the Kenya coast',
    category: 'Beach stay',
    price: 'From $3,189 per person',
    url: 'https://www.frenzyadventures.com/tour/swahili-beach-resort/',
    summary:
      'A nine-day Kenya escape combining Maasai Mara and Amboseli safaris, a Tsavo East game drive, and time to unwind at Swahili Beach Resort in Diani.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [4071, 4121, 4191] },
          { travelers: 4, prices: [3360, 3410, 3480] },
          { travelers: 6, prices: [3189, 3239, 3309] },
        ],
      },
      {
        vehicle: 'Land Cruiser 4x4',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [4171, 4221, 4291] },
          { travelers: 4, prices: [3510, 3560, 3630] },
          { travelers: 6, prices: [3289, 3339, 3409] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Nairobi to the Maasai Mara',
        description:
          'Meet at Nairobi Airport and travel through the Great Rift Valley and Narok to the Maasai Mara. Arrive in time for lunch at Mara Serena Lodge, then take an afternoon game drive in search of the Big Five and wildlife along the Mara River.',
        accommodation: 'Mara Serena Lodge',
      },
      {
        day: 2,
        title: 'Full day in the Maasai Mara',
        description:
          'Explore the Mara on a full-day game drive across its plains, returning to the lodge for lunch. An optional Maasai cultural village visit is available at extra cost.',
        accommodation: 'Mara Serena Lodge',
      },
      {
        day: 3,
        title: 'Maasai Mara to Amboseli',
        description:
          'After an early breakfast, drive back toward Nairobi for lunch, then continue to Amboseli. Arrive late in the day and enjoy a game drive en route before dinner.',
        accommodation: 'Amboseli Serena Lodge',
      },
      {
        day: 4,
        title: 'Explore Amboseli',
        description:
          'Enjoy morning and afternoon game drives in Amboseli, with opportunities to see elephants, lions, buffalo, leopards, cheetahs, and birdlife beneath Mount Kilimanjaro.',
        accommodation: 'Amboseli Serena Lodge',
      },
      {
        day: 5,
        title: 'Amboseli to Tsavo East',
        description:
          'Take an early drive for views of Kilimanjaro, then travel to Tsavo East. Stop for lunch at Ashnil Aruba Lodge and explore the park on an afternoon game drive.',
        accommodation: 'Ashnil Aruba Lodge',
      },
      {
        day: 6,
        title: 'Tsavo East to Diani',
        description:
          'After breakfast, leave for Mombasa with a final game drive on the way. Check in at Swahili Beach Resort and enjoy a relaxed afternoon.',
        accommodation: 'Swahili Beach Resort',
      },
      {
        day: 7,
        title: 'A day by the ocean',
        description:
          'Enjoy a leisure day at the beach on a full-board basis. Optional activities include a bush tour or snorkeling.',
        accommodation: 'Swahili Beach Resort',
      },
      {
        day: 8,
        title: 'Relax at the coast',
        description:
          'Spend another day at leisure, with optional water sports or cultural tours.',
        accommodation: 'Swahili Beach Resort',
      },
      {
        day: 9,
        title: 'Departure from Mombasa',
        description:
          'Transfer to Mombasa Airport for your onward flight.',
      },
    ],
  },
  {
    title: 'Pinewood Beach Resort',
    days: '8 days',
    place: 'Diani',
    image: `${media}/2025/12/pinewood-resort-650x450.webp`,
    imageAlt: 'Pinewood Beach Resort on the Kenya coast',
    category: 'Beach stay',
    price: 'From $2,464 per person',
    url: 'https://www.frenzyadventures.com/tour/pinewood-beach-resort/',
    summary:
      'An eight-day Diani beach stay with a three-day loop through Tsavo East, Amboseli, and Tsavo West, plus time to relax at Pinewood Beach Resort.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [2646, 3108, 3308] },
          { travelers: 4, prices: [2564, 2764, 2964] },
          { travelers: 6, prices: [2464, 2664, 2864] },
        ],
      },
      {
        vehicle: 'Land Cruiser 4x4',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [3054, 3254, 3454] },
          { travelers: 4, prices: [2760, 2960, 3160] },
          { travelers: 6, prices: [2645, 2845, 3045] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Diani',
        description:
          'Arrive at Moi International Airport in Mombasa and transfer to Pinewood Beach Resort. Check in and enjoy the remainder of the day at leisure.',
        accommodation: 'Pinewood Beach Resort',
      },
      {
        day: 2,
        title: 'A day at the resort',
        description:
          'Relax at the resort. Optional activities include snorkeling at Wasini Island and bush excursions.',
        accommodation: 'Pinewood Beach Resort',
      },
      {
        day: 3,
        title: 'Safari in Tsavo East',
        description:
          'Set out early for Tsavo East and drive through Bachuma Gate. Enjoy a game drive before lunch and check-in at Ngutuni Safari Lodge, then head out again in the afternoon to look for wildlife and birds.',
        accommodation: 'Ngutuni Safari Lodge',
      },
      {
        day: 4,
        title: 'Tsavo East to Amboseli',
        description:
          'Travel to Amboseli with game viewing along the way. After lunch and check-in, take an afternoon drive for elephants and views of Mount Kilimanjaro.',
        accommodation: 'Sentrim Safari Lodge',
      },
      {
        day: 5,
        title: 'Through Tsavo West',
        description:
          'After an early game drive and breakfast, travel to Tsavo West. Visit Shetani Lava Flow and Mzima Springs, where hippos and crocodiles can be seen, then check in and enjoy an afternoon game drive.',
        accommodation: 'Ngulia Safari Lodge',
      },
      {
        day: 6,
        title: 'Return to Mombasa',
        description:
          'Have an early breakfast and take a game drive on the way out. Stop for lunch at Ngutuni Lodge, then continue to your hotel in Mombasa.',
      },
      {
        day: 7,
        title: 'Leisure at Pinewood',
        description:
          'Enjoy a free day to relax and make use of the resort amenities.',
        accommodation: 'Pinewood Beach Resort',
      },
      {
        day: 8,
        title: 'Departure',
        description:
          'Spend the morning at leisure before your transfer to Moi International Airport.',
      },
    ],
  },
  {
    title: 'Papillon Beach Safari',
    days: '8 days',
    place: 'Diani',
    image: `${media}/2025/12/Papillon-lagoon-reef-650x383.webp`,
    imageAlt: 'A turquoise lagoon along Kenya’s coast',
    category: 'Safari & beach',
    price: 'From $2,245 per person',
    url: 'https://www.frenzyadventures.com/tour/papillon-beach-safari/',
    summary:
      'An eight-day all-inclusive coastal escape at Papillon Lagoon Reef with a two-day wildlife safari to Ngutuni Sanctuary and Taita Hills.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [2646, 2908, 3108] },
          { travelers: 4, prices: [2364, 2564, 2764] },
          { travelers: 6, prices: [2264, 2464, 2664] },
        ],
      },
      {
        vehicle: 'Land Cruiser 4x4',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [2854, 3054, 3254] },
          { travelers: 4, prices: [2360, 2560, 2760] },
          { travelers: 6, prices: [2245, 2445, 2645] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Arrive at Papillon Lagoon Reef',
        description:
          'Transfer from Moi International Airport to Papillon Lagoon Reef, check in, and enjoy the remainder of the day at leisure on an all-inclusive basis.',
        accommodation: 'Papillon Lagoon Reef',
      },
      {
        day: 2,
        title: 'Coastal relaxation',
        description:
          'Enjoy the resort and its all-inclusive amenities. Optional activities include a Wasini Island snorkeling trip or a bush tour.',
        accommodation: 'Papillon Lagoon Reef',
      },
      {
        day: 3,
        title: 'Ngutuni Sanctuary',
        description:
          'Leave early for Ngutuni Sanctuary, enjoying game viewing on the way to Ngutuni Safari Lodge. After lunch and a rest, take an afternoon drive in search of the Big Five, zebras, giraffes, and other wildlife.',
        accommodation: 'Ngutuni Safari Lodge',
      },
      {
        day: 4,
        title: 'Taita Hills and Salt Lick',
        description:
          'After breakfast, travel to Taita Hills Sanctuary and game-drive en route to Salt Lick Lodge. Explore the sanctuary, home to abundant mammals and birdlife, then relax as wildlife gathers around the lodge waterholes.',
        accommodation: 'Taita Salt Lick Lodge',
      },
      {
        day: 5,
        title: 'Return to the coast',
        description:
          'Take an early game drive, return to the lodge for breakfast, then check out and drive back to Mombasa with game viewing on the way. Drop-off is at your hotel or the airport.',
      },
      {
        day: 6,
        title: 'Leisure at the resort',
        description:
          'Enjoy a free day at the resort.',
        accommodation: 'Papillon Lagoon Reef',
      },
      {
        day: 7,
        title: 'A final day by the sea',
        description:
          'Relax at the resort, with optional snorkeling or a bush tour.',
        accommodation: 'Papillon Lagoon Reef',
      },
      {
        day: 8,
        title: 'Departure',
        description:
          'Enjoy a relaxed morning before your transfer to Moi International Airport.',
      },
    ],
  },
  {
    title: 'Mombasa, Tsavo West & Amboseli',
    days: '7 days',
    place: 'Mombasa & parks',
    image: `${media}/2025/11/DIANI-NGUTUNI-SANTUARY-650x450.webp`,
    imageAlt: 'A Kenya safari from the coast to the parks',
    category: 'Road safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $1,673 per person',
    url: 'https://www.frenzyadventures.com/tour/7-days-frenzy-safari-mombasa-tsavo-west-amboseli-mombasa/',
    summary:
      'The source page is titled as a seven-day safari but lists nine itinerary days. The itinerary combines Maasai Mara, Amboseli, Tsavo East, and a Swahili Beach Resort stay; confirm the duration and route before booking. Land Cruiser use is listed as an extra $60 per day per group.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        accommodation: 'High level lodges / luxury camps',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [2794, 3064, 3334] },
          { travelers: 4, prices: [2131, 2401, 2671] },
          { travelers: 6, prices: [1913, 2183, 2453] },
        ],
      },
      {
        vehicle: 'Safari Van',
        accommodation: 'Standard lodges / luxury camps',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [2674, 2944, 3214] },
          { travelers: 4, prices: [2011, 2281, 2551] },
          { travelers: 6, prices: [1793, 2063, 2333] },
        ],
      },
      {
        vehicle: 'Safari Van',
        accommodation: 'Economy lodges / luxury camps',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [2554, 2824, 3094] },
          { travelers: 4, prices: [1891, 2161, 2431] },
          { travelers: 6, prices: [1673, 1943, 2213] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Nairobi to the Maasai Mara',
        description:
          'Travel from Nairobi through the Great Rift Valley and Narok to Mara Serena Lodge. After lunch, take an afternoon game drive along the plains and Mara River.',
        accommodation: 'Mara Serena Lodge',
      },
      {
        day: 2,
        title: 'Full day in the Maasai Mara',
        description:
          'Explore the Mara on a full-day game drive, returning to the lodge for lunch. An optional Maasai village visit is available at extra cost.',
        accommodation: 'Mara Serena Lodge',
      },
      {
        day: 3,
        title: 'Maasai Mara to Amboseli',
        description:
          'After breakfast, drive to Nairobi for lunch and continue to Amboseli, arriving late in the day with game viewing en route.',
        accommodation: 'Amboseli Serena Lodge',
      },
      {
        day: 4,
        title: 'Amboseli game drives',
        description:
          'Spend the day on morning and afternoon drives in Amboseli, looking for elephants, big cats, buffalo, and birdlife beneath Mount Kilimanjaro.',
        accommodation: 'Amboseli Serena Lodge',
      },
      {
        day: 5,
        title: 'Amboseli to Tsavo East',
        description:
          'Take an early game drive, then travel to Tsavo East. Have lunch at Ashnil Aruba Lodge and explore the park on an afternoon drive.',
        accommodation: 'Ashnil Aruba Lodge',
      },
      {
        day: 6,
        title: 'Tsavo East to the coast',
        description:
          'After breakfast, leave for Mombasa with a final game drive en route. Check in at Swahili Beach Resort.',
        accommodation: 'Swahili Beach Resort',
      },
      {
        day: 7,
        title: 'Beach day',
        description:
          'Relax at the beach, with optional activities such as a bush tour or snorkeling.',
        accommodation: 'Swahili Beach Resort',
      },
      {
        day: 8,
        title: 'Leisure at the coast',
        description:
          'Enjoy a further day at leisure, with optional water sports or cultural tours.',
        accommodation: 'Swahili Beach Resort',
      },
      {
        day: 9,
        title: 'Departure from Mombasa',
        description:
          'Transfer to Mombasa Airport for your onward flight.',
      },
    ],
  },
  {
    title: 'Ngutuni, Taita Hills & Amboseli',
    days: '6 days',
    place: 'Southern Kenya',
    image: `${media}/2025/11/Ngutuni-Sanctuary-4-650x450.webp`,
    imageAlt: 'Wildlife in Ngutuni Sanctuary',
    category: 'Road safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $1,251 per person',
    url: 'https://www.frenzyadventures.com/tour/6-days-ngutuni-sanctuary-taita-salt-lick-amboseli-tsavo-west-tsavo-east/',
    summary:
      'A six-day coast-to-coast safari linking Ngutuni Sanctuary, Taita Hills, Amboseli, Tsavo West, and Tsavo East, with a different landscape and wildlife experience each day.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1864, 2064, 2264] },
          { travelers: 4, prices: [1405, 1605, 1805] },
          { travelers: 6, prices: [1251, 1451, 1651] },
        ],
      },
      {
        vehicle: 'Land Cruiser',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'Mid Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [2164, 2364, 2564] },
          { travelers: 4, prices: [1555, 1755, 1955] },
          { travelers: 6, prices: [1351, 1551, 1751] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Ngutuni Sanctuary',
        description:
          'Travel from the coast to Ngutuni Sanctuary, enjoying a game drive en route to Ngutuni Safari Lodge. After lunch and a rest, explore the sanctuary in the afternoon in search of elephants, lions, buffalo, giraffes, and other wildlife.',
        accommodation: 'Ngutuni Safari Lodge',
      },
      {
        day: 2,
        title: 'Taita Hills Wildlife Sanctuary',
        description:
          'After breakfast, travel to Taita Hills Sanctuary and game-drive en route to Sarova Salt Lick Lodge. Explore the sanctuary, known for its mammals and birdlife, then relax at the lodge beside the wildlife waterholes.',
        accommodation: 'Sarova Salt Lick Game Lodge',
      },
      {
        day: 3,
        title: 'Amboseli National Park',
        description:
          'Drive to Amboseli with game viewing on the way. After lunch at the lodge, take an afternoon game drive for elephants, big cats, and birdlife.',
        accommodation: 'Ol Tukai Lodge',
      },
      {
        day: 4,
        title: 'Amboseli to Tsavo West',
        description:
          'Take an early drive for views of Mount Kilimanjaro, return for breakfast, then travel to Tsavo West. Visit Mzima Springs and look for hippos, crocodiles, elephants, rhinos, and other wildlife before an afternoon game drive.',
        accommodation: 'Kilaguni Serena Safari Lodge',
      },
      {
        day: 5,
        title: 'Tsavo West to Tsavo East',
        description:
          'After an early game drive and breakfast, travel to Tsavo East with game viewing en route to Ashnil Aruba Lodge. Explore the park’s red-elephant country, Lugard’s Falls, Aruba Dam, and its abundant birdlife.',
        accommodation: 'Ashnil Aruba Lodge',
      },
      {
        day: 6,
        title: 'Return to the coast',
        description:
          'Enjoy an early morning game drive, return to camp for breakfast, then check out and game-drive out of the park on the way to Mombasa. Drop-off is at your hotel or the airport.',
      },
    ],
  },
  {
    title: 'Tsavo East Express Safari',
    days: '1 day',
    place: 'Tsavo East',
    image: `${media}/2025/11/elephant-heard-grazing-edition-650x450.webp`,
    imageAlt: 'An elephant herd grazing in Tsavo East',
    category: 'Road safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $170 per person',
    url: 'https://www.frenzyadventures.com/tour/1-day-tsavo-east-express-safari/',
    summary:
      'A full-day trip from the coast to Tsavo East, with morning and afternoon game drives, lunch at Ashnil Aruba Lodge, and a return to your beach hotel in the evening.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        rates: [
          { travelers: 2, prices: [230] },
          { travelers: 4, prices: [200] },
          { travelers: 6, prices: [170] },
        ],
      },
      {
        vehicle: 'Land Cruiser',
        rates: [
          { travelers: 2, prices: [305] },
          { travelers: 4, prices: [238] },
          { travelers: 6, prices: [195] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Tsavo East day safari',
        description:
          'Depart at 5:00 am and reach Tsavo East around 9:00 am for a morning game drive until 1:00 pm. Stop for lunch at Ashnil Aruba Lodge, then enjoy an afternoon drive until about 3:00 pm before returning to your beach hotel, arriving in the evening.',
      },
    ],
  },
  {
    title: 'Salt Lick Lodge & Satao Camp',
    days: '3 days',
    place: 'Tsavo',
    image: `${media}/2025/11/Sarova-Salt-Lick-Game-Lodge-Waterhole-scaled-1-650x450.webp`,
    imageAlt: 'A waterhole at Salt Lick Game Lodge',
    category: 'Road safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $695 per person',
    url: 'https://www.frenzyadventures.com/tour/3-days-salt-lick-lodge-satao-camp/',
    summary:
      'A three-day safari combining Taita Hills Wildlife Sanctuary and Tsavo East, with an overnight at the wildlife-viewing hideaway of Salt Lick Lodge and a stay at Satao Camp.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [974, 991, 1049] },
          { travelers: 4, prices: [765, 790, 840] },
          { travelers: 6, prices: [695, 720, 770] },
        ],
      },
      {
        vehicle: 'Land Cruiser 4x4',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1199, 1216, 1274] },
          { travelers: 4, prices: [878, 903, 953] },
          { travelers: 6, prices: [770, 795, 845] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Taita Hills and Salt Lick Lodge',
        description:
          'Depart at 6:00 am for Taita Hills and arrive at the lodge for lunch. Explore the sanctuary on an afternoon game drive, then visit Salt Lick’s underground tunnel and viewing bunker beside the waterhole before dinner.',
        accommodation: 'Salt Lick Lodge',
      },
      {
        day: 2,
        title: 'Taita Hills to Tsavo East',
        description:
          'Take an early game drive and breakfast, then leave Taita Hills with wildlife viewing en route to Tsavo East. Arrive at Satao Camp for lunch and head out on an afternoon game drive among elephants, buffalo, zebras, antelopes, and other wildlife.',
        accommodation: 'Satao Camp',
      },
      {
        day: 3,
        title: 'Morning drive and return',
        description:
          'Set out early to look for lions, cheetahs, hyenas, and leopards. Return to camp for breakfast, check out, and take a final game drive on the way out of the park.',
      },
    ],
  },
  {
    title: 'Tsavo East, Amboseli & Tsavo West',
    days: '4 days',
    place: 'Southern Kenya',
    image: `${media}/2025/12/leopard-650x450.jpg`,
    imageAlt: 'A leopard resting in the wild',
    category: 'Road safari',
    price: 'From $910 per person',
    url: 'https://www.frenzyadventures.com/tour/4-days-tsavo-east-amboseli-tsavo-west-national-park/',
    summary:
      'A four-day southern Kenya circuit through Tsavo East, Amboseli, and Tsavo West, featuring big-game drives, Mount Kilimanjaro views, and Mzima Springs.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1354, 1554, 1754] },
          { travelers: 4, prices: [1010, 1210, 1410] },
          { travelers: 6, prices: [910, 1110, 1310] },
        ],
      },
      {
        vehicle: 'Land Cruiser 4x4',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1554, 1754, 1954] },
          { travelers: 4, prices: [1060, 1260, 1460] },
          { travelers: 6, prices: [945, 1145, 1345] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Tsavo East National Park',
        description:
          'Leave around 7:00 am for Tsavo East and arrive at about 11:00 am for a game drive. Check in at Ashnil Aruba Lodge for lunch and a short rest, then head out again in the late afternoon before dinner.',
        accommodation: 'Ashnil Aruba Lodge',
      },
      {
        day: 2,
        title: 'Tsavo East to Amboseli',
        description:
          'Take an early game drive, then travel to Amboseli with wildlife viewing en route. Check in at Oltukai Lodge for lunch and enjoy an afternoon drive among elephants, with views of Mount Kilimanjaro when weather permits.',
        accommodation: 'Oltukai Lodge',
      },
      {
        day: 3,
        title: 'Amboseli to Tsavo West',
        description:
          'After an early drive and breakfast, travel to Tsavo West. Visit Shetani Lava Flow and Mzima Springs, then check in at Kilaguni Serena Lodge and enjoy an afternoon game drive.',
        accommodation: 'Kilaguni Serena Lodge',
      },
      {
        day: 4,
        title: 'Mzima Springs and return to Mombasa',
        description:
          'Take an early game drive, have breakfast, and check out. Visit Mzima Springs, stop for lunch at Lion Hill Lodge, and continue to your hotel in Mombasa.',
      },
    ],
  },
  {
    title: 'Tsavo East, Tsavo West & Amboseli',
    days: '5 days',
    place: 'Southern Kenya',
    image: `${media}/2025/12/zebras-650x450.jpg`,
    imageAlt: 'Zebras on the open plains',
    category: 'Road safari',
    price: 'From $972 per person',
    url: 'https://www.frenzyadventures.com/tour/5-days-tsavo-east-tsavo-west-and-amboseli-safari/',
    summary:
      'A five-day round trip through Tsavo East, Amboseli, and Tsavo West, with two nights in Amboseli and time to see Mount Kilimanjaro, Shetani Lava Flow, and Mzima Springs.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1462, 1662, 1862] },
          { travelers: 4, prices: [1095, 1295, 1495] },
          { travelers: 6, prices: [972, 1172, 1372] },
        ],
      },
      {
        vehicle: 'Land Cruiser',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'Mid Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1712, 1912, 2112] },
          { travelers: 4, prices: [1220, 1420, 1620] },
          { travelers: 6, prices: [1057, 1257, 1457] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Tsavo East National Park',
        description:
          'Depart around 7:00 am and arrive in Tsavo East around 11:00 am for a game drive. Check in at Ashnil Aruba Lodge for lunch and a short rest, then take an afternoon drive before dinner.',
        accommodation: 'Ashnil Aruba Lodge',
      },
      {
        day: 2,
        title: 'Journey to Amboseli',
        description:
          'Take an early morning game drive and breakfast, then travel to Amboseli. Check in at Sentrim Camp around lunchtime and explore the park on an afternoon drive.',
        accommodation: 'Amboseli Sentrim Camp',
      },
      {
        day: 3,
        title: 'A full day in Amboseli',
        description:
          'Enjoy morning, mid-morning, and afternoon game drives in Amboseli, with a break for meals at camp. Look for elephants, lions, cheetahs, giraffes, zebras, and the park’s rich birdlife.',
        accommodation: 'Amboseli Sentrim Camp',
      },
      {
        day: 4,
        title: 'Amboseli to Tsavo West',
        description:
          'After an early game drive and breakfast, travel to Tsavo West. Check in at Kilaguni Serena Safari Lodge for lunch, rest, and an afternoon game drive.',
        accommodation: 'Kilaguni Serena Safari Lodge',
      },
      {
        day: 5,
        title: 'Mzima Springs and return to the coast',
        description:
          'Take an early game drive and breakfast, then visit Mzima Springs to see its clear waters and look for hippos and crocodiles. Enjoy a packed lunch before leaving the park and returning to Mombasa, Diani, or Malindi.',
      },
    ],
  },
  {
    title: 'Tsavo East & Ngutuni',
    days: '3 days',
    place: 'Tsavo',
    image: `${media}/2025/11/Ngutuni-Wildlife-Sanctuary-650x450.webp`,
    imageAlt: 'Wildlife at Ngutuni Sanctuary',
    category: 'Road safari',
    price: 'From $567 per person',
    url: 'https://www.frenzyadventures.com/tour/3-days-tsavo-east-and-ngutuni/',
    summary:
      'A three-day safari from Mombasa combining game drives in Ngutuni Sanctuary and Tsavo East, including Lugard’s Falls and an overnight base at Ngutuni Lodge.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [974, 991, 1049] },
          { travelers: 4, prices: [765, 790, 840] },
          { travelers: 6, prices: [695, 720, 770] },
        ],
      },
      {
        vehicle: 'Safari Van',
        accommodation: 'Standard level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [833, 863, 893] },
          { travelers: 4, prices: [624, 654, 684] },
          { travelers: 6, prices: [567, 597, 627] },
        ],
      },
      {
        vehicle: 'Safari Van',
        accommodation: 'Mid level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [794, 824, 854] },
          { travelers: 4, prices: [585, 615, 645] },
          { travelers: 6, prices: [675, 705, 575] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Ngutuni Wildlife Sanctuary',
        description:
          'Depart Mombasa at 6:00 am and reach Ngutuni around 10:30 am. Take a sanctuary game drive before lunch, then explore again in the afternoon around the waterhole and surrounding wildlife areas.',
        accommodation: 'Ngutuni Lodge',
      },
      {
        day: 2,
        title: 'Full-day Tsavo East safari',
        description:
          'After breakfast, take a full-day game drive through Tsavo East with picnic lunch. Visit Lugard’s Falls along the Galana River and explore the Voi circuit and Kanderi Swamp before returning to the lodge.',
        accommodation: 'Ngutuni Lodge',
      },
      {
        day: 3,
        title: 'Morning drive and return to Mombasa',
        description:
          'Enjoy an early game drive from 6:30 to 8:30 am, return for breakfast, and check out. Travel back to Mombasa with game viewing on the way out of the park.',
      },
    ],
  },
  {
    title: 'Mombasa to Maasai Mara by Air',
    days: '3 days',
    place: 'Maasai Mara',
    image: `${media}/2025/12/leopard-650x450.jpg`,
    imageAlt: 'A leopard in the Maasai Mara',
    category: 'Air safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $920 per person',
    url: 'https://www.frenzyadventures.com/tour/3-days-mombasa-masai-mara-by-air/',
    summary:
      'A three-day fly-in safari from Mombasa to the Maasai Mara, with afternoon and full-day game drives and accommodation options across three lodge categories.',
    pricingOptions: buildPricingOptions([
      {
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1090, 1150, 1460] },
          { travelers: 4, prices: [980, 1040, 1360] },
          { travelers: 6, prices: [950, 1010, 1320] },
        ],
      },
      {
        accommodation: 'Standard level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1080, 1110, 1350] },
          { travelers: 4, prices: [970, 1090, 1250] },
          { travelers: 6, prices: [930, 960, 1210] },
        ],
      },
      {
        accommodation: 'Mid level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1070, 1090, 1220] },
          { travelers: 4, prices: [960, 980, 1110] },
          { travelers: 6, prices: [920, 940, 1070] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Fly from Mombasa to the Maasai Mara',
        description:
          'Travel from your hotel or the airport to the Mara flight, then transfer from the airstrip to your lodge with game viewing en route. After lunch, take an afternoon drive in search of the Big Five and other wildlife.',
      },
      {
        day: 2,
        title: 'Full day in the Mara',
        description:
          'Choose an optional hot-air balloon safari at extra cost or take an early game drive. Return for breakfast, continue with mid-morning and afternoon game drives, and return to camp for dinner.',
      },
      {
        day: 3,
        title: 'Morning game drive and return flight',
        description:
          'After breakfast, enjoy a morning game drive and return to the lodge for lunch. Check out and transfer to the airstrip with game viewing en route for your flight back.',
      },
    ],
  },
  {
    title: 'Mombasa to Maasai Mara by Air',
    days: '2 days',
    place: 'Maasai Mara',
    image: `${media}/2025/11/Air-Safari-650x450.webp`,
    imageAlt: 'A small aircraft ready for an air safari',
    category: 'Air safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $710 per person',
    url: 'https://www.frenzyadventures.com/tour/2-days-mombasa-masai-mara-by-air/',
    summary:
      'A two-day fly-in safari from Ukunda to the Maasai Mara, with a game drive on arrival, a dawn wildlife drive, and a return flight to the coast.',
    pricingOptions: buildPricingOptions([
      {
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [840, 920, 1060] },
          { travelers: 4, prices: [760, 840, 980] },
          { travelers: 6, prices: [710, 810, 950] },
        ],
      },
      {
        accommodation: 'Standard level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [870, 890, 1010] },
          { travelers: 4, prices: [790, 810, 930] },
          { travelers: 6, prices: [760, 780, 900] },
        ],
      },
      {
        accommodation: 'Mid level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [870, 880, 930] },
          { travelers: 4, prices: [790, 800, 850] },
          { travelers: 6, prices: [760, 770, 820] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Fly from Ukunda to the Maasai Mara',
        description:
          'Fly from Ukunda Airport to the Mara and transfer to your lodge with a game drive en route. After lunch, explore the reserve in search of wildebeest, the Big Five, hippos, crocodiles, and birdlife.',
      },
      {
        day: 2,
        title: 'Early safari and return to Ukunda',
        description:
          'Take an early morning game drive and bush breakfast, then continue wildlife viewing until lunchtime. Return to camp for lunch, check out, and transfer to the airstrip for your scheduled flight back to Ukunda.',
      },
    ],
  },
  {
    title: 'Nairobi to Maasai Mara by Air',
    days: '3 days',
    place: 'Maasai Mara',
    image: `${media}/2025/11/mara-morning-baloon-and-elephants-650x450.webp`,
    imageAlt: 'A hot-air balloon above Maasai Mara at sunrise',
    category: 'Air safari',
    startingPoint: 'Nairobi',
    price: 'From $770 per person',
    url: 'https://www.frenzyadventures.com/tour/3-days-nairobi-masai-mara-by-air/',
    summary:
      'A three-day fly-in safari from Nairobi Wilson Airport to the Maasai Mara, with game drives on the plains and a full day exploring the Mara River area.',
    pricingOptions: buildPricingOptions([
      {
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [940, 1000, 1330] },
          { travelers: 4, prices: [840, 880, 1210] },
          { travelers: 6, prices: [790, 860, 1190] },
        ],
      },
      {
        accommodation: 'Standard level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [940, 1030, 1230] },
          { travelers: 4, prices: [820, 910, 1120] },
          { travelers: 6, prices: [800, 890, 1090] },
        ],
      },
      {
        accommodation: 'Mid level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [890, 970, 1060] },
          { travelers: 4, prices: [790, 850, 910] },
          { travelers: 6, prices: [770, 830, 890] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Fly from Nairobi to the Mara',
        description:
          'Depart Wilson Airport for the Maasai Mara. Transfer from the airstrip to your lodge with game viewing en route, check in for lunch, then take an afternoon drive across the reserve.',
      },
      {
        day: 2,
        title: 'Full-day Maasai Mara safari',
        description:
          'After breakfast, explore the Mara River area on a full-day game drive in search of hippos, crocodiles, the Big Five, the wildebeest migration, and resident birdlife. Enjoy a picnic lunch by the river.',
      },
      {
        day: 3,
        title: 'Morning drive and flight to Nairobi',
        description:
          'Take an early game drive, return to the lodge for breakfast, then check out and transfer to the airstrip for your scheduled flight to Wilson Airport.',
      },
    ],
  },
  {
    title: 'Maasai Mara by Air',
    days: '4 days',
    place: 'Maasai Mara',
    image: `${media}/2025/11/maasai-mara-2-650x450.webp`,
    imageAlt: 'The Maasai Mara seen from above',
    category: 'Air safari',
    startingPoint: 'Nairobi',
    price: 'Price on request',
    url: 'https://www.frenzyadventures.com/tour/4-days-masai-mara-by-air/',
  },
  {
    title: 'Nairobi to Maasai Mara by Air',
    days: '2 days',
    place: 'Maasai Mara',
    image: `${media}/2025/11/lions-sleeping-near-elephant-650x450.webp`,
    imageAlt: 'Lions resting near an elephant in the Mara',
    category: 'Air safari',
    startingPoint: 'Nairobi',
    price: 'Price on request',
    url: 'https://www.frenzyadventures.com/tour/2-days-nairobi-masai-mara-by-air/',
  },
  {
    title: 'Amboseli National Park',
    days: '3 days',
    place: 'Amboseli',
    image: `${media}/2025/11/amboseli-national-2-650x450.webp`,
    imageAlt: 'Wildlife in Amboseli National Park',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    price: 'From $567 per person',
    url: 'https://www.frenzyadventures.com/tour/experience-the-tour-of-the-most-adventurous-activities/',
    summary:
      'A three-day Amboseli safari with game drives beneath Mount Kilimanjaro, an overnight stay in the park, and chances to see elephants, big cats, and abundant birdlife.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [974, 991, 1049] },
          { travelers: 4, prices: [765, 790, 840] },
          { travelers: 6, prices: [695, 720, 770] },
        ],
      },
      {
        vehicle: 'Safari Van',
        accommodation: 'Standard level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [833, 863, 893] },
          { travelers: 4, prices: [624, 654, 684] },
          { travelers: 6, prices: [567, 597, 627] },
        ],
      },
      {
        vehicle: 'Safari Van',
        accommodation: 'Mid level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [794, 824, 854] },
          { travelers: 4, prices: [585, 615, 645] },
          { travelers: 6, prices: [675, 705, 575] },
        ],
      },
      {
        vehicle: 'Land Cruiser',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1124, 1141, 1199] },
          { travelers: 4, prices: [840, 865, 915] },
          { travelers: 6, prices: [745, 770, 820] },
        ],
      },
      {
        vehicle: 'Land Cruiser',
        accommodation: 'Standard level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [983, 1013, 1043] },
          { travelers: 4, prices: [699, 729, 759] },
          { travelers: 6, prices: [617, 647, 677] },
        ],
      },
      {
        vehicle: 'Land Cruiser',
        accommodation: 'Mid level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [944, 974, 1004] },
          { travelers: 4, prices: [660, 690, 720] },
          { travelers: 6, prices: [725, 755, 625] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Amboseli',
        description:
          'Travel from your hotel or the airport to Amboseli, enjoying game viewing en route to your lodge. After lunch, take an afternoon drive for elephants, lions, cheetahs, gazelles, wildebeest, buffalo, and views of Mount Kilimanjaro.',
      },
      {
        day: 2,
        title: 'Full day in Amboseli',
        description:
          'Start with an early game drive and return to camp for breakfast. Later, explore the park again, including its swamps and observation points, with time for an afternoon drive.',
      },
      {
        day: 3,
        title: 'Morning drive and return to Nairobi',
        description:
          'An optional game drive is available before breakfast. Check out after breakfast and game-drive out of the park on the way to Nairobi, arriving in the afternoon for hotel or airport drop-off.',
      },
    ],
  },
  {
    title: 'Tsavo & Amboseli National Parks',
    days: '4 days',
    place: 'Southern Kenya',
    image: `${media}/2025/11/amboseli-national-park-650x450.webp`,
    imageAlt: 'The open plains of Amboseli National Park',
    category: 'Road safari',
    price: 'From $910 per person',
    url: 'https://www.frenzyadventures.com/tour/4-days-tsavo-east-tsavo-west-and-amboseli-national-park-safari/',
    summary:
      'A four-day safari through Tsavo East, Amboseli, and Tsavo West, featuring red-elephant country, Kilimanjaro views, and the springs and lava landscapes of Tsavo West.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1354, 1554, 1754] },
          { travelers: 4, prices: [1010, 1210, 1410] },
          { travelers: 6, prices: [910, 1110, 1310] },
        ],
      },
      {
        vehicle: 'Land Cruiser 4x4',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1554, 1754, 1954] },
          { travelers: 4, prices: [1060, 1260, 1460] },
          { travelers: 6, prices: [945, 1145, 1345] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Tsavo East National Park',
        description:
          'Depart around 7:00 am and reach Tsavo East around 11:00 am for a game drive. Check in at Ashnil Aruba Lodge for lunch and a short rest, then head out on an afternoon drive before dinner.',
        accommodation: 'Ashnil Aruba Lodge',
      },
      {
        day: 2,
        title: 'Tsavo East to Amboseli',
        description:
          'Take an early game drive, then travel to Amboseli with game viewing en route. Check in at Sentrim Camp for lunch and enjoy an afternoon drive in search of the Big Five and, weather permitting, Mount Kilimanjaro.',
        accommodation: 'Amboseli Sentrim Camp',
      },
      {
        day: 3,
        title: 'Amboseli to Tsavo West',
        description:
          'After an early game drive and breakfast, travel to Tsavo West. Check in at Kilaguni Serena Safari Lodge for lunch and take an afternoon game drive.',
        accommodation: 'Kilaguni Serena Safari Lodge',
      },
      {
        day: 4,
        title: 'Mzima Springs and return to the coast',
        description:
          'Enjoy an early game drive and breakfast, then check out and visit Mzima Springs. Stop for lunch at Lion Hills Lodge before returning to Mombasa, Diani, or Malindi.',
      },
    ],
  },
  {
    title: 'The Grand Kenya Safari',
    days: '10 days',
    place: 'Kenya',
    image: `${media}/2026/06/Tsavo-Elephant-650x450.webp`,
    imageAlt: 'An elephant on a Kenya safari',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    price: 'From $2,263 per person',
    url: 'https://www.frenzyadventures.com/tour/adventure-art-architecture-and-mediterranean/',
    summary:
      'A ten-day circuit of Tsavo West, Tsavo East, Taita Hills, Amboseli, Lake Naivasha, Lake Nakuru, and the Maasai Mara, ending in Nairobi.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'Mid Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [3428, 3766, 4518] },
          { travelers: 4, prices: [2942, 3280, 4025] },
          { travelers: 6, prices: [2777, 3121, 3861] },
        ],
      },
      {
        vehicle: 'Safari Van',
        accommodation: 'Standard level accommodation',
        seasons: ['Low Season', 'Mid Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [3064, 3246, 3409] },
          { travelers: 4, prices: [2572, 2757, 2923] },
          { travelers: 6, prices: [2408, 2596, 2757] },
        ],
      },
      {
        vehicle: 'Safari Van',
        accommodation: 'Mid level accommodation',
        seasons: ['Low Season', 'Mid Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [2908, 3019, 3090] },
          { travelers: 4, prices: [2419, 2526, 2604] },
          { travelers: 6, prices: [2263, 2369, 2445] },
        ],
      },
      {
        vehicle: 'Land Cruiser',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'Mid Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [3778, 4116, 4868] },
          { travelers: 4, prices: [3117, 3455, 4200] },
          { travelers: 6, prices: [2894, 3238, 3978] },
        ],
      },
      {
        vehicle: 'Land Cruiser',
        accommodation: 'Standard level accommodation',
        seasons: ['Low Season', 'Mid Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [3414, 3596, 3759] },
          { travelers: 4, prices: [2747, 2932, 3098] },
          { travelers: 6, prices: [2525, 2713, 2874] },
        ],
      },
      {
        vehicle: 'Land Cruiser',
        accommodation: 'Mid level accommodation',
        seasons: ['Low Season', 'Mid Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [3258, 3369, 3440] },
          { travelers: 4, prices: [2594, 2701, 2779] },
          { travelers: 6, prices: [2380, 2486, 2562] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Tsavo West National Park',
        description:
          'Travel to Tsavo West and game-drive en route to Kilaguni Serena Lodge. After lunch, visit Mzima Springs with a ranger and look for hippos and crocodiles before an afternoon game drive.',
        accommodation: 'Kilaguni Serena Lodge',
      },
      {
        day: 2,
        title: 'Tsavo West to Tsavo East',
        description:
          'After an early breakfast, travel to Tsavo East and explore the park for elephants, giraffes, zebras, and other wildlife. Check in for lunch, then take an afternoon game drive.',
        accommodation: 'Ashnil Aruba Game Lodge',
      },
      {
        day: 3,
        title: 'Full day in Tsavo East',
        description:
          'Enjoy an early game drive and visit Lugard’s Falls, then return to the lodge for breakfast and a rest. After lunch, head out for an afternoon drive to look for wildlife and birds.',
        accommodation: 'Ashnil Aruba Game Lodge',
      },
      {
        day: 4,
        title: 'Taita Hills Wildlife Sanctuary',
        description:
          'Travel to Taita Hills, with lunch at Sarova Salt Lick Lodge. Take a guided nature walk and an evening game drive to look for wildlife in the sanctuary.',
        accommodation: 'Sarova Salt Lick Lodge',
      },
      {
        day: 5,
        title: 'Taita Hills to Amboseli',
        description:
          'After breakfast, drive to Amboseli with wildlife viewing on the way to Ol Tukai Lodge. Enjoy lunch and an afternoon game drive beneath Mount Kilimanjaro.',
        accommodation: 'Ol Tukai Lodge',
      },
      {
        day: 6,
        title: 'Amboseli to Lake Naivasha',
        description:
          'Travel toward Lake Naivasha via Nairobi, stopping for lunch in the city. Continue to Naivasha and game-drive en route to the lodge.',
        accommodation: 'Naivasha Sopa Lodge',
      },
      {
        day: 7,
        title: 'Lake Nakuru National Park',
        description:
          'Drive to Lake Nakuru, known for flamingos, rhinos, and diverse birdlife. Explore the park and look for lions, hippos, waterbucks, zebras, and leopards.',
        accommodation: 'Sarova Lion Hill Lodge',
      },
      {
        day: 8,
        title: 'Into the Maasai Mara',
        description:
          'Travel through the Great Rift Valley and Loita Plains to the Maasai Mara. Arrive in time for lunch, then take an afternoon game drive.',
        accommodation: 'Ashnil Mara Camp',
      },
      {
        day: 9,
        title: 'Full-day Maasai Mara safari',
        description:
          'Explore the reserve and Mara River on a full-day game drive in search of hippos, crocodiles, the Big Five, and seasonal wildebeest migration. Enjoy a picnic lunch by the river.',
        accommodation: 'Ashnil Mara Camp',
      },
      {
        day: 10,
        title: 'Return to Nairobi',
        description:
          'After breakfast, check out and game-drive out of the reserve before travelling to Nairobi for drop-off at your hotel.',
      },
    ],
  },
  {
    title: 'Nairobi to Maasai Mara via Aberdare & Samburu',
    days: '8 days',
    place: 'Aberdare, Samburu, Sweetwaters, Lake Nakuru & Maasai Mara',
    image: `${media}/2024/02/Aberdare_Park_entrance-650x450.jpg`,
    imageAlt: 'Entrance to Aberdare National Park',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    price: 'From $2,263 per person',
    url: 'https://www.frenzyadventures.com/tour/embark-tranquility-adventure-and-spiritual-2/',
    summary:
      'An eight-day safari from Nairobi through Aberdare, Samburu, Sweetwaters, Lake Nakuru, and the Maasai Mara.',
  },
]

function slugFromUrl(url: string) {
  return new URL(url).pathname.split('/').filter(Boolean).at(-1) ?? ''
}

export const staticSafaris: SafariSeed[] = safariSeeds.map((safari) => ({
  ...safari,
  slug: slugFromUrl(safari.url),
}))

export const staticDestinations: DestinationCard[] = [
  {
    name: 'Maasai Mara',
    detail: 'Big skies & the Big Five',
    image: `${media}/2025/12/masaai-mara.jpg`,
    imageAlt: 'Golden grasslands of the Maasai Mara',
    className: 'destination-mara',
  },
  {
    name: 'Amboseli',
    detail: 'Elephants beneath Kilimanjaro',
    image: `${media}/2025/11/Amboseli-National-Park.jpg`,
    imageAlt: 'Wildlife in Amboseli National Park',
    className: 'destination-amboseli',
  },
  {
    name: 'Tsavo',
    detail: 'A wild, wide-open wilderness',
    image: `${media}/2025/11/Tsavo-National-Park.jpg`,
    imageAlt: 'The wild landscape of Tsavo',
    className: 'destination-tsavo',
  },
  {
    name: 'Ol Pejeta',
    detail: 'A sanctuary worth protecting',
    image: `${media}/2025/11/Chimp_Ol_Pejeta_Kenia.jpg`,
    imageAlt: 'Wildlife at Ol Pejeta Conservancy',
    className: 'destination-olpejeta',
  },
]
