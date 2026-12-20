// The group is five, but the price quotes were for four. Per-person rates
// divide each quote by four, so they are approximate for five.
const travellers = 5;
const quotedFor = 4;
const hanoiHouse = {
  name: "Train Street house",
  kind: "Airbnb",
  group: 159,
  image: "hanoi-stay",
  alt: "Lanterns over the rooftop terrace of the Hanoi house",
  url: "https://www.airbnb.com/rooms/1420642194657994360",
  text: "A four-bedroom house in Hoàn Kiếm with a rooftop terrace overlooking the neighbourhood.",
};
const vietnamStops = [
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
    alt: "Aerial view of fishing boats and floating houses among the limestone islands off Cát Bà",
    caption: "Lan Ha Bay, Cát Bà",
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
    nights: 2,
    region: "Thanh Hóa",
    image: "terraces",
    alt: "Stepped rice terraces on the hills of Pù Luông Nature Reserve",
    caption: "Pù Luông Nature Reserve",
    story:
      "Head inland for two nights among the terraces. Spend the full day walking the paths between villages before continuing south.",
    items: [
      {
        name: "Pu Luong Roots Homestay",
        kind: "Homestay",
        group: 160,
        image: "puluong-stay",
        alt: "Bed under a thatched roof at Pu Luong Roots Homestay",
        url: "https://www.booking.com/hotel/vn/pu-luong-roots-homestay.en-gb.html",
        text: "Allow for the original three-night quote until we get a two-night price.",
      },
    ],
  },
  {
    id: "phong-nha",
    place: "Phong Nha",
    nights: 3,
    region: "Central Vietnam",
    image: "phongnha",
    alt: "A wooden boat on the underground river at the entrance to Phong Nha Cave",
    caption: "Phong Nha Cave",
    story:
      "Follow the Son River to Phong Nha. Spend two nights by the river and choose between camping inside Hang Én or booking a third night in town.",
    items: [
      {
        name: "Phong Nha Memory Homestay",
        kind: "Homestay",
        group: 120,
        image: "phongnha-stay",
        alt: "Phong Nha Memory Homestay lit up beside the water at night",
        url: "https://www.booking.com/hotel/vn/memory-homestay-bo-trach2.en-gb.html",
        text: "The base price covers two nights here. If you skip the camp, budget separately for a third night.",
      },
    ],
    excursions: [
      {
        name: "Hang Én cave camp",
        kind: "Overnight trek",
        perPerson: 1100 / quotedFor,
        image: "cave",
        alt: "Sunlight falling across the cavern at Hang Én",
        url: "https://oxalisadventure.com/tour/hang-en-adventure-cave-camp/",
        text: "Trek with Oxalis Adventure for two days and camp on the cave floor for one of the three Phong Nha nights. The trip plan allows £1,100 for four.",
      },
    ],
  },
  {
    id: "hoi-an",
    place: "Hội An / Huế",
    nights: 3,
    region: "Central coast",
    image: "hoian",
    alt: "Rows of colourful silk lanterns glowing in a Hội An shop at night",
    caption: "Hội An lanterns",
    second: {
      image: "hue",
      alt: "The tiered roofs and stone ramparts of the Meridian Gate at the Imperial City in Huế",
      caption: "Ngọ Môn, Huế",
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
        image: "sleeper",
        alt: "Blue and red sleeper carriages of the SE8 Da Nang to Hanoi train at a station platform",
        text: "One night in a sleeper berth. The plan does not specify a departure station or cabin class. Da Nang is the closest main station to Hội An.",
      },
    ],
  },
  {
    id: "hanoi-return",
    place: "Hanoi, again",
    nights: 1,
    region: "Northern Vietnam",
    image: "hanoi-return",
    alt: "A red locomotive between the narrow shopfronts on Hanoi Train Street",
    caption: "Train Street, Hanoi",
    story:
      "Return to the same house for one last night. Walk around the lake and stop for phở before flying home on 17 April.",
    items: [
      {
        ...hanoiHouse,
        text: "One night on the return. The budget keeps the two-night quote until we confirm the shorter stay.",
      },
    ],
  },
];

