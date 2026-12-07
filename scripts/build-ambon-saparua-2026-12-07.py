# 2026-12-07 generator run: first itinerary for Ambon and Saparua (Lease Islands, Maluku).
# Same parser as build-bogor-puncak-2026-12-04.py. Creates the article as a DRAFT snapshot.
#   python3 scripts/build-ambon-saparua-2026-12-07.py
import json,re,datetime
SLUG="5-days-ambon-saparua-lease-islands"
PFX="amb"
BK="https://www.booking.com/searchresults.html?ss=%s%%2C+Indonesia&group_adults=2&group_children=0&no_rooms=1"
V_DRV="https://www.viator.com/tours/Ambon/Ambon-Private-Car-Rental-with-English-Speaking-Driver/d5085-92029P510"
V_AIR="https://www.viator.com/tours/Ambon/Maluku-Ambon-Private-Airport-Transfer-with-English-Speaking-Driver/d5085-92029P512"
AFF=[
 dict(partner="airalo",placeholderId="AIRALO_INDONESIA",affiliateUrl="https://airalo.tpx.lu/ywUnFTCe",publicUrl="https://www.airalo.com/indonesia-esim",anchorText="Indonesia eSIM with Airalo",experienceCategory="esim_connectivity"),
 dict(partner="12go",placeholderId="TWELVEGO_JAKARTA_AMBON",affiliateUrl="https://12go.asia/en/travel/jakarta/ambon?z=16022946",publicUrl="https://12go.asia/en/travel/jakarta/ambon",anchorText="Jakarta to Ambon flights on 12Go",experienceCategory="transport"),
 dict(partner="12go",placeholderId="TWELVEGO_MAKASSAR_AMBON",affiliateUrl="https://12go.asia/en/travel/makassar/ambon?z=16022946",publicUrl="https://12go.asia/en/travel/makassar/ambon",anchorText="Makassar to Ambon flights on 12Go",experienceCategory="transport"),
 dict(partner="booking",placeholderId="BOOKING_AMBON",affiliateUrl=BK%"Ambon",publicUrl=BK%"Ambon",anchorText="Ambon hotels on Booking.com",experienceCategory="hotel"),
 dict(partner="booking",placeholderId="BOOKING_SAPARUA",affiliateUrl=BK%"Saparua",publicUrl=BK%"Saparua",anchorText="Saparua listings on Booking.com",experienceCategory="hotel"),
 dict(partner="viator",placeholderId="VIATOR_AMBON_DRIVER",affiliateUrl=V_DRV+"?pid=P00303362&mcid=42383&medium=link&campaign=ambon-driver",publicUrl=V_DRV,anchorText="private car and driver in Ambon on Viator",experienceCategory="tour"),
 dict(partner="viator",placeholderId="VIATOR_AMBON_AIRPORT",affiliateUrl=V_AIR+"?pid=P00303362&mcid=42383&medium=link&campaign=ambon-airport",publicUrl=V_AIR,anchorText="private Ambon airport transfer on Viator",experienceCategory="transfer"),
]
for i,a in enumerate(AFF): a.update(_key=f"{PFX}-aff{i}",_type="affiliateLink",linkStatus="live",notes=None)
SRC="""
## Is Ambon worth visiting?
Yes, if you want Maluku's history and coast without the long boat legs of Banda or the extra flight to Kei. Ambon has a fort and a mosque older than most of colonial Indonesia, a Commonwealth war cemetery, a reef arch on its south coast and Saparua's fort a short boat ride away. It is not a beach resort.
Most travellers only see Ambon from the airport road on the way to somewhere else. That is a mistake if you have five days and an interest in how the spice trade shaped this part of the world. The tension is logistics: the island is small, but the roads bend around two bays, the airport sits on the far side of Ambon Bay from the city, and the only way to Saparua is a boat that waits on the weather. This plan keeps the boat in the middle of the trip, with slack on both sides.
## Who this trip is for, and who it is not
This route suits history readers, repeat Indonesia travellers, couples and solo travellers who are happy with a working port city, simple island guesthouses and a lot of driving with a local driver. It does not suit anyone after resort beaches, nightlife, polished museums or a plan that runs to the minute.
**Good fit:** travellers who have done Bali and Java, anyone heading on to Banda or Kei who wants to see Ambon properly, divers with a spare day for Ambon Bay.
**Poor fit:** first-time visitors to Indonesia, travellers who need English everywhere, anyone who gets anxious when a boat timetable is a rumour.
## Trip at a glance
**Duration:** 5 days, 4 nights: 3 in Ambon city, 1 on Saparua.
**Route:** Ambon city, the Leihitu north coast for the old mosque at Kaitetu and Fort Amsterdam at Hila, Natsepa beach and Tulehu harbour, a fast boat to Saparua for Fort Duurstede and the pottery village of Ouw, back to Ambon for Pintu Kota and the war cemetery.
**Pace:** balanced. One long drive day, one boat day, the rest in and around the city.
**Best for:** couples, solo travellers, repeat visitors.
**Budget:** low to moderate. Entry fees are a few thousand rupiah; a car and driver is the main cost.
**Logistics:** moderate. The boat to Saparua is the fragile link.
^^ Ambon and Saparua in five days at a glance. Drive times are working estimates and depend on traffic.
| Day | Main thing | Base | Travel |
| 1 | Land, city centre, World Peace Gong | Ambon | Airport road |
| 2 | Leihitu coast: Wapauwe mosque, Fort Amsterdam | Ambon | Car with driver, about an hour each way |
| 3 | Natsepa, Tulehu, boat to Saparua, Fort Duurstede | Saparua | Car, then fast boat |
| 4 | Ouw pottery, boat back, Pintu Kota at sunset | Ambon | Fast boat, then car |
| 5 | Ambon War Cemetery, fly out | None | Airport road |
## Why this route makes sense
The plan puts the boat on Day 3, not Day 4 or 5, so a cancelled crossing costs a day of the trip rather than your flight home. If the sea is rough on Day 3, swap it with Day 4's Ambon sights and try again the next morning.
The two driving days go in opposite directions on purpose. The Leihitu coast, where the mosque and Fort Amsterdam stand, is on the north side of the island, and Tulehu harbour is on the east. Doing each in its own day means no doubling back across the city. Pintu Kota, on the south coast, fits an afternoon because it is close: indonesia.travel puts it about 34 minutes and 14.8 km from the city centre.
## How do you get to Ambon?
Most travellers fly from Jakarta or Makassar to Pattimura Airport. When we checked in December 2026, 12Go listed 33 departures a day from Jakarta, the fastest about 3 hours 35 minutes, and 3 a day from Makassar at about 1 hour 40 minutes. From Bali there is no direct flight, so connect through Jakarta or Makassar.
Compare [[Jakarta to Ambon flights on 12Go|TWELVEGO_JAKARTA_AMBON]], or [[Makassar to Ambon flights on 12Go|TWELVEGO_MAKASSAR_AMBON]] if you are coming from Sulawesi. The airport sits on the far side of Ambon Bay from the city, and sources disagree on the road distance, so ask your hotel how long the drive takes at your arrival time. A [[private Ambon airport transfer on Viator|VIATOR_AMBON_AIRPORT]] was listed from about $48 per group when we checked.
## Day 1: Land in Ambon and walk the centre
**Morning.** Fly into Ambon. Set up an [[Indonesia eSIM with Airalo|AIRALO_INDONESIA]] before you leave home, so you can call your driver and check maps from the arrivals hall.
**Afternoon.** Check in and rest. Ambon is a working port city, and the first afternoon is best spent getting your bearings rather than chasing sights.
**Evening.** Walk to the World Peace Gong, Gong Perdamaian Dunia, in the centre on Jalan Pattimura. According to indonesia.travel, it was inaugurated on 25 November 2009, is about two metres across, and costs Rp 5,000 per person, citing the city government. It was built as a symbol of peace after the 1999 to 2002 conflict. Eat ikan asar, smoked fish, with colo-colo chilli sauce for dinner.
**Base:** Ambon city, 3 nights in total, split around the Saparua night. Compare [[Ambon hotels on Booking.com|BOOKING_AMBON]] and pick somewhere central, since every day starts from the city.
**Booking logic:** book the Ambon nights before and after Saparua as refundable rooms, so you can move a night if the boat moves.
**Travel note:** the UK government's travel advice asks visitors to take particular care on Ambon Island and Haruku, because of past unrest between religious and tribal groups. Check the current advice before you go and follow local news while you are there.
## Day 2: The Leihitu coast, the old mosque and Fort Amsterdam
**Morning.** Leave early with a car and driver for the north coast of Leihitu. The Wapauwe old mosque in Kaitetu is about an hour by road from Ambon, according to Good News From Indonesia in August 2026, and is believed to date from 1414, which would make it one of the oldest mosques in the country. Dress modestly and ask before you go inside.
**Afternoon.** Walk to Fort Amsterdam at Hila, a short distance from the mosque. Wikipedia records a Portuguese trade lodge on the site from 1512 and a Dutch East India Company blockhouse from 1637, though some sources give a later date for the Dutch building. We found no published entry fee for either site; carry small notes for a donation or a caretaker.
**Evening.** Drive back to the city for dinner. Save your energy: tomorrow starts early.
**Booking logic:** a [[private car and driver in Ambon on Viator|VIATOR_AMBON_DRIVER]] was listed from $85 for up to two people for 12 hours when we checked, with fuel and pickup included and entry tickets and parking not. It is non-refundable, and one of its two reviews says the driver spoke little English, so agree the stops in writing the evening before.
**Travel note:** this is a long day in a car for two sights. If you only care about one, the mosque is the more unusual of the two.
## Day 3: Natsepa, Tulehu and the boat to Saparua
**Morning.** Drive east to Natsepa beach, about 18 km and 30 minutes from the city according to Jawa Pos, which cites an entry ticket of Rp 1,000 per person from the city tourism site; other recent reports give higher prices, so expect a few thousand rupiah. Stop for the rujak fruit salad stalls the beach is known for, then continue to Tulehu harbour, which Jawa Pos puts at 45 minutes to an hour from the city, longer at rush hour.
**Afternoon.** Take a fast boat from Tulehu to Saparua. Antara reported in 2024 that Tulehu's port office had five fast boats serving Haruku, Saparua and Masohi. We found no published fare or timetable, so buy your ticket at the harbour on the day and ask about the return sailing before you leave. On arrival, visit Fort Duurstede, the fort that Pattimura's fighters stormed in May 1817.
**Evening.** Eat early in Saparua town and sleep on the island.
**Base:** Saparua, 1 night. Rooms are scarce: when we checked, Booking.com showed no properties in Saparua town itself and one lodge elsewhere on the island. Compare [[Saparua listings on Booking.com|BOOKING_SAPARUA]], and ask your Ambon hotel to phone ahead to a guesthouse if nothing fits.
**Booking logic:** do not prepay the Saparua night far ahead. If the boat does not run, you want to lose a deposit, not a full night.
**Travel note:** fast boats on this route stop when the sea is too high. The transport office in Maluku told Antara in 2024 that it suspends sailings when waves are dangerous. Check the marine forecast for the Ambon and Lease waters on the BMKG website the evening before.
## How do you get from Ambon to Saparua?
By sea from Tulehu, on Ambon's east coast. Fast boats run to Saparua and the slower car ferry crosses too, but neither publishes a fare or timetable online that we could find. 12Go showed no trips on the route when we checked. Treat any price you read online as a rough guide.
^^ Ambon to Saparua, the two ways across. Sources are named in each row; check times at Tulehu on the day.
| Option | From | What we found | Watch out for |
| Fast boat | Tulehu harbour | Antara (2024): five fast boats from Tulehu serving Haruku, Saparua and Masohi | No published fare or timetable; suspended in high waves |
| Car ferry | Tulehu | Wikivoyage: a slow car and passenger ferry to the port near Kulur | Slower, few sailings, schedule changes |
| Online booking | None | 12Go listed 0 trips from Ambon to Saparua in December 2026 | Buy at the harbour |
## What happened at Fort Duurstede?
Fort Duurstede, on Saparua, is where the 1817 uprising led by Thomas Matulessy, known as Pattimura, began: his fighters stormed the Dutch fort in mid May 1817. Wikipedia dates the assault to 15 May, while indonesia.travel and RRI give 16 May. Pattimura is now a national hero, and 15 May is marked as Pattimura Day.
RRI reported in September 2026 that the fort is kept as a heritage site and historical attraction. We found no official opening hours or entry fee, so go in daylight and expect to pay little or nothing. Pattimura's face appeared on the Rp 1,000 note issued from 2000 until 2016, which is a good conversation starter in Saparua town.
## Day 4: Ouw pottery, back to Ambon, Pintu Kota at sunset
**Morning.** Visit Ouw, on the east of Saparua, a village known for clay pottery, including the round sempe pots. Wikivoyage calls it the best place on the island to watch potters at work. Then take a late morning boat back to Tulehu.
**Afternoon.** Drive back to the city and rest. If the boat ran late, stop here; the evening is optional.
**Evening.** Drive to Pintu Kota on the south coast, about 34 minutes from the city according to indonesia.travel, for the large rock arch that gives the beach its name, the city gate. Go for the late light and leave before dark.
**Travel note:** if the sea kept you on Saparua, this is the day you lose. Skip Pintu Kota and catch the first boat back.
## Day 5: Ambon War Cemetery and fly out
**Morning.** Visit Ambon War Cemetery in Tantui, built on the site of a wartime prisoner of war camp. The Commonwealth War Graves Commission records 1,959 Commonwealth burials of the Second World War there, 357 unidentified. Its gates are open while staff are on site, 08:00 to 17:00 on weekdays, and the main gate stays unlocked after hours.
**Afternoon.** Head to the airport. If you have a few hours before your flight, the Siwalima Museum in Amahusu holds the province's ethnographic and history collections, but its opening hours differ between sources, so phone before you go.
**Travel note:** leave a long margin between Ambon and any international connection in Jakarta or Makassar. One late flight should not cost you the next one.
## What to see in Ambon: distances and fees
Most Ambon sights cost a few thousand rupiah or nothing at all; the real cost is the car to reach them. The table lists the sights in this plan with the distance from the city and the fee we found, each with its source. Fees are low and change, so carry small notes.
^^ Ambon and Saparua sights in this plan. Fees and distances as published by the named source; check on site.
| Sight | Distance from Ambon city | Fee found | Source |
| World Peace Gong | In the centre | Rp 5,000 | indonesia.travel |
| Wapauwe old mosque, Kaitetu | About 1 hour by road | None published | Good News From Indonesia, 2026 |
| Natsepa beach | About 18 km, 30 minutes | Rp 1,000, parking Rp 2,500, may have risen | Jawa Pos, citing ambon.go.id |
| Pintu Kota | About 14.8 km, 34 minutes | None published | indonesia.travel |
| Liang beach | About 40 km, 1.5 hours | Rp 7,000 | indonesia.travel |
| Ambon War Cemetery | Tantui, in the city | Free | CWGC |
| Fort Duurstede, Saparua | Boat from Tulehu | None published | RRI, 2026 |
## When is the best time to visit Ambon?
Ambon's rainy season runs against the pattern most visitors know from Bali. A BRIN researcher told Antara that rain in Maluku should peak around June, sometimes stretching into July or August. The second half of the year after that peak is the usual window, but confirm the season with BMKG before you book.
Wet months also bring higher seas on the boat legs, so the Saparua crossing is the part of this plan most likely to be affected. If you travel in the rainy months, keep two nights of slack instead of one and treat Saparua as optional.
## Can you dive in Ambon Bay?
Yes. Ambon Bay is known for muck diving, slow dives over sand and rubble looking for small, rare animals. Bluewater Dive Travel describes the bay as having an incredible array of rare critters, including Rhinopias and frogfish. If you are certified, add a dive day between Days 4 and 5, which makes the trip six days.
Dive centres around the bay sell boat dives and packages; we did not find a verified 2026 price per dive, so ask several operators. Do not fly within 18 hours of your last dive, which means the dive day cannot be Day 5.
## What to book early, and what to keep flexible
**Book early:** your flights to and from Ambon, and the Ambon nights either side of Saparua, as refundable rooms.
**Book early:** a car and driver for Day 2, and ideally Days 3 and 4 as well.
**Keep flexible:** the Saparua night and the boat in both directions. Buy boat tickets at Tulehu on the day.
**Keep flexible:** the order of Days 3 and 4. If the sea is rough on Day 3, do Pintu Kota and the museum and try the crossing the next morning.
## Mistakes travellers make in Ambon
**Treating Ambon as a one-night stopover.** You see the airport road and nothing else.
**Booking the Saparua boat for the last day.** If it does not sail, you miss your flight.
**Expecting to book everything online.** Boats, guides and many guesthouses work by phone and cash.
**Underestimating the driving.** The island looks small, but the roads follow the coast around two bays.
**Arriving without cash.** Carry rupiah for boats, entry fees, donations and food stalls.
## What to cut, adapt or upgrade
**Cut:** Saparua, if you have only three days or the sea is rough; Ambon's two coasts and the city fill three days.
**Adapt:** add a beach afternoon at Liang beach, about 40 km from the city according to indonesia.travel, as a short detour beyond Tulehu.
**Upgrade:** extend to Banda or Kei. Ambon is the gateway to both, and this plan works as the first half of either trip.
## Before you build this trip
Bring enough rupiah for the boats, fees and guesthouse on Saparua, where cards are of little use. Download offline maps of Ambon and Saparua before you land, and keep your driver's number in your phone.
Dress modestly in villages and religious sites; Ambon has large Christian and Muslim communities. Check the UK or your own government's travel advice for Maluku, and the BMKG marine forecast before any boat day.
## Final verdict
Ambon deserves more than the night most travellers give it on the way to Banda or Kei. Five days is enough for the old mosque and Fort Amsterdam, a night on Saparua at Fort Duurstede, Pintu Kota and the war cemetery, without rushing. Book the flights and city nights early, leave the boat loose, and keep one day of slack.
## Related itineraries
Ambon is the gateway for the [[9-day Banda Islands spice route|/trips/9-days-banda-islands-spice-route]] and the [[7-day Kei Islands beach trip|/trips/7-days-kei-islands-maluku-beaches]]. For more of Maluku, see [[Ternate and Tidore in 7 days|/trips/7-days-ternate-tidore-volcano-sultanates]].
"""
FAQ=[
("How many days do you need in Ambon?","Three days covers Ambon city, the north coast at Hila and Kaitetu, and Pintu Kota. Five days lets you add a night on Saparua for Fort Duurstede and the pottery village of Ouw, with a spare day for the boat. One night, as a stopover, shows you very little."),
("How do you get from Ambon to Saparua?","Drive to Tulehu harbour on Ambon's east coast, 45 minutes to an hour from the city according to Jawa Pos, longer at rush hour, and take a fast boat. We found no published fare or timetable and 12Go listed no trips, so buy tickets at the harbour on the day."),
("Is Ambon safe for tourists?","Ambon's 1999 to 2002 conflict ended with the Malino II agreement in 2002, and the World Peace Gong in the city was built as a symbol of peace. The UK government still advises particular care on Ambon Island and Haruku, so check current travel advice and local news before and during your trip."),
("How old is the Wapauwe mosque?","The Wapauwe old mosque in Kaitetu, on Ambon's north coast, is believed to date from 1414, according to Good News From Indonesia and Wikipedia. The date comes from local tradition, so treat it as believed rather than proven. It is about an hour's drive from Ambon city."),
("What is the best time to visit Ambon?","Avoid the middle of the year. A BRIN researcher told Antara that rain in Maluku peaks around June and can run into July or August, the reverse of Bali. Plan for the months after that peak and check the BMKG forecast before booking boats."),
("Can you visit Fort Duurstede on Saparua?","Yes. RRI reported in 2026 that the fort is kept as a heritage site and historical attraction. Pattimura's fighters stormed it in May 1817. We found no official opening hours or fee, so visit in daylight and carry small notes."),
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
        rows=[[c.strip() for c in r.strip().strip("|").split("|")] for r in tbl if not set(r.strip())<=set("|-: ")]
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
title="5 Days in Ambon and Saparua: Forts, an Old Mosque and the Lease Islands"
intro="Ambon is where most travellers change planes for Banda or Kei, and almost nobody stays. This five-day plan does: the old mosque at Kaitetu and Fort Amsterdam on the north coast, a night on Saparua for Fort Duurstede and the potters of Ouw, Pintu Kota's rock arch and the Commonwealth war cemetery, with the weather-dependent boat placed where a cancellation cannot cost you your flight."
doc=dict(_id="itinerary-"+SLUG,_type="article",slug=dict(_type="slug",current=SLUG),title=title,
 metaTitle="Ambon Itinerary: 5 Days in Ambon and Saparua",
 metaDescription="A 5-day Ambon itinerary: Wapauwe mosque, Fort Amsterdam, a night on Saparua for Fort Duurstede, Pintu Kota, the war cemetery, boats and fees.",
 focusKeyword="Ambon itinerary",intro=intro,
 route="Ambon city (3 nights), a day on the Leihitu coast for Kaitetu and Hila, Natsepa and Tulehu, a fast boat to Saparua (1 night) for Fort Duurstede and Ouw, back to Ambon for Pintu Kota and the war cemetery",
 routeSummary="Ambon → Hila → Tulehu → Saparua → Ambon",
 contentStatus="draft",author=dict(_type="reference",_ref="author-editorial-team"),
 articleCreatedDate=datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z"),
 articleCommercialTier="standard",bestSeason="After the mid-year rain peak; check BMKG",logisticsComplexity="moderate",
 destinationPrimary="wild_indonesia",travelStylePrimary="culture_temples",travelStyleSecondary=["remote_offbeat"],
 travellerTypes=["repeat_travellers","couples","solo_travellers"],tripLengthBucket="short_escape",tripLengthDays=5,vibe="balanced",
 experienceTags=["colonial_architecture","island_day_trip","private_drivers","local_villages","beach_sunset","maluku"],
 primaryAffiliatePartner="12go",secondaryAffiliatePartners=["viator","booking","airalo"],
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
