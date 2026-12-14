# 2026-12-14 generator run: 6 days on Nias Island (North Sumatra).
# Same parser as build-malang-batu-tumpak-sewu-2026-12-11.py. Creates the article as a DRAFT snapshot.
#   python3 scripts/build-nias-island-2026-12-14.py
import json,re,datetime
SLUG="6-days-nias-island-bawomataluo-lagundri-bay"
PFX="nia"
BK="https://www.booking.com/searchresults.html?ss=%s%%2C+Indonesia&group_adults=2&group_children=0&no_rooms=1"
AFF=[
 dict(partner="airalo",placeholderId="AIRALO_INDONESIA",affiliateUrl="https://airalo.tpx.lu/ywUnFTCe",publicUrl="https://www.airalo.com/indonesia-esim",anchorText="Indonesia eSIM with Airalo",experienceCategory="esim_connectivity"),
 dict(partner="12go",placeholderId="TWELVEGO_MEDAN_NIAS",affiliateUrl="https://12go.asia/en/travel/medan/gunungsitoli-nias?z=16022946",publicUrl="https://12go.asia/en/travel/medan/gunungsitoli-nias",anchorText="Medan to Gunungsitoli flights on 12Go",experienceCategory="flight"),
 dict(partner="booking",placeholderId="BOOKING_GUNUNGSITOLI",affiliateUrl=BK%"Gunungsitoli",publicUrl=BK%"Gunungsitoli",anchorText="Gunungsitoli hotels on Booking.com",experienceCategory="hotel"),
 dict(partner="booking",placeholderId="BOOKING_SORAKE",affiliateUrl=BK%"Sorake",publicUrl=BK%"Sorake",anchorText="Sorake and Lagundri guesthouses on Booking.com",experienceCategory="hotel"),
]
for i,a in enumerate(AFF): a.update(_key=f"{PFX}-aff{i}",_type="affiliateLink",linkStatus="live",notes=None)
SRC="""
## Is Nias Island worth visiting if you do not surf?
Yes. Nias is known abroad for one wave, but its hill villages are the stronger reason to go: rows of wooden clan houses facing a stone-paved street, carved megaliths outside the doors, and young men who still leap a two-metre stone wall. You can see all of it in six days without touching a surfboard.
The tension in this trip is distance. Flights land near Gunungsitoli in the north-east, while the best villages and the surf are about three hours away by road in the far south. Many visitors drive straight to the beach, see one village on a half-day tour and fly home. This route gives the south three nights, uses the north for what it does differently, and keeps the last night near the airport.
## Who this trip is for, and who it is not
This route suits repeat visitors to Indonesia, couples and solo travellers who care about architecture and living traditions, and surfers travelling with someone who does not surf. It does not suit first-timers with only a week in the country, anyone who wants resort comfort, or travellers who need a trip where every connection has a backup.
**Good fit:** people who enjoyed Toraja or Samosir and want somewhere with far fewer visitors, photographers, and surfers of any level who are honest about which wave is theirs.
**Poor fit:** travellers looking for postcard beaches. Surf Indonesia, a guide that knows the bay well, says plainly that the beaches of south Nias are not that pretty by Indonesian standards.
## Trip at a glance
**Duration:** 6 days, 5 nights: 1 in Gunungsitoli, 3 at Sorake or Lagundri, 1 in Gunungsitoli.
**Route:** fly Medan to Gunungsitoli, the Nias Heritage Museum, the oval houses of Tumori, south to Lagundri Bay, Bawomataluo and Orahili Fau, Hiliamaetaniha, a beach or surf day, then Hilisimaetano on the way back north.
**Pace:** balanced, with two long drives.
**Best for:** repeat travellers, couples, solo travellers, surfers with a non-surfing partner.
**Budget:** low on the ground, with the flight and the private car as the main costs.
**Logistics:** moderate. One airport and a long road south, so arrange cash and transport before you leave Gunungsitoli.
^^ Six days on Nias at a glance. Drive times are working estimates from the sources named in the text.
| Day | Main thing | Base | Travel |
| 1 | Arrive, Nias Heritage Museum | Gunungsitoli | Flight from Medan, about 1 h 5 min |
| 2 | Tumori oval houses, then south | Sorake or Lagundri | About 3 hours by car |
| 3 | Bawomataluo, stone jumping, Orahili Fau | Sorake or Lagundri | Short drives |
| 4 | Surf lesson or beach, Hiliamaetaniha | Sorake or Lagundri | Ten minutes by road |
| 5 | Hilisimaetano, then north | Gunungsitoli | About 3 hours by car |
| 6 | Fly to Medan | None | Flight, about 1 h 5 min |
## Why this route makes sense
The museum comes first because it explains everything you see later: what the megaliths were for, why southern houses stand in tight rows, and why northern houses are oval. Tumori, close to Gunungsitoli, shows that northern style on the morning you leave, so the contrast with the south is fresh when you arrive.
Bawomataluo goes on Day 3, not on the last day, because a stone jump depends on people and weather. If it is pouring or the village is holding a funeral, Day 4 is your second chance. Hilisimaetano sits north of Lagundri, so it fits the drive back.
## How do you get to Nias Island?
Fly from Medan. Wings Air covers Kualanamu to Gunungsitoli in about 1 hour 5 minutes, and for 17 December 2026 12Go showed direct departures at 06:30 and 08:05, from about US$100 one way. The airport is Binaka, code GNS, roughly 16 kilometres from Gunungsitoli. An overnight car ferry from Sibolga is the slow alternative.
Compare [[Medan to Gunungsitoli flights on 12Go|TWELVEGO_MEDAN_NIAS]] and pick a direct one: the same search also lists a self-connect trip that takes seven hours. Wikipedia also lists Wings Air flights from Padang, useful if you are coming from West Sumatra, but check that they run on your date.
The ferry is for travellers with time and a vehicle. ASDP has had two ships, KMP Jatra I and KMP Jatra II, on the Sibolga to Gunungsitoli crossing since 24 June 2026, according to Investigasi News, with tickets sold online at trip.ferizy.com. The travel site Sering Jalan gives about 12 hours for the crossing, usually overnight.
## Day 1: Fly to Gunungsitoli and start at the museum
**Morning.** Fly from Medan to Gunungsitoli. Install an [[Indonesia eSIM with Airalo|AIRALO_INDONESIA]] before you leave, and expect patchy signal once you are in the hill villages.
**Afternoon.** Go to the Nias Heritage Museum, Museum Pusaka Nias, on Jalan Yos Sudarso just north of the centre. It grew from the collection of Johannes Hammerle, a Capuchin priest who came to Nias in 1972. Detik listed the foreign visitor ticket at Rp 20,000 in June 2024, with hours of 08:00 to 18:00 from Monday to Saturday and 12:00 to 18:00 on Sunday. A later Detik article gave shorter hours and a Sunday closure, so do not leave it for a Sunday.
**Evening.** Stay by the sea in the museum grounds if you can, and eat at the museum cafe or in town.
**Base:** Gunungsitoli, 1 night. The museum rents out original traditional houses moved to its garden, listed on its website at Rp 500,000 to 600,000 a night for two with breakfast, with no date on the price. For standard rooms, compare [[Gunungsitoli hotels on Booking.com|BOOKING_GUNUNGSITOLI]]; only four places were listed when we checked in December 2026.
**Booking logic:** message the museum lodges well ahead. There are only four traditional houses.
**Travel note:** withdraw enough rupiah here for the whole trip, and assume that village fees, guides and stone jumpers are cash only.
## Day 2: Tumori's oval houses, then the road south
**Morning.** Drive to Tumori, about 15 minutes from the city centre according to the museum, where ten traditional houses aged roughly 50 to 120 years are still lived in, painted and wired for electricity. They are oval, the northern style, and stand on crossed wooden pillars, a structure that Detik's report on the village credits for their resistance to earthquakes. Sihareo Siwahili, five minutes further on, has similar houses in a plainer state.
**Afternoon.** Drive south to Lagundri Bay. Surf Indonesia allows 2.5 to 3.5 hours from the airport, and Travels ID gives about three hours from Gunungsitoli to Teluk Dalam, the main town of the south. Leave by early afternoon so you are not on the last stretch after dark.
**Evening.** Check in, walk to the point at Sorake and watch the last surfers come in.
**Base:** Sorake or Lagundri, 3 nights. Compare [[Sorake and Lagundri guesthouses on Booking.com|BOOKING_SORAKE]]. Choose Sorake to be in front of the main wave, Lagundri for sand and the gentler end of the bay.
**Booking logic:** ask your guesthouse to send a driver, and agree one price that includes the Tumori stop.
**Travel note:** these are living villages, not open-air museums. Ask before you photograph people or go inside a house.
## Day 3: Bawomataluo and the stone jump
**Morning.** Reach Bawomataluo, "sun hill", early: a village guide quoted by PataDaily says sunrise is the best time for photographs. You climb a stairway that UNESCO's Tentative List entry describes as 7 steps and then 70 more, to a long paved street lined with houses. The museum counts more than 140 traditional houses here and calls it the largest and best preserved traditional village on the island. Look for the omo sebua, the chief's great house, with its towering roof and carved stone slabs in front.
**Afternoon.** See the stone jump, called hombo batu or fahombo. The wall is about two metres high, and the village guide quoted by PataDaily says clearing it once showed that a young man was ready to go to war. Then take the stairs down to Orahili Fau, a few hundred metres below, which has some 70 traditional houses, many megaliths and a jumping stone of its own.
**Evening.** Back to the bay for dinner.
**Booking logic:** the jump is arranged on request and paid to the jumpers, so ask your guide to call ahead. A full war dance is a separate, much bigger production that tour operators book for groups.
**Travel note:** if it is raining, accept a postponed jump without arguing. The jumpers take the risk, not you.
## What does it cost to see the stone jumping in Bawomataluo?
Budget about Rp 150,000 for a short stone-jumping show, plus an entry fee of Rp 20,000 per person. The tourism ministry's village network lists the jump from Rp 150,000, and PataDaily describes that as the agreed rate for two leaps. The entry fee is from Detik in September 2024.
Fees can change, so confirm both on arrival. PataDaily's advice is to negotiate if a group asks for more. A local guide is extra, so agree the fee before you start walking. The village is open from 08:00 to 18:00 according to Detik, so a sunrise visit is outside those hours and needs to be agreed with a village guide the day before.
## Which traditional villages on Nias should you visit?
Visit Bawomataluo for the scale and the stone jump, Orahili Fau because it is next door and has its own megaliths, Hiliamaetaniha for the setting, and Tumori for the oval houses of the north. If you have a driver for one extra stop, add Hilisimaetano on the way back. Each shows something the others do not.
^^ Traditional villages on this route compared. House counts and access as given by the Nias Heritage Museum.
| Village | Traditional houses | Where it is | Go for |
| Bawomataluo | More than 140 | Hilltop between Teluk Dalam and Sorake | The great house and the stone jump |
| Orahili Fau | 70 | A few hundred metres below Bawomataluo, by stairs | Megaliths and a second jumping stone |
| Hiliamaetaniha | 80 | Hilltop, ten minutes' drive from Sorake | Views, very few modern houses |
| Hilisimaetano | About 70 | 10 km north of Lagundri | Carved stone seats and sculptures |
| Tumori | 10 | 15 minutes from Gunungsitoli | Oval northern houses |
## Day 4: Lagundri Bay, and a hill village at the end of the day
**Morning.** Surf or swim, depending on who you are. The Point at Sorake is a fast right-hander over reef and belongs to experienced surfers. The beach break at the inner end of Lagundri, about 15 minutes on foot from The Point, is where beginners learn, and guesthouses can find you a board and a local instructor.
**Afternoon.** Drive ten minutes up to Hiliamaetaniha, which the museum describes as one of the most traditional villages on Nias, with 80 traditional houses, hardly any modern ones, and wide views from its hilltop. If you would rather walk, Botohili, with 32 traditional houses, is within walking distance up the hill from Sorake.
**Evening.** Sunset over the bay, then dinner at your guesthouse.
**Booking logic:** agree the length of a surf lesson, the board and the price the evening before. Prices are set by each camp, so ask two.
**Travel note:** if Day 3 was rained off, go back to Bawomataluo this morning and surf in the afternoon.
## Can beginners surf at Lagundri Bay?
Yes, but not on the famous wave. Surf Indonesia describes the beach break on the very inside of Lagundri as right for beginners on most days, while The Point breaks over reef and draws heavy crowds in season. Take a local instructor, stay on the sand bottom, and leave the reef to surfers who already ride it.
The main season runs from April to October, according to the same guide, and the line-up is crowded for most of it. The guide suggests the off-season to avoid the big crowds, although you trade that for a higher chance of rain.
## Day 5: Hilisimaetano, then back north
**Morning.** Check out and drive about 10 kilometres north to Hilisimaetano, one of the largest traditional villages in the south. Part of it is modern now, but the museum still counts some 70 traditional houses and several unusual sculptures, including a chief's stone chair whose armrest is a hand holding a gun. Go with a local guide: the museum notes that people north of Sorake are less used to visitors.
**Afternoon.** Continue to Gunungsitoli. Stop for lunch on the way, and aim to be in town before dark.
**Evening.** Pack, and reconfirm tomorrow's flight with the airline.
**Base:** Gunungsitoli, 1 night, so that a blocked road cannot cost you the flight.
**Booking logic:** use one driver for the village stop and the transfer.
**Travel note:** heavy rain brings landslides on Nias. Agara News reported one that threatened to cut a village road in Nias Regency in November 2026, so ask your driver about the road the evening before.
## Day 6: Fly out to Medan
**Morning.** Fly back to Medan. If you leave on a later flight, the view over town from Iraonogeba, where a traditional house stands at a lookout, is the easiest last stop.
**Afternoon.** Connect onwards from Kualanamu, with several hours of margin. Do not book a separate international ticket for the same evening: if the flight from Nias is cancelled, the next one may be tomorrow.
## When is the best time to visit Nias?
June is the safest single choice: it has the least rain in Gunungsitoli, about 5.3 inches on average, and falls inside the April to October surf season, according to Weather Spark and Surf Indonesia. November is the wettest month, at about 11.7 inches. Rain is possible all year, so plan flexible days whatever the date.
For culture, look at late July. The Bawomataluo Expo, with dances, crafts and stone jumping, was opened on 27 July 2026 and ran to 2 August, Antara reported, and the culture minister said he hopes it becomes an annual event. Dates for 2027 were not published when we checked.
## What to book early, and what to keep flexible
**Book early:** the Medan to Gunungsitoli flights, both ways, because Wings Air is the only airline we found selling the route.
**Book early:** a museum house in Gunungsitoli, and a Sorake guesthouse between June and August.
**Book early:** the car for Days 2 and 5, through your guesthouse.
**Keep flexible:** the order of Days 3 and 4, so the stone jump and the surf can swap with the weather.
**Keep flexible:** surf lessons. Decide when you have seen the waves.
## Mistakes travellers make on Nias
**Treating Bawomataluo as a one-hour stop.** The village, the great house, the jump and the walk down to Orahili Fau fill most of a day.
**Paddling out at The Point because it looks easy.** The paddle is easy. The reef and the crowd are not.
**Flying in and out of the south in three days.** Two of them disappear in the car.
**Arriving without cash.** Assume that villages and drivers do not take cards.
**Expecting a show on demand.** The jumpers are residents with other things to do. Ask ahead and pay fairly.
## What to cut, adapt or upgrade
**Cut:** with five days, drop Hilisimaetano and the second night in Gunungsitoli, but only if your flight leaves in the afternoon.
**Adapt:** if nobody in your group surfs, give Day 4 morning to Hilimondregeraya, a village in the hills about 30 minutes from Teluk Dalam with 130 traditional houses and a restored chief's house, according to the museum.
**Upgrade:** add a seventh day for the megaliths of Gomo, the region Nias people regard as their place of origin. Tetegewo, an abandoned hilltop site, has almost 100 carved stones. The museum puts Gomo at about two and a half hours from Sorake and three from Gunungsitoli, on a rough road, so it needs its own day and a local guide.
## Before you build this trip
Nias lies beside an active subduction zone. The magnitude 8.6 earthquake of March 2005 killed about 1,300 people on the island, according to Wikipedia, so if you feel strong or long shaking near the beach, walk uphill at once without waiting for a warning.
Parts of rural Sumatra carry malaria risk, unlike Bali, and Nias has a long history of it. See a travel-health clinic four to six weeks before you leave about prevention and vaccinations. This is general guidance, not medical advice. Pack repellent, reef shoes, a modest top for the villages and any medicine you need, and plan as if any serious medical care will mean a flight to Medan.
## Final verdict
Go to Nias for the villages and treat the wave as a bonus, not the other way round. Few places let you walk down a stone street between rows of clan houses where people still cook, argue and carve, then be on a beach ten minutes later. Give the south three nights, pay the jumpers properly, sleep near the airport on the last night, and do not try it in a long weekend.
## Related itineraries
For another island culture off Sumatra's west coast, see [[9 days in Siberut with the Mentawai|/trips/9-days-siberut-mentawai-rainforest-uma]]. To add Batak villages on the mainland, start from Medan with [[5 days on Lake Toba and Samosir|/trips/5-days-lake-toba-samosir]]. If it is your first time on the island of Sumatra, begin with our [[10-day Sumatra itinerary for first-timers|/trips/10-days-sumatra-first-timers]].
"""
FAQ=[
("How many days do you need on Nias Island?","Six days is a comfortable minimum for the museum, the oval houses near Gunungsitoli, three nights in the south and a last night near the airport. Five works if you skip one village. Add a seventh day if you want the megaliths of Gomo, which are on a rough road."),
("How do you get from Gunungsitoli to Lagundri Bay?","By car, in about three hours. Surf Indonesia allows 2.5 to 3.5 hours from Binaka Airport, depending on the road. Most guesthouses at Sorake and Lagundri arrange a driver, which is easier than public transport and lets you stop at a village on the way."),
("Can you see stone jumping in Bawomataluo every day?","It is done on request, so in principle yes, if jumpers are available and the stone is dry. The tourism ministry's village network says it can be watched daily, depending on demand. Ask your guide to call the village the day before, and agree the price first."),
("How much does it cost to enter Bawomataluo?","Detik listed the entry at Rp 20,000 per person in September 2024. The stone jump is separate: the tourism ministry's village network lists it from Rp 150,000, which PataDaily reported as the rate for two leaps. Both may have changed, so carry cash in small notes and confirm on arrival."),
("Is Nias Island good for non-surfers?","Yes. The south has some of Indonesia's best preserved traditional villages, with several within a short drive of Lagundri Bay. Non-surfers can fill the trip with villages, the museum in Gunungsitoli and the calmer inner beach, while surfers in the group use the mornings."),
("Is Bawomataluo a UNESCO World Heritage Site?","Not yet. It has been on Indonesia's Tentative List since October 2009, which is a step before nomination. In July 2026 the culture minister, Fadli Zon, opened the Bawomataluo Expo and promised support for the bid, according to Antara. The village is already a protected national heritage site."),
("What is the best month to visit Nias?","June, as a working choice: it is the driest month on average in Gunungsitoli, according to Weather Spark, and it falls in the April to October surf season. November is the wettest. Rain can fall at any time of year, so keep one flexible day in the south."),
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
title="6 Days on Nias Island: Stone Jumpers, Hilltop Villages and Lagundri Bay"
intro="Surfers know Nias for one perfect right-hander. The better reason to go is in the hills behind it, where whole villages of wooden clan houses still line stone-paved streets and young men leap a two-metre wall. This six-day plan covers the museum and oval houses of Gunungsitoli, three nights at Lagundri Bay, Bawomataluo, Orahili Fau and Hilisimaetano, with the long drives and the fragile flight placed where they do least harm."
doc=dict(_id="itinerary-"+SLUG,_type="article",slug=dict(_type="slug",current=SLUG),title=title,
 metaTitle="Nias Island Itinerary: 6 Days of Villages and Surf",
 metaDescription="A 6-day Nias Island itinerary: Bawomataluo stone jumping and what it costs, the best traditional villages, Lagundri Bay surf, flights and drive times.",
 focusKeyword="Nias Island itinerary",intro=intro,
 route="Gunungsitoli (1 night), Tumori, Sorake or Lagundri Bay (3 nights) for Bawomataluo, Orahili Fau and Hiliamaetaniha, Hilisimaetano, Gunungsitoli (1 night), out via Medan",
 routeSummary="Gunungsitoli → Tumori → Lagundri Bay → Bawomataluo → Hilisimaetano → Gunungsitoli",
 contentStatus="draft",author=dict(_type="reference",_ref="author-editorial-team"),
 articleCreatedDate=datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z"),
 articleCommercialTier="standard",bestSeason="June for the least rain; April to October for surf; wettest in November",logisticsComplexity="moderate",
 destinationPrimary="sumatra",travelStylePrimary="culture_temples",travelStyleSecondary=["remote_offbeat","beach_islands"],
 travellerTypes=["repeat_travellers","couples","solo_travellers"],tripLengthBucket="one_week",tripLengthDays=6,vibe="remote",
 experienceTags=["local_villages","village_culture","surfing","museums","beaches","long_road_transfers","sumatra"],
 primaryAffiliatePartner="booking",secondaryAffiliatePartners=["12go","airalo"],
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

