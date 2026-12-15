// Brand config — hydrated at scaffold time by build_site.py from
// plan-input.json and the client record. All {{TOKENS}} are replaced
// by the scaffold step; this file should not be hand-edited after that.

export const brand = {
  slug: "aldredo-moreno",
  displayName: "ACS Enterprise",
  shortName: "ACS Enterprise",
  legalName: "ACS Enterprise",
  // Registered DBA / trade name — filled by rename_site_sync.py the moment
  // the state approves the client's DBA filing (empty until then). When set,
  // the footer carries the "[legal] doing business as [DBA]" line and schema
  // declares it as the business name, so Google/BrightLocal find the new
  // name corroborated on the site before and during the GBP rename.
  dbaName: "ACS Enterprise - 24/7 Emergency Water Damage Restoration, Carpet and Air Duct Cleaning",
  // THE BUSINESS NAME every name block prints (Santino 2026-12-06,
  // scripts/site_name_match.py): Google's public name for the main profile,
  // or the full new name once the rename switched the site. Read through
  // src/lib/siteName.ts googleNameOr(). Empty = each block's older field.
  googleName: "ACS Enterprise - 24/7 Emergency Water Damage Restoration, Carpet and Air Duct Cleaning",
  domain: "theacsenterprises.com",
  canonicalUrl: "https://theacsenterprises.com",
  phone: "(432) 847-4704",
  phoneRaw: "+14328474704",
  // Sitewide call-tracking number (2026-08-24). When BOTH fields are set,
  // a tiny inline script in BaseLayout swaps every visible phone mention
  // and tel: link to this number AFTER the page renders. The HTML source,
  // the JSON-LD in schema.ts, and anything crawlers/citation-checkers read
  // keep the canonical NAP number above — humans dial the tracked line,
  // Google sees consistent NAP. Empty = feature off (default at scaffold;
  // filled by the call-tracking provisioning step).
  trackingPhone: "(432) 226-7459",
  trackingPhoneRaw: "+14322267459",
  email: "am@theacsenterprises.com",
  hours: "24/7",
  // AVAILABILITY 24/7 (Santino 2026-11-21, scripts/availability.py): calls are
  // answered 24/7 (the AI receptionist), every trade, default true; false only
  // when the client said not to. Separate from the emergency-SERVICE rule
  // (emergency_policy.py, the `hours` gate above). openingHoursSpec = the
  // schema hours (scripts/schema_hours.py): 24/7 when available, else the
  // real Google hours, else none.
  available247: true,
  openingHoursSpec: [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "00:00", "closes": "23:59"}] as { days: string[]; opens: string; closes: string }[],
  foundedYear: "2019",
  primaryCity: "Midland",
  primaryState: "TX",
  // primaryCity/primaryState = the #1 MARKETING city (headlines, coverage
  // copy). addressCity/addressState = where the business PHYSICALLY is.
  // They are usually the same and often diverge (DISS: Farrell PA office,
  // Youngstown OH target) — only the address pair may go in a PostalAddress.
  addressCity: "Midland",
  addressState: "TX",
  streetAddress: "3517 ECR 175",
  postalCode: "79706",
  lat: "31.83688",
  lng: "-102.0103767",
  placeId: "ChIJ_8rF3eff-4YRWkbhWgvgu_8",
  googleCid: "18427568639690491482",
  imagesBase: "https://images.theacsenterprises.com",
  googleMapsApiKey: "",
  // Analytics — set post-scaffold (scripts/analytics_set.py / create_ga4.py); no-op if empty
  ga4MeasurementId: "G-VJ2TMV7V6L",
  clarityProjectId: "zkt0pvfb3k",
  logoUrl: "/images/logo.png",
  licenseNumbers: [] as string[],
  licenseAuthority: "",
  // State license-verification page — the footer links the license number here.
  licenseLookupUrl: "",
  licenseType: "",
  // Operator-confirmed "licensed & insured" attestation from plan-input.json —
  // lets the TrustStrip show the badge before a license number is on file.
  licensedInsuredAttested: true as boolean,
  certifications: [] as string[],
  trustBadges: ["Licensed & Insured", "Locally Owned & Operated"] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/e7bad66a0ec92fad1328.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/b54356e7c401fe3cb95b.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/176900b790a5cf3a8ce1.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/23489601b617106e1ddb.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/73d46506a4ce8269b03c.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/534a435c37a4ab492a71.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/cc8c4ad3393e6139aaaa.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/c7ba36839a89b8f528e1.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/311b275990a7c85c97f8.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/671b0c658db202c87ebd.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/47ab025105aa237c771c.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/28041cb26c24f6c255a8.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/fb3aaab0ec57c3727faa.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/34ba8da397b884a569ca.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/26bd54c0c96f7d1a7800.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/cb1f43407c907308a575.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/dc8d089b9ead94426f0d.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/7afe90f5eb0af0909407.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/1b2cc96ba01c5feba087.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/9cce96a0608974b0480b.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/b14dd7166de4ecdbd0b5.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/c46d870d04182f840ec6.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/a0a8406186f2c4472013.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788916409529/site-gallery/e437413f3b494416bb1f.jpg"] as string[],
  sameAsUrls: ["https://maps.google.com/maps?cid=18427568639690491482", "https://homeguide.com/tx/midland/water-damage-restoration/acs-enterprise-hrHUH1zUS"] as string[],
  credentials: [{"name": "IICRC certification", "kind": "certification", "authority": "IICRC", "holder": "company"}] as { name: string; kind: string; number?: string; authority?: string; url?: string; since?: string; state?: string; holder?: string; course?: string }[],
  credentialsLine: [] as { text: string; url?: string }[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "4.9",
  gbpReviewCount: "376",
  gbpReviews: [
    { author: "Alex", rating: 5, text: "Alfredo and his team got to the house to fix a water leak very quickly. They immediately got to work and found where the water was sitting and promptly got the flooring up and started the drying process. He personally checked in everyday to make sure the drying was going good and kept in…", when: "December 2026" },
    { author: "Tara", rating: 5, text: "Very attentive, timely and hard workers. Great job!", when: "December 2026" },
    { author: "Juan", rating: 5, text: "Great customer service, very professional and highly recommend", when: "December 2026" },
    { author: "Melissa", rating: 5, text: "Alfredo and his team are the best in town. I was having an unpleasant musty smell in my new home and they made the carpets look brand new. He even offered to bring an ozone machine to remove the smell. This is our second experience using ACS and we won’t go anywhere else. Very timely, professional…", when: "November 2026" },
    { author: "Mason", rating: 5, text: "ACS Enterprise is exactly the caliber of company you want when water restoration is required in your home. Alfredo and his crew were nothing short of impressive with how they handled their business. Responsive, professional, and highly skilled. Took a less than ideal situation and turned it into a…", when: "November 2026" },
    { author: "Mauricio", rating: 5, text: "Very good communication and professional!!! Highly recommended 💯💯💯", when: "October 2026" },
  ] as { author: string; rating: number; text: string; when: string }[],
  tagline: "24/7 restoration services in Midland, TX.",
  ctaLabel: "24/7 Emergency Line",
  // Vertical trade-identity copy — resolved at scaffold time from
  // templates/{vertical}/vertical-tokens.json (see scripts/verticals.py).
  // Components must use these instead of hardcoding a trade phrase.
  // vertical gates layout too: restoration is call-first, so the homepage
  // hero renders NO estimate form there (Santino 2026-09-11).
  vertical: "restoration",
  tradeNoun: "restoration",
  specialistPhrase: "Damage Restoration Specialists",
  announcementSuffix: "24/7 Emergency Response",
  homeAboutBlurb: "ACS Enterprise  serves Midland and the surrounding TX area with professional damage restoration for homes and businesses. From the first emergency call to the final walkthrough, our team manages the entire recovery, and we answer the phone 24/7, so help is on the way the moment something goes wrong.",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
