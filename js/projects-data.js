/* Project detail content. Each entry renders on project.html?p=<id>.
   Order here = prev/next order on the detail pages (matches the Projects page). */
window.PROJECTS = [
  {
    id: 'descent',
    title: 'Descent',
    kind: 'Quest Corp Creations · Video game',
    status: { label: 'In development', cls: 'dev' },
    tagline: 'A top-down 2D roguelike RPG built in Unity and headed for Steam. Lead a small party out of the city of Azuria through Azurestone Waystones to cleanse corrupted lands, one 20-wave Descent at a time.',
    images: ['images/projects/descent-hollow-root.jpg', 'images/projects/descent-1.png', 'images/projects/descent-2.png', 'images/projects/descent-city-hub.jpg', 'images/projects/descent-waystone-map.jpg', 'images/projects/descent-ambush.jpg', 'images/projects/City_Hub_overview.png', 'images/projects/City_Hub_gameplay.png', 'images/projects/Verdant_Fields_overview.png', 'images/projects/Verdant_Fields_gameplay.png', 'images/projects/Shadowleaf_Forest_overview.png', 'images/projects/Shadowleaf_Forest_gameplay.png'],
    tags: ['Unity', '2D', 'Roguelike RPG', 'Pixel art', 'Project lead'],
    stats: [
      { n: '13', l: 'levels designed' },
      { n: '8', l: 'weapon types' },
      { n: '33', l: 'NPCs' },
      { n: '20', l: 'waves per Descent' },
    ],
    sections: [
      { title: 'The world', bullets: [
        'Set in Questoria, my original world, during "The Azure Peace," a century after the War of Ardenor.',
        'The hub is Azuria, the Blue Kingdom, home to the Cathedral of Blue, a lore archive and the first Waystone, which links to distant lands.',
        'Corruption is making enemies stronger, and the party clears it one region at a time.',
        'The first villain is the Bandit King of Verdant Fields, who uses a corrupted Azurestone crystal to call purple storms.'
      ] },
      { title: 'How it plays', bullets: [
        'Manage your party, gear and shops in the city hub, then pick a Descent from the map.',
        'Each Descent is 20 timed waves across 4 rooms, with mini-bosses at waves 5, 10 and 15 and a final boss at wave 20.',
        'Companions fight on their own while you control movement, dash, light and heavy attacks, and abilities.',
        'Between waves you spend "flames" on upgrades. Upgrades are uncapped by design, except that armor tier caps Shield.',
        'Clearing rooms unlocks journal and lore entries.'
      ] },
      { title: 'Content so far', bullets: [
        '13 levels designed: 7 main Descents, 5 side trials and 1 secret Descent. Verdant Fields and Shadowleaf Forest are fully designed; the rest are outlined.',
        '2 bosses (the Bandit King and the Rootwarden) and 6 regular enemy types, including Slimes, Sporelings and Lantern Wisps.',
        '8 weapon types: Sword, Spear, Bow, Wand, Blunderbuss, Orb, Staff and Grimoire.',
        '33 NPCs and 5 approved journal entries.'
      ] },
      { title: 'Built and playable in development', bullets: [
        'Verdant Fields with a weather system.',
        'The Shadowleaf boss fight against the Rootwarden.',
        'All 8 weapons, the wave upgrade system, the armor HUD and building interiors.'
      ] },
      { title: 'What\'s next', bullets: [
        'Save and load for journal progress, chests, a quest log and most of the dialogue.',
        'Individual hero levelling and rarity are planned.'
      ] },
      { title: 'My role', paras: [
        'I lead the project. I set the direction and direct the team\'s game development, pixel art, audio and lore through Quest Room, our AI-agent planning tool.'
      ] }
    ]
  },
  {
    id: 'hyde-hq',
    title: 'Hyde Projects',
    kind: 'Hyde Renewables Engineering · Relay Department · IT',
    status: { label: 'In use · Beta', cls: 'live' },
    tagline: 'Two internal tools I built for Hyde Renewables: Hyde HQ, which tracks every relay-enclosure build (status, bill of materials, shipping and cost, from design review to client delivery), and the IT Mainframe, my IT device inventory and ops system.',
    images: ['images/projects/hyde-it-mainframe.png', 'images/projects/relay-tracker-1.png'],
    tags: ['Internal web app', 'Bills of materials', 'Cost tracking', 'Procurement', 'Shipping', 'IT inventory', 'Ops', 'Node.js', 'Self-hosted'],
    stats: [
      { n: '49', l: 'enclosures shipped' },
      { n: '10', l: 'states' },
      { n: '$264K', l: 'in materials' },
      { n: '31', l: 'cellular gateways' },
    ],
    sections: [
      { title: 'Overview', paras: [
        'As Procurement and Assembly Manager for the Relay Department, I review engineers\' relay-enclosure designs, then source and order every part on the bill of materials. Hyde HQ is the relay build tracker I built to keep all of that straight: each build\'s status, shipping, bill of materials and cost.'
      ] },
      { title: 'What it does', bullets: [
        '<strong>Relay registry:</strong> every build grouped by stage: pending review, awaiting materials, assembling, shipped and custom, with a search bar and filters for serial number and tracking.',
        '<strong>Per-build record:</strong> serial number, shipment tracking, and quick links to the build\'s accounting record, its purchase order and its Drive folder.',
        '<strong>Bills of materials:</strong> tabs for components, enclosures and consumables, the parts used to build each relay.',
        '<strong>Gateways:</strong> a module for the cellular gateway fleet and modems that give remote access to enclosures in the field.',
        '<strong>Equipment:</strong> a module for devices, staff and trainings.'
      ] },
      { title: 'IT Mainframe', paras: [
        'The IT Mainframe is my IT device inventory-tracking and ops system, the companion to Hyde HQ. It runs on my own PC and I reach it from my phone over Tailscale.'
      ], bullets: [
        '<strong>Device inventory:</strong> one place to track the devices and equipment I manage, with an overview of devices that need replacing and spares not assigned to anyone.',
        '<strong>Logins and access:</strong> per-person access, with changes waiting on my approval.',
        '<strong>Backups:</strong> nightly backups to Proton Drive, plus a settings screen for schedules and backups.'
      ] },
      { title: 'Results', bullets: [
        'Assembled and shipped 49 enclosures to clients in 10 states, about $264K in materials, with 22 more in progress.',
        'Deploy and track 31 cellular gateways in the field.'
      ] }
    ]
  },
  {
    id: 'inquisition',
    title: 'Inquisition',
    kind: 'Quest Corp Creations · Tabletop card game',
    status: { label: 'On sale', cls: 'live' },
    tagline: 'A strategic fantasy card game set in the world of Questoria and sold on the Quest Corp store. The Final Edition is being finished for print with The Game Crafter.',
    images: ['images/projects/inquisition-1.png', 'images/projects/inquisition-2.png', 'images/projects/inquisition-3.png', 'images/projects/inquisition-playtest-1.png', 'images/projects/inquisition-playtest-2.png'],
    tags: ['Card game', 'Game balance', 'Print design', 'Web tools', 'Unity'],
    links: [{ label: 'Shop Inquisition', url: 'https://questcorpcreations.com' }],
    sections: [
      { title: 'The Final Edition', paras: [
        'The Final Edition is being prepared for print with The Game Crafter.'
      ], bullets: [
        '<strong>Done:</strong> print-ready card fronts, card back, box, rule sheet, score pad, game mats and coins.',
        '<strong>Before print:</strong> art for the expansion cards and a new product image.'
      ] },
      { title: 'Balance testing', paras: [
        'A rules simulator plays out simulated matches to keep every role\'s win rate even.'
      ] },
      { title: 'Web companions', bullets: [
        '<strong>Playtest page:</strong> play Inquisition in the browser, right on the store.',
        '<strong>Score Companion:</strong> track HP and move uses for your cards during a match, build a deck or roll a random one, with quick rules on the same page.',
        'Both pages are covered by automated tests.'
      ] },
      { title: 'What\'s next', bullets: [
        '<strong>Inquisition Digital:</strong> a digital version of the card game, in development in Unity.'
      ] }
    ]
  },
  {
    id: 'store',
    title: 'Quest Corp Creations Store',
    kind: 'Quest Corp Creations · Shopify store',
    status: { label: 'Live since Jan 2025', cls: 'live' },
    tagline: 'The company\'s Shopify store, built and run by me. It sells the games and is home to the lore of Questoria.',
    images: ['images/projects/questcorp-store-1.png'],
    tags: ['Shopify', 'E-commerce', 'Web', 'Branding'],
    links: [{ label: 'questcorpcreations.com', url: 'https://questcorpcreations.com' }],
    stats: [
      { n: 'Jan 2025', l: 'launched' },
    ],
    sections: [
      { title: 'Overview', paras: [
        'The store is the public home of Quest Corp Creations. It sells Inquisition and merch, introduces Descent, and carries lore pages for the world of Questoria.'
      ] },
      { title: 'What\'s on it', bullets: [
        'Sections for Inquisition, Descent, Lore, Merch and About Us.',
        'The "Quest Board," a home-page board of featured products pinned up like notices in a tavern.',
        'The Inquisition Playtest and Score Companion pages.'
      ] },
      { title: 'How it\'s run', paras: [
        'Updates to the store go through Quest Room, where a dedicated Shopify agent handles store changes and I approve each plan before it goes live.'
      ] }
    ]
  },
  {
    id: 'quest-room',
    title: 'Quest Room',
    kind: 'Quest Corp Creations · Planning tool',
    status: { label: 'In use', cls: 'live' },
    tagline: 'A custom app I built that runs our game studio\'s AI-agent workflow across six projects. A manager agent breaks requests into tasks for specialist agents, and nothing changes until I approve the plan.',
    images: ['images/projects/quest-room-home.jpg', 'images/projects/art-room.jpg'],
    tags: ['AI agents', 'Workflow automation', 'Project management'],
    sections: [
      { title: 'Overview', paras: [
        'Quest Room is where Quest Corp Creations plans and builds. I give it a request, and its manager agent splits the work into tasks for specialist agents, tracks them on a task board, and asks me to approve plans before any changes are made.'
      ] },
      { title: 'The agents', bullets: [
        '<strong>Manager:</strong> plans the work and hands it out.',
        '<strong>AnyType:</strong> keeps the lore and canon straight.',
        '<strong>Unity:</strong> builds the games in Unity.',
        '<strong>Pixellab:</strong> makes the pixel art and sounds.',
        '<strong>Shopify:</strong> runs the store site.',
        '<strong>Card Design:</strong> lays out the print cards.',
        '<strong>Playtest:</strong> plays the card game over and over to test balance.'
      ] },
      { title: 'Inside the app', bullets: [
        '<strong>Projects:</strong> Descent, Inquisition, the digital card game, Questbonk, Axis and the Questoria lore site, each with its own task board and gameplan.',
        '<strong>Approvals:</strong> the history of plans and the ones waiting on me.',
        '<strong>What I need:</strong> decisions and tests that need my input.',
        '<strong>Gameplan:</strong> what\'s done, in progress and next, per project.',
        '<strong>Review:</strong> print-ready game pieces to check, with notes.',
        '<strong>Meetings and NPCs:</strong> Monday and monthly meeting pages, plus a page for every Descent NPC.',
        '<strong>Art Room:</strong> review pages for print-ready card images, plus NPC pages where I pick the sprite for each character and review candidate cards.',
        '<strong>Agent kit:</strong> each agent\'s model, rules, notebook and spend.'
      ] }
    ]
  },
  {
    id: 'hub',
    title: 'Hub of Abraxis',
    kind: 'Personal · AI agent hub',
    status: { label: 'In use', cls: 'live' },
    tagline: 'My personal command center, part of Mainframe: a team of AI agents that each own one area of my life, coordinated by a manager agent.',
    images: ['images/projects/hub-home.jpg'],
    tags: ['AI agents', 'Automation', 'Dashboard'],
    sections: [
      { title: 'Overview', paras: [
        'The Hub of Abraxis brings my day into one place. Each agent owns one area of my life and keeps its part of my data up to date, and a manager agent routes requests, keeps notes and builds a daily agenda.'
      ] },
      { title: 'The agents', bullets: [
        '<strong>Manager:</strong> alerts, notes and the daily agenda.',
        '<strong>Finance:</strong> banking, retirement and investment accounts, and the budget by pay period.',
        '<strong>Media Library:</strong> games, TV and anime.',
        '<strong>Trainer:</strong> my workout library and a daily workout.',
        '<strong>Trip Planning:</strong> itineraries, bookings and packing.',
        '<strong>Career:</strong> my resume, this website and job prep.'
      ] },
      { title: 'What it does', bullets: [
        'A home page with a daily briefing and a "Today" row: today\'s workout, what to watch next and finances, plus the weather.',
        'A daily agenda page and a to-do list synced to my phone.',
        'Alerts that also reach my phone.',
        'An "Ask the Manager anything" bar that routes requests to the right agent.',
        'Agents keep checklists I can tick off, and changes that matter wait for my approval.',
        'Connects to Quest Room, so the game team and the personal agents can pass work to each other.'
      ] }
    ]
  },
  {
    id: 'house-of-knz',
    title: 'House of KNZ',
    kind: 'Personal · AI agent app',
    status: { label: 'In use', cls: 'live' },
    tagline: 'A self-hosted AI studio I built for my sister\'s small businesses: KNZ Photography, The Curio Club shop, and her life coaching.',
    images: ['images/projects/house-of-knz-1.png', 'images/projects/house-of-knz-2.png', 'images/projects/house-of-knz-3.png', 'images/projects/house-of-knz-4.png'],
    tags: ['Node.js', 'Express', 'Claude Agent SDK', 'Squarespace Commerce API', 'Gmail (IMAP/SMTP)', 'Meta Graph API', 'Tailscale', 'Windows Task Scheduler'],
    sections: [
      { title: 'What it does', paras: [
        'A team of Claude agents handles the day-to-day work. A Manager sorts her idea dumps into tasks and hands work to specialist agents for social media, website copy, email, files and the print shop. Anything that goes public waits for her approval first.',
        'It\'s connected to Squarespace, Gmail and Meta, pulls shop orders into a print queue, writes a morning brief and a Sunday plan email, and routes simple jobs to smaller models to keep costs down.',
        'It runs on a home PC and she reaches it privately over Tailscale.'
      ] }
    ]
  },
  {
    id: 'resume-site',
    title: 'Resume Website',
    kind: 'Personal · Website',
    status: { label: 'Live', cls: 'live' },
    tagline: 'This site: an HTML, CSS and JavaScript resume and project gallery with no frameworks, hosted on GitHub Pages.',
    images: ['images/projects/resume-site-1.png'],
    tags: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    links: [{ label: 'Source on GitHub', url: 'https://github.com/Abraxisss/Resume' }],
    sections: [
      { title: 'Features', bullets: [
        '<strong>Path rail:</strong> a traceroute-style trace beside the content that follows you as you scroll, lights up each section, and jumps to any section when clicked.',
        '<strong>Interactive resume:</strong> typed headline, stat counters that count up on scroll, collapsible jobs on a timeline, and one-click copy for email and phone.',
        '<strong>Project gallery:</strong> filter buttons by category, screenshot galleries in a lightbox with keyboard and swipe controls, and a detail page for each project.',
        '<strong>Printable resume:</strong> a clean one-page version for PDF.',
        '<strong>Works everywhere:</strong> responsive down to phones (the trace shrinks to a dots-only rail), and respects reduced-motion settings.'
      ] },
      { title: 'Privacy first', paras: [
        'Work screenshots are blurred before publishing, and the unblurred originals are kept out of the public repo.'
      ] }
    ]
  }
];
