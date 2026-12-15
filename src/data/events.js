export const categories = [
  { id: 'music', label: 'Music', color: '#7c5cff' },
  { id: 'tech', label: 'Tech', color: '#2f6bff' },
  { id: 'food', label: 'Food & Drink', color: '#e8801c' },
  { id: 'arts', label: 'Arts', color: '#d6336c' },
  { id: 'sports', label: 'Sports', color: '#0f9d8f' },
  { id: 'wellness', label: 'Wellness', color: '#5c9a3a' },
  { id: 'comedy', label: 'Comedy', color: '#c2410c' },
  { id: 'community', label: 'Community', color: '#0e7490' },
]

export const events = [
  {
    slug: 'neon-nights-festival',
    title: 'Neon Nights Festival',
    category: 'music',
    city: 'Brussels',
    venue: 'Tour & Taxis',
    address: 'Havenlaan 86C',
    date: '2027-01-16T20:00:00',
    price: 45,
    image: '/posters/music-festival.jpg',
    description: [
      'Ten hours of electronic music across three rooms in the old customs halls at Tour & Taxis. Expect leftfield house, broken beat and a late-night room that stays open until the first metro.',
      'Food trucks run until midnight and the terrace stays heated, so you can step out between sets without losing the night.',
    ],
    highlights: [
      'Three stages, twelve artists, doors at 20:00',
      'Heated outdoor terrace and food trucks until midnight',
      'Cloakroom included with every ticket',
    ],
    organizer: {
      name: 'Neon Collective',
      blurb: 'Independent promoters for electronic and leftfield music, based in Brussels since 2014.',
    },
  },
  {
    slug: 'build-better-2027',
    title: 'Build Better 2027',
    category: 'tech',
    city: 'Ghent',
    venue: 'De Bijloke',
    address: 'Bijlokekaai 7',
    date: '2027-01-22T09:30:00',
    price: 120,
    image: '/posters/tech-conference.jpg',
    description: [
      'A single-track conference for people who ship software: fourteen talks on product engineering, infrastructure and the messy human parts of building things together.',
      'The day ends with a long lunch, an open demo floor and a speaker Q&A that always runs over.',
    ],
    highlights: [
      'Single track, no parallel sessions to choose between',
      'Lunch, coffee and the after-party included',
      'Live captions on every talk',
    ],
    organizer: {
      name: 'Bijloke Tech',
      blurb: 'A Ghent community of engineers running practical, no-fluff conferences since 2018.',
    },
  },
  {
    slug: 'night-market-bites',
    title: 'Night Market Bites',
    category: 'food',
    city: 'Antwerp',
    venue: 'Sint-Jansvliet',
    address: 'Sint-Jansvliet 1',
    date: '2027-01-09T17:00:00',
    price: 0,
    image: '/posters/food-market.jpg',
    description: [
      'Thirty stalls along the Scheldt, all run by Antwerp kitchens you would otherwise queue an hour for. Small plates, natural wine and enough standing room to make a night of it.',
      'Free entry, pay per plate. The market runs until the stalls sell out, which usually means 22:30.',
    ],
    highlights: [
      'Thirty independent kitchens, plates from €4',
      'Natural wine and local beer bar',
      'Runs until the food runs out',
    ],
    organizer: {
      name: 'Scheldt Eats',
      blurb: 'A rotating collective of Antwerp cooks and small producers.',
    },
  },
  {
    slug: 'paper-and-light',
    title: 'Paper & Light',
    category: 'arts',
    city: 'Brussels',
    venue: 'Galerie Rivoli',
    address: 'Rue du Canal 12',
    date: '2027-02-06T14:00:00',
    price: 12,
    image: '/posters/art-gallery.jpg',
    description: [
      'A group exhibition of paper-based work: cut, folded, printed and lit from behind. Eleven artists, one long room, and a reading corner with the catalogues that started it all.',
      'The opening afternoon includes a walkthrough with two of the artists at 15:00.',
    ],
    highlights: [
      'Eleven artists working in paper and light',
      'Artist walkthrough at 15:00',
      'Catalogue included with entry',
    ],
    organizer: {
      name: 'Galerie Rivoli',
      blurb: 'An artist-run space in the canal district, open Thursday to Sunday.',
    },
  },
  {
    slug: 'sunrise-half-marathon',
    title: 'Sunrise Half Marathon',
    category: 'sports',
    city: 'Leuven',
    venue: 'Sportpark Leuven',
    address: 'Geldenaaksebaan 335',
    date: '2027-02-14T07:30:00',
    price: 25,
    image: '/posters/half-marathon.jpg',
    description: [
      'A flat, fast 21 km loop out of Leuven and back along the river, starting just after sunrise so the last kilometres are in full light.',
      'Pacers every five minutes from 1:30 to 2:15, plus a 5 km fun run for anyone who would rather not do the whole thing.',
    ],
    highlights: [
      'Flat river loop with three water stations',
      'Pacers from 1:30 to 2:15',
      'Bag drop, showers and breakfast at the finish',
    ],
    organizer: {
      name: 'Leuven Running Club',
      blurb: 'A 400-member club organising road races around Leuven since 2009.',
    },
  },
  {
    slug: 'rooftop-sunrise-flow',
    title: 'Rooftop Sunrise Flow',
    category: 'wellness',
    city: 'Antwerp',
    venue: 'The Roof, Sint-Andries',
    address: 'Sint-Andriesplaats 24',
    date: '2027-01-11T07:00:00',
    price: 18,
    image: '/posters/rooftop-yoga.jpg',
    description: [
      'Seventy-five minutes of slow vinyasa on a rooftop above Sint-Andries, timed so the sun comes up during the first long hold.',
      'Mats, blankets and tea afterwards are included. Bring a jumper for the savasana.',
    ],
    highlights: [
      '75-minute guided flow for all levels',
      'Mats, blankets and tea provided',
      'Indoor backup space if it rains',
    ],
    organizer: {
      name: 'Still City',
      blurb: 'Morning yoga and breathwork sessions in unusual places across Antwerp.',
    },
  },
  {
    slug: 'late-night-laughs',
    title: 'Late Night Laughs',
    category: 'comedy',
    city: 'Brussels',
    venue: 'Café Cabaret',
    address: 'Rue Haute 145',
    date: '2027-01-30T21:00:00',
    price: 15,
    image: '/posters/comedy-night.jpg',
    description: [
      'Six comedians, one microphone and a room small enough that nobody gets away with a lazy joke. Two headline sets, four openers, one interval for drinks.',
      'Doors at 20:30, first act at 21:00 sharp. Seating is first come, first served.',
    ],
    highlights: [
      'Six acts, roughly two hours plus interval',
      'Table service before the show and during the break',
      'Strictly 18+',
    ],
    organizer: {
      name: 'Café Cabaret',
      blurb: 'A 90-seat basement comedy club in the Marolles, running weekly since 2016.',
    },
  },
  {
    slug: 'sunday-makers-market',
    title: 'Sunday Makers Market',
    category: 'community',
    city: 'Liège',
    venue: 'Place Saint-Lambert',
    address: 'Place Saint-Lambert',
    date: '2027-02-21T10:00:00',
    price: 0,
    image: '/posters/community-market.jpg',
    description: [
      'Forty stalls of ceramics, plants, prints and repaired things, all made or mended within fifty kilometres of the square. A slow Sunday with coffee, music and neighbours.',
      'Bring something broken: the repair café runs all day and fixes for free.',
    ],
    highlights: [
      'Forty local makers and growers',
      'Free repair café all day',
      'Live music from 12:00',
    ],
    organizer: {
      name: 'Liège Makers',
      blurb: 'A neighbourhood association of craftspeople, growers and fixers.',
    },
  },
]

export const cities = [...new Set(events.map((event) => event.city))].sort()

export const getCategory = (id) =>
  categories.find((category) => category.id === id) ?? {
    id,
    label: id,
    color: '#5a5f6b',
  }

export const getEventBySlug = (slug) =>
  events.find((event) => event.slug === slug)
