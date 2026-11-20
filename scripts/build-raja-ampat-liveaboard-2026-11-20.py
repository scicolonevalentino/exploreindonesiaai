# 2026-11-20 generator run: Raja Ampat, liveaboard or land base, as an 11-day itinerary.
# Facts read 2026-11-20 (in-app browser unless noted):
#  - Master Liveaboards, Indo Master 17 Dec 2026: 10 nights, US$5,670 per space, marine park & port
#    fees US$245 pp, fuel surcharge US$15/night, Advanced + 50 logged dives, up to 4 dives a day,
#    Sorong airport transfers included; flights, nitrox, gratuities not included.
#  - Emperor Divers, Best of Raja Ampat: 9 and 12 nights, Sorong to Sorong; 9-night trips cover the
#    central section plus north or south by season; EUR 4,410 (Raja Laut, Jan 2027) to EUR 5,670
#    (Harmoni); Advanced + 50 dives; "Discover" version for beginners and non-divers; one dive on the
#    last diving day, depart next morning; walk to the Penemu viewpoint.
#  - Dive The World resort listings: "from" per day USD 156 (Kri Eco Resort), 172 (Agusta),
#    380 (Sorido Bay), 456 (Misool), full board with diving.
#  - Bluewater Dive Travel, 24 Jun 2026: dry season roughly Oct-Apr is the main liveaboard and resort
#    season; many liveaboards suspend operations Jul-Aug; peak manta Dec-Mar.
#  - Ocean Earth Travels 2026: Express Bahari Sorong-Waisai ~2h, 14:00 daily, plus 09:00 Nov-Mar;
#    IDR 137,000 economy / 262,000 VIP at the harbour only.
#  - 12Go: jakarta/sorong 11/day fastest 4h05; makassar/sorong 15/day fastest 2h15.
#  - Fees: wording of action A-20261115-02 (aligned site-wide).
#   python3 scripts/build-raja-ampat-liveaboard-2026-11-20.py
import json,re,datetime
SLUG="11-days-raja-ampat-liveaboard-or-land-based"
PFX="rala"
BK="https://www.booking.com/searchresults.html?ss=%s&group_adults=2&group_children=0&no_rooms=1"
AFF=[
 dict(partner="airalo",placeholderId="AIRALO_INDONESIA",affiliateUrl="https://airalo.tpx.lu/ywUnFTCe",publicUrl="https://www.airalo.com/indonesia-esim",anchorText="Indonesia eSIM with Airalo",experienceCategory="esim_connectivity"),
 dict(partner="12go",placeholderId="TWELVEGO_JAKARTA_SORONG",affiliateUrl="https://12go.asia/en/travel/jakarta/sorong?z=16022946",publicUrl="https://12go.asia/en/travel/jakarta/sorong",anchorText="Jakarta to Sorong flights on 12Go",experienceCategory="transport"),
 dict(partner="12go",placeholderId="TWELVEGO_MAKASSAR_SORONG",affiliateUrl="https://12go.asia/en/travel/makassar/sorong?z=16022946",publicUrl="https://12go.asia/en/travel/makassar/sorong",anchorText="Makassar to Sorong flights on 12Go",experienceCategory="transport"),
 dict(partner="booking",placeholderId="BOOKING_SORONG",affiliateUrl=BK%"Sorong%2C+Indonesia",publicUrl=BK%"Sorong%2C+Indonesia",anchorText="Sorong hotels on Booking.com",experienceCategory="hotel"),
]
for i,a in enumerate(AFF): a.update(_key=f"{PFX}-aff{i}",_type="affiliateLink",linkStatus="live",notes=None)
SRC="""
## What does a Raja Ampat liveaboard trip look like?
A typical Raja Ampat liveaboard trip lasts nine or ten nights, starts and ends in Sorong, and covers the central islands and, depending on the season, the south around Misool. You dive up to four times a day while the boat moves between sites. This itinerary adds a night in Sorong before boarding.
If you have not yet decided between a boat and a land base, start with our short [[guide to choosing a liveaboard or a base near Waisai|/destinations/raja-ampat/liveaboard-vs-basing-in-waisai]]. This page is the next step: the day-by-day plan, the 2026 prices and the seasons. A boat moves while you sleep and puts you on three or four sites a day across an area roughly 170 nautical miles from north to south, according to one liveaboard operator. A resort or homestay keeps you in one place, usually the Dampier Strait, with a house reef, a bed that does not move and the freedom to skip a dive. Every day below also carries a note on how the same day looks from a land base, so you can compare.
## Who this trip is for, and who it is not
The liveaboard version suits certified divers with real experience, couples or friends who both dive, and repeat visitors who have already seen the Dampier Strait and want Misool. Most Raja Ampat itineraries we checked ask for Advanced Open Water and at least 50 logged dives, because currents run from medium to very strong.
It is not for beginners, non-divers travelling alone, families with young children or anyone prone to seasickness. For those trips the land base is the better choice: read our [[8-day Raja Ampat homestay route on Kri Island|/trips/8-days-raja-ampat-homestays-kri-island]] for the budget version, or our [[14-day Raja Ampat itinerary for divers|/trips/14-days-raja-ampat-divers]] for a longer stay at one dive lodge.
## Trip at a glance
**Duration:** 11 days, 10 nights: one night in Sorong and nine on board.
**Route:** Sorong, the Dampier Strait and the central islands, then the south around Misool, back to Sorong.
**Pace:** active. Up to four dives a day on the boat, with one land visit to the Penemu viewpoint.
**Best for:** experienced divers, diving couples and friends, repeat visitors.
**Best time:** roughly October to April, the main liveaboard season.
**Budget:** high. The two operators we checked list US$5,670 for ten nights, per space in a shared cabin, and EUR 4,410 to EUR 5,670 for nine nights, before fees and flights.
**Logistics:** moderate once you are on board, hard getting there: flights to Sorong connect through Jakarta or Makassar.
## How does a liveaboard compare with a land base?
The real trade is reach against freedom. A liveaboard reaches the far south around Misool and fits more dives into each day, at a higher price and on a fixed schedule. A land base costs less, suits snorkellers and non-divers and lets you rest, but keeps you mostly in the Dampier Strait.
^^ Liveaboard or land base in Raja Ampat, as a working comparison
| Factor | Liveaboard | Land base (dive resort or homestay) |
| Where you dive | Central islands plus Misool in the south | Mostly the Dampier Strait; Misool only from a resort in the south |
| Dives per day | Up to four, including night dives | Usually two or three boat dives, plus the house reef |
| Who it suits | Certified divers with experience | Snorkellers, beginners, non-divers, families |
| Typical price per night | About US$570, or EUR 490 to EUR 630, per person with the two operators we checked | Lowest listed resort rates from about US$156 to US$456 a day, more with a dive package; far less in a homestay |
| Getting there | Fly to Sorong, board at the harbour | Fly to Sorong, 2-hour ferry to Waisai, then a boat to the island |
| Flexibility | Fixed dates, fixed group, route set by the cruise director | Choose your own dates, skip dives, add rest days |
| Comfort | Cabin on a moving boat, shared schedule | A room on land and a quiet evening |
## How much does a Raja Ampat liveaboard cost in 2026?
With the two operators we checked in November 2026, a Raja Ampat liveaboard costs US$5,670 per space in a shared cabin for ten nights, or from EUR 4,410 to EUR 5,670 for nine nights in early 2027. That is roughly US$570, or EUR 490 to EUR 630, a night, before park fees, fuel, nitrox, tips and flights.
Two examples set the range. Master Liveaboards lists a 10-night Raja Ampat trip on Indo Master in December 2026, a departure already full when we checked, at US$5,670 per space, plus a published US$245 per person for marine park and port fees and a fuel surcharge of US$15 a night. Emperor Divers lists its nine-night Best of Raja Ampat departures in early 2027 from EUR 4,410 on Emperor Raja Laut to EUR 5,670 on Emperor Harmoni. Prices change with the season and with special offers, so treat these as a guide, not a quote.
^^ What a land base costs instead, as a working estimate
| Option | Price | Source |
| Dampier Strait dive resort, full board | Lowest listed rates from about US$156 to US$172 a day; dive packages cost more, for example from about US$1,231 per diver for four nights at one resort in 2026 | Resort listings on a dive travel agency, November 2026 |
| Larger or remote dive resort, including Misool | Lowest listed rates from about US$380 to US$456 a day | Same listings |
| Papuan homestay with meals, no diving | A small fraction of either | See our Kri Island homestay route |
| Sorong to Waisai ferry, each way | IDR 137,000 economy or IDR 262,000 VIP | A Sorong tour operator's 2026 timetable |
## When is the best time for a Raja Ampat liveaboard?
October to April is the main season for liveaboards and resorts, with calmer seas and the best visibility, according to a dive travel agency's 2026 season guide. Manta activity peaks from about December to March. July and August are the windiest months, and many boats stop sailing in Raja Ampat then.
The season matters more on a boat than on land. A resort in the Dampier Strait can dive most of the year and simply cancels on the worst days, while a liveaboard needs calm water for the long crossing south to Misool. One operator says its nine-night trips cover the central islands plus either the north or the south depending on the season, so ask which section your dates include before you book. Wayag, the karst lagoon in the far north, has been closed to visitors since mid 2025 under a customary blockade, according to Raja Ampat guides updated in July 2026, and one tour operator's claim that it reopened is not confirmed, so ask your operator before booking any route that promises it.
## Day 1: Fly to Sorong and sleep there
**Morning.** Fly to Sorong (SOQ). When we checked 12Go in November 2026 it showed 11 departures a day from Jakarta, the fastest about 4 hours 5 minutes, and 15 a day from Makassar, the fastest about 2 hours 15 minutes. Compare [[Jakarta to Sorong flights on 12Go|TWELVEGO_JAKARTA_SORONG]] or [[Makassar to Sorong flights on 12Go|TWELVEGO_MAKASSAR_SORONG]], and confirm current schedules before you book anything else.
**Afternoon.** Rest and buy what you forgot: spare batteries, reef-safe sunscreen, seasickness tablets.
**Evening.** An early night in a simple hotel. Compare [[Sorong hotels on Booking.com|BOOKING_SORONG]].
**Base:** Sorong, 1 night.
**Booking logic:** never fly in on boarding day. A late or cancelled domestic flight is common in Papua, and the boat will not wait for you. Set up an [[Indonesia eSIM with Airalo|AIRALO_INDONESIA]] before you fly: you will have signal in Sorong, rarely on board.
**Travel note:** Sorong runs on eastern Indonesian time, one hour ahead of Bali.
## Day 2: Board the boat
**Morning.** A free morning in Sorong. Check what time and where the boat collects you: Master Liveaboards, for example, includes transfers from Sorong airport on boarding day.
**Afternoon.** Board, then a safety briefing, cabin allocation and paperwork. The first dive on most boats is a check dive to set your weights.
**Evening.** Dinner on board while the boat sails towards the Dampier Strait.
**Base:** the boat, 9 nights.
**Booking logic:** pay attention to the extras on your booking: marine park fees, fuel surcharge, nitrox, equipment rental and crew tips are usually charged separately.
**Travel note:** from a land base, today is the 14:00 Express Bahari ferry to Waisai, about two hours, followed by a boat to your island. A Sorong tour operator's 2026 timetable adds a 09:00 crossing from November to March. Tickets are sold only at the harbour.
## Day 3: The Dampier Strait
**Morning.** The central section is where most trips start. One operator lists Gam, Penemu, Arborek and the Cape Kri area among its central sites, which are known for dense fish life and strong currents.
**Afternoon.** Two more dives, often on reefs and channels around Gam and Mansuar.
**Evening.** A night dive, if the cruise director runs one.
**Booking logic:** dive sites are never guaranteed. Operators such as Emperor Divers say the route depends on weather and on the cruise director's judgement.
**Travel note:** from a land base, this is the area you dive every day, usually with two or three boat dives and the house reef in between.
## Day 4: Arborek and the manta cleaning station
**Morning.** Mantas come to cleaning stations near Arborek, and a dive travel agency's 2026 season guide puts the peak at about December to March. Hold your position behind the line and let them come to you.
**Afternoon.** More dives in the central islands, or a short stop at Arborek village.
**Evening.** The boat starts moving towards the outer islands.
**Travel note:** this is the day that land-based divers and snorkellers share with the boats. A homestay or resort on Kri, Mansuar or Arborek is close enough to reach the mantas on a short boat ride.
## Day 5: Penemu viewpoint and reefs
**Morning.** One operator includes a walk up to the Penemu viewpoint over the lagoon and the limestone islands. Go early, before day boats arrive from Waisai.
**Afternoon.** Dives around Penemu, then the long crossing begins.
**Evening.** Rest. The next three days depend on the season.
**Travel note:** from a land base, Penemu (often called Piaynemo) is a long boat day out of the Dampier Strait, usually shared with other visitors.
## Day 6: South to Misool
**Morning.** The boat reaches the Misool area after the crossing from the central islands. One operator lists Daram, Wayilbatan, Fiabacet and Pelee among its southern sites.
**Afternoon.** Three or four dives across the day, depending on currents.
**Evening.** Another night dive or an early night.
**Travel note:** this is the day a land base cannot match. Apart from a few remote resorts, island stays sit in the central area, and Misool is far beyond a day trip from the Dampier Strait.
## Day 7: Misool's reefs and lagoons
**Morning.** The Misool area is known for soft corals, limestone islands and enclosed lagoons. Dives here are often in current, which is why most boats ask for experienced divers.
**Afternoon.** More dives in the same area. A long run like this is why many people choose a boat.
**Evening.** Dinner on deck.
**Travel note:** if Misool is your goal and you prefer land, a resort in the south is the alternative to a boat. On one dive travel agency's listings in November 2026, the Misool resort had the highest of the four lowest listed rates we checked, from about US$456 a day.
## Day 8: A second day in the outer islands
**Morning.** A second day around Misool lets the cruise director wait for the right current at the best sites.
**Afternoon.** Dives, with a rest if you need it. Nobody has to make every dive.
**Evening.** The boat begins the run back towards the central islands.
**Booking logic:** one operator sells 12-night departures that visit the north, the centre and the south. While Wayag is closed, ask what the northern days actually include before paying for the longer trip.
## Day 9: Back to the central islands
**Morning.** Dives on the way back, often in the central area again.
**Afternoon.** Another two dives.
**Evening.** Your last full evening of diving.
**Travel note:** if conditions were rough in the outer islands, this is usually the day the itinerary changes most.
## Day 10: Last morning dive and pack
**Morning.** One dive only. Operators observe a rule of no diving within 24 hours before a flight.
**Afternoon.** Rinse and pack your gear, settle your bar and nitrox bill, and leave crew tips.
**Evening.** The boat returns towards Sorong.
**Booking logic:** keep cash or a card ready for the final bill. Ask before you board whether the boat accepts cards.
## Day 11: Disembark in Sorong and fly out
**Morning.** Leave the boat and transfer to the airport or your hotel.
**Afternoon.** Fly out. If your onward connection is international, give yourself a margin.
**Evening.** Home, or a night in Jakarta or Makassar if your connection does not line up.
**Travel note:** from a land base, the return is the ferry from Waisai to Sorong, then a night in Sorong. Never book a same-day international connection against the ferry.
## What to book early, and what to keep flexible
Book the boat first, then the flights. Raja Ampat liveaboards sail with small groups, and January and February, the high season, are the busiest months, so book well ahead for those dates. Then book flights to arrive in Sorong the day before boarding, and the Sorong hotel.
Keep flexible the extras you can buy on board: nitrox, equipment rental and drinks. On a land base, the ferry is bought at the harbour on the day, and day trips to Penemu or the mantas can be arranged with your homestay or resort.
## How much are the Raja Ampat entry fees?
Foreign visitors pay two fees in 2026, the marine park entry card and the Raja Ampat regency visitor ticket, which together come to about IDR 1,700,000, roughly US$105, per person. On a liveaboard some boats collect them as a surcharge; on land you pay in cash.
The detail: two fees apply to foreign visitors in 2026. The marine park entry card (TLPJL) costs IDR 700,000 and is valid for 12 months. Some guides quote IDR 1,000,000 for the card, which mixes in the regency levy. The Raja Ampat regency visitor ticket is IDR 1,000,000 under Regent Regulation 34/2025, up from IDR 300,000. Budget about IDR 1,700,000, roughly US$105, per person, in cash.
On a liveaboard, some boats handle the fees and charge them as a surcharge. Master Liveaboards, for example, lists US$245 per person for marine park and port fees. On a land base you pay at Waisai or through your homestay or resort, so carry enough cash from Sorong.
## Mistakes travellers make on a Raja Ampat liveaboard
The most expensive mistake is flying in on boarding day. Domestic flights to Sorong are often delayed, and a boat that leaves without you does not refund the trip.
Other mistakes: booking a trip for advanced divers with too few logged dives, so the cruise director asks you to skip the best sites; forgetting that park fees, fuel, nitrox and tips are extra; choosing July or August without knowing that many boats do not sail then; and booking a flight within 24 hours of your last dive.
## What to cut, adapt or upgrade
**Cut:** with a week, skip the boat. A seven-night land base in the Dampier Strait sees the central reefs and the mantas without the long crossings, and costs less.
**Adapt:** if one of you does not dive, look for a trip that welcomes non-divers. Emperor Divers, for example, sells a Discover Best of Raja Ampat version open to beginners and non-divers, with a route and dive sites that may differ from the standard trip. Otherwise, the land base is the fairer choice.
**Upgrade:** take a 12-night trip that adds the north, once you have confirmed what it includes, or combine a short liveaboard with a few nights in a homestay at the end.
## Before you build this trip
Check three things before you pay a deposit: whether your certification and logged dives meet the boat's requirements, which section of Raja Ampat your dates cover, and what the extras add to the price. Then buy dive insurance that covers evacuation: medical care in Raja Ampat is limited, and a serious diving injury means a transfer to a larger hospital.
If you are weighing boats against day trips in another part of Indonesia, our [[guide to liveaboards versus day trips from Labuan Bajo|/destinations/komodo-flores/liveaboard-vs-day-trip-labuan-bajo]] makes the same decision for Komodo.
## Final verdict
For an experienced diver with nine or ten days, a liveaboard is the best way to see Raja Ampat: it reaches Misool, which no land base in the Dampier Strait can easily do, and puts every day in the water. For everyone else, including snorkellers, non-divers, families and anyone on a budget, a land base in the Dampier Strait gives you the mantas and the central reefs for far less money and far less risk of seasickness.
## Related itineraries
[[14 days in Raja Ampat for divers|/trips/14-days-raja-ampat-divers]]: two weeks at one dive lodge in the Dampier Strait.
[[8 days in Raja Ampat homestays on Kri Island|/trips/8-days-raja-ampat-homestays-kri-island]]: the budget land-based version.
[[7 days in Raja Ampat for snorkellers|/trips/7-days-raja-ampat-snorkeling-islands]]: the central islands from the surface.
[[Liveaboard or a base near Waisai|/destinations/raja-ampat/liveaboard-vs-basing-in-waisai]]: the short guide to the decision itself.
"""
FAQ=[
("Is a liveaboard worth it in Raja Ampat?","For experienced divers, usually yes. A liveaboard reaches the south around Misool and fits three or four dives a day. For snorkellers, beginners and non-divers, a land base in the Dampier Strait costs much less and covers the central reefs and the mantas."),
("How much does a Raja Ampat liveaboard cost?","With the two operators we checked in November 2026, ten nights cost US$5,670 per space in a shared cabin on one, and nine nights in early 2027 cost from EUR 4,410 to EUR 5,670 on the other. Marine park fees, fuel surcharges, nitrox, crew tips and flights to Sorong are usually extra."),
("Do you need to be an advanced diver for a Raja Ampat liveaboard?","Usually. The Raja Ampat trips we checked ask for Advanced Open Water, or an equivalent, and at least 50 logged dives, because currents can be strong. Some operators sell versions open to beginners and non-divers, with a different route and dive sites, so ask before you book."),
("When is the best time for a liveaboard in Raja Ampat?","October to April is the main season, with calmer seas and better visibility. Manta activity peaks from about December to March. July and August are the windiest months, and many liveaboards stop sailing in Raja Ampat then."),
("Where do Raja Ampat liveaboards start?","Most start and end in Sorong, on the mainland, so you fly to Sorong (SOQ) through Jakarta or Makassar. Arrive the day before boarding, because domestic flights in Papua are often delayed."),
("Can you visit Wayag or Misool in 2026?","Misool, yes: liveaboards sail there in season, and it has its own resorts in the south. Wayag has been closed to visitors since mid 2025 under a customary blockade, according to Raja Ampat guides updated in July 2026. Ask your operator for the current status before you book."),
("Are Raja Ampat entry fees included in a liveaboard price?","Usually not in the headline price. Boats tend to collect the marine park and port fees as a separate surcharge: Master Liveaboards lists US$245 per person. On land, budget about IDR 1,700,000 per person in cash for the two 2026 fees."),
]
cnt=[0]
def K(p):
    cnt[0]+=1; return f"{PFX}-{p}{cnt[0]}"
