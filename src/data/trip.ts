export type Country = 'CZ' | 'PL' | 'DE' | 'DK'

export type TipKind = 'money' | 'warn' | 'do' | 'skip' | 'info'

export interface Tip {
  kind: TipKind
  text: string
}

export interface SiteLink {
  label: string
  url: string
}

export interface Activity {
  name: string
  slot?: string
  desc: string
  cost?: string
  tips?: Tip[]
  links?: SiteLink[]
  /** Google Maps place query for navigation */
  nav?: string
}

export interface Day {
  id: string
  num: number
  date: string
  dow: string
  title: string
  star?: boolean
  beach?: boolean
  country: Country
  drive?: { km: string; time?: string; route?: string }
  activities: Activity[]
  sleep?: string
  sleepNav?: string
}

export const mapsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

export const directionsUrl = (query: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`

export const trip = {
  title: 'Brno → Baltic → Alling',
  subtitle: 'Family road trip · 1–14 August 2026',
  party: '6 people — 2 adults + kids 9–14',
  vehicle: 'Own diesel van, camping + some cabins',
  km: '~3,200 km',
  days: 14,
  budget: '€3,000 ceiling, all-in',
  themes: ['WW2 sites', 'Aviation & rocketry', 'Natural wonders', 'Historic sites', 'Technical attractions'],
  posture:
    'Cost-efficient, not cheap. Skip the tourist-tax shortcuts; pay for the things that are actually the point.',
}

export const routeStops: { name: string; country: Country }[] = [
  { name: 'Brno', country: 'CZ' },
  { name: 'Toruń', country: 'PL' },
  { name: 'Malbork', country: 'PL' },
  { name: 'Gdańsk', country: 'PL' },
  { name: 'Hel', country: 'PL' },
  { name: 'Łeba', country: 'PL' },
  { name: 'Świnoujście', country: 'PL' },
  { name: 'Peenemünde', country: 'DE' },
  { name: 'Rostock ⛴ Gedser', country: 'DE' },
  { name: 'Ry / Alling', country: 'DK' },
  { name: 'Aarhus', country: 'DK' },
  { name: 'Saxon Switzerland', country: 'DE' },
  { name: 'Brno', country: 'CZ' },
]

export interface BookNowItem {
  id: string
  label: string
  detail?: string
  link?: SiteLink
}

export const bookNow: BookNowItem[] = [
  {
    id: 'ferry',
    label: 'Scandlines Rostock → Gedser, Sun 9 Aug',
    detail: "Cheap fares are capacity-limited and typically need ~30 days' notice. You are at the edge of the window. Today.",
    link: { label: 'scandlines.com', url: 'https://www.scandlines.com' },
  },
  {
    id: 'malbork',
    label: 'Malbork Castle, Sun 2 Aug — timed slot, Historical Route',
    detail: 'Entry is capped at 500 people/hour. August Sunday.',
    link: { label: 'bilety.zamek.malbork.pl', url: 'https://bilety.zamek.malbork.pl' },
  },
  {
    id: 'canal',
    label: 'Elbląg Canal cruise, Mon 3 Aug (Buczyniec)',
  },
  {
    id: 'gdansk',
    label: 'Apartment Gdańsk, Mon 3 + Tue 4 Aug (2 nights)',
  },
  {
    id: 'hel',
    label: 'Campsite / cabin Hel or Władysławowo, Wed 5 Aug',
  },
  {
    id: 'leba',
    label: 'Campsite / cabin Łeba, Thu 6 + Fri 7 Aug — TWO nights',
    detail: 'The most crowded stretch of the Polish coast in August.',
  },
  {
    id: 'campsites',
    label: 'Campsites: Toruń (D1), Malbork (D2), Międzyzdroje (D8), Rathen/Königstein (D13)',
  },
]

export const days: Day[] = [
  {
    id: 'd1',
    num: 1,
    date: '1 Aug',
    dow: 'Sat',
    title: 'Brno → Toruń',
    country: 'PL',
    drive: { km: '~600 km', time: '~6.5 h', route: 'Olomouc → Ostrava → Katowice → Łódź → Toruń' },
    activities: [
      {
        name: 'Transit day',
        desc: 'Pure transit. Heavy holiday traffic on an August Saturday — leave early.',
      },
      {
        name: 'Toruń old town',
        slot: 'Evening',
        desc: 'Gothic UNESCO brick, best at dusk. Free.',
        nav: 'Toruń Old Town, Poland',
      },
    ],
    sleep: 'Campsite, Toruń',
    sleepNav: 'Camping Toruń, Poland',
  },
  {
    id: 'd2',
    num: 2,
    date: '2 Aug',
    dow: 'Sun',
    title: 'Toruń → Malbork — full castle',
    star: true,
    country: 'PL',
    drive: { km: '~200 km', time: '~2.5 h' },
    activities: [
      {
        name: 'Toruń',
        slot: 'Morning',
        desc: 'Leaning tower, gingerbread museum, Copernicus. About 2 hours.',
        nav: 'Leaning Tower of Toruń, Poland',
      },
      {
        name: 'Malbork Castle — Historical Route',
        slot: 'Afternoon · ~3.5 h',
        desc: "Largest brick castle on earth, UNESCO. Grand Master's Palace, the palm-vaulted Knights' Refectory, High Castle, armoury and ramparts. Audio guide included — reviewers rate it unusually good. Afterwards, free view of the whole castle from across the Nogat river.",
        cost: '~€90–110 for six (adult ~80 zł, reduced ~60 zł). Family ticket exists — caps at 2 guardians + children 7–18.',
        tips: [
          { kind: 'warn', text: 'Book the timed slot — entry capped at 500 people/hour.' },
          {
            kind: 'info',
            text: 'The Malbork trap: Monday is free but grounds only — interiors are not available at any price on Mondays. Hence Sunday, full route.',
          },
        ],
        links: [
          { label: 'Tickets: bilety.zamek.malbork.pl', url: 'https://bilety.zamek.malbork.pl' },
          { label: 'zamek.malbork.pl', url: 'https://zamek.malbork.pl' },
        ],
        nav: 'Malbork Castle, Poland',
      },
    ],
    sleep: 'Campsite near Malbork',
    sleepNav: 'Camping Malbork, Poland',
  },
  {
    id: 'd3',
    num: 3,
    date: '3 Aug',
    dow: 'Mon',
    title: 'Elbląg Canal → Westerplatte → Gdańsk',
    country: 'PL',
    drive: { km: '~70 km east to Buczyniec, then ~130 km to Gdańsk' },
    activities: [
      {
        name: 'Elbląg Canal, Buczyniec',
        slot: 'Morning',
        desc: 'Boats hauled overland on rail cradles, up ~30 m, powered purely by water. Built 1860 — the only working system of its kind in the world. The Izba Historii Kanału Elbląskiego museum (18 zł each, cash only) has a short film that explains the mechanism well.',
        cost: 'Cruise ~€110–140 for six · museum 18 zł each (cash only)',
        tips: [
          {
            kind: 'do',
            text: 'Take the cruise (~1 h). Being hauled up a hillside in a boat is the entire point — watching from the bank is the consolation prize.',
          },
          { kind: 'warn', text: 'Museum is cash only.' },
        ],
        nav: 'Pochylnia Buczyniec, Poland',
      },
      {
        name: 'Westerplatte',
        slot: 'Afternoon',
        desc: 'Where WW2 began, 1 September 1939. Free, open-air. Construction on site; the bus may drop ~1.5 km short.',
        tips: [
          {
            kind: 'money',
            text: 'Bus 106, not the boat. The Old Town boat is ~100 zł return per person ≈ €140 for six. That money buys the canal cruise instead.',
          },
        ],
        nav: 'Westerplatte, Gdańsk, Poland',
      },
    ],
    sleep: 'Gdańsk apartment, 2 nights (~€75–100/night)',
    sleepNav: 'Gdańsk Old Town, Poland',
  },
  {
    id: 'd4',
    num: 4,
    date: '4 Aug',
    dow: 'Tue',
    title: 'Gdańsk + Gdynia',
    country: 'PL',
    beach: true,
    activities: [
      {
        name: 'Museum of the Second World War',
        slot: 'Morning · 3–4 h',
        desc: 'World-class: 5,000 m² of exhibition, 14 m underground. July–August hours run late (~20:00) — useful flexibility. Ticket includes the children\'s exhibition.',
        cost: 'Free on Tuesdays (capped at 2,500 visitors) · paid ~160 zł ≈ €38 for six',
        tips: [
          { kind: 'do', text: 'Free on Tuesdays, capped at 2,500 — on an August Tuesday it goes early. Arrive at 10:00 opening.' },
          {
            kind: 'money',
            text: "Paying is only ~€38 for six; family ticket cuts it further. Don't lose 90 minutes queuing to save €38 — take free entry if it's flowing, otherwise pay and walk in.",
          },
          {
            kind: 'warn',
            text: 'The museum itself recommends 12+ (war atrocities, Holocaust). The 14-year-old will be gripped; the 9-year-old may need an early exit.',
          },
        ],
        links: [{ label: 'muzeum1939.pl', url: 'https://muzeum1939.pl' }],
        nav: 'Museum of the Second World War, Gdańsk',
      },
      {
        name: 'Beach: Brzeźno / Stogi',
        slot: 'Midday decompression',
        desc: "Tram, ~20 min. Go straight here after the WWII Museum — three hours in the Holocaust rooms needs decompressing. This isn't optional for the 9-year-old.",
        nav: 'Brzeźno Beach, Gdańsk',
      },
      {
        name: 'Gdynia: ORP Błyskawica',
        slot: 'Afternoon · ~1 h',
        desc: 'WW2 destroyer you walk through: boiler room, torpedoes, depth charges. Dar Pomorza tall ship alongside. Open Tuesday (closed Mondays). Never stack two heavy museums — the destroyer is the reward.',
        cost: '~€7 pp',
        nav: 'ORP Błyskawica, Gdynia',
      },
    ],
    sleep: 'Gdańsk apartment (night 2)',
  },
  {
    id: 'd5',
    num: 5,
    date: '5 Aug',
    dow: 'Wed',
    title: 'Hel Peninsula',
    country: 'PL',
    beach: true,
    drive: { km: '~100 km' },
    activities: [
      {
        name: 'Cycle the spit',
        desc: 'Flat, sandy, ~35 km end to end on a dedicated path.',
        nav: 'Hel, Poland',
      },
      {
        name: 'Museum of Coastal Defence, Hel',
        desc: 'The Hel Fortified Region — 406 mm battery emplacements. Serious WW2 hardware, cheap.',
        nav: 'Museum of Coastal Defence, Hel, Poland',
      },
      {
        name: 'Fokarium + beaches',
        desc: 'Seal sanctuary. Beaches on both sides: open Baltic one side, calm Puck Bay the other, 10 minutes apart. The bay is shallow, calm and noticeably warmer — that\'s the swimming side. Open Baltic side = waves and bodyboards.',
        nav: 'Fokarium, Hel, Poland',
      },
    ],
    sleep: 'Campsite or cabin, Hel / Władysławowo',
    sleepNav: 'Camping Władysławowo, Poland',
  },
  {
    id: 'd6',
    num: 6,
    date: '6 Aug',
    dow: 'Thu',
    title: '→ Łeba · Słowiński dunes',
    star: true,
    beach: true,
    country: 'PL',
    drive: { km: '~110 km' },
    activities: [
      {
        name: 'Słowiński National Park',
        slot: 'Morning / midday',
        desc: 'Shifting dunes up to 40 m that migrate ~10 m a year. UNESCO Biosphere Reserve. Park entry a few euros each.',
        tips: [
          {
            kind: 'money',
            text: "Don't pay for the electric carts (\"meleks\") or the boat. Rent bikes in Łeba and ride the ~8 km forest path from Rąbka to the Łącka Dune; climb it; return along the beach. ~16–20 km loop. On foot it's ~5.5 km each way.",
          },
          {
            kind: 'skip',
            text: 'Skip the Rąbka rocket museum (17 zł pp). Tired exhibits, almost no English. Far better rockets at Peenemünde on D9.',
          },
        ],
        nav: 'Wydma Łącka, Słowiński Park Narodowy',
      },
      {
        name: 'Beach from mid-afternoon',
        desc: 'After the dunes, straight to the sand.',
        nav: 'Łeba Beach, Poland',
      },
    ],
    sleep: 'Campsite or cabin, Łeba — 2 nights',
    sleepNav: 'Camping Łeba, Poland',
  },
  {
    id: 'd7',
    num: 7,
    date: '7 Aug',
    dow: 'Fri',
    title: 'Full beach day, Łeba · zero driving',
    beach: true,
    country: 'PL',
    activities: [
      {
        name: "Nothing scheduled. That's the point.",
        desc: "Łeba's sand is fine white quartz — the same material the 40 m dunes are made of. Objectively superb sandcastle sand. Wide beach, pine forest behind it. Swim, dig, eat ice cream, read. The kids will have earned it and you'll need it before the second half.",
        tips: [
          {
            kind: 'warn',
            text: 'This day is load-bearing. Do not let it get eaten. The rest of the plan is a march.',
          },
        ],
      },
      {
        name: 'If anyone is restless',
        desc: 'Stilo lighthouse, or the lakes (Łebsko, Sarbsko) behind the dunes.',
        nav: 'Latarnia Morska Stilo, Poland',
      },
    ],
    sleep: 'Łeba (night 2)',
  },
  {
    id: 'd8',
    num: 8,
    date: '8 Aug',
    dow: 'Sat',
    title: 'Łeba → Świnoujście · Fort Gerharda',
    country: 'PL',
    drive: { km: '~350 km' },
    activities: [
      {
        name: 'Gosań cliffs (optional, if early)',
        slot: 'Morning',
        desc: "Poland's highest sea cliffs (~90 m) — a short walk from the Międzyzdroje coastal trail rather than the full 12 km traverse.",
        nav: 'Gosań, Wolin National Park, Poland',
      },
      {
        name: 'Fort Gerharda, Świnoujście',
        slot: 'Afternoon',
        desc: '19th-century coastal fort, guided tour only, with costumed reenactors. The biggest pure fun hit for ages 9–14.',
        tips: [{ kind: 'warn', text: 'Guided tour only — check tour times on arrival or ahead.' }],
        nav: 'Fort Gerharda, Świnoujście, Poland',
      },
    ],
    sleep: 'Campsite near Międzyzdroje / Świnoujście',
    sleepNav: 'Camping Międzyzdroje, Poland',
  },
  {
    id: 'd9',
    num: 9,
    date: '9 Aug',
    dow: 'Sun',
    title: 'Peenemünde → ferry → Ry',
    star: true,
    country: 'DE',
    drive: {
      km: '~45 km to Peenemünde (via the new Świna tunnel) · ~190 km to Rostock · ferry 1 h 45 · ~340 km Gedser → Ry',
    },
    activities: [
      {
        name: 'Historical-Technical Museum Peenemünde',
        slot: 'Start at 10:00 opening',
        desc: 'The V-1/V-2 development site, in the old power station. Audio guide ~€2.50; skip the €1.50 roof platform. Open 7 days.',
        cost: '≈ €55–70 for six (adult ~€13.50, kids reduced)',
        links: [{ label: 'museum-peenemuende.de', url: 'https://museum-peenemuende.de' }],
        nav: 'Historisch-Technisches Museum Peenemünde',
      },
      {
        name: 'U-461 submarine',
        desc: 'Soviet missile sub in the harbour you climb through: torpedo room, periscope, launchers. Signage largely German-only; irrelevant. The kids will rate this above the museum.',
        cost: '~€45–55 for six',
        tips: [{ kind: 'do', text: 'Do it — kids rate it above the museum.' }],
        nav: 'U-461 U-Boot Museum, Peenemünde',
      },
      {
        name: 'Scandlines ferry Rostock → Gedser',
        desc: 'Fare is per vehicle, up to 9 passengers included. Car + 6 ≈ €84–140 in August high season. 1 h 45 crossing. The land route via Hamburg costs ~350 extra km, ~3.5 h, and an extra campsite night — the ferry wins.',
        tips: [
          {
            kind: 'money',
            text: 'Stock the car with food at a Lidl/Aldi near Rostock before boarding. Danish groceries are punishing.',
          },
        ],
        links: [{ label: 'scandlines.com', url: 'https://www.scandlines.com' }],
        nav: 'Scandlines Rostock ferry terminal',
      },
      {
        name: 'Great Belt Bridge',
        desc: 'A technical attraction in its own right. Toll ~DKK 260.',
        nav: 'Great Belt Bridge, Denmark',
      },
    ],
    sleep: "Alling (family). Long day — you'll arrive in the evening.",
    sleepNav: 'Alling, Ry, Denmark',
  },
  {
    id: 'd10',
    num: 10,
    date: '10 Aug',
    dow: 'Mon',
    title: 'Alling · Lake Highlands',
    beach: true,
    country: 'DK',
    activities: [
      {
        name: 'Hike Ry → Sukkertoppen → Himmelbjerget',
        desc: "Through the lake forests, ~10–12 km round trip. Free. Don't drive to the summit car park — walking is the only way the landscape makes sense.",
        nav: 'Himmelbjerget, Denmark',
      },
      {
        name: 'Hjejlen paddle steamer, Silkeborg',
        desc: '1861, coal-fired, still in service. A genuine technical marvel sitting on your family\'s doorstep. Worth it.',
        cost: '~€90–130 for six',
        tips: [{ kind: 'do', text: 'Worth it.' }],
        links: [{ label: 'hjejlen.com', url: 'https://www.hjejlen.com' }],
        nav: 'Hjejlen, Silkeborg, Denmark',
      },
      {
        name: 'Optional: canoe the Gudenå',
        desc: 'Rental in Ry or Silkeborg.',
        nav: 'Gudenå, Ry, Denmark',
      },
      {
        name: 'Lake swimming',
        desc: 'Silkeborg lakes (Almindsø, Slåensø) — proper freshwater swimming, right by Alling, and warmer than the sea.',
        tips: [
          {
            kind: 'money',
            text: 'Ask the family if you can pitch in their garden. Danish campsites charge per person — six people × 4 nights is €200–280. Biggest single saving on the trip.',
          },
        ],
        nav: 'Almindsø, Silkeborg, Denmark',
      },
    ],
    sleep: 'Alling (family)',
  },
  {
    id: 'd11',
    num: 11,
    date: '11 Aug',
    dow: 'Tue',
    title: 'Aarhus',
    country: 'DK',
    beach: true,
    activities: [
      {
        name: 'The Occupation Museum (Besættelsesmuseet)',
        slot: 'Daily 11:00–17:00',
        desc: "Denmark 1940–45, in the old police HQ. You're issued a real Dane's ID card and follow their fate through the museum. Pitched perfectly for ages 9–14. Danish museums are usually free for under-18s (verify).",
        links: [{ label: 'besaettelsesmuseet.dk', url: 'https://besaettelsesmuseet.dk' }],
        nav: 'Besættelsesmuseet, Aarhus, Denmark',
      },
      {
        name: 'Moesgaard Museum — or Den Gamle By',
        desc: 'Moesgaard: the Grauballe Man bog body in a spectacular building (~€40). Moesgaard Strand is a sand beach a short walk from the museum — museum + swim in one afternoon.',
        cost: '~€40',
        tips: [{ kind: 'skip', text: "Skip Legoland Billund — €45+ pp = €270+, and it's not what this trip is." }],
        links: [{ label: 'moesgaardmuseum.dk', url: 'https://www.moesgaardmuseum.dk' }],
        nav: 'Moesgaard Museum, Aarhus, Denmark',
      },
    ],
    sleep: 'Alling (family)',
  },
  {
    id: 'd12',
    num: 12,
    date: '12 Aug',
    dow: 'Wed',
    title: 'Danmarks Flymuseum, Stauning',
    country: 'DK',
    drive: { km: '~1 h 45 west of Ry, there and back' },
    activities: [
      {
        name: 'Danmarks Flymuseum — the aviation fix',
        desc: "Denmark's national aviation museum. Closes the aviation gap at zero route cost — no detour, no extra days, unlike Kraków's Polish Aviation Museum (which would have cost ~1.5 days and pulled the whole trip east). Or give the day back to the family. Your call.",
        tips: [{ kind: 'warn', text: 'Verify Wednesday opening for August before driving out.' }],
        links: [{ label: 'flymuseum.dk', url: 'https://www.flymuseum.dk' }],
        nav: 'Danmarks Flymuseum, Stauning',
      },
    ],
    sleep: 'Alling (family)',
  },
  {
    id: 'd13',
    num: 13,
    date: '13 Aug',
    dow: 'Thu',
    title: 'Ry → Saxon Switzerland',
    country: 'DE',
    drive: { km: '~750 km', route: 'A slog. No stops.' },
    activities: [
      {
        name: 'Transit day',
        desc: 'Drive south through Jutland and Germany to Saxon Switzerland.',
        tips: [
          {
            kind: 'do',
            text: 'Take a cabin or guesthouse tonight, not the tent. After 750 km with six people, this is money well spent.',
          },
          {
            kind: 'warn',
            text: 'Do not plan on Boofen. Sleeping under the sandstone overhangs is legal only 16 June–31 Jan, only at the 58 marked sites, and only in direct connection with rock climbing. A family hiking trip doesn\'t qualify.',
          },
        ],
      },
    ],
    sleep: 'Cabin / guesthouse, Rathen or Königstein area',
    sleepNav: 'Kurort Rathen, Germany',
  },
  {
    id: 'd14',
    num: 14,
    date: '14 Aug',
    dow: 'Fri',
    title: 'Dresden → hike → Brno',
    country: 'DE',
    drive: { km: '~400 km home to Brno' },
    activities: [
      {
        name: 'Bundeswehr Military History Museum, Dresden',
        slot: 'Morning · Fri 10:00–18:00',
        desc: 'The Libeskind wedge: V-2, aircraft, tanks, and a genuinely thoughtful exhibition. Best value on the trip. Closed Wednesdays — Friday is fine. Under-18s typically free/reduced (verify).',
        cost: '~€5 adult',
        links: [{ label: 'mhmbw.de', url: 'https://www.mhmbw.de' }],
        nav: 'Militärhistorisches Museum der Bundeswehr, Dresden',
      },
      {
        name: 'Saxon Switzerland hike — pick one',
        slot: 'Afternoon',
        desc: 'Schrammsteine from Bad Schandau: ridge reached by steel ladders and cut stairs, ~10–12 km, spectacular, far fewer crowds, free — best for fit kids. Or Rathen → Schwedenlöcher → Bastei loop, ~7 km: you still get Bastei, but you arrive on foot up a gorge of stone staircases (Bastei from the car park in August is a zoo).',
        tips: [
          {
            kind: 'skip',
            text: 'Skip Königstein Fortress (~€90 for six). Hike Lilienstein opposite instead — free, better view, and the fortress is in the panorama.',
          },
          { kind: 'warn', text: "Long final day — trim the museum or shorten the hike if you're flagging." },
        ],
        nav: 'Schrammsteinaussicht, Bad Schandau, Germany',
      },
    ],
    sleep: 'Home, Brno',
  },
]

export interface BeachDay {
  day: string
  where: string
  notes: string
}

export const beachDays: BeachDay[] = [
  {
    day: 'D4 · Tue',
    where: 'Brzeźno / Stogi, Gdańsk',
    notes: "Tram, ~20 min. Go straight here after the WWII Museum. Three hours in the Holocaust rooms needs decompressing — this isn't optional for the 9-year-old.",
  },
  {
    day: 'D5 · Wed',
    where: 'Hel peninsula',
    notes: 'Sea on one side, Puck Bay on the other, 10 min apart. The bay is shallow, calm and noticeably warmer — that\'s the swimming side. Open Baltic side = waves and bodyboards.',
  },
  { day: 'D6 · Thu', where: 'Łeba, afternoon', notes: 'After the dunes.' },
  { day: 'D7 · Fri', where: 'Łeba — full day', notes: 'The one proper rest day. Fine white quartz sand.' },
  {
    day: 'D10–12',
    where: 'Denmark',
    notes: 'Silkeborg lakes (Almindsø, Slåensø) — proper freshwater swimming, right by Alling, warmer than the sea. Moesgaard Strand, Aarhus — sand beach a short walk from Moesgaard Museum: museum + swim in one afternoon.',
  },
]

export const waterNote =
  'The Baltic in August runs roughly 18–21 °C. The kids won\'t notice. You will. Hel\'s bay side and the Danish lakes are the warm options.'

export interface BudgetRow {
  item: string
  eur: string
}

export const budget: BudgetRow[] = [
  { item: 'Diesel (~3,200 km, ~8 l/100 km, ~€1.55/l avg across CZ/PL/DE/DK)', eur: '380–430' },
  { item: 'Ferry (Aug high season) + Great Belt + CZ vignette + PL A1 toll', eur: '150–200' },
  { item: 'Accommodation (campsites + Gdańsk apartment ×2 + 2–3 cabins)', eur: '550–700' },
  { item: 'Attractions (upgraded — see below)', eur: '400–480' },
  { item: 'Food (self-catering)', eur: '650–800' },
  { item: 'Contingency (tyre, weather, an unplanned hotel)', eur: '300–400' },
]

export const budgetTotal = { subtotal: '2,130–2,610', total: '≈ 2,450–3,000' }

export const upgrades: BudgetRow[] = [
  { item: 'Malbork full Historical Route (interiors)', eur: '90–110' },
  { item: 'Elbląg Canal — take the cruise', eur: '110–140' },
  { item: 'U-461 submarine, Peenemünde', eur: '45–55' },
  { item: 'Hjejlen paddle steamer, Silkeborg', eur: '90–130' },
  { item: 'Moesgaard, Aarhus', eur: '~40' },
  { item: '2–3 cabin nights instead of tent', eur: '200–280' },
]

export const notWorthIt: string[] = [
  'Westerplatte by boat (~€140) — bus 106 does the same job',
  'Königstein Fortress (~€90) — Lilienstein is free and better',
  'Legoland Billund (~€270+)',
  'Rąbka rocket museum — cheap but poor',
  'Dune carts / boat at Łeba — you have bikes and legs',
]

export const moneyLevers: string[] = [
  "Family's garden in Alling (~€200–280 saved)",
  'Buy all food for Denmark in Germany — Lidl/Aldi near Rostock, before boarding on D9',
  'Poland is the cheap country. Camp there, eat there. Denmark and Germany are transit.',
]

export interface TrapRow {
  label: string
  detail: string
}

export const traps: TrapRow[] = [
  { label: 'Closed Mondays', detail: 'Museum of the Second World War (Gdańsk), ORP Błyskawica' },
  {
    label: 'Malbork Monday',
    detail: 'Free — but grounds only. Interiors unavailable at any price. Hence Sunday.',
  },
  { label: 'Closed Wednesdays', detail: 'Bundeswehr Military History Museum (Dresden) — we go Friday' },
  { label: 'Free day', detail: 'WWII Museum Gdańsk = Tuesday (2,500-visitor cap)' },
  {
    label: 'Open 7 days',
    detail: 'Malbork paid routes, Westerplatte, Słowiński dunes, Peenemünde, U-461, Fort Gerharda, Bastei',
  },
  { label: 'Cash only', detail: 'Elbląg Canal museum (Izba Historii)' },
  { label: 'Capacity-capped', detail: 'Malbork 500/hour — book the slot' },
]

export const campingNote = {
  title: 'Camping note — August fire risk',
  body: 'Poland\'s free legal wild camping ("Zanocuj w lesie": 600,000+ ha, groups up to 9, up to 2 nights, no booking) is real and free — but August is peak fire-risk season, and forest entry bans (zakaz wstępu do lasu) are routinely imposed exactly then. Budget for paid campsites; treat any free forest night as a bonus. If open: no water, no toilets, no car park; boundaries unsignposted — navigate with the mBDL app or the forest map portal. Denmark: a Camping Key Europe card is often expected — buy on arrival.',
  link: { label: 'bdl.lasy.gov.pl — forest map', url: 'https://bdl.lasy.gov.pl/portal/mapy' },
}

export const verifyList: string[] = [
  'Scandlines fare class for 9 Aug — book first, verify second',
  'Malbork Historical Route: family-ticket rules for 2 adults + 4 kids',
  'Elbląg Canal: which cruise — Buczyniec short cruise (what the schedule assumes) vs the full Elbląg–Ostróda day',
  'WWII Museum Gdańsk: whether free-Tuesday tickets can be reserved online',
  'Dresden MHM: under-18 admission policy',
  'Danmarks Flymuseum Stauning: Wednesday opening in August',
  'Polish forest fire bans, closer to the date (bdl.lasy.gov.pl)',
  'Bikes: rack for 6? If yes, Hel (D5) and Łeba (D6) both improve. If not, rent locally — both towns have plenty of cheap rental.',
]

export const importantLinks: SiteLink[] = [
  { label: 'Scandlines — ferry booking', url: 'https://www.scandlines.com' },
  { label: 'Malbork Castle — tickets', url: 'https://bilety.zamek.malbork.pl' },
  { label: 'Malbork Castle — official site', url: 'https://zamek.malbork.pl' },
  { label: 'Museum of the Second World War, Gdańsk', url: 'https://muzeum1939.pl' },
  { label: 'HTM Peenemünde', url: 'https://museum-peenemuende.de' },
  { label: 'Hjejlen paddle steamer', url: 'https://www.hjejlen.com' },
  { label: 'Besættelsesmuseet, Aarhus', url: 'https://besaettelsesmuseet.dk' },
  { label: 'Moesgaard Museum', url: 'https://www.moesgaardmuseum.dk' },
  { label: 'Danmarks Flymuseum, Stauning', url: 'https://www.flymuseum.dk' },
  { label: 'Bundeswehr Military History Museum, Dresden', url: 'https://www.mhmbw.de' },
  { label: 'Polish forest map (wild-camping zones, fire bans)', url: 'https://bdl.lasy.gov.pl/portal/mapy' },
]

export const countryNames: Record<Country, string> = {
  CZ: 'Czechia',
  PL: 'Poland',
  DE: 'Germany',
  DK: 'Denmark',
}