function bookingEstimate(slug, start, nights, nightly) {
  const date = (day) => `2027-04-${String(day).padStart(2, "0")}`;
  const query = new URLSearchParams({
    checkin: date(start),
    checkout: date(start + nights),
    group_adults: String(travellers),
    no_rooms: "2",
    group_children: "0",
    selected_currency: "GBP",
  });
  return {
    url: `https://www.booking.com/hotel/id/${slug}.en-gb.html?${query}`,
    group: nightly * 2 * nights,
    rate: `Booking.com estimate: £${nightly} per room per night for two rooms`,
  };
}
const orient = {
  name: "The Orient Jakarta",
  kind: "Hotel",
  image: "orient-stay",
  alt: "A bedroom at The Orient with floor-to-ceiling windows overlooking Jakarta",
  text: "One night on arrival and another before the flight home.",
};
const javaStops = [
  {
    id: "jakarta",
    place: "Jakarta",
    nights: 1,
    region: "Capital region",
    image: "jakarta",
    alt: "Jakarta's towers lit up beneath a deep blue evening sky",
    caption: "Jakarta at dusk",
    story:
      "Land in Jakarta via Doha. Check in at The Orient and keep the evening free. If the flight arrives early, walk around the old town at Kota Tua.",
    items: [{ ...orient, ...bookingEstimate("the-orient-jakarta", 2, 1, 114) }],
  },
  {
    id: "yogyakarta",
    place: "Yogyakarta",
    nights: 3,
    region: "Central Java",
    image: "yogya",
    alt: "Stone stupas on Borobudur's upper terrace at sunrise, with mist over the hills",
    caption: "Borobudur Temple, near Yogyakarta",
    story:
      "Take the train from Jakarta on 3 April. Allow six to seven hours. Spend the evening on Malioboro Street. Visit the palace on the 4th before the mountain overnight, then return on the 5th. The mountain night is one of the three, not an extra stay.",
    items: [
      {
        name: "Villa Mirsa, Ngaglik",
        image: "villa-stay",
        alt: "Villa Mirsa's timber balconies and garden beyond the long swimming pool",
        kind: "Airbnb",
        url: "https://www.airbnb.com/rooms/1561234013650367431?adults=5&check_in=2027-04-03&check_out=2027-04-06&currency=GBP",
        group: 412.92,
        rate: "Airbnb quote: entire three-bedroom villa for three nights",
        text: "Use the house as a base either side of the mountain trip. Confirm the mountain, guide and pickup before booking.",
      },
    ],
  },
  {
    id: "karimunjawa",
    place: "Karimunjawa",
    nights: 3,
    region: "Java Sea",
    image: "karimunjawa",
    alt: "Aerial view of white sand and turquoise reefs around a forested island",
    caption: "Karimunjawa National Park",
    story:
      "Travel to Jepara for the ferry on 6 April. Check both sailings before booking. If the boat leaves too early, spend 5 April in Jepara instead of Yogyakarta. Use the 7th for a snorkelling trip and the 8th for the beach.",
    items: [
      {
        name: "Eco Casa Resort",
        image: "eco-stay",
        alt: "A palm-shaded pool and beachfront bungalows at Eco Casa",
        kind: "Island stay",
        ...bookingEstimate("eco-casa-resort", 6, 3, 60),
        text: "Three nights on the island. Arrange a lift from the harbour and confirm the return boat for 9 April.",
      },
    ],
  },
  {
    id: "malang",
    place: "Malang & Mount Bromo",
    nights: 3,
    region: "East Java",
    image: "bromo",
    alt: "A plume rising from Mount Bromo above the clouds",
    caption: "Mount Bromo",
    second: {
      image: "tumpak",
      alt: "Streams of water falling over the cliff at Tumpak Sewu",
      caption: "Tumpak Sewu",
    },
    story:
      "Keep 9 April for the ferry back to Jepara and the long drive east. If you want the Bromo sunrise tour, aim for the 10th or 11th. Move to Tumpak Sewu on the 11th. A morning hike on the 12th needs a local start to leave time for Banyuwangi.",
    items: [
      {
        name: "ARTOTEL Cabin Bromo",
        image: "cabin-stay",
        alt: "A hillside cabin at ARTOTEL overlooking the Bromo valley at sunrise",
        kind: "Mount Bromo · 2 nights",
        ...bookingEstimate("artotel-cabin-bromo", 9, 2, 110),
        text: "Stay near Bromo on 9 and 10 April. Confirm the early jeep pickup for the sunrise viewpoint.",
      },
      {
        name: "Gubuk Ndeso Bromo",
        image: "gubuk-stay",
        alt: "The courtyard and pitched roofs at Gubuk Ndeso in the evening",
        kind: "Cheaper alternative",
        alternative: true,
        ...bookingEstimate("gubuk-ndeso-homestay-probolinggo", 9, 2, 31),
        text: "Choose this instead of ARTOTEL for the same two nights.",
      },
      {
        name: "Artha Cottages",
        image: "artha-stay",
        alt: "Artha Cottages around a curved pool in a tropical garden",
        kind: "Tumpak Sewu · 1 night",
        ...bookingEstimate("artha-cottages", 11, 1, 23),
        text: "Stay here on 11 April. Check trail conditions locally before walking down to the falls.",
      },
    ],
    excursions: [
      {
        name: "Mount Bromo sunrise by private 4×4",
        kind: "Jeep tour · 10 or 11 April",
        perPerson: 40,
        url: "https://www.ijenexpedition.com/mount-bromo-midnight-tour-from-malang/",
        text: "Ijen Expedition lists IDR 950,000 each for four, including a private jeep, guide and park entry. The tour starts in Malang. Ask for pickup and a revised price from your Bromo hotel.",
      },
      {
        name: "Tumpak Sewu waterfall hike",
        kind: "Private guided hike · 12 April",
        perPerson: 51,
        url: "https://tumpaksewu.com/best-tumpak-sewu-tours/",
        text: "TumpakSewu.com lists a private day trip from US$65 each, including a guide and entry. The 10 to 12-hour tour from Malang or Surabaya is too long for the onward drive. Request a shorter hike from Artha Cottages instead. The local price is unconfirmed.",
      },
    ],
  },
  {
    id: "banyuwangi",
    place: "Banyuwangi",
    nights: 4,
    region: "East Java",
    image: "ijen",
    alt: "The turquoise lake inside the crater at Kawah Ijen",
    caption: "Kawah Ijen",
    second: {
      image: "green-bay",
      alt: "A driftwood frame on the sand looking out over the turquoise water at Green Bay",
      caption: "Green Bay, Teluk Hijau",
    },
    story:
      "Spend 12 and 13 April near Ijen. Choose an early crater hike or a morning at the resort. On the 14th move to the coast for two nights. Visit Green Bay and ask about a guided turtle watch at Sukamade on the 15th.",
    items: [
      {
        name: "Ijen Resort and Villas",
        image: "ijen-resort-stay",
        alt: "A mountain reflected in the infinity pool at Ijen Resort and Villas",
        kind: "Ijen · 2 nights",
        ...bookingEstimate("ijen-resort-and-villas", 12, 2, 115),
        text: "Arrange the trailhead transfer from the resort for 13 April.",
      },
      {
        name: "Lintang Luku Tent Resort Ijen",
        image: "tent-stay",
        alt: "View from a tent at Lintang Luku across a private terrace into the palms",
        kind: "Ijen alternative",
        alternative: true,
        ...bookingEstimate("kunang-kunang-tent-resort", 12, 2, 94),
        text: "The Kunang Kunang link now lists this resort. Choose it instead of Ijen Resort and Villas.",
      },
      {
        name: "Java Turtle Lodge Meru Betiri",
        image: "turtle-stay",
        alt: "Timber verandas beside the garden path at Java Turtle Lodge",
        kind: "Green Bay · 2 nights",
        url: "https://www.agoda.com/en-gb/java-turtle-homestay/hotel/banyuwangi-id.html?checkIn=2027-04-14&los=2&rooms=2&adults=5&children=0&currencyCode=GBP",
        group: 59,
        rate: "Agoda quote: two double rooms for two nights, including breakfast and taxes",
        text: "Check the drive to Banyuwangi airport before choosing the flight on 16 April.",
      },
    ],
    excursions: [
      {
        name: "Ijen crater hike",
        kind: "Private guided hike · 13 April",
        perPerson: 22,
        url: "https://www.ijenexpedition.com/ijen-crater-tour-1-day-from-banyuwangi/",
        text: "Ijen Expedition lists IDR 525,000 each for four from Banyuwangi, including private transport, a guide, park entry and a gas mask. Confirm resort pickup and park access. The required medical certificate costs extra.",
      },
    ],
  },
  {
    id: "jakarta-return",
    place: "Back to Jakarta",
    nights: 1,
    region: "Return flight",
    flight: {
      route: "Banyuwangi to Jakarta",
      note: "16 April. Airline and times to confirm.",
    },
    image: "jakarta-return",
    alt: "Jakarta's skyline silhouetted against the orange sky at sunset",
    caption: "Sunset over Jakarta",
    story:
      "Fly from Banyuwangi to Jakarta on 16 April. Stay at The Orient again so a domestic delay is less likely to affect the international flight home on the 17th.",
    items: [
      {
        ...orient,
        ...bookingEstimate("the-orient-jakarta", 16, 1, 114),
        image: "orient-lounge-stay",
        alt: "Green sofas and a long bar in the double-height lounge at The Orient",
      },
    ],
  },
];