def spans(text,markdefs):
    out=[];pat=re.compile(r"\*\*(.+?)\*\*|\[\[(.+?)\|(.+?)\]\]");pos=0
    for m in pat.finditer(text):
        if m.start()>pos: out.append(dict(_type="span",_key=K("s"),marks=[],text=text[pos:m.start()]))
        if m.group(1): out.append(dict(_type="span",_key=K("s"),marks=["strong"],text=m.group(1)))
        else:
            k=K("m"); tgt=m.group(3)
            if tgt.startswith("/"): markdefs.append(dict(_key=k,_type="externalLink",href=tgt,blank=False))
            else: markdefs.append(dict(_key=k,_type="affiliateLinkRef",placeholderId=tgt))
            out.append(dict(_type="span",_key=K("s"),marks=[k],text=m.group(2)))
        pos=m.end()
    if pos<len(text): out.append(dict(_type="span",_key=K("s"),marks=[],text=text[pos:]))
    return out
body=[];tbl=[];cap=[None]
def flush():
    global tbl
    if tbl:
        rows=[[c.strip() for c in r.strip()[1:-1].split("|")] if r.strip().endswith("|") else [c.strip() for c in r.strip()[1:].split("|")] for r in tbl]
        cols=rows[0]
        assert all(len(r)==len(cols) for r in rows), "ragged table"
        body.append(dict(_type="comparisonTable",_key=K("t"),caption=cap[0],columns=cols,rows=[dict(_key=K("r"),cells=r) for r in rows[1:]]))
        tbl=[];cap[0]=None
