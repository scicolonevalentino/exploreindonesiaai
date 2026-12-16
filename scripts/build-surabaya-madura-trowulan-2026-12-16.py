# 2026-12-16 generator run: 3 days in Surabaya with Madura and Trowulan (East Java).
# Same parser as build-malang-batu-tumpak-sewu-2026-12-11.py. Creates the article as a DRAFT snapshot.
#   python3 scripts/build-surabaya-madura-trowulan-2026-12-16.py
import json,re,datetime
from urllib.parse import quote
SLUG="3-days-surabaya-madura-trowulan"
PFX="sby"
BK="https://www.booking.com/searchresults.html?ss=%s%%2C+Indonesia&group_adults=2&group_children=0&no_rooms=1"
KL="https://www.klook.com/en-US/activity/"
K_CITY=KL+"17919-city-day-tour-surabaya/"
K_MAD=KL+"17707-madura-private-day-tour-surabaya/"
K_TRO=KL+"17706-mojokerto-temples-stone-carving-tour-surabaya/"
def klook(u): return "https://klook.tpx.lu/QYeSR2G9?u="+quote(u,safe="")
AFF=[
 dict(partner="airalo",placeholderId="AIRALO_INDONESIA",affiliateUrl="https://airalo.tpx.lu/ywUnFTCe",publicUrl="https://www.airalo.com/indonesia-esim",anchorText="Indonesia eSIM with Airalo",experienceCategory="esim_connectivity"),
 dict(partner="12go",placeholderId="TWELVEGO_JAKARTA_SURABAYA",affiliateUrl="https://12go.asia/en/travel/jakarta/surabaya?z=16022946",publicUrl="https://12go.asia/en/travel/jakarta/surabaya",anchorText="Jakarta to Surabaya flights and trains on 12Go",experienceCategory="transport"),
 dict(partner="12go",placeholderId="TWELVEGO_BALI_SURABAYA",affiliateUrl="https://12go.asia/en/travel/bali/surabaya?z=16022946",publicUrl="https://12go.asia/en/travel/bali/surabaya",anchorText="Bali to Surabaya flights and buses on 12Go",experienceCategory="transport"),
 dict(partner="klook",placeholderId="KLOOK_SURABAYA_CITY",affiliateUrl=klook(K_CITY),publicUrl=K_CITY,anchorText="private Surabaya old city tour on Klook",experienceCategory="tour"),
 dict(partner="klook",placeholderId="KLOOK_MADURA",affiliateUrl=klook(K_MAD),publicUrl=K_MAD,anchorText="private Madura day tour from Surabaya on Klook",experienceCategory="tour"),
 dict(partner="klook",placeholderId="KLOOK_TROWULAN",affiliateUrl=klook(K_TRO),publicUrl=K_TRO,anchorText="private Trowulan day tour from Surabaya on Klook",experienceCategory="tour"),
 dict(partner="booking",placeholderId="BOOKING_SURABAYA",affiliateUrl=BK%"Surabaya",publicUrl=BK%"Surabaya",anchorText="Surabaya hotels on Booking.com",experienceCategory="hotel"),
]
for i,a in enumerate(AFF): a.update(_key=f"{PFX}-aff{i}",_type="affiliateLink",linkStatus="live",notes=None)
SRC="""
## Is Surabaya worth visiting, or should you go straight to Bromo?
Surabaya is worth three days if you like cities with a past more than you need beaches. You get a colonial old town, one of Java's great pilgrimage quarters, a limestone quarry across the strait on Madura, and the brick gates of the Majapahit empire at Trowulan. If you only want a volcano, go straight to Bromo.
Most travellers use Indonesia's second-largest city as an airport, and our own volcano routes do the same. That is fair if you have one night. With three, Surabaya shows you an East Java that Bromo visitors never see. The tension is honesty about what is open: one famous museum here is listed as closed, another is closed for building work, and some guides still send you to both. This plan works without either.
## Who this trip is for, and who it is not
**Good fit:** couples, friends and solo travellers who enjoy old streets, markets, food and archaeology, repeat visitors to Java, and anyone with a few days between a flight and Bromo, Malang or Bali.
**Poor fit:** travellers who want beaches, cool air or a resort, and anyone on a first two-week trip who has not yet seen Yogyakarta. Surabaya is hot all year, with average highs around 31 degrees, and distances between areas are too long to walk.
## Trip at a glance
**Duration:** 3 days, with 2 or 3 nights in one Surabaya hotel.
**Route:** Surabaya old town, a day trip over the Suramadu Bridge to western Madura, then a day trip to Trowulan.
**Best start day:** Friday. The Kya-Kya night market runs Friday to Sunday, and the city museums close on Monday.
**Pace:** balanced. One city day on foot and by ride-hailing, two days by car.
**Budget:** low to moderate. Entry fees are tiny; the two private cars are the main cost.
**Logistics:** easy. You unpack once.
^^ Surabaya, Madura and Trowulan in three days at a glance. Travel times are working estimates and depend on traffic.
| Day | Main thing | Base | Travel |
| 1 | Ampel, Jembatan Merah, Kota Lama, Heroes Monument, Kya-Kya at night | Surabaya | Short rides inside the city |
| 2 | Madura: Bukit Jaddih, batik, Arosbaya, fried duck | Surabaya | Car over the Suramadu Bridge, about 8 hours on tours |
| 3 | Trowulan: Bajang Ratu, Candi Tikus, Candi Brahu, Segaran pool | Surabaya, or leave | About 60 km each way, around 1.5 hours |
## Why this route makes sense
The city comes first because it is the part that depends on opening days. If you arrive on a Friday, Day 1 catches the museums and the night market together, and the two car days fall on the weekend, when nothing on them is closed for a Monday.
Madura and Trowulan lie in opposite directions, one north-east across the strait and the other south-west, so they cannot share a day. Keeping one hotel and going out twice is simpler than moving. Trowulan goes last because it is on the side of the city from which you can carry on west by road.
## How do you get to Surabaya?
Fly into Juanda International Airport, or come by train from Jakarta, Yogyakarta or Malang. When we checked in December 2026, 12Go listed 232 departures a day between Jakarta and Surabaya across flights, trains and buses, the fastest a flight of about 1 hour 25 minutes, so you rarely need to book far ahead outside holidays.
Compare [[Jakarta to Surabaya flights and trains on 12Go|TWELVEGO_JAKARTA_SURABAYA]], or [[Bali to Surabaya flights and buses on 12Go|TWELVEGO_BALI_SURABAYA]] if you are coming from the island. From Bali, fly if you can: the bus includes a ferry crossing and is a long overland day or night.
## Day 1: Ampel, the Red Bridge and Kota Lama
**Morning.** Start early in Ampel, the Arab quarter. The Ampel Mosque was founded in 1421 by Sunan Ampel, one of the nine saints credited with spreading Islam in Java, and his tomb is beside it. It is a working pilgrimage site: cover shoulders and legs, bring a scarf, and on a Friday leave before the midday prayer. Then browse the lanes of Pasar Ampel for dates, perfume and prayer beads.
**Afternoon.** Cross to Jembatan Merah, the Red Bridge, which ANTARA dates to 1809 and which divides the Chinese and Arab quarters from the European one. Beside it stands Gedung Internatio, the white trading house linked to the death of the British Brigadier Mallaby on 30 October 1945, during the Battle of Surabaya and days before the main British assault of 10 November. Continue to the Heroes Monument, Tugu Pahlawan, and the Museum Sepuluh Nopember in its grounds: Rp 8,000, open 08:00 to 15:00, closed Monday, according to Beritajatim in October 2026. Go to the museum before the bridge if you are running late.
**Evening.** If it is Friday, Saturday or Sunday, eat at Kya-Kya on Jalan Kembang Jepun, the Chinatown night market, 18:00 to 22:00 according to its own account quoted by JawaPos in 2025. On other nights take the Kalimas river boat instead, Rp 10,000, from 15:00 to 21:00 according to Kompas in September 2026.
**Base:** Surabaya, 2 or 3 nights. Compare [[Surabaya hotels on Booking.com|BOOKING_SURABAYA]] and look around Jalan Tunjungan or Gubeng station, central for all three days.
**Booking logic:** you can do this day alone with ride-hailing. If you want the stories, a [[private Surabaya old city tour on Klook|KLOOK_SURABAYA_CITY]] covers the Heroes Monument, Ampel and Pabean Market with a guide, lunch and hotel pickup. Kalimas boat tickets are sold online only, on the city's tiketwisata.surabaya.go.id site.
**Travel note:** set up an [[Indonesia eSIM with Airalo|AIRALO_INDONESIA]] before you land. Ride-hailing apps are how you will move around this city.
## Is House of Sampoerna open?
Plan as if it is closed. East Java's official tourism directory listed House of Sampoerna as "Tutup Sementara", temporarily closed, when we checked in December 2026, even though several 2026 guides still describe it as open and free. We could not confirm a reopening, so treat it as a bonus and contact the museum first.
If you wanted it for the Dutch-era setting, Museum De Javasche Bank does the same job: a colonial central bank building in Krembangan, close to Jembatan Merah, free, open 08:00 to 16:00 and closed Monday, according to Beritajatim.
## Day 2: Madura over the Suramadu Bridge
**Morning.** Leave by 8 a.m. and cross the Suramadu Bridge, 5.4 kilometres long and toll-free since 2018. Go first to Bukit Jaddih, a limestone quarry near Bangkalan whose cut white walls and green pool have made it one of Madura's best-known sights. It is still a working mine, so keep back from the edges and watch for trucks. Good News From Indonesia gave the hours as 07:00 to 16:00 in May 2026, with entry around Rp 10,000 per person for each spot, and suggests arriving before 09:00 or after 15:00 to avoid the worst heat.
**Afternoon.** See hand-drawn Madurese batik at a workshop, then continue to Arosbaya, an older quarry with golden-brown walls that Detik compares to Antelope Canyon. Eat bebek, Madura's fried duck with mango sambal. The best-known place is Bebek Sinjay on Jalan Raya Ketengan, whose site lists 07:00 to 21:00.
**Evening.** Drive back over the bridge around sunset and keep the night easy.
**Base:** Surabaya.
**Booking logic:** take a car with a driver. A [[private Madura day tour from Surabaya on Klook|KLOOK_MADURA]] runs about 8 hours with hotel pickup and covers Jaddih, a batik workshop, Arosbaya and lunch. Entry tickets at both quarries are included.
**Travel note:** in heavy rain, be ready to skip Arosbaya. One traveller reviewing the Klook tour in April 2026 said bad weather cut that stop.
## Day 3: Trowulan, the old Majapahit capital
**Morning.** Leave around 8 a.m. for Trowulan, about 60 kilometres south-west. Scholars believe this was the capital of Majapahit, the empire that dominated the archipelago in the 14th century. Start with Bajang Ratu, a slender red-brick gateway 16.5 metres high, then nearby Candi Tikus, a sunken bathing place found in 1914 and named after the rats that lived in it.
**Afternoon.** Continue to Candi Brahu in Bejijong, the Segaran pool, a walled basin of 800 by 500 metres, and Wringin Lawang, a split gate of a type you may know from Bali. Mojokerto's tourism office lists the three temples at Rp 4,000 each for adults.
**Evening.** Return to Surabaya for a last dinner or a late flight.
**Base:** Surabaya, or leave tonight.
**Booking logic:** the sites are spread out, so keep the car all day. A [[private Trowulan day tour from Surabaya on Klook|KLOOK_TROWULAN]] runs about 8 hours with a guide and lunch. Its listing still includes the museum, so ask what replaces it while the museum is closed.
**Travel note:** Bajang Ratu stands in open lawns with little shade close to the gate. Carry water and go there first.
## Is the Majapahit Museum in Trowulan open?
Not until February 2027 at the earliest. Beritajatim reported that the Majapahit Museum, also called the Trowulan Museum, is closed to visitors from 15 November 2026 to 31 January 2027 while heavy machinery works on its renovation. The closure concerns the museum, and the temples are separate sites with their own entrances.
Seasia reported that construction was targeted for completion by the end of 2026, with the new exhibitions planned for 2027. If you travel in early 2027, check for an extension before you go. Without the museum's collection to explain the site, a guide adds more on this day than on the other two.
## Madura or Trowulan: which day trip should you choose?
Choose Madura for landscape, food and photographs, and Trowulan for history and quiet. If you have only two days in Surabaya, take Madura in the dry months and Trowulan in the wet ones, since temple lawns are easier than quarries in a shower. Neither is a half-day trip, whatever the listing says.
^^ Madura and Trowulan compared as day trips from Surabaya. Fees as published by the named source; check at the gate.
| | Western Madura | Trowulan |
| Main sights | Bukit Jaddih, Arosbaya, batik workshops | Bajang Ratu, Candi Tikus, Candi Brahu, Segaran pool |
| Best for | Landscape, food, photography | Archaeology, calm, Majapahit history |
| Entry fees | Around Rp 10,000 per spot at Jaddih (GNFI, May 2026) | Rp 4,000 per temple for adults (Mojokerto tourism office) |
| Time needed | About 8 hours on tours | About 8 hours on tours |
| In the rain | Outdoor quarries, stops can be dropped | Workable with an umbrella |
| Closed right now | Nothing we know of | The museum, until 31 January 2027 |
## What to book early, and what to keep flexible
**Book early:** the two private cars or tours, at least a few days ahead, and any train or flight around Idul Fitri, Christmas and New Year.
**Book early:** a hotel with free cancellation, so you can move the trip to start on a Friday.
**Keep flexible:** the order of Days 2 and 3. Give Madura the drier forecast.
**Keep flexible:** the Kalimas boat. Kompas notes that it stops when the river is too low.
## Mistakes travellers make in Surabaya
**Arriving on a Sunday night.** Monday is when the city museums close, and Kya-Kya does not run again until Friday.
**Following an old list.** House of Sampoerna and the Majapahit Museum still appear in 2026 guides and tour listings. Check both before you build a day around them.
**Walking between districts.** Walk inside Kota Lama and Ampel, and ride between them.
**Combining Bromo with a full city day.** The sunrise jeeps leave around 3 a.m. Sleep near the crater instead of starting tired from Surabaya.
## What to cut, adapt or upgrade
**Cut:** with two days, keep Day 1 and choose one day trip from the table above.
**Adapt:** with children, replace Arosbaya with a longer lunch, and limit Trowulan to Bajang Ratu and Candi Tikus, which are close together.
**Upgrade:** add two nights for Bromo. Our [[Surabaya to Mount Bromo transport guide|/transport/surabaya-to-mount-bromo]] puts the drive at about 3 to 4 hours, and the [[4-day Bromo and Ijen volcano crossing|/trips/4-days-bromo-ijen-volcano-crossing]] starts from Surabaya and ends at the Bali ferry.
## Before you build this trip
The wet season runs roughly October to May, with December to February the wettest months. June to September is easier for both day trips. Carry small notes for temple gates, parking and quarry fees, and modest clothes for Ampel.
Prices here come from 2025 and 2026 reports and official listings. They change, and foreign visitors are sometimes charged a different rate, so treat them as a guide.
## Final verdict
Give Surabaya three days if you are curious about the Java that sits between the famous stops. The old town and Ampel are the best of the city, Madura is the most surprising day, and Trowulan is the one to keep if you care about how Indonesia began. Come on a Friday, ignore the outdated museum lists, and save Bromo for afterwards.
## Related itineraries
For the highlands next door, see [[4 days in Malang, Batu and Tumpak Sewu|/trips/4-days-malang-batu-tumpak-sewu]]. For another Javanese port city with a Dutch old town, see [[3 days in Semarang|/trips/3-days-semarang-kota-lama-lawang-sewu-gedong-songo]]. For the volcanoes, take the [[4-day Bromo and Ijen volcano crossing|/trips/4-days-bromo-ijen-volcano-crossing]].
"""
FAQ=[
("How many days do you need in Surabaya?","One full day covers Ampel, Jembatan Merah, Kota Lama and the Heroes Monument. Two days add either Madura or Trowulan, and three days fit both without changing hotel. Start on a Friday if you can, because the Kya-Kya night market runs Friday to Sunday and city museums close on Monday."),
("Can you visit Madura as a day trip from Surabaya?","Yes. The Suramadu Bridge links Surabaya to western Madura and has been toll-free since 2018. Private tours run about 8 hours and usually combine Bukit Jaddih, a batik workshop, Arosbaya and a duck lunch. Eastern Madura, around Sumenep, is too far for the same day."),
("Is the Trowulan Museum open in January 2027?","No, according to Beritajatim, which reported that the Majapahit Museum in Trowulan is closed from 15 November 2026 to 31 January 2027 for renovation. The gates and temples around it, such as Bajang Ratu and Candi Tikus, are separate sites. Check for an extension if you travel soon after that date."),
("Is House of Sampoerna in Surabaya closed?","East Java's official tourism directory listed it as temporarily closed when we checked in December 2026, while some 2026 guides still describe it as open. We could not confirm a reopening, so contact the museum before you go and keep Museum De Javasche Bank as the alternative."),
("How far is Trowulan from Surabaya?","About 60 kilometres south-west, or around 1.5 hours by car as a working estimate, longer in weekday traffic. The gates and temples are spread over a wide area, so keep a car and driver for the day instead of relying on a train to Mojokerto and local rides."),
("Can you go to Mount Bromo from Surabaya?","Yes. Surabaya is the closest major gateway, about 3 to 4 hours by road. A day trip is possible but means leaving around midnight for the sunrise, so a night near the crater is more comfortable. Add it after these three days, not in the middle of them."),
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
title="3 Days in Surabaya: The Old Town, Madura and the Majapahit Gates of Trowulan"
intro="Most travellers see Surabaya from a taxi on the way to Bromo. This three-day plan stays: the mosque quarter of Ampel and the Dutch streets around the Red Bridge, a day across the Suramadu Bridge to the quarries and batik workshops of Madura, and the red-brick gates of Trowulan, once the Majapahit capital. It also tells you which two well-known museums not to count on right now."
doc=dict(_id="itinerary-"+SLUG,_type="article",slug=dict(_type="slug",current=SLUG),title=title,
 metaTitle="Surabaya Itinerary: 3 Days with Madura and Trowulan",
 metaDescription="A 3-day Surabaya itinerary: Ampel and Kota Lama, a Madura day trip, the Majapahit gates of Trowulan, what is closed right now, fees and transport.",
 focusKeyword="Surabaya itinerary",intro=intro,
 route="Surabaya (2 to 3 nights): Ampel, Jembatan Merah and Kota Lama, a day trip to western Madura, a day trip to Trowulan",
 routeSummary="Surabaya → Madura → Trowulan → Surabaya",
 contentStatus="draft",author=dict(_type="reference",_ref="author-editorial-team"),
 articleCreatedDate=datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z"),
 articleCommercialTier="standard",bestSeason="Dry season, roughly June to September; December to February is the wettest period",logisticsComplexity="easy",
 destinationPrimary="java",travelStylePrimary="culture_temples",travelStyleSecondary=["first_time_indonesia"],
 travellerTypes=["couples","friends","solo_travellers"],tripLengthBucket="short_escape",tripLengthDays=3,vibe="balanced",
 experienceTags=["temples","colonial_architecture","street_food","museums","private_drivers"],
 primaryAffiliatePartner="klook",secondaryAffiliatePartners=["12go","booking","airalo"],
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