const vietnam = {
  name: "Vietnam",
  stops: vietnamStops,
  airport: "Hanoi",
  flight: 742,
  intro:
    "Start in Hanoi, head out to the islands, then follow the rice terraces and limestone caves south. After Hội An, take the night train back to Hanoi.",
  timing:
    "The original route takes 17 nights. This 15-night option cuts Pù Luông from three nights to two and the final Hanoi stay from two to one. If you land on 3 April, cut the first Hanoi stay to one night too.",
  budgetIntro:
    "The base price includes flights, listed stays, the Lan Ha Bay overnight and the night train. Hang Én is optional. If you skip it, the third night in Phong Nha still needs a price.",
  note: "Per-person prices split the four-person quotes, so they are approximate for five. The estimate keeps the original quotes for Pù Luông and the final Hanoi stay until we reprice them. Meals and transfers are extra unless listed. The cave camp does not add a night to the trip.",
};
const java = {
  name: "Java",
  stops: javaStops,
  airport: "Jakarta",
  flight: 685,
  domestic: 87,
  intro:
    "Cross Java by train from Jakarta, take the ferry to Karimunjawa, then head east for Bromo, Tumpak Sewu and Ijen. Finish on the coast before flying back to Jakarta.",
  timing:
    "All 15 nights fit if you land on 2 April and fly home on the 17th. If you land on the 3rd, take the train straight to Yogyakarta if time allows. Otherwise cut one island night, subject to ferry dates. Keep the final night in Jakarta.",
  budgetIntro:
    "The base price uses ARTOTEL and Ijen Resort and Villas, not the alternatives. The three guided trips below are optional.",
  note: "Checked 20 December 2026 for four adults; per-person prices are approximate for five. Airbnb and Agoda showed full-stay prices. Booking.com estimates assume two rooms. Tour estimates use published rates rounded to the nearest pound at £1 = IDR 23,560 or US$1.278. Confirm April 2027 rates and pickup points. Other transport, ferries, meals and unlisted activities are extra.",
};

