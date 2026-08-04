# Lahore Restaurant Web Market — Research Notes

Research done August 2026 to inform the landing page design. Sources listed at
the bottom.

---

## 0. FortVista Eatery & Lodges — what the internet says

Everything below is sourced from public listings and used directly on the page.

**The business**

- **FortVista Eatery & Lodges** — a rooftop restaurant *and* a small hotel.
  Also listed historically as "Fort View Hotel & Restaurant".
- **Address:** 2182/A Fort Road, backside Badshahi Mosque, Food Street, Walled
  City, Lahore 54000. (Tripadvisor renders it as 182/A.)
- **Phone:** +92 331 699 9977 (mobile) · +92 42 3767 1754 / 3767 1088 (landline)
- **Email:** fortvistaeatery@gmail.com
- **Facebook:** facebook.com/fortvistaeatery
- Their own listing description calls it "a romantic small hotel that brings the
  best of Lahore to your doorstep".

**The proposition is the view.** Every single review leads with it. The rooftop
looks across at the **Badshahi Mosque (0.1 mi), Lahore Fort (0.2 mi)** and
**Minar-e-Pakistan**. Reviewers repeatedly say the food is good and reasonably
priced, but that the *view* is the reason to come — and that the rooms are
basic. So the page sells the terrace first and treats the lodges as a
secondary, honestly-described offer.

**Reputation:** 4.3 / 5 from 11 Tripadvisor reviews, ranked **#3 of 51 B&Bs and
inns in Lahore**. Small sample, but a strong number and a strong rank — worth
stating plainly rather than inflating.

**Dishes guests name in reviews:** Chicken Handi, Madrasi Handi, Rajasthani
Handi, Chicken Ginger, Chicken Kebab, Madrasi Chicken Tikka, grilled chicken
legs, Badshahi Naan (garlic), BBQ Platter, Ras Malai. Listings also mention
continental — appetisers, pasta, grilled steaks, fresh salads.

**Amenities:** open-air/outdoor seating and dine-in, room service, air
conditioning, minibar, laundry, 24-hour front desk, free self-parking, free
WiFi, children's activities.

**Practical notes from reviews** (useful to the client, not all on the page):
the terrace is up stairs and the lift doesn't reach the top; guests recommend
mosquito repellent in season. Worth raising with the owner rather than
publishing.

**Deliberately left off the page:** a "bar/lounge" tag appears in one hotel
listing's generic amenity list. It isn't reflected anywhere in the reviews and
would be wrong to feature for this venue, so it's excluded.

**Not found anywhere reliable:** exact opening hours, current prices, room
rates, an official website, an Instagram handle. These are the first things to
get from the client.

---

## 1. What Lahore restaurant websites actually look like

I looked at the sites of well-known Lahore restaurants across the price range.

**Fine dining / reservation-led** — e.g. Andaaz (Fort Road, rooftop over the
Walled City):

- Nav is tiny: *The House · Hosted Evenings · Menu · Reserve*
- Poetic, restrained copy: *"A house of hospitality above Lahore's Walled City"*
- **Reservations run entirely through WhatsApp** — a number, linked twice, and
  a reservation page. No phone alternative, no booking engine.
- No prices anywhere. No menu detail. No testimonials.

**Established mid-market** — e.g. Café Zouk (MM Alam Road):

- Carousel hero with generic slogans and a "COOL. LET'S GO!" button
- Category tiles linking to separate menu pages, no prices in the overview
- Mobile + landline numbers, email, "reservations are recommended"
- A *"website by…"* credit in the footer
- No delivery integration at all

**The pattern:** most of these sites were built years ago on carousel-era
templates. Photography is inconsistent, typography is default, and there's no
real conversion path. This is the gap the pitch sells into — the food and the
rooms are genuinely premium; the websites are not.

---

## 2. WhatsApp is the conversion channel, not forms or email

This is the most important finding and it drove the biggest design decision.

- Andaaz takes reservations by WhatsApp only.
- Home-delivery operators serving DHA / Gulberg / Johar Town / Model Town offer
  "order online or via WhatsApp".
- Contact-us forms that email into an inbox nobody checks are the norm and are
  effectively dead ends.

**Applied to the build:** the reservation form doesn't POST anywhere. It
composes a pre-filled WhatsApp message — name, mobile, seating, guests, date,
time, notes — and opens WhatsApp. No backend, no database, no mail provider, and
it lands in the channel the restaurant already watches all day. FortVista's
public number (+92 331 699 9977) is already a mobile, so it's almost certainly
on WhatsApp. There's also a floating WhatsApp button and WhatsApp CTAs in the
hero, the menu, the rooms section and the footer.

---

## 3. Aggregator commission — relevant, but not to FortVista

- Foodpanda charges Pakistani restaurants roughly **25–35% commission per
  order**, among the highest rates globally.
- The 2026 trend is restaurants pushing customers to direct channels; moving
  even ~30% of orders off-platform is a large profit swing.

