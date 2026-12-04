# 2026-12-04 generator run: first itinerary for Bogor and Puncak (West Java), a short escape from Jakarta.
# Same parser as build-ujung-kulon-2026-12-02.py. Creates the article as a DRAFT snapshot.
#   python3 scripts/build-bogor-puncak-2026-12-04.py
import json,re,datetime
SLUG="3-days-bogor-puncak-botanical-gardens-tea-hills"
PFX="bgr"
BK="https://www.booking.com/searchresults.html?ss=%s%%2C+Indonesia&group_adults=2&group_children=0&no_rooms=1"
V_BG="https://www.viator.com/tours/Jakarta/Weltevreden-walking-tour-jakarta/d4633-163186P6"
AFF=[
 dict(partner="airalo",placeholderId="AIRALO_INDONESIA",affiliateUrl="https://airalo.tpx.lu/ywUnFTCe",publicUrl="https://www.airalo.com/indonesia-esim",anchorText="Indonesia eSIM with Airalo",experienceCategory="esim_connectivity"),
 dict(partner="booking",placeholderId="BOOKING_BOGOR",affiliateUrl=BK%"Bogor",publicUrl=BK%"Bogor",anchorText="Bogor stays on Booking.com",experienceCategory="hotel"),
 dict(partner="booking",placeholderId="BOOKING_PUNCAK",affiliateUrl=BK%"Puncak",publicUrl=BK%"Puncak",anchorText="Puncak stays on Booking.com",experienceCategory="hotel"),
 dict(partner="viator",placeholderId="VIATOR_BOGOR_DAY_TOUR",affiliateUrl=V_BG+"?pid=P00303362&mcid=42383&medium=link&campaign=bogor-day-tour",publicUrl=V_BG,anchorText="Bogor day tour from Jakarta on Viator",experienceCategory="tour"),
 dict(partner="12go",placeholderId="12GO_JAKARTA_BOGOR",affiliateUrl="https://12go.asia/en/travel/jakarta/bogor?z=16022946",publicUrl="https://12go.asia/en/travel/jakarta/bogor",anchorText="Jakarta to Bogor shuttles and transfers on 12Go",experienceCategory="transport"),
]
for i,a in enumerate(AFF): a.update(_key=f"{PFX}-aff{i}",_type="affiliateLink",linkStatus="live",notes=None)
SRC="""
## Is Bogor worth visiting from Jakarta?
Yes, if you want green space, cooler air and a slower pace within reach of Jakarta by commuter train. Bogor's botanical garden, Kebun Raya Bogor, is the reason to go, and the tea hills and mountain gardens of Puncak sit above the city. It is not worth it on a rainy weekend, when traffic and weather can eat the trip.
That is the tension of this short escape. Everything here is close on a map and slow on the ground. The garden is a commuter train ride from the capital, but the Puncak road above it is one of the most jammed holiday routes in West Java, and Bogor is nicknamed Kota Hujan, the city of rain. This plan uses weekdays, early mornings and one night on each level, the city and the hills, to get the good parts without the queues.
## Who this trip is for, and who it is not
This route suits travellers based in Jakarta or stopping there, couples, friends and families who want gardens, tea hills and cooler air over three days without a flight. It does not suit travellers who want beaches, nightlife, big volcano hikes, or a weekend trip that must run on time.
**Good fit:** expats and business travellers with a free midweek stretch, garden and plant lovers, families who want a safari park day, travellers who have done Bali and want a quieter Java.
**Poor fit:** anyone who can only go on Saturday and Sunday, travellers who hate rain, people looking for a summit trek or a beach.
## Trip at a glance
**Duration:** 3 days, 2 nights: 1 in Bogor, 1 in the Puncak hills.
**Route:** Jakarta by commuter train to Bogor, Kebun Raya Bogor, then by car up to Puncak for the Gunung Mas tea estate or Taman Safari, the Cibodas botanical garden, and back to Jakarta.
**Pace:** relaxed. Mornings out, afternoons ready for rain.
**Best for:** couples, friends, families with children.
**Budget:** low to moderate. Train and garden tickets are cheap; a car and driver is the main cost.
**Logistics:** easy on weekdays, hard on weekends and holidays.
^^ Bogor and Puncak in three days at a glance. Times are working estimates and depend on traffic.
| Day | Main thing | Start | Travel |
| 1 | Commuter train to Bogor, the botanical garden | Early morning | Commuter train, then on foot |
| 2 | Up to Puncak: tea estate or Taman Safari | After breakfast | Car or ride-hailing into the hills |
| 3 | Cibodas botanical garden, back to Jakarta | Early morning | Short drive, then a long drive down |
## Why this route makes sense
Most visitors do Bogor and Puncak as one rushed day trip from Jakarta and spend much of it in traffic. This plan takes an early commuter train so you reach the garden in the cooler morning, sleeps in Bogor, then moves up to Puncak for one night instead of driving the pass twice in a day.
The order follows the weather and the road. Antara reports that Bogor's rain builds from midday and peaks in the afternoon, so every day starts early and puts the outdoor block first. Going up on a weekday and coming down before the weekend avoids the police traffic schemes on the Puncak road, described below.
## How do you get from Jakarta to Bogor?
The cheapest way is the KRL commuter line, which runs from Jakarta to Bogor station at the end of the line. Antara lists the Jakarta Kota to Bogor fare at Rp 6,000, paid by tapping a commuter card or a bank e-money card. Shuttle buses and private transfers also run, and a car makes sense if you have luggage.
KRL fares follow a simple distance rule, according to Antara: Rp 3,000 for the first 25 km, then Rp 1,000 for every extra 10 km, and RRI reported in July 2026 that the operator has no plan to raise them. Trains are packed at rush hour, so avoid them between about 06:00 and 09:00 towards Jakarta and in the evening rush out of it.
^^ Jakarta to Bogor, three ways. Prices are those reported or listed when we checked in December 2026 and change often.
| Option | Price seen | Good for | Watch out for |
| KRL commuter line | Rp 6,000 from Jakarta Kota (Antara) | Light luggage, daytime travel | Crowds at rush hour, no reserved seats |
| Shuttle bus | From about $2 on 12Go, 33 departures a day listed | Travellers with a bag who want a seat | Road traffic |
| Car with driver | Varies, often the price of a full day | Families and the Puncak days | Weekend jams on the Puncak road |
## Day 1: Commuter train to Bogor and the botanical garden
**Morning.** Take an early KRL train from Jakarta to Bogor station, after the inbound rush has passed. Compare [[Jakarta to Bogor shuttles and transfers on 12Go|12GO_JAKARTA_BOGOR]] if you would rather ride with luggage. Walk or take a short ride from the station to the garden and go straight in: Antara gives weekday hours of 08:00 to 16:00. Spend the rest of the morning in Kebun Raya Bogor. Walk the big lawns, the palm and tree avenues and the ponds, and see the Bogor Palace from the garden side. The palace itself is not a walk-in sight: according to RCTI+, visits are free but arranged for groups by written request at least seven days ahead, on weekday mornings.
**Afternoon.** Leave the garden by early afternoon, before the rain that usually builds after midday, and have a long lunch under cover. Check in to your hotel and rest.
**Evening.** Eat Sundanese food in the city, the cuisine of West Java, and go to bed early. Tomorrow's car leaves after breakfast.
**Base:** Bogor, 1 night. Compare [[Bogor stays on Booking.com|BOOKING_BOGOR]] and pick a hotel near the garden or the station, so the morning walk is short.
**Booking logic:** garden tickets are sold at the gate and online on the Kebun Raya ticket site, according to Antara, so you do not need to book ahead on a weekday.
**Travel note:** buy an eSIM before you leave Jakarta, such as the [[Indonesia eSIM with Airalo|AIRALO_INDONESIA]], so you can call ride-hailing cars and check traffic on the road up to Puncak tomorrow.
## How much is the Bogor Botanical Garden ticket?
Kebun Raya Bogor charges Rp 15,500 per person on weekdays and Rp 25,500 on weekends and national holidays, according to IDN Times in March 2026, the same rates Antara reported in 2025. That is about $1 to $1.60. We did not find a separate foreign rate, so confirm at the gate or on the official ticket site.
Antara reported in June 2026 that the BRIN-run botanical gardens, Bogor and Cibodas among them, kept their ticket prices unchanged under a 2026 regulation. Parking, shuttles inside the garden and special events cost extra and change more often, so check them on the day.
## Day 2: Up to Puncak, the tea estate or Taman Safari
**Morning.** After breakfast, take a car or a ride-hailing car from Bogor up the Puncak road into the hills. Go on a weekday morning if you can. Choose one big block for the day, not both: the Gunung Mas tea estate for walks, or Taman Safari Indonesia for families.
**Afternoon.** At Gunung Mas, walk the tea rows and the Tea Bridge, which Good News From Indonesia lists among the estate's attractions. Or spend the day at Taman Safari Indonesia in Cisarua: Metro TV reported in July 2026 that the daytime safari runs from 09:00 to 17:00 on weekdays and from 08:30 to 17:00 at weekends, so arrive by late morning to get through the safari drive and the park.
**Evening.** Check in to your hill hotel and enjoy the cooler air. Bring a light jacket for the evening.
**Base:** Puncak, 1 night, usually in the Cisarua area. Compare [[Puncak stays on Booking.com|BOOKING_PUNCAK]], mostly resorts, villas and family hotels.
**Booking logic:** book Taman Safari tickets online if you go. Metro TV listed the domestic online Premium Safari Siang ticket at Rp 185,000 on weekdays and Rp 195,000 on weekends in September 2026, and noted the listed prices apply to domestic visitors, so expect a different rate for foreigners.
**Travel note:** if you would rather not handle cars and tickets, the [[Bogor day tour from Jakarta on Viator|VIATOR_BOGOR_DAY_TOUR]] covers the botanical garden, a wooden puppet maker, the Mulyaharja rice fields, the Nangka waterfall and a Sundanese lunch with hotel pickup in Jakarta, listed from $95 per person for 7 to 8 hours with free cancellation when we checked. It is a good Day 1 substitute if you only have one day.
## What are the traffic rules on the Puncak road?
There is no fixed timetable. The Bogor police apply a one-way scheme on the Puncak road situationally, on busy holiday and long-weekend days, and an odd-even number-plate rule on selected holiday periods, as reported by Jawa Pos, Antara and Kompas TV in 2026. Travel up and down on weekdays to stay clear of both.
For the January 2026 long weekend, Jawa Pos reported odd-even from Thursday 17:00 to Sunday 10:00. For the May 2026 long weekend, Antara reported one-way traffic towards Jakarta from around midday and no odd-even. Rules for the year-end holidays are announced close to the dates, so check local news or ask your driver before you set off.
## Day 3: Cibodas botanical garden and back to Jakarta
**Morning.** Drive early to Kebun Raya Cibodas, the mountain botanical garden on the slopes of Mount Gede. Antara and Metro TV reported tickets of Rp 15,500 on weekdays and Rp 25,500 on holidays in June 2026. Walk the cool lawns, the fern and conifer sections and the forest edge before the clouds come down.
**Afternoon.** If you want a forest walk, Curug Cibeureum is the waterfall trail into Gunung Gede Pangrango National Park from the Cibodas side. Check before you go: Koran Jakarta reported in February 2026 that a landslide had closed the path to Curug Cibeureum on the Salabintana side, with no reopening date, and we found no later notice. Ask the park through its official online booking site. Then start the drive back to Jakarta.
**Evening.** Arrive in Jakarta in the evening. Leave Cibodas after lunch on a weekday; on a Sunday afternoon, expect the road down to be much slower.
**Travel note:** do not book a flight out of Jakarta on the evening of day 3. A jam on the Puncak road can easily add hours.
## What is the best time to visit Bogor and Puncak?
The drier months, roughly June to August, are the best window, and weekdays matter more than the month. Antara reported in 2026 that Bogor's rain peaks in the afternoon and that from December to February it can rain almost every hour. Go in the morning, travel midweek, and keep afternoons flexible.
In the rainy season this trip still works if you accept wet afternoons. Garden paths get slippery and forest trails muddy, so pack a rain jacket and shoes with grip, and swap an outdoor afternoon for a long Sundanese lunch or a café in the hills.
## What to book early, and what to keep flexible
**Book early:** your Puncak hotel for any weekend or holiday date, and a car with driver for days 2 and 3 if you are not using ride-hailing.
**Book early:** Taman Safari tickets online, if it is on your plan.
**Keep flexible:** the order of day 2. On a clear morning do the tea walk first; on a wet one, go to Taman Safari, where much of the visit is by car.
**Keep flexible:** your return time to Jakarta. Leave a free evening before any flight.
## Mistakes travellers make in Bogor and Puncak
**Going on a weekend.** Saturday morning up and Sunday afternoon down is when the jams and the police schemes hit hardest.
**Seeing the garden in the afternoon.** The heat and the rain both peak later in the day.
**Trying to do Bogor and Puncak in one day.** You spend most of it in a car.
**Expecting to tour the palace.** It is visited by groups with a written request, not by walk-in tourists.
**Planning a forest hike without checking.** Trails in the national park close after landslides and for maintenance; confirm before you go.
## What to cut, adapt or upgrade
**Cut:** Taman Safari if you are not travelling with children; the tea hills and the two gardens are enough.
**Adapt:** with only one day, take the commuter train to Bogor, see the garden, and return by train in the afternoon.
**Upgrade:** a second night in the hills and a guided walk in Gunung Gede Pangrango National Park, booked through the park's official system, if the trails are open.
## Before you build this trip
Load a commuter card or a bank e-money card for the KRL before you board, and carry some cash for gates, parking and food stalls. Download offline maps and keep a ride-hailing app on your phone for the hill legs.
Pack a rain jacket, a light jacket for the Puncak evening, and shoes with grip. Check the Puncak traffic news the day before you drive up and the day before you come down.
## Final verdict
Bogor and Puncak are the easiest green escape from Jakarta, and three midweek days is the right length: a morning in Kebun Raya Bogor, a day in the tea hills or at the safari park, and a cool morning at Cibodas. Do it on weekdays and you will enjoy it. Do it on a holiday weekend and you will mostly remember the traffic.
## Related itineraries
For the capital before or after, see [[4 days in Jakarta, Old Batavia and the Thousand Islands|/trips/4-days-jakarta-old-batavia-thousand-islands]]. For more of West Java, read [[4 days in Bandung, Kawah Putih and Tangkuban Perahu|/trips/4-days-bandung-kawah-putih-tangkuban-perahu]], and for a wilder coast from Jakarta, the [[4-day Ujung Kulon trip to Peucang Island|/trips/4-days-ujung-kulon-peucang-island-javan-rhino-coast]].
"""
FAQ=[
("How many days do you need in Bogor and Puncak?","Three days is a good length: one for Bogor and its botanical garden, one for the Puncak tea hills or Taman Safari, and one for the Cibodas botanical garden and the drive back. Bogor alone works as a day trip from Jakarta by commuter train."),
("How do you get from Jakarta to Bogor by train?","Take the KRL commuter line to Bogor station, the end of the line. Antara lists the fare from Jakarta Kota at Rp 6,000, paid by tapping a commuter card or a bank e-money card. Avoid the morning and evening rush hours."),
("How much is the entrance fee for Kebun Raya Bogor?","Rp 15,500 per person on weekdays and Rp 25,500 on weekends and national holidays, according to IDN Times in March 2026. We found no separate foreign rate. Tickets are sold at the gate and online on the official ticket site."),
("Can tourists visit the Bogor Palace?","Not as walk-in visitors. According to RCTI+, visits are free but arranged for groups by written request at least seven days ahead, on weekday mornings. Individual travellers can see the palace grounds from the botanical garden side."),
("When is the Puncak road closed or one-way?","There is no fixed schedule. The Bogor police apply one-way traffic situationally on busy holiday days and an odd-even plate rule on selected holiday periods. Travel on weekdays and check local news before driving up or down."),
("Is Taman Safari Bogor worth it?","For families with children, yes. Metro TV reported daytime safari hours of 09:00 to 17:00 on weekdays and 08:30 to 17:00 at weekends in 2026. Book online, and expect foreign visitors to pay a different rate from the domestic prices reported in Indonesian media."),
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



title="3 Days in Bogor and Puncak: Botanical Gardens, Tea Hills and Cibodas"
intro="Bogor and the Puncak hills above it are the easiest green escape from Jakarta: a commuter train ride to the city's great botanical garden, then a night in the cool tea country. This three-day plan walks Kebun Raya Bogor in the morning, spends a day at the Gunung Mas tea estate or Taman Safari, and ends at the Cibodas mountain garden, timed to dodge the rain and the weekend traffic."
doc=dict(_id="itinerary-"+SLUG,_type="article",slug=dict(_type="slug",current=SLUG),title=title,
 metaTitle="Bogor and Puncak Itinerary: 3 Days from Jakarta",
 metaDescription="A 3-day Bogor and Puncak itinerary from Jakarta: the botanical garden by train, Gunung Mas tea hills or Taman Safari, Cibodas, fees and traffic tips.",
 focusKeyword="Bogor Puncak itinerary",intro=intro,
 route="Jakarta by KRL commuter train to Bogor (1 night) and Kebun Raya Bogor, then by car up to Puncak (1 night) for Gunung Mas or Taman Safari, Kebun Raya Cibodas, and back to Jakarta",
 routeSummary="Jakarta → Bogor → Puncak → Cibodas → Jakarta",
 contentStatus="draft",author=dict(_type="reference",_ref="author-editorial-team"),
 articleCreatedDate=datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z"),
 articleCommercialTier="standard",bestSeason="June to August, on weekdays",logisticsComplexity="easy",
 destinationPrimary="java",travelStylePrimary="wildlife_nature",travelStyleSecondary=["first_time_indonesia"],
 travellerTypes=["couples","families","friends"],tripLengthBucket="short_escape",tripLengthDays=3,vibe="relaxed",
 experienceTags=["tea_plantations","train_travel","highlands","family_friendly","zoo"],
 primaryAffiliatePartner="viator",secondaryAffiliatePartners=["booking","12go","airalo"],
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
