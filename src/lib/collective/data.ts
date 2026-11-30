export const HUB =
  "https://maps.secondlife.com/secondlife/The%20Uuan%20Collective/132/115/22";
export const SOUNDCLOUD = "https://soundcloud.com/uuan-treves";
export const CALENDAR =
  "https://carlyletheassolutions.com/xash/calendar.html?club=YglFEKeR";
export const OAK_RADIO = "https://oakradio.com/";
export const STATION_STREAM = "http://uuan-treves.go-stream.live:8973/stream";
export const CONTACT_EMAIL = "thecollective9009@gmail.com";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/clubs", label: "Clubs" },
  { to: "/special-events", label: "Special Events" },
  { to: "/calendar", label: "Calendar" },
  { to: "/rentals", label: "Rentals" },
  { to: "/games", label: "Games" },
  { to: "/djs", label: "DJ's" },
  { to: "/hosts", label: "Hosts" },
  { to: "/contact", label: "Contact" },
] as const;

export type Club = {
  name: string;
  blurb: string;
  href: string;
  radio?: string;
};

export const CLUBS: Club[] = [
  {
    name: "The Pad",
    blurb:
      "A futuristic dream: huge dance floor, special effects, and music that keeps you moving all night. The place to let loose and get a little wild.",
    href: "http://maps.secondlife.com/secondlife/The%20Uuan%20Collective/127/187/1963",
  },
  {
    name: "The Pyramid",
    blurb:
      "A gift from friendly aliens who wanted to share our love of music. Celebrate the gift of sound while they learn from us about love and kindness. A truly magical place.",
    href: "http://maps.secondlife.com/secondlife/The%20Epitome/117/135/2505",
  },
  {
    name: "The Dock",
    blurb: "Waterfront nights, open sky, and a slower pulse. Come for the breeze, stay for the set.",
    href: "http://maps.secondlife.com/secondlife/The%20Epitome/64/72/23",
  },
  {
    name: "The Lagoon",
    blurb: "Open water and a slower night. Come for the breeze, stay for the music.",
    href: "http://maps.secondlife.com/secondlife/Plexus/41/48/21",
    radio: OAK_RADIO,
  },
  {
    name: "Oak Bar",
    blurb: "A neighborhood bar. Pull up a seat, order something cold, and stay for the set.",
    href: "https://maps.secondlife.com/secondlife/Plexus/57/56/2501",
    radio: OAK_RADIO,
  },
];

export const ARC =
  "https://maps.secondlife.com/secondlife/The%20Epitome/123/7/3226";
export const WAR =
  "https://maps.secondlife.com/secondlife/The%20Epitome/107/57/3123";

export const DJS = [
  { name: "Uuan", src: "/images/dj-uuan.jpg" },
  { name: "Jenny", src: "/images/dj-jenny.jpg" },
  { name: "Carlton", src: "/images/dj-carlton.jpg" },
  { name: "Kuma", src: "/images/dj-kuma.jpg" },
  { name: "Liam", src: "/images/dj-liam.png" },
  { name: "Pheaton", src: "/images/dj-pheaton.jpg" },
  { name: "Dalton", src: "/images/dj-dalton.png" },
  { name: "Dev", src: "/images/dj-just-dev.jpg" },
  { name: "Drew", src: "/images/dj-drew.jpg" },
  { name: "Tuka", src: "/images/dj-tuka.png" },
] as const;

export const HOSTS = [
  { role: "Host", name: "Keanu", src: "/images/host-keanu.png" },
  { role: "Host", name: "Morgrim", src: "/images/host-morgrim.jpg" },
  { role: "Host", name: "Sunshine", src: "/images/host-sunshine.png" },
  { role: "Host", name: "Kylie", src: "/images/host-kylie.png" },
  { role: "Host", name: "Brannon", src: "/images/host-brannon.jpg" },
  { role: "Host", name: "Benzie", src: "/images/host-benzie.jpg" },
  { role: "Host", name: "Beau", src: "/images/host-beau-2.jpg" },
  { role: "Bartender", name: "Sager", src: "/images/host-sager.png" },
] as const;

