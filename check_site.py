"""Smoke test the offline site with local Chrome or Chromium."""

from pathlib import Path
from shutil import which
from subprocess import check_output
from tempfile import TemporaryDirectory

CHECKS = """
<script>
document.addEventListener('DOMContentLoaded', () => {
  const get = id => document.getElementById(id);
  function check(condition, message) {
    if (!condition) throw new Error(message);
  }
  function choose(name, fare, total, withExtras, nights) {
    const tab = get(name + '-tab');
    check(tab.querySelector('.fare').textContent.includes(total + ' per person'), name + ' tab total');
    check(tab.textContent.includes(withExtras + ' with planned excursions'), name + ' tab extras');
    tab.click();
    check(!get('plan').hidden && !get('main-nav').hidden, 'Plan not visible');
    check(document.querySelectorAll('[aria-selected=true]').length === 1 &&
      tab.getAttribute('aria-selected') === 'true', 'Tab selection');
    check(get('flight-price').textContent === fare, 'Flight fare');
    check(get('flight-route').textContent.includes('via Doha'), 'Stopover');
    for (const id of ['total', 'ledger-total']) check(get(id).textContent === total, id);
    for (const id of ['with-extras', 'ledger-with-extras']) check(get(id).textContent === withExtras, id);
    for (const id of ['nights', 'ledger-nights']) check(get(id).textContent === '15', id);
    check(get('party').textContent === '5', 'Travel party');
    const prices = [...get('optional-ledger').rows].map(row => row.cells[2].textContent);
    check(prices.join() === (name === 'java' ? '£40,£51,£22' : '£275'), name + ' extras');
    check([...document.querySelectorAll('.extras .listing')].every(a => a.href.startsWith('https:')) &&
      document.querySelectorAll('.extras .listing').length === prices.length, name + ' tour links');
    const stops = get('stops').children;
    check(stops.length === nights.length && get('index').children.length === nights.length, 'Stop count');
    let day = 2;
    nights.forEach((count, i) => {
      const tag = stops[i].querySelector('.night-tag').textContent;
      check(tag.startsWith(`${day} to ${day + count} Apr`), tag);
      check(get('index').children[i].hash === '#' + stops[i].id, 'Route link');
      day += count;
    });
    check(day === 17, 'Departure date');
    const cards = [...document.querySelectorAll('.booking.stay')];
    check(cards.length === (name === 'java' ? 10 : 9), name + ' stay, tour and train count');
    for (const card of cards) {
      const img = card.querySelector('img');
      check(img && img.offsetHeight >= 100, 'Missing stay photo');
      check(card.classList.contains('rail') || card.querySelector('.listing'), 'Missing stay link');
    }
    for (const img of document.images) {
      check(img.alt && img.getAttribute('src').startsWith('images/'), img.src);
      photos.add(img.src);
    }
  }
  const photos = new Set();
  try {
    check(get('plan').hidden && get('main-nav').hidden && !get('stops').childElementCount,
      'An itinerary is visible before selection');
    check(!document.querySelector('[aria-selected=true]'), 'Trip already selected');
    check(get('java-tab').textContent.includes('£1,330.48 per person'), 'Initial Java total');
    choose('vietnam', '£742', '£1,162.25', '£1,437.25', [2, 3, 2, 3, 3, 1, 1]);
    check([...get('ledger').rows].map(row => row.cells[2].textContent).join() ===
      '£742,£39.75,£124,£40,£30,£88.75,£58,£39.75', 'Vietnam excluding Hang Én');
    const sleeper = get('night-train').querySelector('.booking.rail img');
    check(sleeper && sleeper.getAttribute('src') === 'images/sleeper.jpg' && sleeper.alt, 'Sleeper photo');
    check(!document.querySelector('.flight.domestic'), 'Domestic flight shown for Vietnam');
    choose('java', '£685', '£1,330.48', '£1,443.48', [1, 3, 3, 3, 4, 1]);
    check(get('budget-intro').textContent.includes('£558.48 for accommodation and £772 for flights'), 'Java subtotals');
    check([...document.querySelectorAll('.stay b')].map(b => b.textContent).join() ===
      '£57,£103.23,£90,£110,£31,£11.50,£115,£94,£14.75,£57', 'Java prices including alternatives');
    check([...get('ledger').rows].map(row => row.cells[2].textContent).join() ===
      '£685,£87,£57,£103.23,£90,£121.50,£129.75,£57', 'Java costs excluding alternatives');
    check(get('yogyakarta').textContent.includes('Borobudur Temple'), 'Yogyakarta temple');
    const domestic = get('jakarta-return').querySelectorAll('.flight.domestic');
    check(domestic.length === 1 && domestic[0].querySelector('h4').textContent === 'Banyuwangi to Jakarta' &&
      domestic[0].querySelector('.price b').textContent === '£87', 'Domestic flight callout');
    check(get('banyuwangi').querySelectorAll('figure').length === 2 &&
      get('banyuwangi').textContent.includes('Teluk Hijau'), 'Ijen and Green Bay');
    const stays = [...document.querySelectorAll('#stops .stay .listing')];
    check(stays.length === 10 && !document.querySelector('#stops .ticket'), 'Java accommodation links');
    check(stays.map(link => {
      const q = new URL(link.href).searchParams;
      check((q.get('adults') || q.get('group_adults')) === '5', 'Java guest count');
      return q.get('checkin') || q.get('check_in') || q.get('checkIn');
    }).join() === '02,03,06,09,09,11,12,12,14,16'.split(',').map(d => '2027-04-' + d).join(), 'Java dates');
    choose('vietnam', '£742', '£1,162.25', '£1,437.25', [2, 3, 2, 3, 3, 1, 1]);
    document.body.replaceChildren();
    for (const src of photos) {
      const image = new Image();
      image.src = src;
      document.body.append(image);
    }
    window.addEventListener('load', () => {
      const missing = [...document.images].find(img => !img.naturalWidth);
      document.body.textContent = missing ? missing.src : 'Passed';
    });
  } catch (error) {
    document.body.textContent = error.message;
  }
});
</script>
"""

if __name__ == "__main__":
  root = Path(__file__).resolve().parent
  chrome = (
    which("chromium")
    or which("google-chrome")
    or "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
  )
  with TemporaryDirectory() as profile:
    test = Path(profile) / "check.html"
    html = (root / "index.html").read_text(encoding="utf-8")
    test.write_text(
      html.replace("<head>", f'<head><base href="{root.as_uri()}/">').replace(
        "</body>", CHECKS + "</body>"
      ),
      encoding="utf-8",
    )
    dom = check_output(
      [
        chrome,
        "--headless",
        "--disable-gpu",
        "--no-first-run",
        f"--user-data-dir={profile}",
        "--dump-dom",
        test.as_uri(),
      ],
      text=True,
    )
  assert ">Passed</body>" in dom, dom[-400:]
  print("Trip selection, dates, accommodation, costs and offline photos passed.")
