import json, re, sys, urllib.parse, datetime

SLUG = "3-days-solo-surakarta-sukuh-cetho-sangiran"
P = "solo"
src = open(sys.argv[1]).read()
n = [0]
def k(t):
    n[0] += 1
    return f"{P}-{t}{n[0]}"

def klook(path):
    full = "https://www.klook.com/en-US/activity/" + path
    return "https://klook.tpx.lu/QYeSR2G9?u=" + urllib.parse.quote(full, safe=""), full

AFF = {}
def aff(pid, partner, cat, anchor, url, public):
    AFF[pid] = {"_type": "affiliateLink", "affiliateUrl": url, "anchorText": anchor,
                "experienceCategory": cat, "linkStatus": "live", "notes": None,
                "partner": partner, "placeholderId": pid, "publicUrl": public}

aff("AIRALO_INDONESIA", "airalo", "esim_connectivity", "Indonesia eSIM with Airalo",
    "https://airalo.tpx.lu/ywUnFTCe", "https://www.airalo.com/indonesia-esim")
for pid, r, a in [("TWELVEGO_JAKARTA_SOLO", "jakarta/solo", "Jakarta to Solo trains and flights on 12Go"),
                  ("TWELVEGO_YOGYAKARTA_SOLO", "yogyakarta/solo", "Yogyakarta to Solo trains on 12Go")]:
    aff(pid, "12go", "transport", a, f"https://12go.asia/en/travel/{r}?z=16022946", f"https://12go.asia/en/travel/{r}")
u, f = klook("224020-tumurun-museum-ticket-solo/")
aff("KLOOK_TUMURUN", "klook", "tour", "Tumurun Museum ticket on Klook", u, f)
u, f = klook("90438-cetho-temple-sukuh-temple-surakarta-private-day-land-tour-yogyakarta/")
aff("KLOOK_LAWU_TEMPLES", "klook", "tour", "private Sukuh, Cetho and Mangkunegaran day tour from Yogyakarta on Klook", u, f)
b = "https://www.booking.com/searchresults.html?ss=Solo%2C+Indonesia&group_adults=2&group_children=0&no_rooms=1"
aff("BOOKING_SOLO", "booking", "hotel", "hotels in Solo on Booking.com", b, b)

TOK = re.compile(r"\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)")
def spans(text):
    children, defs = [], []
    pos = 0
    for m in TOK.finditer(text):
        if m.start() > pos:
            children.append({"_key": k("s"), "_type": "span", "marks": [], "text": text[pos:m.start()]})
        if m.group(1):
            children.append({"_key": k("s"), "_type": "span", "marks": ["strong"], "text": m.group(1)})
        else:
            label, href = m.group(2), m.group(3)
            mk = k("m")
            if href.startswith("AFF:"):
                pid = href[4:]
                assert pid in AFF, pid
                defs.append({"_key": mk, "_type": "affiliateLinkRef", "placeholderId": pid})
            else:
                defs.append({"_key": mk, "_type": "externalLink", "href": href, "blank": not href.startswith("/")})
            children.append({"_key": k("s"), "_type": "span", "marks": [mk], "text": label})
        pos = m.end()
    if pos < len(text):
        children.append({"_key": k("s"), "_type": "span", "marks": [], "text": text[pos:]})
    return children, defs

body = []
lines = src.split("\n")
i = 0
while i < len(lines):
    ln = lines[i].rstrip()
    if not ln:
        i += 1; continue
    if ln.startswith("TABLE|"):
        cap = ln[6:]
        rows = []
        i += 1
        while lines[i].strip() != "ENDTABLE":
            rows.append([c.strip() for c in lines[i].split("|")])
            i += 1
        body.append({"_key": k("t"), "_type": "comparisonTable", "caption": cap, "columns": rows[0],
                     "rows": [{"_key": k("r"), "cells": r} for r in rows[1:]]})
        i += 1; continue
    style, listItem = "normal", None
    if ln.startswith("## "):
        style, ln = "h2", ln[3:]
    elif ln.startswith("- "):
        ln = ln[2:]
    ch, defs = spans(ln)
    blk = {"_key": k("b"), "_type": "block", "children": ch, "markDefs": defs, "style": style}
    if listItem:
        blk["listItem"] = listItem; blk["level"] = 1
    body.append(blk)
    i += 1

used = {d["placeholderId"] for bl in body if bl["_type"] == "block" for d in bl["markDefs"] if d["_type"] == "affiliateLinkRef"}
affs = []
for pid in AFF:
    if pid in used:
        a = dict(AFF[pid]); a["_key"] = k("aff"); affs.append(a)