**Why it's not on this page:** FortVista is a destination rooftop in the Walled
City, not a delivery kitchen. Its competition for bookings is Tripadvisor,
Google Maps and booking aggregators, which take a cut of *rooms* and own the
customer relationship. The same argument applies — a direct WhatsApp booking
costs nothing — so use it in the pitch, framed around bookings rather than
delivery. Keep this section for the template's other, delivery-led clients.

---

## 4. Local trust signals that matter

These come up repeatedly in Lahore listings and reviews, and are largely absent
from the restaurants' own sites:

- **Family seating** — separate or partitioned family areas. Heavily searched.
- **Parking** — scarce and a genuine deciding factor in the Walled City, so
  FortVista's free self-parking is worth stating loudly.
- **Timings**, especially a late close — Lahore eats late.
- **Proximity to landmarks**, for a venue like this one, is the whole pitch.

**Applied to the build:** the top bar and the scrolling marquee carry the
rooftop terrace, the mosque and Fort views, rooms, free parking, free WiFi and
family seating. The Find Us section lists walking distances to Badshahi Mosque,
Lahore Fort and Minar-e-Pakistan.

---

## 5. The rooms are a second business with no shopfront

FortVista is an *eatery and lodges*, but every public listing treats it as a
hotel with a good restaurant, while every review treats it as a restaurant with
basic rooms. There is no owned page anywhere that sells either properly, and
room bookings currently arrive through aggregators that take a cut.

**Applied to the build:** a three-card "Stay" section — The Rooftop Terrace,
Rooms & Lodges, Groups & Occasions — describing the rooms honestly (air
conditioned, room service, minibar, laundry, 24-hour desk) and routing
enquiries to WhatsApp. Group and family occasions get their own card because
that's the highest-value booking a terrace like this takes.

---

## 6. Menu and pricing conventions

- Prices in **PKR**, written `Rs 1,450`
- Dish names stay in Urdu transliteration (handi, karahi, seekh, boti, roghni
  naan, ras malai) — translating them reads as inauthentic
- Menus are usually hidden behind separate pages or a PDF, with no prices on
  the landing page

**Applied to the build:** five categories, CSS-only tabs, no JavaScript.
Prices are deliberately **omitted** — no reliable public source gives
FortVista's current prices, and inventing them for a real business would be
caught immediately by the owner. The menu reads as a preview and routes people
to WhatsApp for the full list. The `.mrow__price` and `.dish__price` classes
are already styled and ready for real numbers.

---

## 7. Design direction

Aggregators (Foodpanda, ReserveKaru, foodiespakistan) already own the
"functional listing" look — bright, dense, card-heavy. A restaurant's own site
has to feel like the restaurant, not like a listing.

So: deep Mughal emerald and gold in dark mode, warm ivory and bronze gold in
light, a high-contrast editorial serif (Fraunces) against a clean sans (Inter),
generous whitespace, film grain, slow image scaling on hover, and photography
doing the heavy lifting. The green-and-gold palette is a direct nod to the
Mughal architecture the terrace looks out on. The goal is
that a non-technical owner opens it and immediately feels it looks more
expensive than anything their competitors have.

---

## Sources

- [FortVista Eatery & Lodges — Tripadvisor](https://www.tripadvisor.com/Hotel_Review-g295413-d6591550-Reviews-FortVista_Eatery_Lodges-Lahore_Punjab_Province.html)
- [FortVista Eatery & Lodges — restaurant reviews & photos, Tripadvisor](https://www.tripadvisor.com/Hotel_Feature-g295413-d6591550-zft9165-FortVista_Eatery_Lodges_Lahore.html)
- [FortVista Eatery & Lodges — Facebook](https://www.facebook.com/fortvistaeatery/)
- [FortVista Eatery & Lodges — Trip.com](https://us.trip.com/hotels/lahore-hotel-detail-83425494/fortvista-eatery-lodges-lahore/)
- [Fort Vista (Eatery & Lodges) — Wanderlog](https://wanderlog.com/place/details/5598140/fort-vista-eatery--lodges)
- [Fort Road Food Street — Wikipedia](https://en.wikipedia.org/wiki/Fort_Road_Food_Street)
- [Andaaz Restaurant Lahore](https://andaazrestaurant.com/)
- [Café Zouk, Lahore](https://www.cafezouk.com/)
- [Haveli Restaurant, Lahore](https://www.haveli.com.pk/)
- [ReserveKaru — restaurant table booking, Lahore](https://www.reservekaru.com/)
- [Foodpanda commission rates in Pakistan 2026 — OnlineOrder.pk](https://onlineorder.pk/foodpanda-commission-rate-pakistan/)
- [Restaurants & delivery website rankings, Pakistan — Similarweb](https://www.similarweb.com/top-websites/pakistan/food-and-drink/restaurants-and-delivery/)
- [Restaurant app development in Pakistan, 2026 guide — Tecveq](https://tecveq.com/restaurant-app-development-in-pakistan/)
- [Lahore Home Food — WhatsApp ordering, DHA/Gulberg/Johar Town](https://lahorehomefood.com/)
- [Best restaurants on MM Alam Road — El Momento](https://elmomento.pk/mm-alam-road-restaurants/)
- [Foodpanda Lahore](https://www.foodpanda.pk/city/lahore)
