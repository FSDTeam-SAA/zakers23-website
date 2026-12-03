/**
 * Long-form copy for each neighborhood page: lifestyle, transport, housing, price context
 * and schools. Live price figures and the building list are generated from the catalog.
 *
 * School assignments are set by address and change; keep the verification note on the page.
 * Travel times are approximate off-peak estimates.
 */
export type NeighborhoodGuide = {
  sections: Array<{ title: string; paragraphs: string[] }>;
};

export const neighborhoodGuides: Record<string, NeighborhoodGuide> = {
  brickell: {
    sections: [
      { title: "Living in Brickell", paragraphs: [
        "Brickell is the most vertical, most walkable daily life Miami offers. Offices, apartments, restaurants and shops share the same blocks, so many residents handle the week on foot. Brickell City Centre and Mary Brickell Village are the two anchors for shopping and dining, and ground floors along Brickell Avenue and South Miami Avenue add cafes, fitness studios and services.",
        "Green space is smaller than the tower count suggests, but it is real. Simpson Park preserves a pocket of the native hardwood hammock that once lined the shore, Southside Park serves the western blocks, and The Underline is turning the land beneath the Metrorail into a linear park with paths and activity areas. Brickell Key, a small island reached by a short bridge, has a waterfront walking loop that many residents use for morning exercise.",
        "The trade-off is intensity. Construction is frequent, evenings can be lively near the main restaurant streets, and weekday traffic is heavy. A residence on a quieter side street or facing the bay can feel very different from one above a busy corner.",
      ] },
      { title: "Getting around", paragraphs: [
        "The free Metromover loops through Brickell and Downtown, and Brickell's Metrorail station connects to Coconut Grove, Coral Gables, the health district and Miami International Airport. Brightline intercity trains leave from MiamiCentral station in Downtown. By car, allow about 15 to 20 minutes to the airport, 15 minutes to South Beach and 10 to 15 minutes to Coconut Grove outside rush hour. Bridges over the Miami River open for boat traffic, which can add a delay.",
      ] },
      { title: "Homes and buildings", paragraphs: [
        "Brickell has the deepest new-development pipeline in the city. Buyers can choose among hospitality brands, design and automotive brands, furnished and rental-friendly buildings, and conventional condominiums. Layouts range from studios to full-floor penthouses. Rules on short-term rentals differ from building to building, so confirm them in the condominium documents before assuming a unit can be rented.",
        "When two buildings look similar on price, compare the things that last: the position of the site relative to the bay and to future towers, the number of residences per elevator, parking allocation, the amount of amenity space per home and the estimated monthly assessments.",
      ] },
      { title: "Price context", paragraphs: [
        "Entry pricing in the newest buildings starts below $1M for smaller homes and rises well past $10M for large bayfront and penthouse residences. Hospitality-branded projects commonly ask more per square foot than unbranded neighbours. Whether that premium is worth it depends on how much you will use the services that come with it.",
      ] },
      { title: "Schools", paragraphs: [
        "Southside Elementary Museums Magnet School is the best known public elementary school in the heart of Brickell. Families also look at Miami-Dade magnet programs elsewhere in the county and at private schools in nearby Coconut Grove. Attendance boundaries and magnet admission rules change, so check your exact address with Miami-Dade County Public Schools before you buy.",
      ] },
      { title: "What to check before buying here", paragraphs: [
        "Ask which neighbouring parcels are approved for new towers, since a water view today may not be protected. Review the building's flood and storm protections and insurance costs. For pre-construction, read the deposit schedule, the outside completion date and the assignment rules, and have a Florida real estate attorney review the contract during the cancellation period.",
      ] },
    ],
  },

  "downtown-miami": {
    sections: [
      { title: "Living in Downtown Miami", paragraphs: [
        "Downtown is Miami's civic and cultural center and one of its fastest-changing districts. The bayfront holds Bayfront Park and Maurice A. Ferré Park, home to the Pérez Art Museum Miami and the Phillip and Patricia Frost Museum of Science. The Adrienne Arsht Center for the performing arts and the Kaseya Center arena sit a short walk away, so concerts, theater and basketball can be part of an ordinary evening.",
        "Miami Worldcenter is adding shops, restaurants and public space across a large multi-block site, and Flagler Street and the surrounding historic blocks mix older commercial buildings with new towers. The experience is urban: some streets are busy and polished, others are still in transition, and construction is a constant for now. Visit at different times of day before choosing a block.",
        "Event nights bring crowds and road closures near the arena and the parks. Residents who value energy and access tend to see this as a benefit; those who want quiet may prefer a higher floor, a bay-facing line or a neighbouring district.",
      ] },
      { title: "Getting around", paragraphs: [
        "Downtown has the best transit in Miami. The free Metromover links the district with Brickell and the Omni area, Government Center connects to Metrorail, and MiamiCentral station offers Brightline trains to Fort Lauderdale, West Palm Beach and Orlando as well as commuter rail. By car, the airport is roughly 15 to 20 minutes away and South Beach about 15 minutes over the MacArthur Causeway, outside peak traffic.",
      ] },
      { title: "Homes and buildings", paragraphs: [
        "New supply here skews toward high-rise towers with large amenity floors. The pipeline includes hospitality-branded residences, furnished homes aimed at flexible use, and very tall buildings whose upper floors look across Biscayne Bay to Miami Beach. Waldorf Astoria Residences is planned as the first supertall in the state.",
        "Buildings marketed for short-term or flexible rental operate differently from full-time residential buildings, with more guest turnover and different management fees. Decide which of the two you want before comparing prices.",
      ] },
      { title: "Price context", paragraphs: [
        "Downtown offers some of the lower entry points among central Miami new construction, particularly for studios and one-bedroom homes in flexible-use buildings, alongside multi-million-dollar residences high in the branded towers. Price per square foot varies widely with floor, view and brand, so compare like with like.",
      ] },
      { title: "Schools", paragraphs: [
        "Downtown is home to magnet and specialised public options, including iPrep Academy and the New World School of the Arts, a program with competitive admission. Elementary assignments depend on the address. Confirm boundaries, magnet application windows and transportation with Miami-Dade County Public Schools.",
      ] },
      { title: "What to check before buying here", paragraphs: [
        "Look at the approved development around the site, parking arrangements, rental rules and the operator behind any hotel-style services. Ask how views from your line will change as nearby towers rise. For pre-construction, confirm the deposit milestones and the latest completion date allowed by the contract.",
      ] },
    ],
  },

  edgewater: {
    sections: [
      { title: "Living in Edgewater", paragraphs: [
        "Edgewater is a narrow bayfront strip between Biscayne Boulevard and the water, north of Downtown. It is mostly residential, with a calmer street life than Brickell and open water on one side. Margaret Pace Park is the neighbourhood's front yard, with lawns, courts and bay views, and many residents use the surrounding streets for running and dog walks.",
        "Shopping and dining are growing along Biscayne Boulevard, and the neighbourhood borrows a great deal from its neighbours: Wynwood's restaurants and galleries lie just west, the Design District is minutes north, and the Arsht Center is a short trip south. Walkability depends on the block, and some errands still call for a short drive.",
        "Because the district is long and thin, a large share of homes can reach a water view, but older low-rise parcels between the towers continue to be assembled for new projects. The skyline here is still being written.",
      ] },
      { title: "Getting around", paragraphs: [
        "The Omni Metromover loop reaches the southern end, and county buses and the city trolley run along the main corridors. The Venetian and Julia Tuttle causeways lead to Miami Beach. Outside peak hours, allow about 15 minutes to the airport, 15 minutes to Miami Beach and 10 minutes to Brickell or the Design District, with longer trips during rush hour.",
      ] },
      { title: "Homes and buildings", paragraphs: [
        "Edgewater's newest buildings are high-rise towers, many directly on the bay, with generous terraces and large amenity decks. The pipeline ranges from full-service branded residences to design-led towers and furnished buildings with flexible rental policies. Direct waterfront parcels and homes one block back are priced differently, so check exactly where the tower sits and what stands between it and the water.",
      ] },
      { title: "Price context", paragraphs: [
        "Edgewater has generally offered bay frontage below comparable Brickell pricing. Today the range runs from under $1M for smaller residences to well over $5M for the most exclusive bayfront projects. Newer branded buildings ask more per square foot than earlier towers in the area, and monthly assessments vary just as much as sale prices.",
      ] },
      { title: "Schools", paragraphs: [
        "Families in Edgewater often look at magnet and choice programs nearby, such as Design and Architecture Senior High in the Design District and iPrep Academy Downtown, in addition to the assigned neighbourhood schools and private options across the bay area. Always verify the assigned schools for your exact address with Miami-Dade County Public Schools.",
      ] },
      { title: "What to check before buying here", paragraphs: [
        "Confirm the seawall, flood protection and insurance plan for any bayfront building. Ask whether a baywalk or public access is planned along the water, which parcels next door are approved for development and how parking is allocated. For pre-construction, review the deposit schedule, escrow terms, completion deadline and assignment rights before signing.",
      ] },
    ],
  },

  "coconut-grove": {
    sections: [
      { title: "Living in Coconut Grove", paragraphs: [
        "Coconut Grove is Miami's leafiest and one of its oldest neighbourhoods, with a village center, a dense tree canopy and a long connection to sailing. CocoWalk and the streets around it hold restaurants, shops and markets. Peacock Park and the marinas at Dinner Key line the bay, and The Barnacle Historic State Park preserves an early pioneer home and a stretch of native hammock. Vizcaya Museum and Gardens is just north.",
        "Daily life is slower than in Brickell. Residents walk and bike to the village, weekends often involve the water, and the streets away from the center are quiet and residential. Zoning and tree protections limit what can be built, which is a large part of why new condominium projects here tend to be small and low to mid rise.",
        "That scarcity cuts both ways. Choice is limited at any given moment, and sought-after homes can be taken early in a sales program.",
      ] },
      { title: "Getting around", paragraphs: [
        "Coconut Grove and Douglas Road Metrorail stations connect the neighbourhood to Brickell, Downtown and the airport, and a local trolley serves the village. By car, allow about 10 to 15 minutes to Brickell or Coral Gables and about 15 to 20 minutes to the airport outside peak hours. Main Highway and South Bayshore Drive are scenic but narrow and can back up.",
      ] },
      { title: "Homes and buildings", paragraphs: [
        "The Grove mixes single-family homes, townhouses, established mid-rise bayfront condominiums and a new generation of boutique and branded residences. Projects range from buildings with fewer than twenty homes to larger wellness and hotel-branded developments. Private-island living is available at Grove Isle. Expect larger floor plans and fewer residences per building than in the urban core.",
      ] },
      { title: "Price context", paragraphs: [
        "New residences in the Grove typically start in the low seven figures and reach well into eight figures for large bayfront and branded homes. With limited supply, comparable sales can be few, so it helps to compare price per square foot, outdoor space, parking and monthly assessments across the handful of current options.",
      ] },
      { title: "Schools", paragraphs: [
        "Schools are a major reason buyers look here. Coconut Grove Elementary is the neighbourhood public elementary, and private schools in the area include Ransom Everglades School, Carrollton School of the Sacred Heart and St. Stephen's Episcopal Day School. Admission, waiting lists and public attendance boundaries vary, so contact the schools and Miami-Dade County Public Schools about your specific address.",
      ] },
      { title: "What to check before buying here", paragraphs: [
        "Ask about elevation and flood zone, especially for homes near the bay, and about the protection of mature trees on and around the site, which can affect views and construction timing. Review historic or neighbourhood restrictions, the developer's completion history and the deposit and assignment terms in the contract.",
      ] },
    ],
  },

  "miami-beach": {
    sections: [
      { title: "Living in Miami Beach", paragraphs: [
        "Miami Beach is a separate city on a barrier island, and its neighbourhoods feel distinct from one another. South Beach combines the Art Deco Historic District, Lincoln Road and a busy dining and nightlife scene. Mid-Beach is a calmer run of oceanfront hotels and residences, including the Faena District. North Beach has a more local, relaxed character with parks and a wide shoreline.",
        "The beach itself and the paved beachwalk shape daily routines: morning runs, cycling and swimming are close for many addresses. Museums, the Miami Beach Botanical Garden, golf courses and the convention center add to year-round activity. Season and major events such as Art Week bring large crowds, particularly in South Beach.",
        "Bay-side streets offer sunset views, marinas and quieter surroundings, while oceanfront addresses trade on direct sand access. The right choice depends on which of those you will use more.",
      ] },
      { title: "Getting around", paragraphs: [
        "The island connects to the mainland by the MacArthur, Venetian, Julia Tuttle and 79th Street causeways. A free city trolley covers much of Miami Beach. Outside peak hours, allow about 20 to 25 minutes to Miami International Airport and 15 to 25 minutes to Brickell, depending on where you start. Parking rules and season traffic are practical considerations.",
      ] },
      { title: "Homes and buildings", paragraphs: [
        "New development is limited by scarce oceanfront land, height rules and historic preservation. As a result many current projects are boutique buildings, restorations paired with new construction or high-service branded residences with small residence counts. There are also bayside and canal-front buildings that offer a different price point and quieter setting.",
      ] },
      { title: "Price context", paragraphs: [
        "The range is wide, from around $1M for some bayside and inland new construction to tens of millions for prime oceanfront and branded homes. Direct ocean frontage commands the highest price per square foot. Historic restorations can carry different maintenance profiles from new towers, so review budgets and reserve studies carefully.",
      ] },
      { title: "Schools", paragraphs: [
        "Public options on the island include North Beach Elementary, South Pointe Elementary, Nautilus Middle School and Miami Beach Senior High, with several private schools in the city and across the causeways. Assigned schools depend on the address and boundaries change, so verify them with Miami-Dade County Public Schools.",
      ] },
      { title: "What to check before buying here", paragraphs: [
        "Flood elevation, sea-wall condition, windstorm and flood insurance and the building's structural inspection and reserve funding matter on a barrier island. Check rental rules, which vary sharply by zoning district as well as by building. For pre-construction, confirm the deposit milestones, completion deadline and cancellation rights.",
      ] },
    ],
  },

  "south-of-fifth": {
    sections: [
      { title: "Living in South of Fifth", paragraphs: [
        "South of Fifth, often shortened to SoFi, covers the blocks below 5th Street at the southern tip of Miami Beach. It is bounded by the ocean, the bay and Government Cut, which gives it water on three sides and a self-contained feel. South Pointe Park and its pier are the centerpiece, with lawns, walking paths and a close view of ships entering the port.",
        "The neighbourhood is compact and walkable. Well known restaurants, cafes and small shops are a few minutes apart, the Miami Beach Marina handles boating on the bay side, and the beach is never far. Although it sits beside South Beach, evenings here are noticeably calmer than on the nightlife streets farther north.",
        "Limited parking, season visitors headed to the park and restaurants, and a single set of access roads are the usual trade-offs for living at the end of the island.",
      ] },
      { title: "Getting around", paragraphs: [
        "Most daily errands can be done on foot or by bicycle, and the free city trolley links the area with the rest of South Beach. The MacArthur Causeway entrance is close, putting Downtown about 10 to 15 minutes away and the airport about 20 minutes away outside peak traffic.",
      ] },
      { title: "Homes and buildings", paragraphs: [
        "The area is largely built out. Its housing is a mix of well known oceanfront and bayfront towers, boutique condominium buildings and restored low-rise properties. With few development sites left, most opportunities are resales, including private transactions that never reach public listing sites. New projects appear rarely, usually on a redevelopment parcel.",
        "In a resale market, the building matters as much as the unit. Two homes a few streets apart can differ greatly in reserves, assessments, rental rules and recent or upcoming repair work.",
      ] },
      { title: "Price context", paragraphs: [
        "South of Fifth is one of the highest-priced condominium areas in South Florida, particularly for large homes with direct water views in full-service towers. Boutique and inland buildings offer lower entry points. Because each building trades on its own terms, rely on recent closed sales in that building more than on neighbourhood averages.",
      ] },
      { title: "Schools", paragraphs: [
        "South Pointe Elementary School is located in the neighbourhood. Middle and high school students typically attend schools elsewhere in Miami Beach, such as Nautilus Middle School and Miami Beach Senior High, or private and magnet programs. Confirm assignments for your address with Miami-Dade County Public Schools.",
      ] },
      { title: "What to check before buying here", paragraphs: [
        "Request the association budget, reserve study, structural inspection reports, any special assessments and meeting minutes. Review the flood zone and insurance, parking rights and rental restrictions. If you want to hear about homes before they are publicly listed, register your size, view and budget requirements.",
      ] },
    ],
  },

  "sunny-isles-beach": {
    sections: [
      { title: "Living in Sunny Isles Beach", paragraphs: [
        "Sunny Isles Beach is a small oceanfront city between Bal Harbour and Golden Beach, known for a long line of tall residential towers along Collins Avenue. Life centers on the beach. Newport Fishing Pier, oceanfront parks such as Samson Oceanfront Park and bay-side green spaces such as Heritage Park give residents places to walk and gather.",
        "The city has its own municipal services and community programs. Everyday shopping and dining are available along Collins Avenue, and Aventura Mall is a short drive inland. Many owners use their homes seasonally, so some buildings are noticeably quieter in summer.",
        "Collins Avenue is the main road through town and carries both local and through traffic. Homes facing the ocean and those facing west toward the Intracoastal offer very different light and views, including sunsets over the water on the bay side.",
      ] },
      { title: "Getting around", paragraphs: [
        "The location sits between two major airports: allow about 30 to 35 minutes to either Miami International or Fort Lauderdale-Hollywood International outside peak hours. Bal Harbour is about 10 minutes south and Aventura about 10 minutes west. A car is useful for most trips beyond the immediate blocks.",
      ] },
      { title: "Homes and buildings", paragraphs: [
        "The city holds one of the densest groups of branded residential towers anywhere, including design, automotive and hotel brands. New projects tend to offer large floor plans, private elevator arrivals, deep terraces and extensive amenity floors. Established towers provide a wide resale market for comparison.",
        "Brand value differs from building to building. Ask what the brand actually operates, how long the agreement lasts, what it costs each month and what happens to the name and services if the agreement ends.",
      ] },
      { title: "Price context", paragraphs: [
        "New flagship residences generally start around $5M and rise sharply for high floors and penthouses. The resale market in older towers offers substantially lower entry points. Compare monthly assessments carefully, since amenity-rich buildings with small residence counts can carry high ongoing costs.",
      ] },
      { title: "Schools", paragraphs: [
        "Norman S. Edelcup Sunny Isles Beach K-8 is the public school serving the city's younger students. Older students attend assigned county high schools, magnet programs or private schools in Aventura and nearby communities. Check boundaries and admission rules with Miami-Dade County Public Schools.",
      ] },
      { title: "What to check before buying here", paragraphs: [
        "Verify flood and windstorm insurance, structural inspection status and reserve funding for any oceanfront building. For new construction, review the deposit schedule, completion deadline, assignment rights and brand fees. If you plan to rent, read the association's minimum lease terms before you commit.",
      ] },
    ],
  },

  surfside: {
    sections: [
      { title: "Living in Surfside", paragraphs: [
        "Surfside is a small town on the barrier island between Miami Beach and Bal Harbour, with a low-key, walkable character. Harding Avenue is its main street, lined with cafes, restaurants, bakeries and neighbourhood services, and the beach with its walking path is a few blocks at most from many homes.",
        "The town runs its own community center with a pool and programs, and residential blocks west of Collins Avenue are mostly single-family homes. The Surf Club, a historic oceanfront property now operated with Four Seasons, adds a well known hospitality address within town limits. Bal Harbour Shops is a short walk or drive north.",
        "Height limits and a compact footprint keep Surfside intimate. Buyers who want a neighbourhood scale with direct beach access often prefer it to the larger tower districts on either side.",
      ] },
      { title: "Getting around", paragraphs: [
        "Daily errands in the town center are easy on foot or by bicycle, and a local shuttle supplements county buses. Collins and Harding avenues connect north and south. Outside peak hours, allow about 25 to 30 minutes to Miami International Airport, 20 minutes to South Beach and about 25 minutes to Brickell.",
      ] },
      { title: "Homes and buildings", paragraphs: [
        "New development is very limited and mostly boutique: small oceanfront collections, low-rise buildings with few residences and homes connected to hospitality services. Residence counts are often in the dozens or fewer, so availability can disappear quickly and resales may be the main route into a particular building.",
        "Older low-rise condominiums also trade in town. They can offer lower entry prices, but their structural condition, reserves and planned repairs need close review.",
      ] },
      { title: "Price context", paragraphs: [
        "New residences span from the low seven figures in smaller inland buildings to well above $8M for oceanfront homes with full services. With so few comparable sales, weigh frontage, ceiling heights, outdoor space, services and monthly assessments, not only the headline price per square foot.",
      ] },
      { title: "Schools", paragraphs: [
        "Public school students from Surfside are commonly served by Ruth K. Broad Bay Harbor K-8 Center in neighbouring Bay Harbor Islands and by county high schools, with private options in the surrounding communities. Verify the assigned schools for your address with Miami-Dade County Public Schools.",
      ] },
      { title: "What to check before buying here", paragraphs: [
        "Florida strengthened condominium inspection and reserve requirements after the 2021 building collapse in Surfside. Ask for the milestone inspection, the structural reserve study, any special assessments and recent minutes for an existing building. For pre-construction, review engineering information, the deposit schedule, completion deadline and cancellation rights with your attorney.",
      ] },
    ],
  },

  "bal-harbour": {
    sections: [
      { title: "Living in Bal Harbour", paragraphs: [
        "Bal Harbour is a very small village at the northern end of the Surfside stretch of the barrier island, known for oceanfront residences, resort hotels and Bal Harbour Shops, an open-air center with international fashion houses and restaurants. The village is carefully maintained and quiet compared with South Beach or Sunny Isles Beach.",
        "A beachfront path and the jetty at the Haulover inlet give residents a pleasant walking route, and Haulover Park, with its marina and open green space, lies just north across the bridge. Because the village is compact, the shops, beach and waterfront are close together.",
        "Supply is limited and many owners hold for long periods or use their homes seasonally. Services, privacy and security tend to matter more to buyers here than nightlife or transit.",
      ] },
      { title: "Getting around", paragraphs: [
        "Collins Avenue is the main north and south route, and Kane Concourse and the Broad Causeway lead to the mainland. Outside peak hours, allow about 25 to 30 minutes to Miami International Airport, around 35 minutes to Fort Lauderdale-Hollywood International and 20 to 25 minutes to South Beach. Most residents rely on a car or driver beyond the village itself.",
      ] },
      { title: "Homes and buildings", paragraphs: [
        "The housing stock is mainly oceanfront and Intracoastal condominium towers, several with hotel-style services, along with a gated single-family enclave. New development is rare. When a new project does launch, it usually offers large residences, few homes per floor, private elevator entry and managed services.",
        "Established buildings give buyers an alternative with immediate occupancy. Compare renovation condition, beach services, parking, assessments and the building's capital plans.",
      ] },
      { title: "Price context", paragraphs: [
        "Bal Harbour sits at the top of the Miami-Dade market. The newest oceanfront residences start above $8M, while older buildings offer a broader range. Beach services, staffing levels and reserve funding make a meaningful difference to monthly carrying costs, so include them in any comparison.",
      ] },
      { title: "Schools", paragraphs: [
        "Public school students from the village are generally served by Ruth K. Broad Bay Harbor K-8 Center in nearby Bay Harbor Islands, followed by a county high school or a magnet program. Several private schools are within driving distance. Confirm current assignments with Miami-Dade County Public Schools.",
      ] },
      { title: "What to check before buying here", paragraphs: [
        "For an existing tower, review the milestone inspection, reserve study, insurance policies and any approved special assessment. Confirm beach and club access rights, guest and pet policies and minimum rental periods. For pre-construction, have an attorney examine the deposit and escrow terms, the outside completion date, assignment restrictions and the management agreement for the services you are paying for.",
      ] },
    ],
  },

  "design-district": {
    sections: [
      { title: "Living in the Design District", paragraphs: [
        "The Miami Design District is a compact, pedestrian-friendly neighbourhood known for fashion flagships, furniture and design showrooms, public art, architecture and restaurants. The Institute of Contemporary Art, Miami offers free admission and a regular exhibition program, and plazas and courtyards host events through the year.",
        "It has long been a place people visit to shop and dine; residential life is newer. Living here means galleries and restaurants within a few minutes on foot, with grocery and everyday errands often a short drive away or in neighbouring Midtown. Evenings and weekends bring visitors, especially around Art Week.",
        "The surrounding blocks include older residential streets and active development sites, so the feel changes quickly from one street to the next.",
      ] },
      { title: "Getting around", paragraphs: [
        "The district sits near Interstate 195 and the Julia Tuttle Causeway, which makes Miami Beach quick to reach. A city trolley connects it with surrounding neighbourhoods. Outside peak hours, allow about 15 minutes to Miami International Airport, 15 minutes to Mid-Beach and 10 to 15 minutes to Downtown and Brickell.",
      ] },
      { title: "Homes and buildings", paragraphs: [
        "The new residential pipeline is led by branded projects tied to chefs and hospitality groups, offering furnished or highly finished homes, rooftop amenities and services. Several are designed for flexible use, including rentals, while others are positioned as full-time residences. Read each building's rules, because that choice affects the atmosphere, financing options and operating costs.",
        "Mid-rise and high-rise projects differ in views. From upper floors, buyers may see the bay and the Downtown skyline; lower floors look across the district's streets and rooftops.",
      ] },
      { title: "Price context", paragraphs: [
        "Starting prices in current projects run from around $1M for smaller furnished homes to several million dollars for larger residences. There is limited history of luxury condominium resales within the district itself, so comparisons with Edgewater, Midtown and Wynwood are useful when judging value.",
      ] },
      { title: "Schools", paragraphs: [
        "Design and Architecture Senior High, a well regarded public magnet school with admission by application, is located in the district. Elementary and middle school assignments depend on the address, and private schools are reachable by car. Verify boundaries and magnet requirements with Miami-Dade County Public Schools.",
      ] },
      { title: "What to check before buying here", paragraphs: [
        "Confirm whether short-term rentals are permitted and who may operate them, what the brand or operator is contracted to provide, how parking works for owners and guests and what is planned on adjacent parcels. For pre-construction, check the developer's track record, the deposit schedule, the completion deadline and your right to assign the contract.",
      ] },
    ],
  },

  wynwood: {
    sections: [
      { title: "Living in Wynwood", paragraphs: [
        "Wynwood changed from a warehouse district into the center of Miami's street art scene, and it keeps that creative, industrial look. Wynwood Walls, galleries, independent shops, breweries, coffee roasters and a deep restaurant list are packed into a walkable grid, with murals on many exterior walls.",
        "It is one of the city's liveliest areas, particularly on weekends and during Art Week. Residents gain immediate access to food and culture, and should expect visitors, music and later nights on the busiest blocks. Parks are limited, though bayfront green space in neighbouring Edgewater is a short trip east.",
        "Residential construction has added many new apartments and condominiums in recent years, and the neighbourhood continues to evolve. Walk the specific block at night before deciding how close to the action you want to be.",
      ] },
      { title: "Getting around", paragraphs: [
        "Wynwood lies just north of Downtown, near Interstates 95 and 195. A city trolley and county buses serve the area, and scooters and bicycles are common for short trips. Outside peak hours, allow about 15 minutes to the airport, 15 to 20 minutes to Miami Beach and about 10 minutes to Downtown.",
      ] },
      { title: "Homes and buildings", paragraphs: [
        "Condominium options are mostly mid-rise buildings with compact, efficient layouts, many sold furnished and designed to allow short-term rentals. Rooftop pools, coworking space and hotel-style management are typical. These buildings suit owners who travel or want flexible use more than those looking for large family-sized homes.",
        "If rental income is part of the plan, ask for the building's rules, management fees, furnishing costs and the local licensing and tax requirements. Projected returns in sales materials are not guarantees.",
      ] },
      { title: "Price context", paragraphs: [
        "Wynwood has some of the lowest entry prices for new construction in central Miami, with smaller furnished residences starting well under $1M. A low purchase price can come with higher management and operating fees, and many similar units may compete for the same renters, so model costs conservatively.",
      ] },
      { title: "Schools", paragraphs: [
        "José de Diego Middle School serves the area, with elementary and high school assignments depending on the address. Nearby magnet choices include Design and Architecture Senior High and Downtown programs. Check current boundaries and application deadlines with Miami-Dade County Public Schools.",
      ] },
      { title: "What to check before buying here", paragraphs: [
        "Review sound insulation, security, loading and parking arrangements, the commercial uses on the ground floor and the neighbouring parcels. Ask a lender early about financing, since some condo-hotel style buildings have fewer loan options. For pre-construction, confirm deposits, escrow handling, the completion deadline and assignment rights.",
      ] },
    ],
  },

  "north-bay-village": {
    sections: [
      { title: "Living in North Bay Village", paragraphs: [
        "North Bay Village is a small city on islands in Biscayne Bay, set along the 79th Street Causeway between the mainland and Miami Beach. North Bay Island is mainly single-family homes, while Harbor Island and Treasure Island hold condominiums, apartments, restaurants and neighbourhood services. Water is visible from a great many addresses.",
        "Boating, paddleboarding and waterfront dining are part of daily life, and a baywalk is being extended in pieces as properties redevelop. The commercial center is modest, so residents often shop or dine in Miami Beach or along the mainland's Upper East Side.",
        "The city is in the middle of a redevelopment cycle, with new towers proposed and under construction beside older low-rise buildings. That brings new amenities over time and construction activity in the meantime.",
      ] },
      { title: "Getting around", paragraphs: [
        "The causeway is the single road corridor, giving direct access east to the beach and west to the mainland. Drawbridge openings and peak-hour traffic can slow trips. Outside rush hour, allow about 20 minutes to Miami International Airport, 10 minutes to North Beach and 20 minutes to Downtown or Brickell.",
      ] },
      { title: "Homes and buildings", paragraphs: [
        "New projects include design and automotive branded residences as well as wellness-oriented condominiums, generally with large terraces, marinas or boat access and extensive amenities. Older condominiums offer a lower entry point with the usual need to review building condition and reserves.",
        "Orientation matters on an island. Views may face the open bay, the Miami skyline, Miami Beach or a neighbouring building, and the difference is reflected in price.",
      ] },
      { title: "Price context", paragraphs: [
        "Current new development starts around $1M and climbs into the multiple millions for the most exclusive branded residences. Waterfront living here has generally cost less than comparable oceanfront product in Miami Beach, though each building should be judged on its own frontage, services and fees.",
      ] },
      { title: "Schools", paragraphs: [
        "Treasure Island Elementary School is located in the city. Middle and high school assignments, magnet programs and private schools are found in Miami Beach and on the mainland. Verify the current assignment for your address with Miami-Dade County Public Schools.",
      ] },
      { title: "What to check before buying here", paragraphs: [
        "Ask about elevation, seawalls, drainage, flood insurance and the building's storm plan. If a dock or marina slip is advertised, confirm whether it is deeded, leased or subject to availability, and check vessel size limits and bridge clearances. For pre-construction, review deposits, completion deadlines and assignment terms.",
      ] },
    ],
  },

  "fisher-island": {
    sections: [
      { title: "Living on Fisher Island", paragraphs: [
        "Fisher Island is a private island off the southern tip of Miami Beach, reached only by ferry, boat or helicopter. There is no bridge. That single fact defines life here: arrivals are controlled, traffic is minimal and many residents move around by golf cart.",
        "The island's club facilities include golf, tennis and other racquet sports, a beach, marinas, a spa and fitness facilities and several dining venues. Access to club amenities is governed by membership rules that are separate from owning property, so initiation fees, dues and eligibility should be confirmed in writing.",
        "The setting is quiet and self-contained, with essential services on the island and the wider city a ferry ride away. Buyers who value privacy usually accept the extra planning that the crossing requires.",
      ] },
      { title: "Getting around", paragraphs: [
        "The vehicle ferry runs from Terminal Island, off the MacArthur Causeway, and the crossing takes only a few minutes plus any wait. From the mainland landing, South of Fifth and Downtown are about 5 to 15 minutes away and Miami International Airport about 20 minutes outside peak hours. Guests and contractors need to be cleared in advance.",
      ] },
      { title: "Homes and buildings", paragraphs: [
        "Residences are mostly low and mid-rise condominiums in a Mediterranean style alongside newer contemporary buildings, with some villas and estate homes. Very little developable land remains, so new projects are rare and offer exceptionally large floor plans with services to match.",
        "Resale homes vary widely in age and renovation level. Compare not only size and view but also building condition, parking and storage, and the cost of any planned work.",
      ] },
      { title: "Price context", paragraphs: [
        "Fisher Island is among the most expensive places to own in South Florida. New estate residences start from about $15M, while resales cover a broader range. Carrying costs include condominium assessments, island association charges, club dues and ferry-related fees, which together can be substantial.",
      ] },
      { title: "Schools", paragraphs: [
        "Fisher Island Day School is a private school on the island serving younger children. Other students travel by ferry to private schools or to assigned and magnet public schools on the mainland and in Miami Beach. Confirm enrollment requirements with the school and public assignments with Miami-Dade County Public Schools.",
      ] },
      { title: "What to check before buying here", paragraphs: [
        "Request a full schedule of recurring charges and transfer fees, club membership terms, ferry rules, guest policies and rental restrictions. Review flood protections, insurance and structural reports. Contractors and deliveries depend on the ferry, so allow extra time for any renovation.",
      ] },
    ],
  },

  "north-miami": {
    sections: [
      { title: "Living in North Miami", paragraphs: [
        "North Miami is a city of its own, north of Miami and inland from Sunny Isles Beach and Bal Harbour. It offers a more residential, everyday rhythm than the central towers: neighbourhood restaurants, local shopping corridors, canals and bayfront pockets. The Museum of Contemporary Art North Miami is its best known cultural institution.",
        "Outdoor life is a draw. Oleta River State Park, with kayaking, paddling and mountain bike trails, is close by, and Florida International University has its Biscayne Bay Campus on the water. Boating is practical from many canal and bay addresses.",
        "The city is varied, with single-family areas, older apartment buildings and newer developments. Conditions differ considerably by street, so spend time in the immediate surroundings of any property you consider.",
      ] },
      { title: "Getting around", paragraphs: [
        "Biscayne Boulevard and Interstate 95 are the main routes. Outside peak hours, allow about 20 to 25 minutes to Miami International Airport, 25 to 30 minutes to Fort Lauderdale-Hollywood International, 15 minutes to the beaches and 15 to 20 minutes to the Design District. A car is needed for most errands.",
      ] },
      { title: "Homes and buildings", paragraphs: [
        "New condominium development is concentrated near the bay and Biscayne Boulevard, offering larger layouts, water access in some locations and wellness or sports-focused amenities at lower prices than many coastal districts. The pipeline is smaller than in Brickell or Edgewater, so there are fewer directly comparable new buildings.",
      ] },
      { title: "Price context", paragraphs: [
        "New construction here has generally started in the low seven figures, with a lower cost per square foot than trophy coastal addresses. Buyers sometimes weigh that against the longer drive to central Miami. Future appreciation depends on many factors and should not be assumed.",
      ] },
      { title: "Schools", paragraphs: [
        "Public high schools in the area include North Miami Senior High and Alonzo and Tracy Mourning Senior High, with elementary and middle schools assigned by address and various charter, magnet and private options nearby. Use the Miami-Dade County Public Schools locator to confirm assignments before relying on them.",
      ] },
      { title: "What to check before buying here", paragraphs: [
        "Note that North Miami, North Miami Beach and unincorporated areas have different governments and rules, so confirm which one the address falls in. Review the flood zone and insurance, dock rights and bridge clearances for boating, and, for pre-construction, the deposit schedule, completion date and assignment terms.",
      ] },
    ],
  },
};