for l in SRC.strip().split("\n"):
    if l.startswith("|"): tbl.append(l); continue
    flush()
    if l.startswith("^^ "): cap[0]=l[3:]; continue
    md=[]
    if l.startswith("## "): body.append(dict(_type="block",_key=K("b"),style="h2",markDefs=md,children=spans(l[3:],md)))
    elif l.strip(): body.append(dict(_type="block",_key=K("b"),style="normal",markDefs=md,children=spans(l,md)))
flush()
title="Raja Ampat Liveaboard Itinerary: 11 Days From Sorong, With the Land-Based Alternative"
intro="This 11-day Raja Ampat liveaboard itinerary follows a typical nine-night boat trip from Sorong through the central islands to Misool, with 2026 prices from two operators, the season that suits each route, and a note on how every day would look from a dive resort or homestay instead."
doc=dict(_id="itinerary-"+SLUG,_type="article",slug=dict(_type="slug",current=SLUG),title=title,
 metaTitle="Raja Ampat Liveaboard Itinerary: 11 Days From Sorong",
 metaDescription="An 11-day Raja Ampat liveaboard itinerary from Sorong to Misool, with 2026 boat prices, seasons and how each day compares with a land base.",
 focusKeyword="Raja Ampat liveaboard itinerary",intro=intro,
 route="Sorong (1 night), then nine nights on a liveaboard through the Dampier Strait, Arborek and Penemu, and the south around Misool, and back to Sorong, with a land-based alternative for every day",
 routeSummary="Sorong → Dampier Strait → Misool → Sorong",
 contentStatus="draft",author=dict(_type="reference",_ref="author-editorial-team"),
 articleCreatedDate=datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z"),
 articleCommercialTier="standard",bestSeason="October to April",logisticsComplexity="advanced",
 destinationPrimary="raja_ampat",travelStylePrimary="diving_snorkeling",travelStyleSecondary=["remote_offbeat","wildlife_nature"],
 travellerTypes=["divers","couples","repeat_travellers"],tripLengthBucket="ten_days",tripLengthDays=11,vibe="active",
 experienceTags=["diving","snorkeling","wildlife","karst","islands","remote"],
 primaryAffiliatePartner="12go",secondaryAffiliatePartners=["booking","airalo"],
 body=body,affiliateLinks=AFF,faq=[dict(_key=K("f"),question=q,answer=a) for q,a in FAQ])
