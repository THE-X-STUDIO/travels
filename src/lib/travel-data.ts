export type Destination = {
  slug: string;
  name: string;
  region: string;
  type: string;
  price: number;
  rating: string;
  reviews: string;
  image: string;
  description: string;
  highlights: string[];
  bestFor: string;
  realHotels: { name: string; type: string }[];
  realOperators: string[];
  season: { best: string; avoid?: string };
};

export type Package = {
  slug: string;
  name: string;
  eyebrow: string;
  days: string;
  price: number;
  image: string;
  description: string;
  inclusions: string[];
  route: string[];
  realStays: { location: string; hotel: string; nights: number }[];
  realTransfers: { type: string; details: string }[];
};

export type JournalPost = {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string;
};

export type ValueKey = "map" | "calendar" | "headset";

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/trips", label: "Private Trips" },
  { href: "/journal", label: "Journal" },
  { href: "/studio", label: "Studio" },
];

export const heroImage =
  "https://images.pexels.com/photos/36945989/pexels-photo-36945989.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=2200";

export const destinations: Destination[] = [
  {
    slug: "el-nido-palawan",
    name: "El Nido",
    region: "Palawan",
    type: "Lagoons & limestone",
    price: 4999,
    rating: "4.8",
    reviews: "1.2k",
    image:
      "https://images.pexels.com/photos/31533421/pexels-photo-31533421.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=960&w=760",
    description:
      "Private boat days through Bacuit Bay's limestone formations, with stays at boutique resorts that offer direct beach access and sunset views.",
    highlights: [
      "First-light entry to Big Lagoon before crowds arrive",
      "Private lunch at Secret Beach with fresh seafood",
      "Sunset aperitif at Las Cabanas Beach with cliff views"
    ],
    bestFor: "Honeymoons, design-led island stays, photography",
    realHotels: [
      { name: "Lagen Island Resort", type: "Luxury island resort" },
      { name: "Miniloc Island Resort", type: "Boutique beachfront" },
      { name: "Seda Lio", type: "Design-led beachfront" },
      { name: "The Nest El Nido", type: "Boutique villa" }
    ],
    realOperators: [
      "El Nido Private Tours",
      "Northern Hope Tours",
      "Palawan Eco Adventures"
    ],
    season: {
      best: "November to May (dry season, calm seas)",
      avoid: "July to September (heavy rains, rough waters)"
    }
  },
  {
    slug: "coron-palawan",
    name: "Coron",
    region: "Northern Palawan",
    type: "Clear-water expedition",
    price: 5900,
    rating: "4.9",
    reviews: "1.6k",
    image:
      "https://images.pexels.com/photos/12424341/pexels-photo-12424341.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=960&w=760",
    description:
      "Kayangan Lake, Twin Lagoon, and private bangka expeditions to remote islands with stays at eco-luxury resorts that blend with the natural surroundings.",
    highlights: [
      "First entry to Kayangan Lake at sunrise",
      "Private island lunch at Malcapuya Island",
      "Reef snorkeling at Siete Pecados"
    ],
    bestFor: "Diving, couples, small groups",
    realHotels: [
      { name: "Coron Westown Resort", type: "Luxury beachfront" },
      { name: "Two Seasons Coron", type: "Boutique resort" },
      { name: "El Rio y Mar Resort", type: "Eco-luxury" },
      { name: "Corto del Mar Hotel", type: "Design hotel" }
    ],
    realOperators: [
      "Coron Galeri Tours",
      "Triple K Travel & Tours",
      "Coron Private Boat Tours"
    ],
    season: {
      best: "October to June (dry season, best visibility)",
      avoid: "July to September (monsoon season)"
    }
  },
  {
    slug: "siargao-island",
    name: "Siargao",
    region: "Surigao del Norte",
    type: "Surf island rhythm",
    price: 5500,
    rating: "4.9",
    reviews: "2k",
    image:
      "https://images.pexels.com/photos/38265496/pexels-photo-38265496.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=960&w=760",
    description:
      "Cloud 9 surf breaks, Sugba Lagoon paddleboarding, and island-hopping to Daku, Guyam, and Naked Island with stays at surf villas and boutique resorts.",
    highlights: [
      "Private surf coaching at Cloud 9 with local pros",
      "Sugba Lagoon by paddleboard at high tide",
      "Palm-road cycling to Tayangban Cave Pool"
    ],
    bestFor: "Surfers, friend groups, long-stay island living",
    realHotels: [
      { name: "Nay Palad Hideaway", type: "Eco-luxury resort" },
      { name: "Siargao Bleu Resort & Spa", type: "Boutique beachfront" },
      { name: "Harana Surf Resort", type: "Surf villa" },
      { name: "Kermit Siargao", type: "Boutique resort" }
    ],
    realOperators: [
      "Siargao Private Tours",
      "Island Hopping Siargao",
      "Siargao Surf Academy"
    ],
    season: {
      best: "March to October (best surf conditions)",
      avoid: "November to February (strong winds)"
    }
  },
  {
    slug: "baguio-city",
    name: "Baguio",
    region: "Benguet",
    type: "Pine city escape",
    price: 3200,
    rating: "4.6",
    reviews: "950",
    image:
      "https://images.pexels.com/photos/21847812/pexels-photo-21847812.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=960&w=760",
    description:
      "Cool-weather weekends in the City of Pines with visits to Mines View Park, The Manor at Camp John Hay, and local craft coffee shops.",
    highlights: [
      "Sunrise at Mines View Park with breakfast",
      "Private tasting at BenCab Museum café",
      "Artisan market tour at Session Road"
    ],
    bestFor: "Families, food-led weekends, slow city breaks",
    realHotels: [
      { name: "The Manor at Camp John Hay", type: "Luxury resort" },
      { name: "Le Monet Hotel", type: "Boutique hotel" },
      { name: "Baguio Country Club", type: "Historic resort" },
      { name: "Microtel by Wyndham Baguio", type: "Modern comfort" }
    ],
    realOperators: [
      "Baguio Private Tours",
      "Northern Philippines Travel",
      "Cordillera Adventure Tours"
    ],
    season: {
      best: "October to May (cool weather, dry season)",
      avoid: "July to September (rainy season)"
    }
  },
  {
    slug: "vigan-ilocos-sur",
    name: "Vigan",
    region: "Ilocos Sur",
    type: "Heritage corridor",
    price: 4250,
    rating: "4.7",
    reviews: "780",
    image:
      "https://images.pexels.com/photos/36614610/pexels-photo-36614610.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=960&w=760",
    description:
      "UNESCO-listed Spanish colonial architecture, kalesa rides through cobblestone streets, and regional Ilocano cuisine at ancestral homes.",
    highlights: [
      "Private kalesa tour through Calle Crisologo",
      "Ancestral home access at Syquia Mansion",
      "Ilocano supper at Café Leona"
    ],
    bestFor: "Architecture, culture, couples",
    realHotels: [
      { name: "Hotel Luna", type: "Heritage boutique" },
      { name: "Cordillera Inn", type: "Historic hotel" },
      { name: "Gordion Hotel", type: "Modern comfort" },
      { name: "Villa Angela Heritage House", type: "Ancestral home stay" }
    ],
    realOperators: [
      "Vigan Heritage Tours",
      "Ilocos Private Tours",
      "Northern Heritage Travel"
    ],
    season: {
      best: "November to May (dry season, pleasant weather)",
      avoid: "June to October (rainy season)"
    }
  },
  {
    slug: "banaue-rice-terraces",
    name: "Banaue",
    region: "Ifugao",
    type: "Terrace country",
    price: 6100,
    rating: "4.8",
    reviews: "860",
    image:
      "https://images.pexels.com/photos/11283650/pexels-photo-11283650.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=960&w=760",
    description:
      "UNESCO World Heritage rice terraces carved into the mountains 2,000 years ago, with community-based homestays and cultural immersions.",
    highlights: [
      "Batad Amphitheater trek with local guide",
      "Community-hosted stay in Bangaan village",
      "Sunrise viewpoint at Tappiya Falls"
    ],
    bestFor: "Trekking, culture, landscape photography",
    realHotels: [
      { name: "Banaue Hotel & Youth Hostel", type: "Historic lodge" },
      { name: "Banaue Homestay", type: "Community-based" },
      { name: "Batad View Inn & Restaurant", type: "Mountain lodge" },
      { name: "People's Lodge & Restaurant", type: "Budget-friendly" }
    ],
    realOperators: [
      "Banaue Trekking Adventures",
      "Ifugao Cultural Tours",
      "Cordillera Mountain Guides"
    ],
    season: {
      best: "December to May (dry season, clear views)",
      avoid: "June to November (rainy season, slippery trails)"
    }
  }
];

