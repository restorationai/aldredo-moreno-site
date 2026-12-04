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
  ga4MeasurementId: "",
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
  jobPhotos: [] as string[],
  sameAsUrls: ["https://maps.google.com/maps?cid=18427568639690491482", "https://homeguide.com/tx/midland/water-damage-restoration/acs-enterprise-hrHUH1zUS"] as string[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "4.9",
  gbpReviewCount: "371",
  gbpReviews: [
    { author: "Juan", rating: 5, text: "Great customer service, very professional and highly recommend", when: "December 2026" },
    { author: "Melissa", rating: 5, text: "Alfredo and his team are the best in town. I was having an unpleasant musty smell in my new home and they made the carpets look brand new. He even offered to bring an ozone machine to remove the smell. This is our second experience using ACS and we won’t go anywhere else. Very timely, professional…", when: "November 2026" },
    { author: "Mason", rating: 5, text: "ACS Enterprise is exactly the caliber of company you want when water restoration is required in your home. Alfredo and his crew were nothing short of impressive with how they handled their business. Responsive, professional, and highly skilled. Took a less than ideal situation and turned it into a…", when: "November 2026" },
    { author: "Mauricio", rating: 5, text: "Very good communication and professional!!! Highly recommended 💯💯💯", when: "October 2026" },
    { author: "Guillermo", rating: 5, text: "Good service, fast and efficient I would call them back for any Air duct cleaning or carpet cleaning", when: "October 2026" },
    { author: "Lizeth", rating: 5, text: "We requested a mattress cleaning and got immediate communication back. We also were able to get same day service. The service was exactly what we asked for. Highly recommend!", when: "October 2026" },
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
  homeAboutBlurb: "ACS Enterprise  serves Midland and the surrounding TX area with professional damage restoration for homes and businesses. From the first emergency call to the final walkthrough, our team manages the entire recovery — and we answer the phone 24/7, so help is on the way the moment something goes wrong.",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