export const DJ_PHOTOS: Record<string, string> = {
  uuan: "/images/dj-uuan.jpg",
  kuma: "/images/dj-kuma.jpg",
  liam: "/images/dj-liam.png",
  pheaton: "/images/dj-pheaton.jpg",
  jenny: "/images/dj-jenny.jpg",
  dalton: "/images/dj-dalton.png",
  devon: "/images/dj-just-dev.jpg",
  drew: "/images/dj-drew.jpg",
  carlton: "/images/dj-carlton.jpg",
};

/** Roster ids the live board treats as having a stream on file. */
export const STREAM_DJS = new Set([
  "uuan",
  "jenny",
  "carlton",
  "kuma",
  "liam",
  "pheaton",
  "dalton",
  "devon",
  "drew",
]);

const DJ_MATCHERS: { id: string; display: string; needles: string[] }[] = [
  { id: "carlton", display: "DJ Carlton", needles: ["carlton"] },
  { id: "pheaton", display: "DJ Pheaton", needles: ["pheaton"] },
  { id: "dalton", display: "DJ Dalton", needles: ["dalton"] },
  { id: "devon", display: "DJ Dev", needles: ["devon", "bvcephalvs", "dj dev"] },
  { id: "uuan", display: "DJ Uuan", needles: ["uuan"] },
  { id: "kuma", display: "Kuma", needles: ["kuma", "bear mcgregor"] },
  { id: "liam", display: "DJ Liam", needles: ["liam"] },
  { id: "jenny", display: "DJ Jenny", needles: ["jenny"] },
  { id: "drew", display: "DJ Drew", needles: ["drew"] },
  { id: "tuka", display: "DJ Tuka", needles: ["tuka"] },
];

export function matchDj(title: string, performer: string) {
  const hay = `${title} ${performer}`.toLowerCase();
  return DJ_MATCHERS.find((dj) => dj.needles.some((needle) => hay.includes(needle))) ?? null;
}

const VENUES: { test: RegExp; name: string; href: string }[] = [
  {
    test: /pyramid/i,
    name: "The Pyramid",
    href: "http://maps.secondlife.com/secondlife/The%20Epitome/117/135/2505",
  },
  {
    test: /\bpad\b/i,
    name: "The Pad",
    href: "http://maps.secondlife.com/secondlife/The%20Uuan%20Collective/127/187/1963",
  },
  {
    test: /dock/i,
    name: "The Dock",
    href: "http://maps.secondlife.com/secondlife/The%20Epitome/64/72/23",
  },
  {
    test: /lagoon/i,
    name: "The Lagoon",
    href: "http://maps.secondlife.com/secondlife/Plexus/41/48/21",
  },
  {
    test: /oak/i,
    name: "Oak Bar",
    href: "https://maps.secondlife.com/secondlife/Plexus/57/56/2501",
  },
  {
    test: /beach/i,
    name: "The Beach",
    href: HUB,
  },
  {
    test: /818/i,
    name: "Club 818",
    href: HUB,
  },
];

export function matchVenue(raw: string) {
  const found = VENUES.find((venue) => venue.test.test(raw));
  if (found) return found;
  const name = smartCase(raw.trim());
  return name ? { name, href: null as string | null } : null;
}

export function smartCase(value: string) {
  return value.replace(/[A-Za-z]+/g, (word) => {
    if (word.toUpperCase() === "DJ") return "DJ";
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  });
}

export type EventPhoto = { src: string; alt: string; fit?: "contain" };