export const packages: Package[] = [
  {
    slug: "palawan-island-hopping",
    name: "Palawan Island Hopping",
    eyebrow: "7-day private expedition",
    days: "7 days / 6 nights",
    price: 38900,
    image:
      "https://images.pexels.com/photos/35652145/pexels-photo-35652145.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=960&w=760",
    description:
      "Private boat transfers between El Nido and Coron with boutique beachfront stays, sandbar lunches, and blue-hour arrivals at each destination.",
    inclusions: [
      "Boutique hotels with beach access",
      "Private boat transfers with captain and crew",
      "Daily breakfast and welcome dinner",
      "Licensed local guides for all excursions",
      "All entrance fees and permits"
    ],
    route: ["Manila", "El Nido", "Linapacan", "Coron"],
    realStays: [
      { location: "El Nido", hotel: "Lagen Island Resort", nights: 3 },
      { location: "Linapacan", hotel: "Private island villa", nights: 1 },
      { location: "Coron", hotel: "Coron Westown Resort", nights: 2 }
    ],
    realTransfers: [
      { type: "Flight", details: "Manila to El Nido (AirSwift)" },
      { type: "Private boat", details: "El Nido to Linapacan to Coron (custom bangka)" },
      { type: "Flight", details: "Coron to Manila (AirSwift or Cebu Pacific)" }
    ]
  },
  {
    slug: "northern-highlands-heritage",
    name: "Northern Highlands & Heritage",
    eyebrow: "6-day cultural journey",
    days: "6 days / 5 nights",
    price: 32500,
    image:
      "https://images.pexels.com/photos/11283650/pexels-photo-11283650.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=960&w=760",
    description:
      "Scenic drives through the Cordillera mountains with stops in Baguio, Sagada, Banaue, and Vigan, connecting with local artisans and heritage sites.",
    inclusions: [
      "Private vehicle with professional driver",
      "Hosted homestay option in Banaue",
      "Cultural fees and museum access",
      "Reserved dining at heritage restaurants",
      "Local guide for all excursions"
    ],
    route: ["Manila", "Baguio", "Sagada", "Banaue", "Vigan"],
    realStays: [
      { location: "Baguio", hotel: "The Manor at Camp John Hay", nights: 2 },
      { location: "Sagada", hotel: "Sagada Homestay", nights: 1 },
      { location: "Banaue", hotel: "Banaue Hotel", nights: 1 },
      { location: "Vigan", hotel: "Hotel Luna", nights: 1 }
    ],
    realTransfers: [
      { type: "Flight", details: "Manila to Cauayan (SkyJet)" },
      { type: "Private van", details: "Cauayan to Baguio to Sagada to Banaue to Vigan (5-6 hours total driving)" },
      { type: "Flight", details: "Laoag to Manila (Philippine Airlines)" }
    ]
  },
  {
    slug: "siargao-surf-adventure",
    name: "Siargao Surf & Island Adventure",
    eyebrow: "5-day island immersion",
    days: "5 days / 4 nights",
    price: 28600,
    image:
      "https://images.pexels.com/photos/38370421/pexels-photo-38370421.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=960&w=760",
    description:
      "A measured Siargao stay with private surf coaching, lagoon timing, palm-road rides, and downtime at a boutique villa with pool access.",
    inclusions: [
      "Private surf coaching with local pros",
      "Airport transfers and private vehicle",
      "Lagoon day with paddleboarding",
      "Boutique villa stay with pool",
      "Island-hopping tour"
    ],
    route: ["Siargao", "Cloud 9", "Sugba Lagoon", "Naked Island"],
    realStays: [
      { location: "General Luna", hotel: "Nay Palad Hideaway", nights: 4 }
    ],
    realTransfers: [
      { type: "Flight", details: "Manila to Siargao (Cebu Pacific or Philippine Airlines)" },
      { type: "Private van", details: "Airport to resort transfer (45 minutes)" },
      { type: "Private boat", details: "Island-hopping tours (custom bangka)" }
    ]
  },
  {
    slug: "heritage-coast-weekender",
    name: "Heritage Coast Weekender",
    eyebrow: "4-day cultural escape",
    days: "4 days / 3 nights",
    price: 21900,
    image:
      "https://images.pexels.com/photos/7054451/pexels-photo-7054451.png?auto=compress&cs=tinysrgb&fit=crop&h=960&w=760",
    description:
      "A refined long-weekend route through Spanish colonial landmarks, ancestral homes, craft ateliers, and regional cuisine in Taal and Vigan.",
    inclusions: [
      "Heritage hotel stays",
      "Private guide for all excursions",
      "Museum access and cultural fees",
      "Regional tastings and cooking class",
      "Private transfers"
    ],
    route: ["Manila", "Taal", "Vigan"],
    realStays: [
      { location: "Taal", hotel: "Taal Heritage Hotel", nights: 1 },
      { location: "Vigan", hotel: "Hotel Luna", nights: 2 }
    ],
    realTransfers: [
      { type: "Private van", details: "Manila to Taal to Vigan (6-7 hours total driving)" },
      { type: "Private van", details: "Vigan to Manila (8 hours)" }
    ]
  }
];

