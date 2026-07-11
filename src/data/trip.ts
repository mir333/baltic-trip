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

export interface AltTrack {
  title: string
  note?: string
  activities: Activity[]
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
  altTrack?: AltTrack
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
  party: '6 people — 2 adults + kids 9–14, all fit for long walks and rides',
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
    detail: 'Seasonal and busy.',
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
    label: 'Campsites: Toruń (D1) · Malbork (D2) · Międzyzdroje/Świnoujście (D8) · Rathen or Königstein (D13)',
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
        desc: "Largest brick castle on earth, UNESCO — the former capital of the Teutonic Order. Grand Master's Palace, the palm-vaulted Knights' Refectory, High Castle, armoury and ramparts. Audio guide included, available in Czech — reviewers rate it unusually good. Afterwards, free view of the whole castle from across the Nogat river — arguably the best photo.",
        cost: '~€90–110 for six (adult ~80 zł, reduced ~60 zł). Family ticket exists — caps at 2 guardians + children 7–18. Under-7s free (collect a "0" ticket).',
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
    star: true,
    country: 'PL',
    drive: { km: '~70 km east to Buczyniec, then ~130 km west to Gdańsk' },
    activities: [
      {
        name: 'Elbląg Canal, Buczyniec',
        slot: 'Morning',
        desc: 'Boats hauled overland on rail cradles, up ~30 m, powered purely by water. Built 1860 by Georg Steenke — the only working system of its kind in the world. The Izba Historii Kanału Elbląskiego museum (18 zł each, cash only) has a short film that explains the mechanism properly.',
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
        name: 'Museum of the Second World War (Track A)',
        slot: 'Morning · 3–4 h',
        desc: 'World-class — European Museum of the Year: 5,000 m² of exhibition, 14 m underground. July–August hours run late (~20:00) — useful flexibility. Ticket includes the children\'s exhibition.',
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
        name: 'Gdynia: ORP Błyskawica (Track A)',
        slot: 'Afternoon · ~1 h',
        desc: 'WW2 destroyer you walk through: boiler room, torpedo tubes, depth charges, mines. Served at Narvik, Dunkirk, Normandy. Dar Pomorza tall ship moored alongside. Open Tuesday (closed Mondays). Never stack two heavy museums — the destroyer is the reward, the beach is the reset.',
        cost: '~€7 pp',
        nav: 'ORP Błyskawica, Gdynia',
      },
      {
        name: 'Beach: Brzeźno / Stogi',
        slot: 'Evening',
        desc: "Tram, ~20 min. Not optional. After three hours in the Holocaust rooms, the 9-year-old needs this. Decompression, not luxury.",
        nav: 'Brzeźno Beach, Gdańsk',
      },
    ],
    altTrack: {
      title: 'Track B — for anyone skipping the heavy museums',
      note: "For anyone who doesn't want four hours of Holocaust exhibition and a warship. The museum's own guidance is 12+, so the age line may matter more than any other. The split is almost free — the two halves of the day land two minutes' walk apart, reuniting at the aquarium. ~€15–20 a head → roughly €50 for three people.",
      activities: [
        {
          name: 'Mariacka Street',
          slot: '10:00',
          desc: 'The loveliest street in Gdańsk: stone terraces, carved portals, gargoyles, amber stalls the whole length. Free.',
          nav: 'Mariacka Street, Gdańsk',
        },
        {
          name: "St Mary's tower",
          slot: '11:00',
          desc: '405 steps, 78 m. Best view in the city. Opens 11:00; queue rarely over 10 minutes; no booking needed. A proper climb — the kids will eat it for breakfast.',
          nav: "St Mary's Church, Gdańsk",
        },
        {
          name: 'Amber Museum, Great Mill',
          slot: '12:30 · 1–2 h',
          desc: 'Gdańsk is the amber capital. Genuinely good and interactive, not a gift shop, and housed in a medieval flour mill. Tue 10:00–20:00.',
          nav: 'Amber Museum, Gdańsk',
        },
        {
          name: 'Gdynia Aquarium',
          slot: '15:30',
          desc: "Two minutes' walk from ORP Błyskawica — the two tracks reunite here. Open 9:00–21:00. Same SKM train there and back.",
          nav: 'Gdynia Aquarium',
        },
        {
          name: 'Also available',
          desc: 'Oliwa Cathedral (SKM 20 min) — the famous organ with short demonstrations several times a day, plus a free park; donation entry. Wet-weather swap: Hevelianum, a hands-on science centre built into hilltop fortifications with city views. Sopot pier (511 m, the longest wooden pier in Europe, 20 min by SKM) works either day — charges entry in summer daytime, free late evening.',
        },
      ],
    },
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
        desc: 'Flat, sandy, ~35 km end to end on a dedicated path. The main event either way.',
        nav: 'Hel, Poland',
      },
      {
        name: 'Museum of Coastal Defence, Hel (Track A)',
        desc: 'The Hel Fortified Region — 406 mm battery emplacements. Serious WW2 hardware, cheap.',
        nav: 'Museum of Coastal Defence, Hel, Poland',
      },
      {
        name: 'Fokarium',
        desc: 'Seal sanctuary.',
        tips: [
          {
            kind: 'warn',
            text: 'August queues are brutal around feeding times — visitors report hours in the sun for a ten-minute show, and commentary is Polish-only. Go at opening or skip it. Three hours on the beach beats three hours in a queue.',
          },
        ],
        nav: 'Fokarium, Hel, Poland',
      },
      {
        name: 'Hel lighthouse climb',
        desc: 'Short climb, wide view over the spit.',
        nav: 'Hel Lighthouse, Poland',
      },
      {
        name: 'Chałupy / Jastarnia — kitesurfing capital',
        desc: "Poland's kitesurfing capital. Watching is a spectacle; SUP and board rental is cheap.",
        nav: 'Chałupy, Poland',
      },
      {
        name: 'Beaches — both sides',
        desc: "Sea on one side, Puck Bay on the other, 10 minutes apart. The bay is shallow, calm and noticeably warmer — that's the swimming side. The open Baltic side is the waves-and-bodyboards side.",
        nav: 'Plaża Hel, Poland',
      },
    ],
    altTrack: {
      title: 'Track B — Hel without the hardware',
      note: "Hel is already the light day. Track B just drops the coastal-defence museum and keeps cycling the spit, both beaches, the lighthouse, the Chałupy kitesurfers, and the Fokarium (at opening only). If you'd rather leave the coast entirely: Kashubia (~50 km SW) has the upside-down house at Szymbark, lakes and Wieżyca hill — but it duplicates the lake landscape you'll get in Denmark and costs a beach day. Keep Hel.",
      activities: [],
    },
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
            text: "Don't pay for the electric carts (\"meleks\") or the boat. Rent bikes in Łeba and ride the ~8 km forest path from Rąbka to the Łącka Dune; climb it; return along the beach. ~16–20 km loop. On foot it's ~5.5 km each way — well within the kids' range.",
          },
          {
            kind: 'skip',
            text: 'Skip the Rąbka rocket museum (17 zł pp). German Rheintochter/V-2 test site, but tired exhibits and almost no English. Far better rockets at Peenemünde on D9.',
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
        desc: "Poland's highest sea cliffs (~90 m) — a short walk from the Międzyzdroje coastal trail rather than the full 12 km traverse. (You'll get plenty of ridge walking on D14.)",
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
        desc: 'The V-1/V-2 development site, housed in the original power station. Audio guide ~€2.50 (worth it, multiple languages); skip the €1.50 roof platform. Open 7 days.',
        cost: '≈ €55–70 for six (adult ~€13.50, kids reduced)',
        tips: [
          {
            kind: 'do',
            text: 'This is the one big ticket worth paying in full — the thematic centrepiece of the whole trip.',
          },
        ],
        links: [{ label: 'museum-peenemuende.de', url: 'https://museum-peenemuende.de' }],
        nav: 'Historisch-Technisches Museum Peenemünde',
      },
      {
        name: 'U-461 submarine',
        desc: 'Soviet missile sub in the harbour you climb through: torpedo room, periscope, launch tubes. Signage largely German-only; irrelevant. The kids will rate this above the museum — ask them which they want if you\'re short on time.',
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
            text: 'Do not plan on Boofen. Sleeping under the sandstone overhangs is legal only 16 June–31 Jan, only at the 58 marked sites, and only in direct connection with rock climbing. A family hiking trip doesn\'t qualify, and enforcement has tightened. Book a campsite in Rathen or Königstein.',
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
        desc: 'The Libeskind wedge: V-2, aircraft, tanks, and a genuinely thoughtful exhibition on violence and war rather than a hardware parade. Best value on the trip. Closed Wednesdays — Friday is fine. Under-18s typically free/reduced at Bundeswehr museums (verify).',
        cost: '~€5 adult',
        tips: [
          {
            kind: 'warn',
            text: 'Dresden has a low-emission zone — you need a green Umweltplakette on the windscreen. Get one before you travel.',
          },
        ],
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
    notes: 'Tram, ~20 min. Straight here after the WWII Museum. Decompression, not luxury.',
  },
  {
    day: 'D5 · Wed',
    where: 'Hel peninsula',
    notes: "Sea one side, Puck Bay the other, 10 min apart. The bay is shallow, calm and noticeably warmer — that's the swimming side.",
  },
  { day: 'D6 · Thu', where: 'Łeba, from mid-afternoon', notes: 'After the dunes.' },
  {
    day: 'D7 · Fri',
    where: 'Łeba — full day',
    notes: 'The one proper rest day. Fine white quartz sand. Zero driving.',
  },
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

