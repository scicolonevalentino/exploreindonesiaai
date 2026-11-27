# 2026-11-27 generator run: first itinerary for Garut, West Java (Papandayan, Cangkuang, hot springs).
# Built with the same parser as build-togean-2026-11-11.py. Creates the article as a DRAFT.
#   python3 scripts/build-garut-2026-11-27.py
import json,re,datetime
SLUG="4-days-garut-papandayan-crater-cangkuang-hot-springs"
PFX="gar"
BK="https://www.booking.com/searchresults.html?ss=%s%%2C+Indonesia&group_adults=2&group_children=0&no_rooms=1"
VIATOR="https://www.viator.com/tours/Bandung/Local-Guide-Papandayan-Volcano-English-Speaking-Fluent/d24417-202467P4"
AFF=[
 dict(partner="airalo",placeholderId="AIRALO_INDONESIA",affiliateUrl="https://airalo.tpx.lu/ywUnFTCe",publicUrl="https://www.airalo.com/indonesia-esim",anchorText="Indonesia eSIM with Airalo",experienceCategory="esim_connectivity"),
 dict(partner="12go",placeholderId="TWELVEGO_JAKARTA_GARUT",affiliateUrl="https://12go.asia/en/travel/jakarta/garut?z=16022946",publicUrl="https://12go.asia/en/travel/jakarta/garut",anchorText="Jakarta to Garut trains and shuttles on 12Go",experienceCategory="transport"),
 dict(partner="12go",placeholderId="TWELVEGO_GARUT_JAKARTA",affiliateUrl="https://12go.asia/en/travel/garut/jakarta?z=16022946",publicUrl="https://12go.asia/en/travel/garut/jakarta",anchorText="Garut to Jakarta trains and shuttles on 12Go",experienceCategory="transport"),
 dict(partner="12go",placeholderId="TWELVEGO_BANDUNG_GARUT",affiliateUrl="https://12go.asia/en/travel/bandung/garut?z=16022946",publicUrl="https://12go.asia/en/travel/bandung/garut",anchorText="Bandung to Garut trains and buses on 12Go",experienceCategory="transport"),
 dict(partner="booking",placeholderId="BOOKING_GARUT",affiliateUrl=BK%"Garut",publicUrl=BK%"Garut",anchorText="Garut stays on Booking.com",experienceCategory="hotel"),
 dict(partner="viator",placeholderId="VIATOR_PAPANDAYAN_SUNRISE",affiliateUrl=VIATOR+"?pid=P00303362&mcid=42383&medium=link&campaign=garut-papandayan",publicUrl=VIATOR,anchorText="private Papandayan sunrise trek from Garut on Viator",experienceCategory="tour"),
]
for i,a in enumerate(AFF): a.update(_key=f"{PFX}-aff{i}",_type="affiliateLink",linkStatus="live",notes=None)
SRC="""
## Is Garut worth visiting?
Yes, if you want a volcano you can walk into without a midnight jeep convoy. Garut gives you the Papandayan crater, a lake temple reached by bamboo raft and hot springs at the end of every day, all within an hour or so of town. It is a domestic weekend escape, so it stays cheap and busy on Saturdays.
Most foreign travellers who reach West Java stop at Bandung, see one crater and take the train east. Garut sits about two hours further south-east, in a ring of volcanoes, and almost no international itinerary includes it. The tension is simple: the town is low on polish and English, and the main sight starts in the dark and in the cold. This plan keeps the logistics light. It uses the train or a shuttle from Jakarta, sleeps in one base for three nights, puts the Papandayan trek on the only early morning, and leaves the last day free to continue to Bandung, Pangandaran or back to the capital.
## Who this trip is for, and who it is not
This route suits couples, friends and solo travellers who already have Jakarta or Bandung on their route and want three quiet nights with one easy volcano walk, some Sundanese history and a lot of warm water. It does not suit travellers who want beaches, nightlife or polished resorts, or anyone unable to walk two hours uphill on loose ground.
**Good fit:** first volcano hikers, travellers who like trains, anyone who has done Bromo and wants a calmer crater, people who enjoy soaking in a hot pool after a long day.
**Poor fit:** visitors with under a week in Indonesia, travellers who need English everywhere, families with toddlers on the trek day, anyone with heart or back problems, which the trek operator we link to lists as a reason not to join.
## Trip at a glance
**Duration:** 4 days, 3 nights, all in Garut.
**Route:** Jakarta by train or shuttle to Leles or Garut, Cangkuang lake temple, Cipanas hot springs, the Papandayan crater, Darajat Pass, then on to Bandung, Pangandaran or Jakarta.
**Pace:** relaxed, with one early start on day 2.
**Best for:** couples, friends, solo travellers, first volcano hikers.
**Budget:** low. Entry fees are small, and the guided sunrise trek is the largest single cost.
**Logistics:** easy to moderate. Land transport only, no flights or boats.
^^ Garut in four days at a glance. Travel times are working estimates.
| Day | Main thing | Start | Travel |
| 1 | Train from Jakarta, Cangkuang temple by raft, evening hot spring | Morning | Train or shuttle, about 4 to 5 hours |
| 2 | Papandayan crater at sunrise and the Dead Forest | About 02:30 | Car to the trailhead, about 1 hour |
| 3 | Darajat Pass hot springs, Garut town | Late morning | About 25 km each way |
| 4 | Onward to Bandung, Pangandaran or Jakarta | Your choice | Train or bus, 1.5 to 5 hours |
## Why this route makes sense
Garut works best from one base because every sight is a short drive from town. Three nights in the Cipanas hot-spring area, on the Tarogong side of Garut, means you unpack once, soak every evening, and only the trek day needs an alarm. Cangkuang comes on day 1 because it sits in Leles, on the way in from Jakarta.
The trek comes early, on day 2, so a cloudy or rainy morning still leaves a spare day to try again. Darajat comes on day 3 because it is the easiest thing to drop if you need that spare morning on the volcano. The route ends with a free choice: Bandung is close by train, Pangandaran is the beach option further south-east, and Jakarta is a straight run back.
## How do you get to Garut from Jakarta or Bandung?
From Jakarta, take a train or an executive shuttle: 12Go listed over 80 departures a day in late November 2026, shuttles taking about 4 to 5 hours and an economy train about 4 hours 50 minutes. From Bandung, a train to Cibatu takes about 1 hour 20 minutes, a bus 2 to 3 hours.
The Jakarta options split into two kinds. Executive shuttles leave about every half hour in the morning and drop you in Garut town. Economy trains to Leles or Cibatu stop outside the centre, so you need a short car ride on arrival. KAI also runs the Papandayan train from Gambir to Garut station, which Tempo reported opening in January 2024, with a panoramic carriage that Metro TV listed at Rp 675,000 in July 2026. Timetables change, so check before you book.
^^ Ways to reach Garut, as seen on 12Go in late November 2026. Prices and times change, so confirm on the day.
| From | Mode | Time | Arrives at | Note |
| Jakarta | Executive shuttle bus | About 4 to 5 hours | Garut town | Frequent morning departures, from about $7 |
| Jakarta (Pasar Senen) | Economy train | About 4 hours 50 minutes | Leles, near Cangkuang | Cheapest, fewer departures |
| Bandung (Kiaracondong) | Economy train | About 1 hour 20 minutes | Cibatu | Short car ride into town |
| Bandung | Bus | About 2 to 3 hours | Garut town | Many departures a day |
## Day 1: Jakarta to Leles, Cangkuang temple and a first hot spring
**Morning.** Leave Jakarta early. Compare [[Jakarta to Garut trains and shuttles on 12Go|TWELVEGO_JAKARTA_GARUT]]. If the economy train to Leles fits your day, take it: it drops you a short drive from Cangkuang. If you are already in Bandung, use [[Bandung to Garut trains and buses on 12Go|TWELVEGO_BANDUNG_GARUT]] instead and you arrive by late morning.
**Afternoon.** Visit Candi Cangkuang. It is a small Hindu temple from the eighth century, according to Wikipedia, on an island in a lake, and you cross on a large bamboo raft that the official Indonesia tourism site says carries about 40 people at a time. Liputan6 listed the raft ticket at Rp 5,000 per person in December 2025. On the island, Kampung Pulo has kept six houses and one prayer house since the seventeenth century, and the same tourism site says no further buildings are allowed. Allow two to three hours.
**Evening.** Drive into Garut and check in on the Cipanas side of town. Soak before dinner.
**Base:** Garut, 3 nights. Compare [[Garut stays on Booking.com|BOOKING_GARUT]], which showed 36 properties when we checked. Ask whether your hotel has its own hot-spring pool.
**Travel note:** if the train arrives late, keep Cangkuang for day 3 and go straight to the hotel.
## Day 2: The Papandayan crater at sunrise
**Morning.** This is the early day. The private trek we link to picks you up in Garut at about 02:30, drives about an hour to the trailhead, and walks around 30 minutes to a sunrise viewpoint, then crosses the crater area with its sulphur lake at about 07:30 and reaches the Dead Forest around 09:00. Since the trail reopened, the park asks visitors to pass through the crater area without stopping for long, so take your photos from the path and keep moving. Book the [[private Papandayan sunrise trek from Garut on Viator|VIATOR_PAPANDAYAN_SUNRISE]] at least a few days ahead, since the operator takes one private group a day. Its listing says the price includes entry fees and a headlamp, and asks for moderate fitness for about two hours of uphill walking.
**Afternoon.** After Hutan Mati, the Dead Forest, a stand of bare trees that detikJabar says burned in the 2002 eruption, the trek heads down and is back in Garut at about 13:00. Rest.
**Evening.** A long soak in Cipanas. Eat early and sleep.
**Booking logic:** Papandayan is a nature park with its own entry fee. RRI, citing infogarut.id in February 2026, put it at IDR 200,000 for foreign visitors on weekdays and IDR 300,000 at weekends. Go on a weekday if you can: it costs less and the trails are quieter.
**Travel note:** after a blue sulphur glow appeared at Kawah Manuk on 23 and 24 September 2026, RRI reported that the Geological Agency advised against any activity or overnight stay within 500 metres of the active crater vents. The volcano stayed at alert Level I, the lowest. Antara reported on 11 October 2026 that the park had reopened its trail under monitoring, asking visitors to cross the crater area without lingering. These rules can change at short notice, so confirm with your guide and the park the day before. If the crater section is closed, the walk ends at the lower posts.
## What does it cost to climb Papandayan?
For a foreign visitor, the park entry is IDR 200,000 on weekdays and IDR 300,000 at weekends, according to RRI citing infogarut.id in February 2026. Indonesian visitors pay IDR 20,000 and 30,000. A private guide and car cost much more than the ticket, so the trek is the main expense of this trip.
^^ Papandayan and Garut costs, as published. Fees can change, so treat these as working estimates.
| Item | Price | Source |
| Papandayan entry, foreign visitor, weekday | IDR 200,000 | RRI citing infogarut.id, February 2026 |
| Papandayan entry, foreign visitor, weekend | IDR 300,000 | RRI citing infogarut.id, February 2026 |
| Cangkuang raft crossing | Rp 5,000 per person | Liputan6, December 2025 |
| Cipanas public hot pool, adult | Rp 20,000 | Orami, November 2024 |
| Cipanas private bath, up to 2 people | Rp 30,000 per room | Orami, November 2024 |
| Darajat Pass, age 10 and over | Rp 30,000 | Orami, August 2024 |
## Day 3: Darajat Pass and Garut town
**Morning.** Sleep in. If cloud spoiled the sunrise yesterday, this is your spare morning for a second attempt.
**Afternoon.** Drive up to Darajat Pass, a hot-water park on a hill about 25 km from the centre of Garut, according to Orami. It has warm pools and a warm-water play area, which makes it the easier choice for families. Orami listed entry at Rp 30,000 for anyone 10 or older in August 2024, and Liputan6 still gave a starting price of Rp 30,000 in December 2025.
**Evening.** Back in town, look for dodol, the sticky sweet Garut is known for across Java, as a gift to take home.
**Upgrade:** fit hikers can swap Darajat for a longer day on Papandayan to the edelweiss fields of Tegal Alun, via the Pondok Saladah camping ground at about 2,290 metres, which detikJabar describes. Hikers' reports suggest a full day on foot, so start early, hire a guide and check first that the upper trail is open.
## Which Garut hot spring should you choose?
Choose Cipanas for an evening soak close to your hotel and Darajat Pass for a half day in the hills. Cipanas sits about 6 km from the centre and stays open until 23:00, according to Orami. Darajat is about 25 km out and better suited to families who want warm pools to play in.
^^ Cipanas or Darajat Pass, from Orami (2024) and Liputan6 (2025). Prices may have changed.
| Feature | Cipanas | Darajat Pass |
| Distance from Garut town | About 6 km | About 25 km |
| Hours | 06:00 to 23:00 | Listed as open 24 hours |
| Entry | Rp 20,000 adult, Rp 30,000 private bath for two | Rp 30,000 age 10 and over |
| Best for | Evenings after the trek | A family half day in warm-water pools |
## Day 4: On to Bandung, Pangandaran or back to Jakarta
**Morning.** Leave after breakfast. For Jakarta, compare [[Garut to Jakarta trains and shuttles on 12Go|TWELVEGO_GARUT_JAKARTA]], which listed over 80 departures a day when we checked, mostly shuttles taking about 4 to 5 hours.
**Afternoon.** For Bandung, the train from Cibatu takes about 1 hour 20 minutes. For the coast, Pangandaran is further south-east via Banjar, a longer travel day.
**Travel note:** weekend traffic out of Garut towards Bandung and Jakarta is heavy on Sunday afternoons, so leave in the morning or travel on a weekday.
## What to book early, and what to keep flexible
**Book early:** the Papandayan sunrise trek, because the operator takes one group a day; your weekend train seats; and your hotel if you arrive on a Friday or Saturday, when Garut fills with visitors from Bandung and Jakarta.
**Keep flexible:** the Darajat afternoon, the Cangkuang visit if your train is late, and your onward ticket on day 4. Buy shuttles and local transport a day or two ahead, which is enough.
**Stay connected:** an [[Indonesia eSIM with Airalo|AIRALO_INDONESIA]] helps with ride-hailing apps, train apps and maps once you leave Jakarta.
## Mistakes travellers make in Garut
**Treating Papandayan like a stroll.** The crater trail is short but steep in places, the ground is loose and the air smells of sulphur. Bring walking shoes, a warm jacket and gloves, which the trek operator asks for, and a mask if you are sensitive to fumes.
**Going on a Saturday.** The weekend fee is higher, the trails are busier, and roads out of town are slow on Sunday.
**Lingering at the craters.** After the September 2026 blue glow, the Geological Agency advised against any activity within 500 metres of the active vents, and since the reopening the park asks visitors to cross the crater area without stopping for long. Keep to the path, keep walking and follow your guide.
**Arriving without cash.** Small entry fees, rafts and parking are paid in cash. Metro TV reported in July 2026 that visitors to Cipanas complained of being charged for parking without a ticket, so carry small notes and ask for a receipt.
## What to cut, adapt or upgrade
**Cut:** with only three days, drop Darajat Pass and keep Cangkuang, the trek and Cipanas.
**Adapt for families:** children who can walk for two hours can do the crater with a guide, and RRI says children aged three and up can visit if they stay on the routes set by the park. Keep the sunrise for older children, and give the rest of the family the Darajat pools.
**Upgrade:** camping at Pondok Saladah was still restricted in October 2026, according to Antara, so ask the park whether it has reopened before planning a night on the mountain. Otherwise, continue to the coast with the [[5 days in Pangandaran|/trips/5-days-pangandaran-green-canyon-batu-karas]] itinerary.
## Before you build this trip
**Season:** the drier months in the middle of the year usually give clearer mornings on the volcano. Expect rain on many afternoons in the wet season, roughly from November, and plan the trek for early in the day whatever the month.
**Cold:** dawn on Papandayan is cold. RRI advises thick jackets, and the summit area reaches about 2,665 metres.
**Language:** English is limited in Garut. A guide for the trek and a translation app for the rest go a long way.
**Entry:** Indonesia's visa on arrival rules apply when you land in Jakarta. Check the latest official guidance before you fly.
## Final verdict: is Garut worth four days?
Yes, if you are already in West Java and want a gentler volcano than Bromo with hot water at the end of every day. Garut is unpolished, cheap and mostly Indonesian, and that is its appeal. With under a week in Indonesia, skip it. With a few spare days around Bandung, it is the best short detour in the region.
## Related itineraries
For the craters closer to Bandung, see [[4 days in Bandung with Kawah Putih and Tangkuban Perahu|/trips/4-days-bandung-kawah-putih-tangkuban-perahu]]. To link Jakarta, Bandung, Yogyakarta and Bromo in one trip, read [[10 days across Java|/trips/10-days-java-jakarta-bandung-yogyakarta-bromo]], and for the coast south-east of Garut, the [[Pangandaran itinerary|/trips/5-days-pangandaran-green-canyon-batu-karas]].
"""
FAQ=[
("How many days do you need in Garut?","Three or four days is enough. Plan one day for Cangkuang and arrival, one early day for the Papandayan crater, one spare day for Darajat Pass or a second sunrise attempt, and a fourth day to move on to Bandung, Pangandaran or Jakarta."),
("How do you get from Jakarta to Garut?","Take an executive shuttle bus, about 4 to 5 hours to Garut town, or a train. 12Go listed over 80 departures a day in late November 2026. Economy trains stop at Leles or Cibatu outside the centre, so plan a short car ride at the end."),
("How much is the Papandayan entrance fee for foreigners?","RRI, citing infogarut.id in February 2026, put it at IDR 200,000 on weekdays and IDR 300,000 at weekends for foreign visitors. Indonesian visitors pay IDR 20,000 and 30,000. Fees can change, so check at the gate or with your guide."),
("Is Mount Papandayan safe to visit?","It stayed at alert Level I, the lowest, after a blue sulphur glow at Kawah Manuk in September 2026. The Geological Agency advised against any activity within 500 metres of the active vents, and since the trail reopened the park asks visitors to cross the crater area without lingering. Go with a guide and check the rules the day before."),
("Is Papandayan harder than Bromo?","It is a longer walk but a calmer morning. Bromo is mostly a jeep ride and a short climb. On Papandayan you walk for about two hours uphill on loose ground, with sulphur steam near the craters, but with far fewer people at sunrise."),
("Is Garut good for families?","Yes, with some planning. Darajat Pass has warm pools and a warm-water play area, Cangkuang has a raft crossing children enjoy, and RRI says children aged three and up can visit Papandayan on the routes set by the park. Keep the early sunrise trek for older children."),
("Can you visit Garut as a day trip from Bandung?","You can, but it is tiring. Bandung to Garut is about 2 to 3 hours by road each way, and the Papandayan sunrise needs a pickup in Garut at about 02:30. Staying at least two nights in Garut makes the trek far easier."),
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

title="4 Days in Garut: Papandayan Crater, Cangkuang and West Java's Hot Springs"
intro="Garut is West Java's volcano town, two hours past Bandung and missing from almost every foreign itinerary. This four-day plan takes the train or a shuttle from Jakarta, visits the Cangkuang lake temple by raft, walks into the Papandayan crater at sunrise and ends each day in a hot spring."
doc=dict(_id="itinerary-"+SLUG,_type="article",slug=dict(_type="slug",current=SLUG),title=title,
 metaTitle="Garut Itinerary: 4 Days, Papandayan Crater and Hot Springs",
 metaDescription="A 4-day Garut itinerary from Jakarta or Bandung: the Papandayan crater at sunrise, Cangkuang temple by raft and Cipanas hot springs, with 2026 fees.",
 focusKeyword="Garut itinerary",intro=intro,
 route="Jakarta by train or shuttle to Leles and Cangkuang, Garut (3 nights) with Cipanas hot springs, the Papandayan crater at sunrise and Darajat Pass, then on to Bandung, Pangandaran or Jakarta",
 routeSummary="Jakarta → Leles → Garut → Papandayan → Darajat → Bandung or Jakarta",
 contentStatus="draft",author=dict(_type="reference",_ref="author-editorial-team"),
 articleCreatedDate=datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z"),
 articleCommercialTier="standard",bestSeason="May to September",logisticsComplexity="moderate",
 destinationPrimary="java",travelStylePrimary="adventure_volcanoes",travelStyleSecondary=["culture_temples","wildlife_nature"],
 travellerTypes=["couples","friends","solo_travellers"],tripLengthBucket="short_escape",tripLengthDays=4,vibe="balanced",
 experienceTags=["volcano_hiking","sunrise","hot_springs","temples","train_travel"],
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