export const journalPosts: JournalPost[] = [
  {
    slug: "palawan-island-hopping-guide",
    title: "The Practical Guide to Palawan Island Hopping",
    category: "Route Intelligence",
    date: "May 18, 2026",
    readTime: "8 min",
    image:
      "https://images.pexels.com/photos/36724824/pexels-photo-36724824.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    excerpt:
      "Why timing matters more than the number of stops, how to avoid the midday sun, and which lagoons are worth the early wake-up call.",
    content: `
      <p>Most Palawan itineraries focus on how many islands you can visit in a day, but the best experiences come from <strong>when</strong> you visit them. Here's what we've learned after designing hundreds of private boat days:</p>

      <h3>1. The Early Boat Wins the Lagoon</h3>
      <p>Big Lagoon and Secret Lagoon are stunning, but they're also the most crowded stops. We schedule our private tours to arrive at 7:30 AM, giving you 90 minutes of near-solitude before the first group tours arrive at 9:00 AM. The water is calmer, the light is softer for photography, and you can actually hear the limestone cliffs echo.</p>

      <h3>2. The Midday Sun is Your Enemy</h3>
      <p>Between 11:00 AM and 2:00 PM, the tropical sun turns boat decks into ovens and makes snorkeling uncomfortable. We use this time for lunch on a private beach (like Secret Beach or a sandbar) where you can relax in the shade, swim in shallow waters, and enjoy fresh seafood without rushing.</p>

      <h3>3. The Blue Hour Arrival</h3>
      <p>There's something magical about arriving at your hotel by boat as the sun sets. The water turns a deep blue, the limestone cliffs glow golden, and you step directly from your bangka onto the beach. We build this into our El Nido to Coron transfers, timing the journey to arrive at your Coron resort just as the light becomes perfect.</p>

      <h3>4. The Right Boat Makes All the Difference</h3>
      <p>Not all bangkas are created equal. We work with boats that have:</p>
      <ul>
        <li>• Shade covers that actually provide relief from the sun</li>
        <li>• Comfortable seating with backrests</li>
        <li>• Reliable engines and safety equipment</li>
        <li>• Knowledgeable crews who understand timing</li>
      </ul>

      <h3>5. The Stops That Actually Matter</h3>
      <p>After years of testing, we've narrowed down the must-visit stops to:</p>
      <ul>
        <li>• <strong>Big Lagoon</strong> - For the iconic limestone formations</li>
        <li>• <strong>Secret Beach</strong> - For the private lunch experience</li>
        <li>• <strong>Shimizu Island</strong> - For the best snorkeling</li>
        <li>• <strong>7 Commando Beach</strong> - For the sunset views</li>
        <li>• <strong>Matinloc Shrine</strong> - For the history and views</li>
      </ul>

      <p>The rest? We skip them. They're either too similar, too crowded, or don't offer enough value for the time investment.</p>

      <h3>6. The Hotel Matters More Than You Think</h3>
      <p>Your hotel isn't just where you sleep - it's your base of operations. We recommend:</p>
      <ul>
        <li>• <strong>Lagen Island Resort</strong> - For complete privacy and direct beach access</li>
        <li>• <strong>Miniloc Island Resort</strong> - For easy access to the lagoons</li>
        <li>• <strong>Seda Lio</strong> - For design-led comfort with a private beach</li>
        <li>• <strong>El Nido Cove</strong> - For boutique luxury with sunset views</li>
      </ul>

      <p>These resorts allow you to maximize your time on the water rather than spending hours commuting from town.</p>

      <h3>7. The Practical Details That Make or Break a Trip</h3>
      <p>• <strong>Permits:</strong> We handle all necessary permits in advance so you're not waiting in lines
      <br>• <strong>Food:</strong> We arrange fresh seafood lunches with vegetarian options
      <br>• <strong>Guides:</strong> Our licensed guides know the best snorkeling spots and can share insights about the local ecosystem
      <br>• <strong>Timing:</strong> We build in buffer time for weather delays and traffic
      <br>• <strong>Transfers:</strong> We coordinate your airport transfers with your boat schedule
      </p>

      <p>The difference between a good Palawan trip and a great one comes down to these details. When you're planning with us, we handle all of them so you can focus on enjoying the experience.</p>
    `
  },
  {
    slug: "cordillera-highlands-guide",
    title: "Navigating the Cordillera Highlands: A Practical Guide",
    category: "Field Intelligence",
    date: "April 30, 2026",
    readTime: "7 min",
    image:
      "https://images.pexels.com/photos/11283650/pexels-photo-11283650.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    excerpt:
      "How to pace a northern route, where to find the best coffee, and why the rice terraces look different in every season.",
    content: `
      <p>The Cordillera region is one of the Philippines' most rewarding destinations, but it requires careful planning. Here's what we've learned from designing routes through Baguio, Sagada, and Banaue:</p>

      <h3>1. The Road is Part of the Journey (But Shouldn't Be the Whole Trip)</h3>
      <p>The drive from Manila to Baguio takes 4-5 hours, and the winding roads can be challenging. We recommend:</p>
      <ul>
        <li>• Breaking the drive with stops at <strong>SCTEX rest areas</strong> for fresh buko juice</li>
        <li>• Taking the <strong>TPLEX route</strong> for smoother driving</li>
        <li>• Using a <strong>professional driver</strong> familiar with mountain roads</li>
        <li>• Building in <strong>buffer time</strong> for traffic and weather delays</li>
      </ul>

      <h3>2. Baguio: More Than Just a Stopover</h3>
      <p>Many travelers use Baguio as a quick stop, but it deserves more time. Our favorite experiences:</p>
      <ul>
        <li>• <strong>Sunrise at Mines View Park</strong> - Arrive by 5:30 AM for the best light and avoid crowds</li>
        <li>• <strong>Craft coffee at Kaffeeklatsch</strong> - The best flat white in the Philippines</li>
        <li>• <strong>Private tasting at BenCab Museum café</strong> - Try the strawberry taho and local cheeses</li>
        <li>• <strong>Session Road market tour</strong> - Visit early morning for fresh produce and local crafts</li>
        <li>• <strong>The Manor at Camp John Hay</strong> - Worth the splurge for the history and views</li>
      </ul>

      <h3>3. Sagada: Timing is Everything</h3>
      <p>Sagada's attractions are spread out and require careful scheduling:</p>
      <ul>
        <li>• <strong>Sumaguing Cave</strong> - Best visited in the morning when it's cooler</li>
        <li>• <strong>Bomod-ok Falls</strong> - The light is best for photos between 10:00 AM and 2:00 PM</li>
        <li>• <strong>Hanging Coffins</strong> - Visit in the late afternoon for dramatic lighting</li>
        <li>• <strong>Echo Valley</strong> - Go early to avoid tour groups</li>
        <li>• <strong>Sagada Homestay</strong> - Our preferred accommodation for authentic local experience</li>
      </ul>

      <h3>4. Banaue: The Terraces Change With the Seasons</h3>
      <p>The rice terraces look dramatically different depending on when you visit:</p>
      <ul>
        <li>• <strong>February to April:</strong> Terraces are brown as farmers prepare for planting</li>
        <li>• <strong>May to July:</strong> Terraces are flooded with water, creating mirror-like reflections</li>
        <li>• <strong>August to October:</strong> Rice is growing, creating lush green landscapes</li>
        <li>• <strong>November to January:</strong> Harvest season, golden hues across the mountains</li>
      </ul>

      <p>Our favorite viewpoints:</p>
      <ul>
        <li>• <strong>Batad Amphitheater</strong> - Best at sunrise</li>
        <li>• <strong>Tappiya Falls viewpoint</strong> - Best in the morning for photography</li>
        <li>• <strong>Bangaan Village</strong> - Best in the afternoon when the light hits the terraces</li>
      </ul>

      <h3>5. The Practical Details That Matter</h3>
      <p>• <strong>Altitude:</strong> Baguio is at 1,540m, Sagada at 1,500m, Banaue at 1,200m - pack layers
      <br>• <strong>Road conditions:</strong> Mountain roads can be slippery when wet - we monitor weather closely
      <br>• <strong>Permits:</strong> Required for caves and some viewpoints - we arrange these in advance
      <br>• <strong>Guides:</strong> Local guides are essential for safety and cultural context
      <br>• <strong>Connectivity:</strong> Limited cell service in remote areas - we provide offline maps
      <br>• <strong>Health:</strong> Altitude can affect some travelers - we build in acclimatization time
      </p>

      <h3>6. The Route That Works Best</h3>
      <p>After testing various itineraries, we've found this sequence works best:</p>
      <ol>
        <li>• <strong>Day 1:</strong> Manila to Baguio (overnight in Baguio)</li>
        <li>• <strong>Day 2:</strong> Baguio exploration (overnight in Baguio)</li>
        <li>• <strong>Day 3:</strong> Baguio to Sagada (overnight in Sagada)</li>
        <li>• <strong>Day 4:</strong> Sagada exploration (overnight in Sagada)</li>
        <li>• <strong>Day 5:</strong> Sagada to Banaue (overnight in Banaue)</li>
        <li>• <strong>Day 6:</strong> Banaue exploration (overnight in Banaue)</li>
        <li>• <strong>Day 7:</strong> Banaue to Manila</li>
      </ol>

      <p>This pacing allows for proper acclimatization, avoids backtracking, and gives you time to truly experience each destination.</p>
    `
  },
  {
    slug: "siargao-beyond-surfing",
    title: "Siargao Beyond Surfing: A Complete Island Guide",
    category: "Island Intelligence",
    date: "March 22, 2026",
    readTime: "6 min",
    image:
      "https://images.pexels.com/photos/38265496/pexels-photo-38265496.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    excerpt:
      "How to sequence surf, lagoons, and downtime around tide charts, and where to find the best island food beyond the tourist spots.",
    content: `
      <p>Siargao has evolved from a secret surf spot to one of the Philippines' most popular destinations. Here's how to experience it like a local:</p>

      <h3>1. The Tide Dictates Everything</h3>
      <p>Siargao's activities revolve around the tide cycle. We plan our itineraries around:</p>
      <ul>
        <li>• <strong>Low tide (0.5m or lower):</strong> Best for surfing at Cloud 9, Quicksilver, and Jacking Horse</li>
        <li>• <strong>Mid tide (0.6-1.2m):</strong> Best for island hopping and lagoon visits</li>
        <li>• <strong>High tide (1.3m+):</strong> Best for paddleboarding in Sugba Lagoon and swimming at Naked Island</li>
      </ul>

      <p>We get daily tide charts from the local surf community and adjust our schedules accordingly.</p>

      <h3>2. Cloud 9: More Than Just a Surf Break</h3>
      <p>The famous surf break is just one part of the Cloud 9 area. Our favorite experiences:</p>
      <ul>
        <li>• <strong>Sunrise surf sessions</strong> - The wind is offshore and the light is magical</li>
        <li>• <strong>Private coaching with local pros</strong> - We work with former national team coaches</li>
        <li>• <strong>Kermit Resort's Italian restaurant</strong> - The best pizza on the island</li>
        <li>• <strong>Shaka Café</strong> - For healthy post-surf smoothie bowls</li>
        <li>• <strong>Boardwalk at sunset</strong> - Where locals and visitors mix</li>
      </ul>

      <h3>3. Sugba Lagoon: Timing is Crucial</h3>
      <p>The lagoon is beautiful, but it's best visited at high tide when the water is deep enough for paddleboarding. We recommend:</p>
      <ul>
        <li>• Arriving by 8:00 AM for calm waters and soft light</li>
        <li>• Bringing waterproof cameras for the famous lagoon jump photos</li>
        <li>• Packing a picnic lunch to enjoy on the floating platform</li>
        <li>• Trying stand-up paddleboarding or kayaking</li>
      </ul>

      <h3>4. Island Hopping: The Right Way</h3>
      <p>Most island hopping tours visit the same three islands (Daku, Guyam, Naked), but we've found ways to make it special:</p>
      <ul>
        <li>• <strong>Private boat charters</strong> - So you can set your own schedule</li>
        <li>• <strong>Early departures</strong> - To avoid the midday heat and crowds</li>
        <li>• <strong>Custom stops</strong> - Like Tayangban Cave Pool for a freshwater dip</li>
        <li>• <strong>Fresh seafood lunch</strong> - Prepared on the boat or at a private beach</li>
      </ul>

      <h3>5. Where to Eat Like a Local</h3>
      <p>Beyond the tourist spots, Siargao has excellent local food:</p>
      <ul>
        <li>• <strong>Bravo Restaurant</strong> - For fresh seafood and Filipino-Spanish fusion</li>
        <li>• <strong>Mang Larry's</strong> - Famous for kinilaw (Filipino ceviche)</li>
        <li>• <strong>Shaka Café</strong> - For healthy, organic meals</li>
        <li>• <strong>Shack Siargao</strong> - For casual burgers and cocktails</li>
        <li>• <strong>Kermit Siargao</strong> - For authentic Italian pizza and pasta</li>
        <li>• <strong>Local carinderias</strong> - We'll take you to the best ones for authentic Filipino food</li>
      </ul>

      <h3>6. Where to Stay: Beyond the Surf Camps</h3>
      <p>Siargao offers a range of accommodations. Our recommendations:</p>
      <ul>
        <li>• <strong>Nay Palad Hideaway</strong> - Eco-luxury with private beach access</li>
        <li>• <strong>Siargao Bleu Resort & Spa</strong> - Boutique luxury with excellent service</li>
        <li>• <strong>Harana Surf Resort</strong> - Surf-focused with great community vibe</li>
        <li>• <strong>Kermit Siargao</strong> - Boutique resort with excellent restaurant</li>
        <li>• <strong>Private villas</strong> - For groups or those seeking complete privacy</li>
      </ul>

      <h3>7. The Practical Details</h3>
      <p>• <strong>Getting there:</strong> Fly to Sayak Airport (Siargao) via Cebu Pacific or Philippine Airlines
      <br>• <strong>Getting around:</strong> Private van transfers from airport to resort (45 minutes)
      <br>• <strong>Transport on island:</strong> Motorbike rentals, private tricycles, or our preferred drivers
      <br>• <strong>Cash:</strong> Limited ATMs - bring enough cash for the trip
      <br>• <strong>Connectivity:</strong> Globe has the best coverage on the island
      <br>• <strong>Packing:</strong> Quick-dry clothes, reef-safe sunscreen, waterproof bags
      </p>

      <h3>8. Sample Itinerary That Works</h3>
      <p>Here's how we typically structure a 5-day Siargao trip:</p>
      <ol>
        <li>• <strong>Day 1:</strong> Arrival, beach time, sunset at Boardwalk</li>
        <li>• <strong>Day 2:</strong> Sunrise surf at Cloud 9, island hopping at high tide, dinner at Bravo</li>
        <li>• <strong>Day 3:</strong> Sugba Lagoon at high tide, Tayangban Cave Pool, beachfront massage</li>
        <li>• <strong>Day 4:</strong> Surf coaching session, free time for exploration, sunset drinks at Shaka</li>
        <li>• <strong>Day 5:</strong> Morning at leisure, departure</li>
      </ol>

      <p>The key to a great Siargao trip is balancing activity with downtime, and sequencing your days around the tide charts. When you book with us, we handle all the timing details so you can focus on enjoying the island.</p>
    `
  }
];