const money = (value) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
  }).format(value);
const byId = (id) => document.getElementById(id);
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
const perPerson = (item) => item.perPerson ?? item.group / quotedFor;
const groupCost = (item) => Math.round(perPerson(item) * travellers);
function flightCallout(route, note, fare) {
  const icon = el("span", "flight-icon", "✈");
  icon.setAttribute("aria-hidden", "true");
  return el(
    "div",
    "flight domestic",
    icon,
    el(
      "div",
      "",
      el("span", "eyebrow", "Domestic flight"),
      el("h4", "", route),
      el("p", "", note),
    ),
    el("div", "price", el("b", "", money(fare)), el("small", "", "per person")),
  );
}
function itemCard(item) {
  const copy = el(
    "div",
    "booking-copy",
    el("span", "eyebrow", item.kind),
    el("h4", "", item.name),
    el("p", "", item.text),
  );
  if (item.rate) {
    copy.append(
      el(
        "p",
        "rate",
        `${item.rate} · ${money(item.group)} for four, about ${money(groupCost(item))} for five.`,
      ),
    );
  }
  const price = el(
    "div",
    "price",
    el("b", "", money(perPerson(item))),
    el("small", "", "per person"),
  );
  if (item.kind === "Rail fare") {
    copy.append(el("div", "stay-foot", price));
    return el("div", "booking stay rail", photo(item), copy);
  }
  const tour = item.perPerson != null || item.kind === "Boat excursion";
  const link = el("a", "listing", tour ? "View tour ↗" : "View stay ↗");
  link.href = item.url;
  copy.append(el("div", "stay-foot", price, link));
  if (!item.image) return el("div", "booking excursion", copy);
  return el("div", "booking stay", photo(item), copy);
}
function ledgerRow(place, count, cost, body = "ledger") {
  const label = Object.assign(el("th", "", place), { scope: "row" });
  byId(body).append(
    el("tr", "", label, el("td", "", count), el("td", "", money(cost))),
  );
}
function renderStop(s, i, start, trip) {
  const range = `${start} to ${start + s.nights} Apr · ${s.nights} night${s.nights === 1 ? "" : "s"}`;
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
  );
  if (s.flight)
    section.append(flightCallout(s.flight.route, s.flight.note, trip.domestic));
  section.append(
    el(
      "div",
      "eyebrow stay-heading",
      s.items[0].kind === "Rail fare" ? "Overnight travel" : "Where to stay",
    ),
    el("div", "bookings", ...s.items.map(itemCard)),
  );
  if (s.excursions) {
    section.append(
      el(
        "div",
        "eyebrow stay-heading",
        "Optional extras · not in the base price",
      ),
      el("div", "bookings extras", ...s.excursions.map(itemCard)),
    );
  }
  section.id = s.id;
  section.setAttribute("aria-labelledby", heading.id);
  byId("stops").append(section);
  byId("index").append(
    Object.assign(el("a", "", el("span", "", number(i + 1)), s.place), {
      href: `#${s.id}`,
    }),
  );
}