export const EVENT_GALLERIES: { title: string; photos: EventPhoto[] }[] = [
  {
    title: "The Graveyard — 2026",
    photos: [
      { src: "/images/event-graveyard-2026-00.jpg", alt: "The Graveyard flyer, Halloween 2026", fit: "contain" },
      { src: "/images/event-graveyard-2026-01.jpg", alt: "The Graveyard dance floor at sunset, 2026" },
      { src: "/images/event-graveyard-2026-02.jpg", alt: "The Graveyard circle, 2026" },
      { src: "/images/event-graveyard-2026-03.jpg", alt: "The Graveyard dancer in a cat mask, 2026" },
      { src: "/images/event-graveyard-2026-04.jpg", alt: "The Graveyard stage, 2026" },
      { src: "/images/event-graveyard-2026-05.jpg", alt: "The Graveyard neon floor, 2026" },
      { src: "/images/event-graveyard-2026-06.jpg", alt: "The Graveyard golden wings, 2026" },
      { src: "/images/event-graveyard-2026-07.jpg", alt: "The Graveyard dancers, 2026" },
      { src: "/images/event-graveyard-2026-08.jpg", alt: "The Graveyard at the rocks, 2026" },
      { src: "/images/event-graveyard-2026-09.jpg", alt: "The Graveyard horned dancer, 2026" },
    ],
  },
  {
    title: "The Rink — Christmas 2023",
    photos: [
      { src: "/images/event-rink-2023-00.jpg", alt: "The Rink flyer, Christmas 2023", fit: "contain" },
      { src: "/images/event-rink-2023-01.jpg", alt: "The Rink, Christmas 2023" },
      { src: "/images/event-rink-2023-02.jpg", alt: "The Rink dance floor, Christmas 2023" },
      { src: "/images/event-rink-2023-03.jpg", alt: "The Rink crowd, Christmas 2023" },
      { src: "/images/event-rink-2023-04.jpg", alt: "The Rink dancers, Christmas 2023" },
      { src: "/images/event-rink-2023-05.jpg", alt: "The Rink night set, Christmas 2023" },
      { src: "/images/event-rink-2023-06.jpg", alt: "The Rink mistletoe booth, Christmas 2023" },
      { src: "/images/event-rink-2023-07.jpg", alt: "The Rink holiday dance, Christmas 2023" },
      { src: "/images/event-rink-2023-08.jpg", alt: "The Rink ice skaters, Christmas 2023" },
      { src: "/images/event-rink-2023-09.jpg", alt: "The Rink dancers in the snow, Christmas 2023" },
    ],
  },
  {
    title: "Skyshrine — 2023",
    photos: [
      { src: "/images/event-skyshrine-2023-01.jpg", alt: "Skyshrine flyer, 2023", fit: "contain" },
      { src: "/images/event-skyshrine-2023-02.jpg", alt: "Skyshrine floating islands, 2023" },
      { src: "/images/event-skyshrine-2023-03.jpg", alt: "Skyshrine dance floor, 2023" },
      { src: "/images/event-skyshrine-2023-04.jpg", alt: "Skyshrine stage, 2023" },
      { src: "/images/event-skyshrine-2023-05.jpg", alt: "Skyshrine crowd, 2023" },
      { src: "/images/event-skyshrine-2023-06.jpg", alt: "Skyshrine dancers, 2023" },
      { src: "/images/event-skyshrine-2023-08.jpg", alt: "Skyshrine winged dancers, 2023" },
      { src: "/images/event-skyshrine-2023-09.jpg", alt: "Skyshrine trio, 2023" },
      { src: "/images/event-skyshrine-2023-10.jpg", alt: "Skyshrine white wings, 2023" },
      { src: "/images/event-skyshrine-2023-11.jpg", alt: "Skyshrine full dance floor, 2023" },
    ],
  },
];

export type Slot = {
  id: string;
  djId: string | null;
  displayName: string;
  venue: string | null;
  teleportHref: string | null;
  teleportLabel: string | null;
  startMs: number;
  endMs: number;
  calendarEndMs: number;
  startLabel: string;
  endLabel: string;
  rangeLabel: string;
  atLabel: string;
  hasStream: boolean;
};

export type Board = {
  live: Slot[];
  next: Slot | null;
  error?: boolean;
};