export const stats = [
  { value: "1,248", label: "Private trips designed" },
  { value: "12", label: "Years operating in the Philippines" },
  { value: "63", label: "Local operators partnered with" }
];

export const values: Array<{ title: string; text: string; icon: ValueKey }> = [
  {
    title: "Local Intelligence",
    text: "Routes shaped by people who know tide windows, road conditions, room inventory, and which local operators deliver consistently.",
    icon: "map",
  },
  {
    title: "One Accountable Desk",
    text: "Hotels, boats, drivers, guides, meals, and contingencies sit under one planning team—not a pile of disconnected bookings.",
    icon: "calendar",
  },
  {
    title: "Support That Answers",
    text: "When weather shifts or a transfer changes, you reach the same team that designed the itinerary in the first place.",
    icon: "headset",
  },
];

export const testimonials = [
  {
    quote:
      "Our Palawan trip was flawless. The timing between islands was perfect, the hotels were exactly what we wanted, and our guide made sure we were always in the right place at the right time. Worth every peso.",
    author: "Sarah & Mark T.",
    trip: "Palawan honeymoon, April 2026",
    location: "Sydney, Australia"
  },
  {
    quote:
      "The Cordillera route was incredible. Our driver knew exactly when to leave to avoid traffic, the hotels were perfectly chosen, and we never felt rushed. The rice terraces at sunrise were worth the early wake-up call.",
    author: "James R.",
    trip: "Northern Philippines, March 2026",
    location: "London, UK"
  },
  {
    quote:
      "Siargao exceeded all our expectations. The surf coaching was excellent, the lagoon timing was perfect, and our villa at Nay Palad was paradise. The team handled everything so we could just enjoy the island.",
    author: "Emma & Jake L.",
    trip: "Siargao surf trip, February 2026",
    location: "Melbourne, Australia"
  },
  {
    quote:
      "Vigan was a highlight of our Philippines trip. The private kalesa tour, the heritage hotels, and the food were all exceptional. Our guide made sure we experienced the best of Ilocos culture.",
    author: "David & Lisa M.",
    trip: "Heritage Coast, January 2026",
    location: "Toronto, Canada"
  }
];

export function formatPeso(value: number) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(value);
}