function showTrip(trip, tab, budget) {
  const { flights, stopCosts, stopTotal, total, extras, withExtras } = budget;
  const plan = byId("plan");
  plan.setAttribute("aria-labelledby", tab.id);
  for (const button of tabs) {
    button.setAttribute("aria-selected", String(button === tab));
    button.tabIndex = button === tab ? 0 : -1;
  }
  for (const id of ["stops", "index", "ledger", "optional-ledger"])
    byId(id).replaceChildren();
  byId("route-title").textContent = `${trip.name} in April.`;
  byId("route-intro").textContent = trip.intro;
  byId("timing").textContent = trip.timing;
  byId("flight-route").textContent = `To ${trip.airport} via Doha`;
  byId("flight-price").textContent = money(trip.flight);
  byId("budget-intro").textContent = trip.budgetIntro;
  byId("budget-note").textContent = trip.note;
  byId("party").textContent = travellers;

  ledgerRow(`${trip.airport} via Doha`, "n/a", trip.flight);
  if (trip.domestic) ledgerRow("Banyuwangi to Jakarta flight", "n/a", trip.domestic);
  let nights = 0;
  trip.stops.forEach((stop, i) => {
    renderStop(stop, i, 2 + nights, trip);
    nights += stop.nights;
    ledgerRow(stop.place, stop.nights, stopCosts[i]);
  });
  if (trip === java) {
    byId("budget-intro").prepend(
      `Per person: ${money(stopTotal)} for accommodation and ${money(flights)} for flights. `,
    );
  }
  for (const extra of extras)
    ledgerRow(extra.name, "", extra.perPerson, "optional-ledger");
  for (const id of ["total", "ledger-total"])
    byId(id).textContent = money(total);
  for (const id of ["with-extras", "ledger-with-extras"])
    byId(id).textContent = money(withExtras);
  for (const id of ["nights", "ledger-nights"]) byId(id).textContent = nights;
  byId("main-nav").hidden = false;
  plan.hidden = false;
  markStop();
}

const tabs = [...document.querySelectorAll('[role="tab"]')];
tabs.forEach((tab, i) => {
  const trip = [vietnam, java][i];
  const flights = trip.flight + (trip.domestic ?? 0);
  const stopCosts = trip.stops.map((stop) =>
    stop.items
      .filter((item) => !item.alternative)
      .reduce((sum, item) => sum + perPerson(item), 0),
  );
  const stopTotal = stopCosts.reduce((sum, cost) => sum + cost, 0);
  const total = flights + stopTotal;
  const extras = trip.stops.flatMap((stop) => stop.excursions ?? []);
  const withExtras = extras.reduce(
    (sum, extra) => sum + extra.perPerson,
    total,
  );
  tab
    .querySelector(".fare")
    .append(
      `Base: ${money(total)} per person`,
      document.createElement("br"),
      `${money(withExtras)} with planned excursions`,
      document.createElement("br"),
      `Includes flights to ${trip.airport} via Doha`,
    );
  tab.addEventListener("click", () => {
    showTrip(trip, tab, {
      flights,
      stopCosts,
      stopTotal,
      total,
      extras,
      withExtras,
    });
    tab.parentElement.scrollIntoView({ block: "start" });
  });
  tab.addEventListener("keydown", (event) => {
    const target = { ArrowLeft: 1 - i, ArrowRight: 1 - i, Home: 0, End: 1 }[
      event.key
    ];
    if (target == null) return;
    event.preventDefault();
    tabs[target].focus();
  });
});

function markStop() {
  const links = byId("index").children;
  let current;
  for (const stop of byId("stops").children)
    if (stop.getBoundingClientRect().top < window.innerHeight * 0.4)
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
