# 2026-12-11 generator run: 4 days in Malang, Batu and Tumpak Sewu (East Java, adults).
# Same parser as build-ambon-saparua-2026-12-07.py. Creates the article as a DRAFT snapshot.
#   python3 scripts/build-malang-batu-tumpak-sewu-2026-12-11.py
import json,re,datetime
SLUG="4-days-malang-batu-tumpak-sewu"
PFX="mlg"
BK="https://www.booking.com/searchresults.html?ss=%s%%2C+Indonesia&group_adults=2&group_children=0&no_rooms=1"
V_TS="https://www.viator.com/tours/Malang/Exploring-the-magnificent-Tumpak-Sewu-Waterfall-1-day-Tour/d50503-436814P2"
K_TS="https://www.klook.com/en-US/activity/33373-tumpak-sewu-waterfall-trekking-experience-malang/"
K_TS_ENC="https%3A%2F%2Fwww.klook.com%2Fen-US%2Factivity%2F33373-tumpak-sewu-waterfall-trekking-experience-malang%2F"
AFF=[
 dict(partner="airalo",placeholderId="AIRALO_INDONESIA",affiliateUrl="https://airalo.tpx.lu/ywUnFTCe",publicUrl="https://www.airalo.com/indonesia-esim",anchorText="Indonesia eSIM with Airalo",experienceCategory="esim_connectivity"),
 dict(partner="12go",placeholderId="TWELVEGO_JAKARTA_MALANG",affiliateUrl="https://12go.asia/en/travel/jakarta/malang?z=16022946",publicUrl="https://12go.asia/en/travel/jakarta/malang",anchorText="Jakarta to Malang flights and trains on 12Go",experienceCategory="transport"),
 dict(partner="12go",placeholderId="TWELVEGO_SURABAYA_MALANG",affiliateUrl="https://12go.asia/en/travel/surabaya/malang?z=16022946",publicUrl="https://12go.asia/en/travel/surabaya/malang",anchorText="Surabaya to Malang trains and buses on 12Go",experienceCategory="transport"),
 dict(partner="viator",placeholderId="VIATOR_TUMPAK_SEWU",affiliateUrl=V_TS+"?pid=P00303362&mcid=42383&medium=link&campaign=tumpak-sewu",publicUrl=V_TS,anchorText="private Tumpak Sewu day trip from Malang on Viator",experienceCategory="tour"),
 dict(partner="klook",placeholderId="KLOOK_TUMPAK_SEWU",affiliateUrl="https://klook.tpx.lu/QYeSR2G9?u="+K_TS_ENC,publicUrl=K_TS,anchorText="Tumpak Sewu and Goa Tetes trek from Malang on Klook",experienceCategory="tour"),
 dict(partner="booking",placeholderId="BOOKING_MALANG",affiliateUrl=BK%"Malang",publicUrl=BK%"Malang",anchorText="Malang hotels on Booking.com",experienceCategory="hotel"),
 dict(partner="booking",placeholderId="BOOKING_BATU",affiliateUrl=BK%"Batu",publicUrl=BK%"Batu",anchorText="Batu hotels on Booking.com",experienceCategory="hotel"),
]
for i,a in enumerate(AFF): a.update(_key=f"{PFX}-aff{i}",_type="affiliateLink",linkStatus="live",notes=None)
SRC="""
## Is Malang worth visiting without Bromo?
Yes. Malang and Batu work as a short trip of their own: a cool, walkable Dutch-era city, a 13th-century royal temple, highland Batu with its orchards and ridge-top views, and Tumpak Sewu, the curtain waterfall that most visitors to East Java only see on someone else's phone. Bromo is an add-on here, not the reason to come.
Most itineraries treat Malang as a bed between the train and a midnight Bromo jeep. That wastes the region. The real tension in this plan is Tumpak Sewu itself: it is the highlight, it is a long day trip, and in the rainy months the river below it can flood with volcanic mud from Mount Semeru. The route puts it on Day 2, with a spare morning later in the trip, and tells you plainly when not to go down.
## Who this trip is for, and who it is not
This route suits couples, friends and solo travellers who are fit enough for steep, wet stairs, like a mix of nature and history, and want four days in Java without overnight transfers. It does not suit young children, anyone with bad knees or vertigo, travellers who want beaches, or anyone unwilling to change plans around the weather.
**Good fit:** travellers coming from Yogyakarta or Surabaya with four spare days, photographers, repeat visitors to Java who have already done Bromo.
**Poor fit:** families with small children (our family version of this region is linked at the end), and travellers on a tight timetable in the wettest months, when Tumpak Sewu can close at short notice.
## Trip at a glance
**Duration:** 4 days, 3 nights: 2 in Malang, 1 in Batu.
**Route:** Malang city, a day trip south to Tumpak Sewu, Candi Singosari north of Malang, up to Batu for Gunung Banyak and Selecta, Coban Rondo on the last morning, then out from Malang or Surabaya.
**Pace:** active on Day 2, easy on the other days.
**Best for:** couples, friends, solo travellers.
**Budget:** moderate. The Tumpak Sewu day with car and guide is the main cost; entry fees in Malang and Batu are low.
**Logistics:** easy, apart from Tumpak Sewu, which depends on the river.
^^ Malang, Batu and Tumpak Sewu in four days at a glance. Travel times are working estimates and depend on traffic.
| Day | Main thing | Base | Travel |
| 1 | Arrive, Jalan Ijen, Kampung Warna-Warni Jodipan, Toko Oen | Malang | Flight or train to Malang |
| 2 | Tumpak Sewu waterfall and Goa Tetes | Malang | Car or tour, about 7 to 9 hours door to door |
| 3 | Candi Singosari, then Batu: Selecta and Gunung Banyak at sunset | Batu | Short drives |
| 4 | Coban Rondo early, then leave | None | Down to Malang or Surabaya |
## Why this route makes sense
Tumpak Sewu goes on Day 2 because it is the one part of the trip that can fail. If the river is closed or the morning is pouring, you swap it with Day 3 and try again; Singosari and Batu work in any weather. Putting the waterfall on the last day would leave no second chance.
Malang comes first and Batu last because Batu sits above Malang on the road west, and Coban Rondo, the easier waterfall, is beyond Batu on the same side. Singosari, about 10 kilometres north of the city according to Wikipedia, slots in on the morning you move up to Batu, so nothing is driven twice.
## How do you get to Malang?
Fly to Malang's Abdul Rachman Saleh Airport from Jakarta, or come by train or bus from Surabaya. When we checked in December 2026, 12Go listed 169 departures a day between Jakarta and Malang across flights, trains and buses, and 142 options on a sample day from Surabaya, the fastest about 1 hour 30 minutes.
Compare [[Jakarta to Malang flights and trains on 12Go|TWELVEGO_JAKARTA_MALANG]], or [[Surabaya to Malang trains and buses on 12Go|TWELVEGO_SURABAYA_MALANG]] if you land in Surabaya from abroad or from Bali. From Yogyakarta, the train east to Malang takes roughly six to nine hours depending on the service, as a working estimate, so pick a daytime departure.
## Day 1: Arrive in Malang, Jalan Ijen and the painted village
**Morning.** Arrive in Malang. Set up an [[Indonesia eSIM with Airalo|AIRALO_INDONESIA]] before you fly, because drivers and guesthouses confirm everything on WhatsApp.
**Afternoon.** Walk Jalan Ijen, the boulevard of Dutch-era villas west of the centre, then the Alun-Alun Tugu, the round square in front of the city hall. In the late afternoon, cross to Kampung Warna-Warni Jodipan, the riverside neighbourhood where every house is painted in bright colours. Detik listed the entry at Rp 5,000 in 2024; a 2026 report gave Rp 5,000 to 10,000, so carry small notes.
**Evening.** Dinner at Toko Oen on Jalan Basuki Rahmat, a restaurant and ice cream parlour open since 1930 according to TIMES Indonesia. Early night: tomorrow starts before dawn.
**Base:** Malang, 2 nights. Compare [[Malang hotels on Booking.com|BOOKING_MALANG]] and stay near the Alun-Alun Tugu or Jalan Ijen, which are the most walkable areas.
**Booking logic:** book the Tumpak Sewu car or tour for Day 2 before you arrive, but only with an operator that will move the date if the waterfall is closed.
**Travel note:** if you are coming from Yogyakarta on a long train, skip the afternoon walk and keep only Toko Oen.
## Day 2: Tumpak Sewu and Goa Tetes
**Morning.** Leave Malang around 6 a.m. for Tumpak Sewu, in Lumajang Regency. Start at the panorama viewpoint at the top, where the water falls in a wide curtain into a green amphitheatre. Kompas puts the height at about 120 metres, fed by seepage from the cliffs and the Glidik river on the slopes of Semeru.
**Afternoon.** If the guides say the river is safe, go down to the base. The way down is steep stairs, wet rock and river crossings; Klook's listings advise shoes with grip that can get wet. Goa Tetes, a dripping cave nearby, is usually combined with the base trek on tours. Kompas reported in November 2026 that visitors must start down by 14:00; after that a guide is compulsory, at Rp 200,000 for a group of up to five.
**Evening.** Drive back to Malang, tired and muddy. Dinner close to the hotel.
**Booking logic:** a [[private Tumpak Sewu day trip from Malang on Viator|VIATOR_TUMPAK_SEWU]] runs about 7 to 9 hours with hotel pickup, and was bookable when we checked in December 2026. A [[Tumpak Sewu and Goa Tetes trek from Malang on Klook|KLOOK_TUMPAK_SEWU]] is a private group trek with hotel pickup. Ask either one what happens to your booking if the river is closed.
**Travel note:** if it rained hard on Semeru overnight, stay at the viewpoint. On 2 November 2026, Koran Jakarta reported that lahar, a flood of volcanic mud, swept the Tumpak Sewu area after a night of heavy rain on the mountain, and visitors were told to stay out of the river.
## Is Tumpak Sewu safe to visit?
The viewpoint at the top is the safe part. The risk is the river at the base, where lahar can arrive from heavy rain on Semeru's upper slopes even when it is sunny at the waterfall. Koran Jakarta recalled that in January 2024, about twenty guides had to evacuate visitors trapped below the falls by one.
Mount Semeru was still at Level III, Siaga, after an eruption on 10 December 2026, according to Kompas, which reported that PVMBG asks people to stay out of the south-east sector along the Besuk Kobokan river, up to 13 kilometres from the summit. Kompas describes Tumpak Sewu as fed by the Glidik, not the Besuk Kobokan, but local officials warn that ash left on the slopes can become lahar in any river that rises on Semeru. In practice: go in the morning, go down only when the guides at the ticket booth agree, leave the river bed the moment they call you out, and check current news before you set off.
## Tumpak Sewu or Coban Rondo: which waterfall should you choose?
Choose Tumpak Sewu if you want the bigger sight and can manage a hard descent; choose Coban Rondo if you want an easy walk, a shorter drive or a rainy-season backup. This plan does both: Tumpak Sewu on Day 2 and Coban Rondo, which is beyond Batu on the same side as your last night, on Day 4.
^^ Tumpak Sewu and Coban Rondo compared. Fees as published by the named source in 2026; check at the gate.
| | Tumpak Sewu | Coban Rondo |
| Height | About 120 m (Kompas) | About 84 m (Tribun Travel) |
| Entry fee | Rp 100,000 foreign visitors, Rp 20,000 Indonesians (Kompas, November 2026) | About Rp 35,000 weekdays, Rp 40,000 weekends, domestic price (Tribun Travel, 2026) |
| Opening hours | 06:00 to 17:00, start down by 14:00 (Kompas) | 08:00 to 16:00 (Berita Jawa Timur) |
| Effort | Steep stairs, wet rock, river crossings | Short walk from the car park |
| From | A day trip from Malang, about 7 to 9 hours on tours | West of Batu, an easy morning from Batu |
| Weather risk | Lahar from Semeru after heavy rain | Cloud and mist in the afternoon |
## Day 3: Candi Singosari, then up to Batu
**Morning.** Check out and drive about 10 kilometres north to Candi Singosari. Wikipedia describes it as a 13th-century syncretic Buddhist temple and the funerary temple of King Kertanagara, the last king of Singhasari, killed in 1292; the unfinished carving over its doorway is still visible. An older 2022 report gave the entry as Rp 5,000 and the hours as 08:00 to 16:00, so check on site.
**Afternoon.** Drive west to Batu and walk Selecta, a flower garden and spring-fed pool that the Dutch built in 1920 according to Wonderful Indonesia, open 07:00 to 17:00. If you prefer fruit to flowers, the villages of Tulungrejo and Punten offer pick-your-own apples with an orchard guide.
**Evening.** Go up Gunung Banyak, the ridge above Batu, for sunset at Taman Langit, about 1,315 metres up, Rp 15,000 per person according to Berita Jawa Timur. The paragliding launch is next to it: Detik Jatim listed entry at Rp 10,000 on weekdays and Rp 15,000 at weekends, with tandem flights priced separately at the site. Finish with street food on the Alun-Alun Batu.
**Base:** Batu, 1 night. Compare [[Batu hotels on Booking.com|BOOKING_BATU]]; evenings are cool, so a room with hot water matters more than a pool.
**Booking logic:** do not book a tandem flight in advance. Wind and cloud decide whether anyone flies, and you can only judge that on the ridge.
**Travel note:** Batu fills with domestic visitors at weekends and in school holidays, and the roads in and out jam. Do Batu on a weekday if you can.
## Day 4: Coban Rondo, then leave
**Morning.** Go to Coban Rondo when it opens at 08:00, before the afternoon cloud. It is a short walk from the car park to the falls, with forest around it.
**Afternoon.** Drive down to Malang airport, or on to Surabaya for international flights and Bali. The family version of this region allows two and a half to three hours by road from Batu to Surabaya, more on Friday afternoons.
**Travel note:** if you lost Day 2 to rain, use this morning for a second try at Tumpak Sewu instead, and leave Coban Rondo out.
## What does Tumpak Sewu cost?
For a foreign visitor, the gate costs Rp 100,000 per person, paid once at the upper ticket booth, according to Kompas in November 2026. A guide is compulsory only if you start down after 14:00, at Rp 200,000 per group. The bigger cost is the car from Malang, which most visitors book as a day tour.
Kompas also reported that visitors no longer pay a second fee at the river bed, which was a long-standing complaint. Other 2026 sources still quote Rp 20,000 or Rp 50,000 for foreigners; the Kompas figure is the newest we found, so budget for it and treat anything lower as a bonus.
## What to book early, and what to keep flexible
**Book early:** your flight or train into Malang, the Malang hotel, and the Tumpak Sewu tour or driver, with a free date change.
**Book early:** the Batu night if your dates include a weekend, late December or Indonesian school holidays.
**Keep flexible:** the order of Days 2 and 3, so you can move the waterfall around the weather.
**Keep flexible:** the paragliding. Decide on the ridge, not online.
## Mistakes travellers make in Malang and Batu
**Doing Tumpak Sewu as a day trip from Surabaya or Bromo.** It turns a long day into an exhausting one, and leaves no time for the base trek.
**Going down after rain on the mountain.** Sunshine at the waterfall says nothing about the weather on Semeru.
**Starting late.** After 14:00 you need a guide, and the light at the base is gone sooner than you expect.
**Spending a whole day in Batu's theme parks.** Unless you love them, Gunung Banyak and an orchard give you more of the place.
**Packing only for the heat.** Batu evenings are cool, and you will be wet after Tumpak Sewu.
## What to cut, adapt or upgrade
**Cut:** with three days, drop Batu and do Coban Rondo as a morning trip from Malang on Day 3.
**Adapt:** in the wettest months, treat Tumpak Sewu as viewpoint only, and give the time to Coban Rondo and Singosari.
**Upgrade:** add Bromo. A fifth day turns this into a full East Java trip; the [[4-day Bromo and Ijen volcano crossing|/trips/4-days-bromo-ijen-volcano-crossing]] continues east from the same region.
## Before you build this trip
Pack shoes with grip that can get wet, a dry bag for your phone, a light rain jacket and a warm layer for Batu. Carry rupiah in small notes for entry fees, parking and food stalls, since many small sites are cash only.
Check the Semeru alert level and any Tumpak Sewu closure in Indonesian news the evening before Day 2, and ask your driver or tour operator to confirm that the base trek is open.
## Final verdict
Malang and Batu deserve four days of their own, not a night before Bromo. Tumpak Sewu is the reason to come and the part most likely to go wrong, so give it an early start, a second chance, and the humility to stay at the top when the river is up. Around it, Singosari, the Batu ridge and Coban Rondo make an easy, varied trip.
## Related itineraries
Travelling with children? See our [[7-day East Java itinerary with kids in Malang, Batu and Bromo|/trips/7-days-east-java-malang-batu-bromo-with-kids]]. For the classic volcano route, see [[5 days in Yogyakarta and Bromo|/trips/5-days-yogyakarta-bromo]] and the [[4-day Bromo and Ijen volcano crossing|/trips/4-days-bromo-ijen-volcano-crossing]].
"""
FAQ=[
("How many days do you need in Malang and Batu?","Four days, as in this plan, covers Malang, a full day at Tumpak Sewu, Candi Singosari, the Batu highlands and Coban Rondo, with a spare morning if rain moves the waterfall. Three days works if you drop Batu. Add a fifth day for Bromo."),
("How much is the Tumpak Sewu entrance fee for foreigners?","Kompas reported in November 2026 that foreign visitors pay Rp 100,000 and Indonesians Rp 20,000, paid once at the upper ticket booth. Visitors who start down to the base after 14:00 must hire a guide at Rp 200,000 for up to five people. Fees change, so check at the gate."),
("Can you visit Tumpak Sewu in the rainy season?","Yes, but plan for the viewpoint only. Heavy rain on Mount Semeru can send lahar, volcanic mud, down the river below the falls, and after one on 2 November 2026 visitors were told to stay out of the river, according to Koran Jakarta. Go in the morning and only go down when the guides allow it."),
("How long is the trip from Malang to Tumpak Sewu?","Day tours from Malang listed on Viator run about 7 to 9 hours door to door, including the viewpoint, the base trek and Goa Tetes. Leave Malang by about 6 a.m. so you reach the base well before the 14:00 cut-off for going down without a guide."),
("Is it better to stay in Malang or Batu?","Stay in Malang for the city, Tumpak Sewu and the airport, and in Batu for the highlands, Gunung Banyak and Coban Rondo. This plan uses both: two nights in Malang, then one in Batu, so the last morning starts close to Coban Rondo."),
("Is Mount Semeru dangerous for visitors to Tumpak Sewu?","Semeru was at Level III in December 2026, and Kompas reported that the danger zone runs along the Besuk Kobokan river, south-east of the summit, up to 13 kilometres. Kompas describes Tumpak Sewu as fed by the Glidik river instead. The real risk there is lahar after heavy rain, so check local news before you go."),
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
title="4 Days in Malang, Batu and Tumpak Sewu: Waterfalls, a Royal Temple and the Highlands"
intro="Most travellers see Malang for one night on the way to a midnight Bromo jeep. This four-day plan stays: Jalan Ijen and the painted village of Jodipan, a full day at Tumpak Sewu, the curtain waterfall on the slopes of Semeru, the 13th-century temple at Singosari, sunset on the ridge above Batu, East Java, and Coban Rondo, with the waterfall day placed where rain cannot ruin the trip."
doc=dict(_id="itinerary-"+SLUG,_type="article",slug=dict(_type="slug",current=SLUG),title=title,
 metaTitle="Malang and Batu Itinerary: 4 Days with Tumpak Sewu",
 metaDescription="A 4-day Malang and Batu itinerary: Tumpak Sewu waterfall and when not to go down, Candi Singosari, Gunung Banyak, Coban Rondo, fees and transport.",
 focusKeyword="Malang Batu itinerary",intro=intro,
 route="Malang (2 nights) with a day trip to Tumpak Sewu, Candi Singosari, Batu (1 night) for Selecta and Gunung Banyak, Coban Rondo, out via Malang or Surabaya",
 routeSummary="Malang → Tumpak Sewu → Singosari → Batu → Coban Rondo",
 contentStatus="draft",author=dict(_type="reference",_ref="author-editorial-team"),
 articleCreatedDate=datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z"),
 articleCommercialTier="standard",bestSeason="Dry season, roughly May to October; Tumpak Sewu base trek riskier in the rains",logisticsComplexity="easy",
 destinationPrimary="java",travelStylePrimary="wildlife_nature",travelStyleSecondary=["culture_temples","adventure_volcanoes"],
 travellerTypes=["couples","friends","solo_travellers"],tripLengthBucket="short_escape",tripLengthDays=4,vibe="active",
 experienceTags=["waterfalls","temples","colonial_architecture","highlands","private_drivers","paragliding"],
 primaryAffiliatePartner="viator",secondaryAffiliatePartners=["12go","klook","booking","airalo"],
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