export const budgetTotal = { subtotal: '2,130–2,610', total: '2,450–3,000' }

export const upgrades: BudgetRow[] = [
  { item: 'Malbork full Historical Route (interiors)', eur: '90–110' },
  { item: 'Elbląg Canal — take the cruise', eur: '110–140' },
  { item: 'U-461 submarine, Peenemünde', eur: '45–55' },
  { item: 'Hjejlen paddle steamer, Silkeborg', eur: '90–130' },
  { item: 'Moesgaard, Aarhus', eur: '~40' },
  { item: '2–3 cabin nights instead of tent', eur: '200–280' },
  { item: 'Track B (amber museum, tower, aquarium) for 3 people', eur: '~50' },
]

export interface CutRow {
  item: string
  cost: string
  why: string
}

export const cuts: CutRow[] = [
  {
    item: 'Westerplatte by boat',
    cost: '~€140',
    why: 'Bus 106 does the same job. The site is free either way. That €140 buys the Elbląg cruise.',
  },
  {
    item: 'Königstein Fortress',
    cost: '~€90',
    why: 'Lilienstein opposite is free, has the better view, and includes the fortress in the view.',
  },
  { item: 'Legoland Billund', cost: '€270+', why: 'Not what this trip is.' },
  {
    item: 'Rąbka rocket museum',
    cost: '~€24',
    why: 'Cheap but poor. Tired exhibits, no English. Peenemünde does it properly.',
  },
  {
    item: 'Dune carts / boat at Łeba',
    cost: '€40–60',
    why: 'You have bikes and legs. The ride out is half the pleasure.',
  },
  {
    item: 'Polish Aviation Museum, Kraków',
    cost: '~1.5 days',
    why: 'Not a money problem: it pulls the whole route east. See the aviation problem below.',
  },
]