faq = [
 ("How many days do you need in Solo?",
  "Three days is the right length if you want the city, the Mount Lawu temples and Sangiran. One day covers the Mangkunegaran palace, Pasar Gede and the Laweyan batik lanes. Two days add Candi Cetho and Candi Sukuh. A third morning fits Sangiran before an afternoon train."),
 ("Is Solo better than Yogyakarta?",
  "Neither is better overall. Yogyakarta is the base for Borobudur, Prambanan and Merapi and has far more flights. Solo is calmer and much closer to the Lawu temples and Sangiran. Many travellers spend two or three nights in each, linked by the commuter train."),
 ("Can you visit the Keraton Solo palace right now?",
  "The Keraton Kasunanan museum was closed for restoration work that RRI reported in July 2026 would run until the end of 2026, and we could not confirm a reopening date in December 2026. The Pura Mangkunegaran, Solo's second palace, is open daily with guided tours booked online."),
 ("How do you get from Yogyakarta to Solo?",
  "Take the KRL commuter train from Yogyakarta's Tugu station to Solo Balapan. It runs all day for a flat fare of IDR 8,000 per trip, according to 2026 timetable reports, and takes about an hour to an hour and a half. Long-distance trains and buses also run between the two cities."),
 ("Are Candi Sukuh and Candi Cetho worth the drive from Solo?",
  "Yes, if you like temples. Both are 15th-century Hindu sanctuaries on the western slope of Mount Lawu and look nothing like Borobudur or Prambanan. Allow a full day with a private car, start early to beat the cloud, and visit the higher Candi Cetho first."),
 ("Is Sangiran open every day?",
  "No. The Sangiran museum at the Krikilan cluster opens from 8 a.m. to 4 p.m., Tuesday to Sunday, and closes on Mondays. Plan your trip so the Sangiran morning does not fall on a Monday, when the Tumurun Museum in Solo is also closed, and check opening times before you go around public holidays."),
]
faq = [{"_key": k("f"), "question": q, "answer": a} for q, a in faq]

now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")
doc = {
 "_id": f"itinerary-{SLUG}", "_type": "article",
 "affiliateLinks": affs,
 "articleCommercialTier": "standard",
 "articleCreatedDate": now,
 "author": {"_ref": "author-editorial-team", "_type": "reference"},
 "bestSeason": "Dry season, roughly May to September; December to February is usually the wettest period",
 "body": body,
 "contentStatus": "draft",
 "destinationPrimary": "java",
 "experienceTags": ["temples", "museums", "street_food", "private_drivers"],
 "faq": faq,
 "focusKeyword": "Solo itinerary",
 "intro": "Most travellers see Solo as a quick day trip from Yogyakarta, or not at all. This three-day plan sleeps in the city: the Mangkunegaran palace and the batik lanes of Laweyan, a day on Mount Lawu for the 15th-century temples of Cetho and Sukuh, and a morning at Sangiran, Java's great fossil site.",
 "logisticsComplexity": "easy",
 "metaDescription": "A 3-day Solo (Surakarta) itinerary: Mangkunegaran palace, Laweyan batik, the Lawu temples of Cetho and Sukuh, Sangiran, fees, trains and what is closed.",
 "metaTitle": "Solo Itinerary: 3 Days in Surakarta, Cetho and Sukuh",
 "primaryAffiliatePartner": "klook",
 "route": "Solo (2 nights): Mangkunegaran palace, Pasar Gede and Laweyan; a day trip to Candi Cetho and Candi Sukuh on Mount Lawu; a morning at Sangiran",
 "routeSummary": "Solo → Mount Lawu (Cetho, Sukuh) → Sangiran → Solo",
 "secondaryAffiliatePartners": ["12go", "booking", "airalo"],
 "slug": {"_type": "slug", "current": SLUG},
 "title": "3 Days in Solo: Royal Surakarta, the Lawu Temples and Sangiran",
 "travelStylePrimary": "culture_temples",
 "travelStyleSecondary": ["first_time_indonesia"],
 "travellerTypes": ["couples", "friends", "solo_travellers"],
 "tripLengthBucket": "short_escape",
 "tripLengthDays": 3,
 "vibe": "balanced",
}
assert len(doc["metaTitle"]) <= 60 and len(doc["metaDescription"]) <= 155, (len(doc["metaTitle"]), len(doc["metaDescription"]))
json.dump(doc, open(sys.argv[2], "w"), ensure_ascii=False, indent=2)
print("blocks", len(body), "affs", len(affs), "meta", len(doc["metaTitle"]), len(doc["metaDescription"]))
