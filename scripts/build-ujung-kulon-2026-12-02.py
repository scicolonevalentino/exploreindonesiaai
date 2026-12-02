# 2026-12-02 generator run: first itinerary for Ujung Kulon National Park, Banten (Peucang, Cigenter, Cidaon, Karang Copong).
# Same parser as build-semarang-2026-11-30.py. Creates the article as a DRAFT snapshot.
#   python3 scripts/build-ujung-kulon-2026-12-02.py
import json,re,datetime
SLUG="4-days-ujung-kulon-peucang-island-javan-rhino-coast"
PFX="ujk"
BK="https://www.booking.com/searchresults.html?ss=%s%%2C+Indonesia&group_adults=2&group_children=0&no_rooms=1"
V_UK="https://www.viator.com/tours/Jakarta/Ujung-Kulon-National-Park/d4633-163186P15"
AFF=[
 dict(partner="airalo",placeholderId="AIRALO_INDONESIA",affiliateUrl="https://airalo.tpx.lu/ywUnFTCe",publicUrl="https://www.airalo.com/indonesia-esim",anchorText="Indonesia eSIM with Airalo",experienceCategory="esim_connectivity"),
 dict(partner="booking",placeholderId="BOOKING_TANJUNG_LESUNG",affiliateUrl=BK%"Tanjung+Lesung",publicUrl=BK%"Tanjung+Lesung",anchorText="Tanjung Lesung stays on Booking.com",experienceCategory="hotel"),
 dict(partner="viator",placeholderId="VIATOR_UJUNG_KULON_3_DAY",affiliateUrl=V_UK+"?pid=P00303362&mcid=42383&medium=link&campaign=ujung-kulon-3-day",publicUrl=V_UK,anchorText="3-day private Ujung Kulon tour from Jakarta on Viator",experienceCategory="tour"),
]
for i,a in enumerate(AFF): a.update(_key=f"{PFX}-aff{i}",_type="affiliateLink",linkStatus="live",notes=None)
SRC="""
## Is Ujung Kulon National Park worth visiting?
Yes, if you want wild coast and rainforest within a day of Jakarta and accept basic lodges and long transfers. Ujung Kulon, at the south-western tip of Java, is Indonesia's oldest national park and has been a UNESCO World Heritage Site since 1991, according to the official Indonesia tourism site. You will almost certainly not see a Javan rhino.
That last point is the tension of this trip. Ujung Kulon is the only place on earth where wild Javan rhinos live: the Ministry of Forestry put the population at about 87 to 100 animals in August 2025, as reported by Antara, and camera traps recorded new calves in 2026, one in the Cigenter block in January according to Koran Jakarta, another in October according to Katadata. But the rhinos are shy, few and spread through thick forest, and contact with them is forbidden. You come for what you can see: banteng wild cattle and peafowl on the Cidaon meadow, a canoe up the Cigenter river, the coast at Karang Copong and the white sand and reef of Peucang Island.
## Who this trip is for, and who it is not
This route suits couples, friends and solo travellers based in Jakarta or passing through it, who like wildlife, jungle walks and snorkelling and do not need comfort. It does not suit travellers who want resort service, guaranteed rhino sightings, a landing on Krakatau, or a trip in the rough-sea months.
**Good fit:** nature lovers with a long weekend from Jakarta, birdwatchers, travellers who have done Bali and want a quieter coast, people happy with simple rooms and early starts.
**Poor fit:** families with small children, anyone prone to seasickness, travellers short on time, anyone who needs air-conditioned comfort and fast Wi-Fi every night.
## Trip at a glance
**Duration:** 4 days, 3 nights: 1 on the Banten coast, 2 on Peucang Island.
**Route:** Jakarta, Tanjung Lesung, Sumur harbour, boat to the Cigenter river, Peucang Island, Cidaon, Karang Copong, then back to Jakarta.
**Pace:** slow on the coast, early starts in the park.
**Best for:** couples, friends, solo travellers who like wildlife and snorkelling.
**Budget:** moderate if you join or build a small group, high for a private tour.
**Logistics:** moderate. A long road day each way and boat legs that depend on the sea.
^^ Ujung Kulon in four days at a glance. Times are working estimates and depend on traffic and the sea.
| Day | Main thing | Start | Travel |
| 1 | Drive from Jakarta to the Banten coast | Late morning | Several hours by car |
| 2 | Boat into the park, Cigenter canoe, Peucang | Early morning | Short drive, then boat legs |
| 3 | Karang Copong walk, snorkelling, Cidaon at dusk | About 07:00 | Walking and short boat hops |
| 4 | Last swim, boat out, drive to Jakarta | Early morning | Boat, then a long road day |
## Why this route makes sense
Most Jakarta operators run Ujung Kulon in three days with a night drive: one shared package we read meets guests in Jakarta between 20:00 and 21:00, drives to Sumur through the night and boards the boat at 05:00. That saves a day but you start the park exhausted. This plan spends the first night on the Banten coast at Tanjung Lesung instead, so day 2 begins with a short drive and a fresh boat crossing.
Peucang Island is the base for two nights because it puts you next to Cidaon, Karang Copong and the island's reef, so the wildlife hours at dawn and dusk do not need a long boat ride. The Cigenter river sits on the way in, so it goes on day 2. Krakatau is left out on purpose: see below.
## How do you get to Ujung Kulon from Jakarta?
By road to a harbour on the park's edge, usually Sumur, then by boat. The operator schedules we read allow about 6 to 7 hours by road from Jakarta and about 3.5 to 4 hours by wooden boat to Peucang, depending on the boat and the sea. There is no airport nearby and no scheduled public boat.
Most visitors book a package that bundles the car, boat, guide, permits and lodge. New toll road sections towards Panimbang are opening in stages, so ask your driver which route is fastest on the day. Boats are chartered through your operator or lodge, and the crossing time quoted to you is a calm-sea time.
^^ Three ways to do Ujung Kulon from Jakarta. Prices are those listed when we checked in December 2026 and change often.
| Option | What you get | Price seen | Best for |
| Private tour | Car from your Jakarta hotel, boat, guide, lodge, meals, 3 days | From $839 per person on Viator, non-refundable | Couples who want everything arranged |
| Domestic open trip | Shared transport and boat, shared rooms on Peucang, 3 days | About Rp 745,000 per person from Jakarta, Rp 600,000 from the harbour (Haraduta, May 2026 trips) | Budget travellers who speak some Indonesian |
| Self-arranged | Your own car and driver, boat and guide booked locally | Varies widely | Small groups with time and a local contact |
## Day 1: Jakarta to Tanjung Lesung on the Banten coast
**Morning.** Leave Jakarta after the morning rush and drive west towards Serang, then south along the coast. Hire a car with driver for the whole trip if you are not on a package, because you need it again on day 2 and day 4.
**Afternoon.** Arrive at Tanjung Lesung, a beach area on the west coast of Banten, on the coast road towards Sumur. Swim, rest, and confirm the next day's boat and guide by message with your operator or lodge.
**Evening.** Early dinner and an early night. Pack a small dry bag for the boat legs, with sunscreen, insect repellent and a raincoat, plus long sleeves, high socks and trousers, which the official visitor guide recommends against thorns and leeches.
**Base:** Tanjung Lesung, 1 night. Compare [[Tanjung Lesung stays on Booking.com|BOOKING_TANJUNG_LESUNG]], mostly beach villas, lodges and homestays.
**Booking logic:** book the Peucang lodge and the boat before this night, not on arrival. Rooms on the island are limited and boats are arranged in advance.
**Travel note:** buy an eSIM before you leave Jakarta, such as the [[Indonesia eSIM with Airalo|AIRALO_INDONESIA]]. Signal is patchy past Sumur and can disappear on Peucang, so download offline maps and message your contacts before the boat.
## Day 2: Into the park, the Cigenter river and Peucang Island
**Morning.** Drive on to Sumur and board your boat. Tickets and the Simaksi entry form are needed for the park; operators usually handle both. If you arrange it yourself, the official visitor guide says tickets are sold during office hours, 07:30 to 16:00, and that every visitor must be accompanied by an official park guide or a licensed nature guide.
**Afternoon.** Canoe up the Cigenter river with your guide. Wikivoyage puts the paddle at around 45 minutes to an hour, and one shared package blocks two hours for it. This is the block where the January 2026 rhino calf was filmed, which tells you how good the habitat is, not that you will see one. Keep your voice down and watch the banks. Continue by boat to Peucang.
**Evening.** Check in on Peucang and walk the beach at sunset. Wikivoyage lists monkeys, deer and wild boar on the island, so keep food and bags closed in your room and never feed them.
**Base:** Peucang Island, 2 nights. Rooms are simple and booked through your operator. In 2021 Mongabay Indonesia reported rooms on Peucang from about Rp 450,000 to 750,000 in the barrack class and Rp 1.2 to 2 million per room per night in the hotel class; treat that as an old guide and ask for a current quote.
**Booking logic:** the [[3-day private Ujung Kulon tour from Jakarta on Viator|VIATOR_UJUNG_KULON_3_DAY]] covers the same core (Peucang Island and the Karang Copong walk, though resellers of the same tour put its first night on Handeuleum Island rather than Peucang) with Jakarta hotel pickup at 05:00, listed from $839 per person and non-refundable when we checked. Book it if you want the boat and permits handled, and add the Tanjung Lesung night yourself only if the operator agrees to start from there.
**Travel note:** the Cigenter canoe is sometimes sold as an optional extra in shared packages, so check it is included before you pay.
## Day 3: Karang Copong, the reef and Cidaon at dusk
**Morning.** Walk north through the tall forest of Peucang to Karang Copong, a walk included in the Viator itinerary above. Go early, while it is cool, and with your guide: the official visitor guide says this applies to all activities, hiking included.
**Afternoon.** Snorkel off Peucang's white-sand beach and at the reef spots your guide chooses. The guide rule covers snorkelling too, so do not swim off alone. Rest through the hottest hours.
**Evening.** Take the boat to the Cidaon meadow on the mainland in the late afternoon. Wikivoyage says you can see banteng, the wild cattle of Java, and peacocks there, and that banteng are easier to see in the afternoon than in the morning. Stay quiet at the edge of the field and let the guide set the distance.
**Base:** Peucang Island.
**Travel note:** a long lens or binoculars make Cidaon much better. The animals keep their distance, and the light goes quickly after sunset.
## Day 4: Last swim and back to Jakarta
**Morning.** Swim or snorkel at first light, then take the boat back towards Sumur. Some shared packages stop at Badul Island on the way out; ask your boat crew if the sea is calm enough.
**Afternoon.** Drive back to Jakarta. Expect to arrive in the evening, later on Sunday afternoons when weekend traffic heads back to the city.
**Evening.** Stay near your onward connection. If you fly out the next morning, a hotel near Soekarno-Hatta airport saves a second long drive.
**Travel note:** do not book an international flight on day 4. A boat held back by the sea, or slow traffic out of Banten, can cost you half a day.
## Can you visit Krakatau from Ujung Kulon right now?
Not on this plan. Anak Krakatau was lowered from Level III to Level II (Waspada) on 26 November 2026, according to IDN Times, but nobody may enter within 2 km of the eruption centre or within 1 km of the new island. Landing on it is off, and the alert level keeps changing. Check MAGMA Indonesia before any boat trip.
The volcano was raised to Level III on 9 October 2026, according to Kompas, after being lowered in September, so its status has moved up and down several times this year. Do not rely on a tour listing that still advertises a landing, and if Krakatau is your main reason to travel, book only with a licensed operator who follows the current exclusion zone.
## What is the best time to visit Ujung Kulon?
The drier months, roughly May to September, are the safest window: seas are calmer for the boat legs and snorkelling, and forest trails are less muddy. From about October to April, rain is heavier and rough seas can delay or cancel boats, so travel guides advise leaving buffer days in those months.
Even in the dry season, the crossing time you are quoted is a calm-sea estimate. Ask your operator what happens if the boat cannot sail, whether you get a refund or a new date, before you pay. Weekends and Indonesian school holidays fill Peucang's rooms first.
## How much does Ujung Kulon National Park cost to enter?
The foreign entry fee is around Rp 150,000 to 225,000 per person, about $10 to $15, according to the official Indonesia tourism site, with tickets sold from 07:30 to 16:00. Boats, guides, lodges and activities are paid on top. Confirm the current rate with the park office or your operator before you go.
Packages usually include the entry ticket. If you are paying separately, ask whether the fee is charged per entry or per day, since you spend three days inside the park on this route, and get the Simaksi entry form done before you board.
## What to book early, and what to keep flexible
**Book early:** the Peucang lodge, your boat and guide, and the private tour if you use one. Rooms on the island are few and weekends sell out.
**Book early:** a car and driver for days 1, 2 and 4 if you are not on a package.
**Keep flexible:** your Jakarta return day. Leave a free day before any flight.
**Keep flexible:** the order of days 3 and 4. Your guide will move Cidaon, Karang Copong and snorkelling around the tide, the weather and the boat.
## Mistakes travellers make in Ujung Kulon
**Expecting to see a rhino.** Almost nobody does. Treat a footprint or a wallow pointed out by your guide as a good day.
**Doing it as a day trip.** Six hours or more each way by road, plus the boat, leaves almost no time inside the park.
**Ignoring the season.** A December or January trip can mean a cancelled boat and a lost deposit on a non-refundable package.
**Walking into the forest alone.** It is against the park rules and the trails are easy to lose.
**Booking a Krakatau landing.** The volcano is still on alert with a no-entry zone; check the status first.
## What to cut, adapt or upgrade
**Cut:** the Tanjung Lesung night if you join a package with a night drive; you save a day but arrive tired.
**Adapt:** in a rough-sea week, spend more time on the sheltered Cigenter river and less on the open-water legs.
**Upgrade:** a private boat and guide for all four days, so you can be at Cidaon at dawn and dusk and skip the shared schedule.
## Before you build this trip
Bring cash, insect repellent, a rain jacket, long trousers, closed shoes for the forest and reef-safe sunscreen. Medical help is far away, so pack your own medicines and tell your operator about any condition before you go.
Download offline maps and your booking confirmations before leaving Jakarta. Ask your operator in writing what the price includes: park tickets per day, boat fuel, guide, meals and the canoe.
## Final verdict
Ujung Kulon is the wildest place you can reach from Jakarta in one road day, and four days is the right length for it. Go in the dry season, give up on the rhino before you start, and judge the trip on Cidaon at dusk, the Cigenter canoe and the reef off Peucang. If you want comfort or a sure wildlife sighting, choose another park.
## Related itineraries
For the capital before or after, see [[4 days in Jakarta, Old Batavia and the Thousand Islands|/trips/4-days-jakarta-old-batavia-thousand-islands]]. For a first loop across the island, read [[10 days in Java from Jakarta to Bandung, Yogyakarta and Bromo|/trips/10-days-java-jakarta-bandung-yogyakarta-bromo]], and for wildlife at the other end of Java, the [[7-day East Java wildlife trip to Baluran and Alas Purwo|/trips/7-days-east-java-wildlife-baluran-alas-purwo]].
"""
FAQ=[
("Can you see Javan rhinos in Ujung Kulon?","Almost certainly not. The whole wild population, put at about 87 to 100 animals by the Ministry of Forestry in 2025, lives in thick forest inside the park and contact is forbidden. Visitors see banteng and peafowl at Cidaon and monkeys and deer on Peucang instead."),
("How many days do you need for Ujung Kulon?","Three days is the minimum and four is better. Operators run three-day trips with an overnight drive from Jakarta; adding one night on the Banten coast gives you a rested start and two full nights on Peucang Island."),
("How do you get to Peucang Island from Jakarta?","Drive to Sumur, about 6 to 7 hours in the operator schedules we read, then take a chartered wooden boat, about 3.5 to 4 hours depending on the boat and the sea. Most visitors book a package that includes the car, boat, guide and lodge."),
("How much is the entrance fee for Ujung Kulon National Park?","For foreign visitors, around Rp 150,000 to 225,000 per person according to the official Indonesia tourism site, sold from 07:30 to 16:00. Boats, guides, lodges and activities cost extra. Confirm the current rate before you go."),
("Can you visit Krakatau from Ujung Kulon?","Not as part of this plan. Anak Krakatau was lowered to Level II on 26 November 2026, according to IDN Times, but entry within 2 km of the eruption centre is still banned. Check the official MAGMA Indonesia status before booking any boat trip to the volcano."),
("When is the best time to visit Ujung Kulon?","Roughly May to September, when seas are calmer for the boat legs and snorkelling. From about October to April, heavy rain and rough seas can delay or cancel boats, so leave buffer days if you travel then."),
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


title="4 Days in Ujung Kulon: Peucang Island, Cidaon and the Javan Rhino Coast"
intro="Ujung Kulon, at the south-western tip of Java, is the last home of the wild Javan rhino and the wildest coast you can reach from Jakarta in a day. This four-day plan breaks the drive with a night on the Banten coast, canoes the Cigenter river, and spends two nights on Peucang Island for the reef, the Karang Copong walk and the banteng of Cidaon."
doc=dict(_id="itinerary-"+SLUG,_type="article",slug=dict(_type="slug",current=SLUG),title=title,
 metaTitle="Ujung Kulon Itinerary: 4 Days, Peucang Island from Jakarta",
 metaDescription="A 4-day Ujung Kulon itinerary from Jakarta: Peucang Island, the Cigenter river canoe, Cidaon banteng and Karang Copong, with fees, boats and seasons.",
 focusKeyword="Ujung Kulon itinerary",intro=intro,
 route="Jakarta by road to Tanjung Lesung (1 night), then Sumur harbour and by boat to the Cigenter river and Peucang Island (2 nights) with Karang Copong and Cidaon, then back to Jakarta",
 routeSummary="Jakarta → Tanjung Lesung → Sumur → Cigenter → Peucang → Cidaon → Jakarta",
 contentStatus="draft",author=dict(_type="reference",_ref="author-editorial-team"),
 articleCreatedDate=datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z"),
 articleCommercialTier="standard",bestSeason="May to September",logisticsComplexity="moderate",
 destinationPrimary="java",travelStylePrimary="wildlife_nature",travelStyleSecondary=["remote_offbeat"],
 travellerTypes=["couples","friends","solo_travellers"],tripLengthBucket="short_escape",tripLengthDays=4,vibe="remote",
 experienceTags=["wildlife","snorkeling","beaches","islands","remote"],
 primaryAffiliatePartner="viator",secondaryAffiliatePartners=["booking","airalo"],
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