export const moneyLevers: string[] = [
  "Family's garden in Alling — biggest single saving (~€200–280)",
  'Buy all food for Denmark in Germany — Lidl/Aldi near Rostock, before boarding on D9',
  'Poland is the cheap country. Camp there, eat there. Denmark and Germany are transit.',
  "Free Malbork Monday was worth ~€100 — but we're deliberately not taking it (interiors matter more). The saving we keep is the free Tuesday museum, worth ~€38, and only if the queue cooperates.",
]

export const savingsNote =
  'Savings vs the "normal tourist" version: roughly €450–600, from bikes instead of dune carts · bus 106 instead of the Westerplatte boat · Lilienstein instead of Königstein · free Tuesday · no Legoland.'

export interface AviationFix {
  fix: string
  cost: string
  verdict: string
}

export const aviationProblem = {
  intro:
    'There is no great aviation museum on the Brno → Baltic → Jutland line. WW2 and rocketry come almost free on this route (Westerplatte → WWII Museum → destroyer → Peenemünde → submarine → Occupation Museum → Dresden). Aircraft don\'t. Three fixes, in order of cost:',
  fixes: [
    {
      fix: 'Danmarks Flymuseum, Stauning ✅',
      cost: '0 route days; one Denmark day',
      verdict: 'Chosen. No detour, no extra driving.',
    },
    {
      fix: 'Deutsches Technikmuseum, Berlin',
      cost: 'Return via Berlin instead of Dresden',
      verdict:
        'Great for 9–14 (aviation hall + trains + hands-on Spectrum). But loses Dresden and Saxon Switzerland. Closed Mondays.',
    },
    {
      fix: 'Polish Aviation Museum, Kraków',
      cost: '~1.5 days; pulls the route east',
      verdict: 'The best collection by far (~200 aircraft). Wrong trip. Closed Mondays.',
    },
  ] as AviationFix[],
}

export const practicalities: TrapRow[] = [
  { label: 'Czechia', detail: 'Motorway vignette (dálniční známka).' },
  {
    label: 'Poland',
    detail:
      'State motorways free for cars, but A1 Toruń–Gdańsk (Amber One) is a private concession — pay at the gates. A2 west and A4 Katowice–Kraków also tolled.',
  },
  {
    label: 'Germany',
    detail:
      'No car toll — but you need a green Umweltplakette for the Dresden low-emission zone (D14). Get one before you travel.',
  },
  { label: 'Denmark', detail: 'No road tolls. Great Belt Bridge ~DKK 260 each way.' },
  {
    label: 'Świnoujście',
    detail:
      'The new Świna tunnel (opened 2023) makes the Międzyzdroje → Peenemünde run easy. Confirm current toll status for cars.',
  },
  { label: 'Cash', detail: 'Elbląg Canal museum is cash only. Carry złoty.' },
  {
    label: 'Groceries',
    detail: 'Poland cheap · Germany moderate · Denmark punishing. Load the car at Rostock.',
  },
]

