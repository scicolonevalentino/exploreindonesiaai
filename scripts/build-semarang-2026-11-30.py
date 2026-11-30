# 2026-11-30 generator run: first itinerary for Semarang, Central Java (Kota Lama, Lawang Sewu, Gedong Songo, Ambarawa).
# Same parser as build-garut-2026-11-27.py. Creates the article as a DRAFT snapshot.
#   python3 scripts/build-semarang-2026-11-30.py
import json,re,datetime
SLUG="3-days-semarang-kota-lama-lawang-sewu-gedong-songo"
PFX="smg"
BK="https://www.booking.com/searchresults.html?ss=%s%%2C+Indonesia&group_adults=2&group_children=0&no_rooms=1"
V_HIGH="https://www.viator.com/tours/Semarang/Gedong-Songo-Day-Trip-pick-up-from-Semarang-Hotel-Airport/d24870-71242P74"
V_WALK="https://www.viator.com/tours/Semarang/Semarang-Old-Town-Walking-Tour-with-Storyteller/d24870-465984P4"
AFF=[
 dict(partner="airalo",placeholderId="AIRALO_INDONESIA",affiliateUrl="https://airalo.tpx.lu/ywUnFTCe",publicUrl="https://www.airalo.com/indonesia-esim",anchorText="Indonesia eSIM with Airalo",experienceCategory="esim_connectivity"),
 dict(partner="12go",placeholderId="TWELVEGO_JAKARTA_SEMARANG",affiliateUrl="https://12go.asia/en/travel/jakarta/semarang?z=16022946",publicUrl="https://12go.asia/en/travel/jakarta/semarang",anchorText="Jakarta to Semarang trains and buses on 12Go",experienceCategory="transport"),
 dict(partner="12go",placeholderId="TWELVEGO_YOGYAKARTA_SEMARANG",affiliateUrl="https://12go.asia/en/travel/yogyakarta/semarang?z=16022946",publicUrl="https://12go.asia/en/travel/yogyakarta/semarang",anchorText="Yogyakarta to Semarang shuttles on 12Go",experienceCategory="transport"),
 dict(partner="12go",placeholderId="TWELVEGO_SEMARANG_YOGYAKARTA",affiliateUrl="https://12go.asia/en/travel/semarang/yogyakarta?z=16022946",publicUrl="https://12go.asia/en/travel/semarang/yogyakarta",anchorText="Semarang to Yogyakarta shuttles on 12Go",experienceCategory="transport"),
 dict(partner="12go",placeholderId="TWELVEGO_SEMARANG_JAKARTA",affiliateUrl="https://12go.asia/en/travel/semarang/jakarta?z=16022946",publicUrl="https://12go.asia/en/travel/semarang/jakarta",anchorText="Semarang to Jakarta trains on 12Go",experienceCategory="transport"),
 dict(partner="booking",placeholderId="BOOKING_SEMARANG",affiliateUrl=BK%"Semarang",publicUrl=BK%"Semarang",anchorText="Semarang stays on Booking.com",experienceCategory="hotel"),
 dict(partner="viator",placeholderId="VIATOR_SEMARANG_OLD_TOWN_WALK",affiliateUrl=V_WALK+"?pid=P00303362&mcid=42383&medium=link&campaign=semarang-old-town",publicUrl=V_WALK,anchorText="Semarang Old Town walking tour on Viator",experienceCategory="tour"),
 dict(partner="viator",placeholderId="VIATOR_GEDONG_SONGO_AMBARAWA",affiliateUrl=V_HIGH+"?pid=P00303362&mcid=42383&medium=link&campaign=semarang-gedong-songo",publicUrl=V_HIGH,anchorText="private Gedong Songo and Ambarawa tour from Semarang on Viator",experienceCategory="tour"),
]
for i,a in enumerate(AFF): a.update(_key=f"{PFX}-aff{i}",_type="affiliateLink",linkStatus="live",notes=None)
SRC="""
## Is Semarang worth visiting?
Yes, for two or three days, if you like old buildings, trains and food more than beaches. Semarang has a restored Dutch-era old town, the Lawang Sewu railway headquarters, a Chinese temple tied to Admiral Zheng He and, an hour or so inland, hill temples older than Borobudur. It is mostly a domestic destination.
Most travellers see Semarang only through a bus window, on the way between Yogyakarta and the Karimunjawa ferry, or as a cruise port for a day trip to Borobudur. The tension is that the city looks like a busy port at first sight, hot, flat and full of traffic, and its best parts are spread out. This plan fixes that with one central base, the old town and Lawang Sewu on foot, Chinatown for dinner, and one day in the cooler highlands for Gedong Songo and the Ambarawa railway museum.
## Who this trip is for, and who it is not
This route suits couples, friends and solo travellers who are already crossing Central Java, like history and street food, and want a short city stop that feels different from Yogyakarta. It does not suit travellers who want beaches, nightlife, volcano treks or a resort, or anyone with only a week in Indonesia.
**Good fit:** rail fans, architecture lovers, food travellers, people heading to Karimunjawa who want a night on the mainland, travellers who have done Yogyakarta and want a second city in Central Java.
**Poor fit:** first-time visitors with little time, anyone who dislikes heat and traffic, travellers who need English everywhere, beach seekers.
## Trip at a glance
**Duration:** 3 days, 2 or 3 nights, all in Semarang.
**Route:** arrive by train from Jakarta or by shuttle from Yogyakarta, Lawang Sewu, Kota Lama, Sam Poo Kong, Chinatown, then a highland day to the Ambarawa railway museum and the Gedong Songo temples.
**Pace:** relaxed in the city, one longer day trip on day 3.
**Best for:** couples, friends, solo travellers, rail and history fans.
**Budget:** low to moderate. Entry fees are small, the private highland tour is the largest single cost.
**Logistics:** easy. Trains and shuttles in, taxis or ride-hailing in town, one driver day.
^^ Semarang in three days at a glance. Travel times are working estimates.
| Day | Main thing | Start | Travel |
| 1 | Arrive, Lawang Sewu, Chinatown night food | Morning train or shuttle | About 1.5 to 9.5 hours to reach Semarang |
| 2 | Kota Lama on foot, Sam Poo Kong | About 08:00 | Short taxi rides |
| 3 | Ambarawa railway museum, Gedong Songo temples | Early morning | Private car, a 6 to 7 hour day |
## Why this route makes sense
Semarang works best from one base near Simpang Lima or Pemuda Street, between the old town and Lawang Sewu, so every city sight is a short taxi ride away. Lawang Sewu comes first because it is near the centre and easy to fit around an arrival. Kota Lama goes on the second morning, before the heat builds.
The highland day comes last for two reasons. Gedong Songo and Ambarawa sit in the hills south of the city, on the road towards Magelang and Yogyakarta, so the day can end with an evening departure. And if rain or traffic ruins the plan, you lose a day trip, not your base or your train. Travellers going on to Karimunjawa can swap day 3 for the road to Jepara.
## How do you get to Semarang from Jakarta or Yogyakarta?
From Jakarta, take a train: when we checked 12Go on 30 November 2026, the fastest executive train took about 5 hours and slower services up to 9.5 hours, from about $9 in economy. From Yogyakarta, take a door-to-door shuttle, about 1.5 to 3.5 hours, from about $4. Flights from Jakarta take about an hour.
12Go listed 619 options from Jakarta to Semarang for one December day, 39 of them trains, and 1,343 from Yogyakarta, almost all shuttle buses. 12Go also listed 16 trains from Yogyakarta, worth comparing. Shuttles usually drop at agency offices or a stop on the edge of town, so check the drop-off point before you book. Prices and timetables change, so confirm on the day.
^^ Ways to reach Semarang, as listed on 12Go on 30 November 2026 for a 3 December trip. Prices and times change.
| From | Mode | Time | Price from | Note |
| Jakarta | Executive train | About 5 to 6 hours | About $20 | Most comfortable |
| Jakarta | Economy train | About 5 to 9.5 hours | About $9 | Times vary a lot by service |
| Jakarta | Flight | About 1 hour | About $44 | Add airport transfers at both ends |
| Yogyakarta | Shuttle bus | About 1.5 to 3.5 hours | About $4 | Departures from early morning |
## Day 1: Arrive in Semarang, Lawang Sewu and Chinatown
**Morning.** Travel in. From Jakarta, compare [[Jakarta to Semarang trains and buses on 12Go|TWELVEGO_JAKARTA_SEMARANG]] and take a morning train. From Yogyakarta, book one of the [[Yogyakarta to Semarang shuttles on 12Go|TWELVEGO_YOGYAKARTA_SEMARANG]], which leave from very early in the morning.
**Afternoon.** Check in, then visit Lawang Sewu. According to RRI, the building was the headquarters of the Dutch railway company Nederlandsch-Indische Spoorweg Maatschappij, built between 1904 and 1907 and designed from Amsterdam by Jakob F. Klinkhamer and B.J. Ouendag. The name means "a thousand doors". Look for the stained-glass windows by Johannes Lourens Schouten and the small railway collection. RRI says it reopened as a heritage site in 2011 and is run by KAI Wisata, which sets the ticket price and opening hours, so check them before you go. Allow about two hours, ideally late in the afternoon when it is cooler.
**Evening.** Eat in Pecinan, Semarang's Chinatown. Its night market, Pasar Semawis, stopped during the pandemic, and Metro TV reported in July 2025 that the city was preparing to reopen it, so ask your hotel whether it is running before you plan around it. Either way, try lumpia Semarang, the city's spring roll filled with bamboo shoot, egg, dried shrimp and chicken or prawn, served fried or fresh.
**Base:** Semarang, 2 or 3 nights. Compare [[Semarang stays on Booking.com|BOOKING_SEMARANG]], which showed 303 properties when we checked. Stay around Simpang Lima, Pemuda Street or the edge of Kota Lama.
**Travel note:** if your train arrives late, move Lawang Sewu to the morning of day 2 and walk Kota Lama in the late afternoon instead.
## Day 2: Kota Lama on foot and the Sam Poo Kong temple
**Morning.** Walk Kota Lama, the old Dutch quarter. Wikipedia counts more than 50 colonial buildings there, and locals call it "Little Netherlands". Its centre is Blenduk Church, founded in 1753 and the oldest church in the province according to Wikipedia; its copper dome was added in a rebuild in the 1890s. For context, join the [[Semarang Old Town walking tour on Viator|VIATOR_SEMARANG_OLD_TOWN_WALK]]: a two-hour walk with a storyteller from Srigunting Park to the Oudetrap building, the tree-covered Soesmans Kantoor and a coffee house, listed from $16 when we checked.
**Afternoon.** Take a taxi west to Sam Poo Kong. Wikipedia calls it the oldest Chinese temple in Semarang, founded where the Chinese Muslim admiral Zheng He is said to have landed, in a year dated anywhere from 1400 to 1416. It is now used by people of several faiths, so dress modestly, as at any place of worship.
**Evening.** Back in the old town, sit at one of the cafes around the church square, then eat near your hotel.
**Base:** Semarang.
**Travel note:** midday in Kota Lama is hot and has little shade. Start before 09:00 and take a break in a cafe around noon.
## Day 3: The Ambarawa railway museum and the Gedong Songo temples
**Morning.** Leave Semarang early by car for the hills, about an hour or more depending on traffic, as a working estimate. The simplest option is the [[private Gedong Songo and Ambarawa tour from Semarang on Viator|VIATOR_GEDONG_SONGO_AMBARAWA]]: 6 to 7 hours with a driver, a guide and entry fees included, listed from $84 when we checked, with lunch extra. Start at Gedong Songo while the air is clear. Wikipedia describes nine Hindu temples in five groups on a 1,270 metre hill near Mount Ungaran, dated to the eighth or ninth century, which makes them older than Borobudur and Prambanan. The paths between the groups are steep, and the tour listing offers a horse ride as an alternative to walking.
**Afternoon.** Drive down to Ambarawa. The railway museum, in a station Wikipedia dates to 1873, keeps more than 20 steam locomotives. Kompas TV reported that the tourist train to Tuntang and back takes about an hour, with views over Rawa Pening lake, and cost Rp 100,000 on ordinary days and Rp 125,000 in long holidays in January 2025. The Viator tour lists the train as optional, at $10 per person, on a limited schedule. Ask the operator when you book.
**Evening.** Return to Semarang for an evening train or shuttle, or stay a third night. Compare [[Semarang to Jakarta trains on 12Go|TWELVEGO_SEMARANG_JAKARTA]] or [[Semarang to Yogyakarta shuttles on 12Go|TWELVEGO_SEMARANG_YOGYAKARTA]].
**Base:** Semarang, or onward.
**Travel note:** the steam train is a separate service. Kompas TV reported in June 2025 that the Baru Klinthing steam train ran about once a month, a 90-minute return trip, at Rp 395,000 or Rp 495,000 with museum entry included. Do not plan the trip around it unless your date matches.
## What to book early, and what to keep flexible
Book the train from Jakarta and the highland car early, especially for weekends and school holidays, when Semarang fills with domestic visitors. Keep Lawang Sewu, Kota Lama and Sam Poo Kong flexible: you pay at the gate and can move them around the weather.
**Book early:** weekend trains from Jakarta, the private highland tour, a hotel for Friday and Saturday nights.
**Keep flexible:** the order of the city sights, dinner plans, the Ambarawa tourist train, which you can ask about when you book the car.
**Before you land:** set up an [[Indonesia eSIM with Airalo|AIRALO_INDONESIA]] so you can call a ride-hailing car from the station.
## Mistakes travellers make in Semarang
The most common mistake is treating Semarang as a transit stop and seeing only the bus terminal. The second is trying to do Gedong Songo, Ambarawa and the city in one day. The highlands need a full day, and the old town is best on foot in the morning.
Other mistakes: walking Kota Lama at midday in the heat, expecting the steam train on any date, booking a shuttle without checking where it drops you, and planning the highland day on a weekend without allowing for traffic.
## What to cut, adapt or upgrade
With only two days, cut day 3 and visit Lawang Sewu, Kota Lama and Sam Poo Kong. With four days, add a slow afternoon in the highlands around Bandungan or continue to Karimunjawa. To upgrade, stay in a restored heritage hotel near the old town.
**Adapt for Karimunjawa:** the ferry leaves from Jepara, about three hours by road from Semarang, so swap day 3 for the transfer and put the highland day at the end of your trip.
**Adapt for Yogyakarta:** Gedong Songo and Ambarawa lie on the road south, so a private driver can drop you in Yogyakarta at the end of day 3 instead of driving back. Agree this with the operator before you pay.
## When is the best time to visit Semarang?
The drier months, roughly May to September, are the easiest time to visit Semarang, as a working estimate for Central Java. Rain then is less likely to cancel the highland day. The city is hot all year, so plan outdoor walks for the morning. Weekends and holidays are busiest at Lawang Sewu and Gedong Songo.
## Before you build this trip
Semarang is a domestic destination, so signs and menus are mostly in Indonesian, and ride-hailing apps are the easiest way to get around. Carry cash for entry tickets and food stalls, check ticket prices at the gate, and allow for traffic on any road out of the city.
Plan the city sights for the mornings and late afternoons. If you combine Semarang with Karimunjawa, read the sailing rules first, because the ferry depends on the weather.
## Final verdict
Semarang is worth two or three days if you are already crossing Central Java and like history, trains and food. It will not replace Yogyakarta, and it does not try to. As a stop between Yogyakarta, Jakarta and Karimunjawa, with one day in the hills for Gedong Songo, it is one of the easiest additions to a Java trip.
## Related itineraries
For the islands north of the city, see [[6 days in Karimunjawa|/trips/6-days-karimunjawa-java-islands]]. For more of Central Java, read [[6 days in Central Java with Borobudur, Dieng and Solo|/trips/6-days-central-java-borobudur-dieng-solo]], and for the temples south of Semarang, the [[4-day Yogyakarta itinerary|/trips/4-days-yogyakarta-borobudur-prambanan-merapi]].
"""
FAQ=[
("How many days do you need in Semarang?","Two or three days is enough. One day covers Lawang Sewu and Chinatown, a second covers Kota Lama and Sam Poo Kong, and a third takes you to the hills for the Gedong Songo temples and the Ambarawa railway museum."),
("How do you get from Jakarta to Semarang?","Take a train. When we checked 12Go on 30 November 2026, the fastest executive train took about 5 hours and slower services up to 9.5 hours, from about $9 in economy. Flights take about an hour, and buses run day and night."),
("How far is Semarang from Yogyakarta?","Door-to-door shuttles take about 1.5 to 3.5 hours, from about $4, and 12Go listed over 1,300 options for one December day, including 16 trains. Check the drop-off point before you book."),
("Is Lawang Sewu worth visiting?","Yes, for about two hours. It was the headquarters of the Dutch railway company, built between 1904 and 1907, and it is known for its many doors and stained-glass windows. KAI Wisata runs it and sets the prices and hours, so check before you go."),
("Can you visit Gedong Songo and Ambarawa in one day from Semarang?","Yes. A private tour takes 6 to 7 hours and covers both, with about an hour and a half at the temples and time at the railway museum. The tourist train from Ambarawa to Tuntang is an extra, on a limited schedule."),
("Is Semarang good for a stopover before Karimunjawa?","Yes. The Karimunjawa ferry leaves from Jepara, about three hours by road from Semarang, and Semarang has the nearest airport with regular flights. A night in the city before or after the crossing makes the trip less rushed."),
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

title="3 Days in Semarang: Kota Lama, Lawang Sewu, Gedong Songo and Ambarawa"
intro="Semarang is Central Java's port city, usually seen only on the way to Karimunjawa or as a cruise stop. This three-day plan walks the Dutch-era old town, visits Lawang Sewu and the Sam Poo Kong temple, eats in Chinatown and spends a day in the hills at the Gedong Songo temples and the Ambarawa railway museum."
doc=dict(_id="itinerary-"+SLUG,_type="article",slug=dict(_type="slug",current=SLUG),title=title,
 metaTitle="Semarang Itinerary: 3 Days, Kota Lama and Gedong Songo",
 metaDescription="A 3-day Semarang itinerary: Lawang Sewu, the Kota Lama old town, Sam Poo Kong, and a day trip to the Gedong Songo temples and Ambarawa railway museum.",
 focusKeyword="Semarang itinerary",intro=intro,
 route="Jakarta by train or Yogyakarta by shuttle to Semarang (2 or 3 nights) with Lawang Sewu, Kota Lama, Sam Poo Kong and Chinatown, then a day trip to the Gedong Songo temples and the Ambarawa railway museum",
 routeSummary="Jakarta or Yogyakarta → Semarang → Kota Lama → Gedong Songo → Ambarawa → onward",
 contentStatus="draft",author=dict(_type="reference",_ref="author-editorial-team"),
 articleCreatedDate=datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z"),
 articleCommercialTier="standard",bestSeason="May to September",logisticsComplexity="easy",
 destinationPrimary="java",travelStylePrimary="culture_temples",travelStyleSecondary=["first_time_indonesia"],
 travellerTypes=["couples","friends","solo_travellers"],tripLengthBucket="short_escape",tripLengthDays=3,vibe="relaxed",
 experienceTags=["temples","colonial_architecture","street_food","train_travel","highlands"],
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
