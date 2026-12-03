/**
 * Editorial guide content for individual buildings, following the property-page template:
 * quick facts, residences, amenities, purchase process, location, comparison and FAQs.
 *
 * Figures come from src/data/projects-detail/*.json. Walking and driving times are
 * approximate. Review this copy whenever the developer releases new terms.
 */
export type GuideSection = { id: string; title: string; paragraphs: string[]; bullets?: string[] };

export type BuildingGuide = {
  metaTitle: string;
  metaDescription: string;
  updated: string;
  quickFacts: Array<{ label: string; value: string }>;
  sections: GuideSection[];
  faq: Array<{ question: string; answer: string }>;
  related: Array<{ href: string; label: string }>;
};

const COMPARE_ARTICLE = {
  href: "/insights/faena-vs-619-brickell-vs-atma",
  label: "Faena vs. 619 Brickell vs. ATMA: which fits you",
};
const DEPOSIT_ARTICLE = {
  href: "/insights/florida-preconstruction-deposits",
  label: "How pre-construction deposits work in Florida",
};

export const buildingGuides: Record<string, BuildingGuide> = {
  "atma-miami-by-aman": {
    metaTitle: "ATMA Miami by Aman: Pricing & Residences",
    metaDescription:
      "ATMA Miami by Aman at 1111 Brickell Bay Drive: 1,049-foot tower, residences from one bedroom to six-bedroom penthouses, Atma Club and 2031 timeline.",
    updated: "2026-11-30",
    quickFacts: [
      { label: "Address", value: "1111 Brickell Bay Drive, Miami, FL 33131" },
      { label: "Developers", value: "OKO Group and Oak Row Equities" },
      { label: "Architect", value: "SHoP Architects" },
      { label: "Interior design", value: "Studio Paolo Ferrari" },
      { label: "Height", value: "1,049 feet" },
      { label: "Floors", value: "To be released" },
      { label: "Residence count", value: "To be released" },
      { label: "Residence mix", value: "One bedroom to six-bedroom penthouses" },
      { label: "Estimated completion", value: "2031" },
      { label: "Indicative pricing", value: "From about $1.5M; subject to the developer's release" },
      { label: "Price per square foot", value: "To be released" },
    ],
    sections: [
      {
        id: "overview",
        title: "What ATMA Miami is",
        paragraphs: [
          "Aman announced ATMA as its third brand on November 10, 2026, and Miami is where it debuts. The plan combines a hotel, branded residences and an invitation-only members club in a 1,049-foot tower on Biscayne Bay in Brickell. The developers are OKO Group, the company led by Aman chairman and chief executive Vlad Doronin, and Oak Row Equities. SHoP Architects designed the building and Studio Paolo Ferrari is responsible for interiors.",
          "ATMA is positioned around performance, training and wellbeing, where the Aman name has long been associated with seclusion and quiet resort hospitality. For a buyer, the practical difference is the program: a very large wellness center, a racquet club and a marina next door sit at the center of the offer rather than at the edge of it.",
          "The brand is new, so there is no completed ATMA building to visit yet. Early buyers are underwriting the developer team, the site and the written program. That is normal for a first release, and it is a reason to read the contract documents closely as they are issued.",
        ],
      },
      {
        id: "residences",
        title: "Residences and layouts",
        paragraphs: [
          "The announced mix runs from one-bedroom residences to six-bedroom penthouses at the top of the tower. Current project materials list one-bedroom homes starting near 813 square feet and five-bedroom residences of up to about 7,200 square feet. Penthouse sizes, ceiling heights, bathroom counts and the full set of floor plans have not been published.",
          "Indicative starting figures shown in the table above are early guidance and can change at the formal release. Before choosing a line, ask for the exposure of each stack, which residences keep an unobstructed bay view, how the hotel and residential elevators are separated, and which finishes are delivered as standard.",
          "Floor plans will be shared by request as the developer releases them. Register early if a specific bedroom count or a high floor matters to you, because the first allocation in a new brand usually sets the choice available to everyone who follows.",
        ],
      },
      {
        id: "amenities",
        title: "Amenities, brand services and the Atma Club",
        paragraphs: [
          "The headline amenity is a planned wellness center of about 120,000 square feet, with training floors, mobility and conditioning labs, medical wellness and recovery suites. A racquet club with nine courts for indoor tennis and padel is planned to overlook Biscayne Bay, alongside an adjacent marina, a residents' pool, a fitness and training studio, coworking and lounge space, and six dining and entertaining destinations including a mixology bar.",
          "Residences are planned with a private arrival, dedicated lobby and lifts, valet and concierge. Owners are expected to receive priority nomination to the Atma Club, which is invitation only. Priority nomination is not the same as automatic membership, so ask for the written membership terms, initiation fees, annual dues and whether a membership transfers to a later buyer.",
        ],
      },
      {
        id: "purchase",
        title: "Timeline, deposits and purchase process",
        paragraphs: [
          "Completion is estimated for 2031. Some listing sites quote earlier years; use the developer's contract for the date that actually binds. A deposit schedule has not been released. Miami pre-construction purchases are commonly staged across contract signing, groundbreaking, construction milestones and closing, with the largest share often due at closing, but ATMA's terms will be whatever its contract says.",
          "A typical path is registration, a reservation once reservations open, review of the condominium documents, contract signature with the first deposit, and further deposits at the stated milestones. On a developer sale in Florida, buyers generally have 15 days to cancel after signing and receiving the required disclosure documents. Have a Florida real estate attorney review the contract during that window.",
          "Also ask for the estimated monthly assessments, the brand and management fees, any rental restrictions and the rules on assigning the contract before closing.",
        ],
      },
      {
        id: "location",
        title: "Location",
        paragraphs: [
          "1111 Brickell Bay Drive sits directly on the bayfront on Brickell's eastern edge. Brickell City Centre, Mary Brickell Village and a long list of restaurants are roughly a 10 to 15 minute walk, and the free Metromover connects Brickell with Downtown Miami.",
          "By car, allow about 15 to 25 minutes to Miami International Airport, about 15 to 20 minutes to South Beach, about 10 to 15 minutes to Coconut Grove and about 15 minutes to the Design District. These are approximate off-peak times; Brickell traffic at rush hour can add considerably.",
        ],
      },
      {
        id: "comparison",
        title: "Who it may suit, and how it compares",
        paragraphs: [
          "ATMA is worth a close look for a buyer who will use a serious training and recovery program often, wants a very tall bayfront address, and is comfortable with a delivery date several years out. It is a weaker fit if you need to move in before 2031 or want published pricing and a finished sales package before committing.",
          "Compared with Aman Miami Beach, the two offer different things. Aman Miami Beach is in the Faena District at 3425 Collins Avenue, with a very small collection of private residences in a low-rise-to-midrise Kengo Kuma building beside the restored Versailles hotel, under the original Aman brand and on a much earlier schedule. Confirm its current handover date and remaining inventory directly. ATMA is a large vertical project in Brickell with a broader range of home sizes and a performance-led brand.",
          "Within Brickell, 619 Brickell by Nobu offers published floor plans, a stated deposit schedule and a 2030 estimate, while Faena Residences Miami offers riverfront towers with an arts and culture identity and a lower published entry price.",
        ],
      },
    ],
    faq: [
      { question: "Where is ATMA Miami?", answer: "At 1111 Brickell Bay Drive, Miami, FL 33131, on the Biscayne Bay waterfront in Brickell." },
      { question: "Who is developing ATMA Miami?", answer: "OKO Group and Oak Row Equities, with architecture by SHoP Architects and interiors by Studio Paolo Ferrari." },
      { question: "What size residences are planned?", answer: "The announced mix runs from one-bedroom residences to six-bedroom penthouses. Current materials show homes from about 813 square feet, with five-bedroom residences up to about 7,200 square feet." },
      { question: "When will ATMA Miami be completed?", answer: "Completion is estimated for 2031. The binding date is the one in the purchase contract." },
      { question: "What is the deposit schedule?", answer: "It has not been released. Request it and it will be sent as soon as the developer publishes it." },
      { question: "Do owners get Atma Club membership?", answer: "Owners are expected to receive priority nomination to the invitation-only Atma Club. Ask for the written terms, fees and transfer rules before relying on it." },
      { question: "How is it different from Aman Miami Beach?", answer: "Aman Miami Beach is a small residential collection in the Faena District under the Aman brand. ATMA is a separate, new Aman Group brand in a 1,049-foot Brickell tower with a performance and wellness focus." },
    ],
    related: [COMPARE_ARTICLE, DEPOSIT_ARTICLE, { href: "/faena", label: "Faena Residences Miami" }, { href: "/619-brickell", label: "619 Brickell by Nobu" }],
  },

  "faena-residences-miami": {
    metaTitle: "Faena Residences Miami: Pricing & Floor Plans",
    metaDescription:
      "Faena Residences Miami: two 68-story Viñoly towers on the Miami River, 406 residences from $1.3M, deposit schedule, floor plans and Faena Rose sky club.",
    updated: "2026-11-30",
    quickFacts: [
      { label: "Address", value: "90 SW 3rd St, Miami, FL 33130" },
      { label: "Developers", value: "Fortune International Group and KAR Properties" },
      { label: "Architect", value: "Rafael Viñoly" },
      { label: "Interior design", value: "Faena Design Studio with Bryan O'Sullivan Studio" },
      { label: "Floors", value: "Two towers of 68 stories" },
      { label: "Residence count", value: "406" },
      { label: "Estimated completion", value: "Around 2030" },
      { label: "Published price range", value: "$1.3M to $39.5M; penthouses on request" },
      { label: "Price per square foot", value: "Varies by line and floor; request the current price list" },
      { label: "Estimated HOA", value: "About $1.80 per square foot" },
    ],
    sections: [
      {
        id: "overview",
        title: "The project",
        paragraphs: [
          "Faena Residences Miami is Alan Faena's first standalone residential project. Two 68-story towers designed by Rafael Viñoly stand on 327 feet of Miami River frontage, across the water from Brickell City Centre, and are joined near the top by Faena Rose, a sky bridge club suspended close to 700 feet above the city.",
          "The towers are the opening piece of a planned 14-acre cultural district with a private park, marina, wellness center and public art along the river, with landscape design by Sasaki. The wider district is planned in phases. A buyer should treat the residences as the contracted product and later phases as plans that may change in timing or scope.",
          "The brand has a record in Miami Beach through Faena House, Faena Hotel and Faena Forum. Past performance of those properties does not predict the value of a new building in a different location.",
        ],
      },
      {
        id: "residences",
        title: "Residences, sizes and finishes",
        paragraphs: [
          "The collection covers one- to four-bedroom homes of roughly 711 to 3,181 square feet, River Lofts on levels 3 to 10, Sky Lofts on levels 61 to 63, Sky Villas, penthouses on levels 61 to 67 and a two-story Crown Residence at the top of the stack. Published starting prices begin at about $1.3M for a one-bedroom and $2.1M for a two-bedroom, with the Crown Residence listed at $39.5M. Sky Villas and penthouses are priced on request.",
          "Interiors are designed with open plans, floor-to-ceiling impact glass, terraces about 10 feet deep, travertine flooring, custom Italian cabinetry, natural stone counters and Gaggenau appliances. Views take in the Miami River, Biscayne Bay and the Downtown skyline, and they differ sharply between lower river-level homes and the upper floors.",
          "When comparing lines, ask to see the view study for your exact floor, the position of neighbouring towers that are approved or under construction, parking allocation and which finish options carry an upgrade cost.",
        ],
      },
      {
        id: "amenities",
        title: "Amenities and Faena services",
        paragraphs: [
          "Arrival is through The Cathedral, a lobby built around a commissioned mural. Faena Rose is planned as about 45,000 square feet of cultural and wellness space with an infinity pool, a 40-seat screening theater, a restaurant, cocktail bar, cigar lounge, private dining room, billiards room, creative lounge and content studios, plus an upper pool deck and terrace garden.",
          "At podium level, the Tierra Santa Healing House brings a hammam, a longevity clinic, botanical steam rooms, red light therapy, cold plunge and a beauty arcade. Active amenities include a padel court, golf simulator, outdoor workout terraces and a pilates studio. Faena's program of art installations, performances and resident events is part of the identity. Ask which services are covered by monthly assessments and which are billed per use.",
        ],
      },
      {
        id: "purchase",
        title: "Deposit schedule and purchase process",
        paragraphs: [
          "The published schedule is 40% before closing: 10% at contract execution, 10% 90 days after contract, 10% at groundbreaking and 10% at the 30th floor pour. The remaining 60% is due at closing, estimated around 2030. Confirm the schedule in the contract offered to you, since developers can revise terms between sales phases.",
          "The usual sequence is selecting a residence, reservation, review of the condominium documents, contract signature and deposits at each milestone. Florida generally gives buyers from a developer 15 days to cancel after signing and receiving the required documents. Use that period for attorney review, and plan early for how the 60% closing balance will be funded.",
        ],
      },
      {
        id: "location",
        title: "Location",
        paragraphs: [
          "The site is on the Miami River where Downtown meets Brickell. Brickell City Centre is across the river, about a 10 minute walk by bridge, and the Metromover and Downtown's restaurants and rail connections are nearby. The riverfront is an active working waterway undergoing heavy redevelopment, so expect construction around the neighbourhood for several years.",
          "Approximate off-peak driving times are 15 minutes to Miami International Airport, 15 to 20 minutes to South Beach, 10 minutes to the Design District and Wynwood area, and 15 minutes to Coconut Grove.",
        ],
      },
      {
        id: "comparison",
        title: "Who it may suit, and how it compares",
        paragraphs: [
          "Faena may suit a buyer who wants a design-led, social building with an arts program, a wide spread of home sizes and one of the lower published entry prices among the Brickell-area branded projects. It may be less suitable for someone who prefers a quiet, low-density building: 406 residences and a cultural club bring activity.",
          "Against 619 Brickell by Nobu, Faena offers a riverfront district and a larger range of small and very large homes, while 619 delivers all residences furnished on a direct bayfront site and centers the offer on Nobu dining and a longevity program. Against ATMA by Aman, Faena has published pricing and an earlier estimated delivery; ATMA is taller on the bay with a larger wellness program and terms still to be released.",
        ],
      },
    ],
    faq: [
      { question: "How much do Faena Residences Miami cost?", answer: "Published starting prices run from about $1.3M for a one-bedroom to $39.5M for the Crown Residence. Sky Villas and penthouses are priced on request. Request current availability, as prices change." },
      { question: "What is the deposit schedule?", answer: "10% at contract, 10% at 90 days, 10% at groundbreaking and 10% at the 30th floor pour, with 60% due at closing." },
      { question: "When is completion expected?", answer: "Around 2030. The binding date is the one in the purchase contract." },
      { question: "How many residences are there?", answer: "406 residences across two 68-story towers." },
      { question: "What is Faena Rose?", answer: "A sky bridge club of about 45,000 square feet linking the two towers on the upper floors, with a pool, screening theater, dining and social spaces." },
      { question: "What are the monthly fees?", answer: "The current estimate is about $1.80 per square foot. It is an estimate and the final budget is set by the condominium documents and association." },
      { question: "Is Faena Residences on the beach?", answer: "No. It is on the Miami River in the Downtown and Brickell area, unlike Faena House in Miami Beach." },
    ],
    related: [COMPARE_ARTICLE, DEPOSIT_ARTICLE, { href: "/619-brickell", label: "619 Brickell by Nobu" }, { href: "/atma", label: "ATMA Miami by Aman" }],
  },

  "619-brickell-nobu-residences": {
    metaTitle: "619 Brickell by Nobu: Pricing & Floor Plans",
    metaDescription:
      "619 Brickell by Nobu: 75-story Foster + Partners bayfront tower, 306 furnished residences from $2.2M, 40% deposit schedule, floor plans and 2030 estimate.",
    updated: "2026-11-30",
    quickFacts: [
      { label: "Address", value: "619 Brickell Ave, Miami, FL 33131" },
      { label: "Developers", value: "13th Floor Investments and Key International" },
      { label: "Design architect", value: "Foster + Partners (architect of record: Sieger Suarez)" },
      { label: "Interior design", value: "Studio Munge" },
      { label: "Floors", value: "75 stories" },
      { label: "Residence count", value: "306" },
      { label: "Estimated completion", value: "2030" },
      { label: "Published price range", value: "About $2.2M to $16.5M; penthouses on request" },
      { label: "Price per square foot", value: "$1,660 to $4,070 at launch" },
      { label: "Monthly fees", value: "To be set; confirm in the condominium documents" },
    ],
    sections: [
      {
        id: "overview",
        title: "The project",
        paragraphs: [
          "619 Brickell is Nobu Hospitality's first branded residential tower in Miami. Foster + Partners shaped the 75-story building as five twisting sections that turn each tier toward Biscayne Bay, on one of the corridor's few remaining walkable bayfront parcels. Sales launched on April 30, 2026.",
          "It is a separate product from the earlier Nobu hotel and residences in Miami Beach. The two points that set this building apart are the depth of the food and beverage program and a longevity concept with a stated $25 million budget.",
        ],
      },
      {
        id: "residences",
        title: "Residences, sizes and finishes",
        paragraphs: [
          "Homes run from one to five bedrooms, roughly 1,160 to 5,526 square feet, with Sky Villas and penthouses above. Published starting prices begin near $2.23M for a one-bedroom, $2.81M for a two-bedroom and $4.84M for a three-bedroom plus den. A 4,826 square foot Sky Villa was reported sold in June 2026 for $20.5M, about $4,247 per square foot, which is a single transaction and not a guide to every residence.",
          "All residences are delivered furnished and turnkey, with floor-to-ceiling glazing, wraparound terraces, custom kitchens with integrated appliances and spa-style bathrooms in stone and warm wood. Furnished delivery saves a post-closing fit-out but limits how much you can personalise, so review the furniture specification and what can be changed.",
          "Complete floor plans are available as a PDF after a short registration. Compare the stack and floor, not only the bedroom count, because the rotation of the tower changes what each line looks at.",
        ],
      },
      {
        id: "amenities",
        title: "Amenities and Nobu services",
        paragraphs: [
          "The program covers more than 90,000 square feet. It includes four pools (an 86-foot sunset pool, hot and cold plunges, a salt pool and a lap pool), a residents-only Nobu restaurant on level 11, a ground-floor Nobu with owners' private dining, a bayfront cafe and bar, and in-residence dining with private chef service.",
          "The longevity center lists cryotherapy, hyperbaric oxygen, IV peptide and ozone treatments with recovery suites, next to a Nobu spa with hammam and sauna. Medical-style services are normally provided by licensed operators and billed separately, so ask who runs them. Fitness, yoga, Pilates, padel, sports simulators, butler, house car, lifestyle manager and 24-hour concierge complete the list.",
        ],
      },
      {
        id: "purchase",
        title: "Deposit schedule and purchase process",
        paragraphs: [
          "The published structure is 40% during pre-construction: 10% at contract, 5% 90 days after contract, 15% at groundbreaking and 10% at top-off, with the 60% balance at closing. The milestone dates in the schedule are estimates, and later buyers may find earlier installments combined at signing.",
          "After choosing a residence you sign a reservation or contract, receive the condominium documents and pay the first deposit. Florida generally allows 15 days to cancel a developer contract after signing and receiving those documents. Ask about rental rules, assignment rights, closing costs and estimated assessments before that period ends.",
        ],
      },
      {
        id: "location",
        title: "Location",
        paragraphs: [
          "The address is on Brickell Avenue beside the bay. Brickell City Centre, Mary Brickell Village, the financial district offices and the Metromover are roughly 5 to 15 minutes on foot.",
          "Approximate off-peak driving times are 15 to 20 minutes to Miami International Airport, about 15 minutes to South Beach, 10 to 15 minutes to Coconut Grove and 15 minutes to the Design District. Rush-hour traffic on Brickell Avenue and the bridges can be slow.",
        ],
      },
      {
        id: "comparison",
        title: "Who it may suit, and how it compares",
        paragraphs: [
          "619 Brickell may suit a buyer who wants a turnkey second home or primary residence, will use hotel-level dining and wellness often and values a walkable bayfront address. It is less suited to someone who wants to design the interior from scratch or needs a larger home at a lower price per foot.",
          "Faena Residences Miami starts lower, offers a wider range of layouts including lofts, and leans toward art and social programming on the river. ATMA by Aman is planned as a 1,049-foot tower with a much larger wellness center and racquet club, with a later 2031 estimate and a deposit schedule that has not yet been released.",
        ],
      },
    ],
    faq: [
      { question: "What are 619 Brickell prices and floor plans?", answer: "Residences start around $2.23M for a one-bedroom and published plans reach $16.5M for a Sky Villa, with penthouses on request. Homes run one to five bedrooms and about 1,160 to 5,526 square feet." },
      { question: "What is the deposit structure?", answer: "40% across pre-construction (10% at contract, 5% at 90 days, 15% at groundbreaking, 10% at top-off) and the 60% balance at closing." },
      { question: "When is estimated completion?", answer: "2030, per the developer. The contract sets the binding date." },
      { question: "Are the residences furnished?", answer: "Yes. All 306 residences are delivered furnished and turnkey with Nobu Hospitality." },
      { question: "How is it different from the existing Nobu hotel residences in Miami?", answer: "It is a separate, new product: a Foster + Partners tower on Biscayne Bay in Brickell with its own longevity program and residents-only Nobu dining." },
      { question: "Who is the developer and architect?", answer: "13th Floor Investments and Key International are developing it. Foster + Partners is design architect, Sieger Suarez is architect of record and Studio Munge designed the interiors." },
    ],
    related: [COMPARE_ARTICLE, DEPOSIT_ARTICLE, { href: "/faena", label: "Faena Residences Miami" }, { href: "/atma", label: "ATMA Miami by Aman" }],
  },
};