export const ageNotes: string[] = [
  'Museum of the Second World War (Gdańsk): the museum itself recommends 12+. Parents consistently report it lands well with teenagers and hard on younger children. Have an exit plan for the 9-year-old, and go to the beach afterwards.',
  "Auschwitz and Stutthof: not on this trip. The Auschwitz museum advises against under-14s, and it doesn't belong on a family camping holiday. If the eldest wants it, that's a separate trip in a few years.",
  "Peenemünde handles its subject seriously (slave labour at Mittelbau-Dora, not just rocket engineering) — which is right, but means it isn't a hardware playground.",
  'Pacing rule: one heavy museum per day, maximum, always paired with something physical — a dune, a rampart, a submarine ladder, a beach.',
]

export interface TrapRow {
  label: string
  detail: string
}

export const traps: TrapRow[] = [
  {
    label: 'Closed Mondays',
    detail:
      'Museum of the Second World War (Gdańsk) · ORP Błyskawica · Deutsches Technikmuseum (Berlin) · Polish Aviation Museum (Kraków)',
  },
  {
    label: 'Malbork Mondays',
    detail: 'Free — but grounds only. Interiors unavailable at any price. Hence Sunday.',
  },
  {
    label: 'Closed Wednesdays',
    detail: 'Bundeswehr Military History Museum, Dresden — we go Friday, fine',
  },
  { label: 'Free day', detail: 'WWII Museum Gdańsk = Tuesday (2,500-visitor cap, shorter hours)' },
  {
    label: 'Open 7 days',
    detail: 'Malbork paid routes · Westerplatte · Słowiński dunes · Peenemünde · U-461 · Fort Gerharda · Bastei',
  },
  { label: 'Capacity-capped', detail: 'Malbork: 500/hour — book the slot' },
  { label: 'Cash only', detail: 'Elbląg Canal museum (Izba Historii)' },
  { label: 'Guided-tour only', detail: 'Fort Gerharda' },
]

export const campingNote = {
  title: 'Camping — Poland, Germany, Denmark',
  body: 'Poland — "Zanocuj w lesie" free legal wild camping: State Forests have opened 600,000+ hectares across 425 forest districts to legal bivouacking; groups up to 9 people, up to 2 consecutive nights, no notification needed. Six of you fits comfortably. BUT August is peak fire-risk season, and forest entry bans (zakaz wstępu do lasu) are routinely imposed exactly then — budget for paid campsites and treat any free forest night as a bonus. If it is open: no water, no toilets, no bins, no car park — park legally outside and carry your kit in; open fires only where explicitly permitted, gas stoves depend on the local forest district; boundaries are not signposted — navigate with the mBDL app or the forest map portal. Germany — no Boofen: sleeping under the sandstone overhangs is legal only 16 June–31 Jan, only at the 58 designated sites, and only in direct connection with rock climbing; book a campsite. Denmark — the family\'s garden in Alling if at all possible; a Camping Key Europe card is often expected at Danish sites (buy on arrival); Danish campsites charge per person, which hurts badly at ×6.',
  link: { label: 'bdl.lasy.gov.pl — forest map', url: 'https://bdl.lasy.gov.pl/portal/mapy' },
}

export const verifyList: string[] = [
  'Scandlines fare class and passenger inclusion for 9 Aug — book first, verify second',
  'Malbork Historical Route: family-ticket rules for 2 adults + 4 kids (cap is 2 guardians)',
  'Elbląg Canal: which cruise — the short Buczyniec cruise (what this schedule assumes) vs the full Elbląg–Ostróda day',
  'WWII Museum Gdańsk: whether free-Tuesday tickets can be reserved online, and the exact August closing time',
  'Dresden MHM: under-18 admission policy',
  'Danmarks Flymuseum Stauning: Wednesday opening in August',
  'Polish forest fire bans, closer to the date (bdl.lasy.gov.pl)',
  'Świna tunnel toll status for cars',
  'Green Umweltplakette for Dresden — order before departure',
  'Bikes: do you have a rack for six? If yes, Hel (D5) and Łeba (D6) both improve substantially, and Usedom has good flat coastal paths too. If not, rent locally — Łeba and Hel both have plenty of cheap rental.',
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
