const travellers = 4;
const flight = 387;
const hanoiHouse = {
  name: "Train Street house",
  kind: "Airbnb",
  group: 159,
  image: "hanoi-stay",
  alt: "Lanterns over the rooftop terrace of the Hanoi house",
  url: "https://www.airbnb.com/rooms/1420642194657994360",
  text: "A four-bedroom house in Hoàn Kiếm with a rooftop terrace overlooking the neighbourhood.",
};
const stops = [
  {
    id: "hanoi",
    place: "Hanoi",
    nights: 2,
    region: "Northern Vietnam",
    image: "hanoi",
    alt: "Turtle Tower reflected in Hoàn Kiếm Lake",
    caption: "Hoàn Kiếm Lake",
    story:
      "Ease into the trip with a lap of the lake, coffee in the Old Quarter and dinner a short walk from the house.",
    items: [hanoiHouse],
  },
  {
    id: "cat-ba",
    place: "Cát Bà",
    nights: 3,
    region: "Gulf of Tonkin",
    image: "catba",
    alt: "Kayakers on the green water below a cliff in Lan Ha Bay",
    caption: "Lan Ha Bay",
    story:
      "Trade the city for the bay. Spend two nights on the island and one at a floating homestay, with a paddle after dark to look for glowing plankton.",
    items: [
      {
        name: "Dung Boutique Inn",
        kind: "Hotel",
        group: 140,
        image: "catba-stay",
        alt: "Bay-facing bedroom at Dung Boutique Inn",
        url: "https://www.booking.com/hotel/vn/dung-boutique-inn.en-gb.html",
        text: "The island base on either side of the water excursion.",
      },
      {
        name: "Lan Ha Bay overnight",
        kind: "Boat excursion",
        group: 356,
        image: "boat",
        alt: "Blue bioluminescence during the operator’s night excursion",
        url: "https://catbagreentrail.com/2-days-1-night-tour-with-plankton-excursion-at-night/",
        text: "Two days with Cat Ba Green Trail, including the floating homestay and night kayaking.",
      },
    ],
  },
  {
    id: "pu-luong",
    place: "Pù Luông",
    nights: 3,
    region: "Thanh Hóa",
    image: "terraces",
    alt: "Stepped rice terraces on the hills of Pù Luông Nature Reserve",
    caption: "Pù Luông Nature Reserve",
    story:
      "Head inland for three nights among the terraces. Leave time to walk the paths between villages and watch the light move across the paddies.",
    items: [
      {
        name: "Pu Luong Roots Homestay",
        kind: "Homestay",
        group: 160,
        image: "puluong-stay",
        alt: "Bed under a thatched roof at Pu Luong Roots Homestay",
        url: "https://www.booking.com/hotel/vn/pu-luong-roots-homestay.en-gb.html",
        text: "A rural homestay for the full three-night stop.",
      },
    ],
  },
  {
    id: "phong-nha",
    place: "Phong Nha",
    nights: 3,
    region: "Central Vietnam",
    image: "phongnha",
    alt: "Boats on the river beneath forested limestone peaks at Phong Nha",
    caption: "Phong Nha river country",
    story:
      "Follow the river to Phong Nha, then head into the forest on foot. One of the three nights here is spent inside Hang Én itself.",
    items: [
      {
        name: "Phong Nha Memory Homestay",
        kind: "Homestay",
        group: 120,
        image: "phongnha-stay",
        alt: "Phong Nha Memory Homestay lit up beside the water at night",
        url: "https://www.booking.com/hotel/vn/memory-homestay-bo-trach2.en-gb.html",
        text: "Two nights above ground at the riverside homestay.",
      },
      {
        name: "Hang Én cave camp",
        kind: "Overnight trek",
        group: 1100,
        image: "cave",
        alt: "Sunlight falling across the cavern at Hang Én",
        url: "https://oxalisadventure.com/tour/hang-en-adventure-cave-camp/",
        text: "A guided two-day trek with Oxalis Adventure and a night camping on the cave floor.",
      },
    ],
  },
  {
    id: "hoi-an",
    place: "Hội An / Huế",
    nights: 3,
    region: "Central coast",
    image: "hoian",
    alt: "A bicycle outside a yellow merchant house in Hội An",
    caption: "Hội An Ancient Town",
    second: {
      image: "hue",
      alt: "Stone steps and a gateway in Huế",
      caption: "Huế",
    },
    story:
      "The plan pairs Hội An and Huế for this stretch of coast. The listed villa is in Hội An; no separate Huế stay is budgeted.",
    items: [
      {
        name: "Riverside pool villa",
        kind: "Airbnb",
        group: 355,
        image: "hoian-stay",
        alt: "Pool and dining area at the four-bedroom villa in Hội An",
        url: "https://www.airbnb.co.uk/rooms/1539751232995631575",
        text: "Four bedrooms and a pool, with the old town close by.",
      },
    ],
  },
  {
    id: "night-train",
    place: "The night train",
    nights: 1,
    region: "Northbound",
    image: "train",
    alt: "The railway running through green fields in central Vietnam",
    caption: "The railway in Quảng Nam",
    story:
      "Turn north for Hanoi. This night is on the railway rather than in a hotel.",
    items: [
      {
        name: "Overnight train to Hanoi",
        kind: "Rail fare",
        group: 232,
        text: "One night in transit. The plan does not specify a departure station or cabin class.",
      },
    ],
  },
  {
    id: "hanoi-return",
    place: "Hanoi, again",
    nights: 2,
    region: "Northern Vietnam",
    image: "hanoi-return",
    alt: "Turtle Tower framed by branches on Hoàn Kiếm Lake",
    caption: "Back by Hoàn Kiếm Lake",
    story:
      "Return to the same house for the last two nights. There is time for a favourite bowl of phở and one more walk around the lake before heading home.",
    items: [hanoiHouse],
  },
];