txt=json.dumps(doc,ensure_ascii=False)
bad=["—","–","hidden gem","must-see","must see","paradise","immerse yourself","unforgettable","something for everyone","vibrant culture","crystal-clear","crystal clear","breathtaking","rich history","local charm","authentic experience","off the beaten path","off-the-beaten-path","once-in-a-lifetime","bucket list","dream destination","(SEARCH"]
fails=[b for b in bad if b.lower() in txt.lower()]
if re.search(r"\d[\d,]* reviews",txt): fails.append("reviews artefact")
keys=re.findall(r'"_key": "([^"]+)"',json.dumps(doc))
if len(keys)!=len(set(keys)): fails.append("dup keys")
refs={m["placeholderId"] for b in body for m in b.get("markDefs",[]) if m["_type"]=="affiliateLinkRef"}
have={a["placeholderId"]:a["affiliateUrl"] for a in AFF}
for r in refs:
    if not have.get(r): fails.append("aff "+r)
if len(doc["metaTitle"])>60 or len(doc["metaDescription"])>155: fails.append("meta")
words=len(re.findall(r"\w+"," ".join(c["text"] for b in body if b["_type"]=="block" for c in b["children"])))
for i,b in enumerate(body):
    if b.get("style")=="h2" and "?" in b["children"][0]["text"]:
        n=len(" ".join(c["text"] for c in body[i+1]["children"]).split())
        print("  H2",b["children"][0]["text"],"->",n,"words", "" if 40<=n<=60 else "<-- OUT OF 40-60")
print("meta",len(doc["metaTitle"]),len(doc["metaDescription"]),"refs",sorted(refs),"unused",set(have)-refs,"words",words,"faq",len(FAQ),"blocks",len(body),"tables",sum(1 for b in body if b["_type"]=="comparisonTable"))
print("FAILS",fails)
json.dump(doc,open("content/articles/"+SLUG+".json","w"),indent=2,ensure_ascii=False)
