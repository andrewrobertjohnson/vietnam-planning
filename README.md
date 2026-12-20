# Vietnam or Java, 2 to 17 April 2027

Open `index.html` in a browser and select Vietnam or Java. Both itineraries and photos work offline. Booking and credit links open external sites.

To serve the same page on localhost, run this in the project directory:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit <http://127.0.0.1:8000/>. Press Ctrl+C to stop the server.

`itinerary.js` assumes arrival on 2 April and departure on 17 April. Vietnam uses the group prices from `Vietnam Trip Itinerary.rtf`, split four ways, plus the updated flight fare. The shorter Pù Luông and Hanoi stays still need new quotes. Java follows `Travel Plans.md`. Its estimate includes both flights and the main stays, not the alternatives. Airbnb and Agoda showed prices for four adults on 20 December 2026. Booking.com showed approximate nightly prices, which the plan multiplies by two rooms and the number of nights.

The group is now five. Per-person prices still divide each four-person quote by four, so they are approximate for five, and the totals are unchanged. Stay cards also show an approximate cost for five, and the Java booking links search for five adults.

Each tab shows the base price and the total with planned excursions. Skipping Hang Én leaves one night in Phong Nha unpriced. The Java excursions use rounded GBP estimates from published tour prices, not confirmed April bookings.

Run `python3 check_site.py` with Chrome or Chromium installed to check both itineraries.