const money = (value) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
  }).format(value);
const share = (stop) =>
  stop.items.reduce((sum, item) => sum + item.group / travellers, 0);
const total = stops.reduce((sum, stop) => sum + share(stop), flight);
const nights = stops.reduce((sum, stop) => sum + stop.nights, 0);
const byId = (id) => document.getElementById(id);
for (const id of ["total", "ledger-total"]) byId(id).textContent = money(total);
for (const id of ["nights", "ledger-nights"]) byId(id).textContent = nights;
byId("flight-price").textContent = money(flight);
const number = (n) => String(n).padStart(2, "0");
function el(tag, className, ...children) {
  const node = document.createElement(tag);
  node.className = className;
  node.append(...children);
  return node;
}
function photo({ image, alt }) {
  return Object.assign(el("img", ""), {
    src: `images/${image}.jpg`,
    alt,
    loading: "lazy",
  });
}
function itemCard(item) {
  const copy = el(
    "div",
    "booking-copy",
    el("span", "eyebrow", item.kind),
    el("h4", "", item.name),
    el("p", "", item.text),
  );
  if (item.url) {
    const tour = ["Overnight trek", "Boat excursion"].includes(item.kind);
    copy.append(
      Object.assign(el("a", "listing", tour ? "View tour ↗" : "View stay ↗"), {
        href: item.url,
      }),
    );
  }
  const price = el(
    "div",
    "price",
    el("b", "", money(item.group / travellers)),
    el("small", "", "per person"),
  );
  return el(
    "div",
    "booking",
    item.image ? photo(item) : el("div", "ticket", "RAIL 01"),
    copy,
    price,
  );
}
function ledgerRow(place, count, cost) {
  const label = Object.assign(el("th", "", place), { scope: "row" });
  byId("ledger").append(
    el("tr", "", label, el("td", "", count), el("td", "", money(cost))),
  );
}
ledgerRow("Air China via Beijing", "n/a", flight);
let firstNight = 1;
stops.forEach((s, i) => {
  const last = firstNight + s.nights - 1;
  const range =
    s.nights === 1 ? `Night ${firstNight}` : `Nights ${firstNight} to ${last}`;
  firstNight = last + 1;
  const meta = el(
    "div",
    "stop-meta",
    el("span", "eyebrow", `Stop ${number(i + 1)}　/　${s.region}`),
    el("span", "night-tag", range),
  );
  const scenes = el("div", s.second ? "scenes pair" : "scenes");
  for (const scene of s.second ? [s, s.second] : [s])
    scenes.append(
      el("figure", "", photo(scene), el("figcaption", "", scene.caption)),
    );
  const heading = Object.assign(el("h3", "", s.place), { id: `title-${s.id}` });
  const section = el(
    "section",
    "stop",
    meta,
    heading,
    el("p", "story", s.story),
    scenes,
    el("div", "bookings", ...s.items.map(itemCard)),
  );
  section.id = s.id;
  section.setAttribute("aria-labelledby", heading.id);
  byId("stops").append(section);
  byId("index").append(
    Object.assign(el("a", "", el("span", "", number(i + 1)), s.place), {
      href: `#${s.id}`,
    }),
  );
  ledgerRow(s.place, s.nights, share(s));
});
const links = byId("index").querySelectorAll("a");
function markStop() {
  let current;
  for (const stop of stops)
    if (byId(stop.id).getBoundingClientRect().top < window.innerHeight * 0.4)
      current = stop.id;
  if (byId("budget").getBoundingClientRect().top < window.innerHeight * 0.4)
    current = undefined;
  for (const link of links) {
    if (link.hash === `#${current}`)
      link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll", markStop, { passive: true });
markStop();
