/* ==========================================================================
   Chris VanEron | Portfolio Interactive Engine
   Zero frameworks, zero em-dashes, 100% real project data
   ========================================================================== */

const APPS = [
  {
    id: 'aidd',
    num: '01',
    name: 'AI Daily Dose',
    shortName: 'AI Daily Dose',
    category: 'Photo Art & Keepsakes',
    status: 'live',
    statusLabel: 'Live on App Store',
    featured: false,
    platforms: ['iOS', 'iPadOS', 'Android'],
    icon: 'assets/icons/aidd.png',
    frameMode: 'phone',
    accent: '#E2AB4B',
    cardBg: '#113C2D',
    cardBg2: '#071B14',
    cardGlow: 'rgba(226, 171, 75, 0.34)',
    tagline: 'Your favorite photos, reimagined every morning.',
    pitch: 'Drop camera-roll moments into a private Circle and wake up to one memory rebuilt in 60+ curated art styles.',
    description: 'Turns personal photos into a daily creative ritual. Drop favorites into a private Circle with up to 6 people and wake up every morning to one memory reimagined as a collectible toy box, snow globe, wool plush, or retro VHS cover.',
    highlights: [
      { label: '60+ Curated Style Packs', text: '12 themed collections spanning Toys & Keepsakes, Tiny Worlds, Handmade Craft, Retro, and Anime.' },
      { label: 'Keepsake Studio & 3D Depth', text: 'Turn doses into 3D Depth Parallax layers, museum prints, wallpapers, transparent PNG stickers, or 24-hour Safari gift links.' },
      { label: 'Private by Design', text: 'Private Circles only with no public feeds, no algorithms, and 1-tap Director Twist remixes.' }
    ],
    arch: {
      client: 'Flutter (Dart 3.9), Riverpod, GoRouter, Home Screen Widgets, PhotoManager, and iOS Album Auto-Fill.',
      backend: 'Firebase Gen 2 Cloud Functions (Node 22 / TypeScript), Firestore, Storage, and scheduled Gemini daily batch pipelines.',
      highlight: 'Built a live Firestore Style Catalog so brand-new style packs launch with 3-layer in-app discovery and push alerts without an App Store update.'
    },
    stack: ['Flutter', 'Dart', 'Firebase Gen 2', 'TypeScript', 'Gemini Image', 'Riverpod'],
    screens: [
      { label: 'Today Dose', src: 'assets/screens/aidd-1.jpg', alt: 'AI Daily Dose today screen showing Collectible Toy Box style' },
      { label: 'Style Packs', src: 'assets/screens/aidd-2.jpg', alt: 'AI Daily Dose style packs selector sheet' },
      { label: 'Keepsake Studio', src: 'assets/screens/aidd-3.jpg', alt: 'AI Daily Dose keepsake sharing studio' }
    ],
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/us/app/ai-daily-dose/id6751865025', primary: true, icon: 'apple' },
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.aidd.app', icon: 'external' },
      { label: 'useaidailydose.com', url: 'https://useaidailydose.com', icon: 'external' }
    ]
  },
  {
    id: 'postbud',
    num: '02',
    name: 'PostBud',
    shortName: 'PostBud',
    category: 'On-Device Video Editor',
    status: 'live',
    statusLabel: 'Live on App Store',
    featured: false,
    platforms: ['iOS 26', 'iPadOS', '100% On-Device'],
    icon: 'assets/icons/postbud.png',
    frameMode: 'postbud3',
    accent: '#7CC4EF',
    cardBg: '#101A28',
    cardBg2: '#070A10',
    cardGlow: 'rgba(124, 196, 239, 0.36)',
    tagline: 'Drop in clips. Walk away with a cut.',
    pitch: '100% on-device video editor rebuilt in v3.0. Turns a day of clips into one tight, captioned cut with zero uploads, no account, and no subscriptions.',
    description: 'Rebuilt from the ground up in PostBud 3.0 to run completely on your iPhone and iPad. Pick a day of clips from Photos, let PostBud trim pauses, filler, and retakes locally, rescue unused moments or tune target length, and save straight to Photos.',
    highlights: [
      { label: '100% On-Device Engine', text: 'Apple SpeechAnalyzer, audio and visual analysis, retake trimming, and GPU caption rendering run locally with zero uploads.' },
      { label: 'Smart Editor & Unused Moments', text: 'Switch Auto, 30s, 60s, or 90s targets, fix captions inline, rescue dropped clips, and free raw clips after export.' },
      { label: '6 Color-Synced Bud Themes', text: 'Pick Blue, Mint, Lavender, Pink, Butter, or Coral to sync Bud in-app and your Home Screen icon. One-time $9.99 unlock forever.' }
    ],
    arch: {
      client: 'Swift 6 & SwiftUI (iOS 26), custom EditEngine Swift package (AudioAnalyzer, VisualAnalyzer, SpeechExtractor, Segmenter, Selector, TimelineAssembler, Verifier, GPU VideoRenderer).',
      backend: 'Zero servers, zero accounts, zero analytics SDKs. Background continued-processing.gpu rendering plus StoreKit 2 one-time lifetime unlock ($9.99, Family Sharing).',
      highlight: 'Adaptive Light and Dark layouts across iPhone, iPad, and unfolded iPhone Duo, plus BudTheme syncing the animated mascot and 6 alternate Home Screen icons.'
    },
    stack: ['Swift 6', 'SwiftUI', 'EditEngine', 'SpeechAnalyzer', 'AVFoundation GPU', 'StoreKit 2'],
    screens: [
      { label: 'Editor Deck', pbTab: 'editor' },
      { label: 'Home & Days', pbTab: 'home' },
      { label: 'Bud & 6 Icons', pbTab: 'themes' }
    ],
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/app/id6814636591', primary: true, icon: 'apple' },
      { label: 'postbud.app', url: 'https://postbud.app/', icon: 'external' }
    ]
  },
  {
    id: 'muuz',
    num: '03',
    name: 'Muuz',
    shortName: 'Muuz',
    category: 'Music Trivia Game',
    status: 'live',
    statusLabel: 'Live on App Store',
    featured: false,
    platforms: ['iOS', 'iPadOS'],
    icon: 'assets/icons/muuz.png',
    frameMode: 'phone',
    accent: '#FF4F79',
    cardBg: '#270A15',
    cardBg2: '#090609',
    cardGlow: 'rgba(250, 45, 72, 0.36)',
    tagline: 'Turn your playlists into a fast-paced name-that-tune session.',
    pitch: 'Connects to Apple Music (plus offline synth Demo Mode) for high-energy countdown trivia built from your own playlists.',
    description: 'Mix and match your Apple Music library, personal playlists, and curated charts into a sleek dark-studio guessing game. Hear snippets from the chorus, intro, or random timestamps, search live, and save missed tracks into a fresh playlist.',
    highlights: [
      { label: 'Two-Stage Studio Countdown', text: 'Configurable clip lengths with urgent final-5-second haptic ticks and chorus-first playback.' },
      { label: 'Forgiving Track Matching', text: 'Strips remaster, deluxe, radio-edit, and featuring tags so album vs. single picks always count.' },
      { label: 'Zero-Subscription Demo Mode', text: 'Procedural in-memory PCM synth grooves let anyone play offline immediately without Apple Music.' }
    ],
    arch: {
      client: 'Native SwiftUI (@Observable), Apple MusicKit (Library, Catalog Charts, Search, Playlist Creation), and AVFoundation.',
      backend: '100% client-side with zero data collection and zero backend dependency.',
      highlight: 'Wrote a custom TrackMatcher canonicalizer and an offline procedural 16-bit WAV synthesizer in DemoMusicService.'
    },
    stack: ['SwiftUI', 'MusicKit', 'AVFoundation', 'Core Haptics', 'Procedural Audio'],
    screens: [
      { label: 'Listening', src: 'assets/screens/muuz-1.jpg', alt: 'Muuz active listening countdown ring' },
      { label: 'Song Pool', src: 'assets/screens/muuz-2.jpg', alt: 'Muuz playlist pool builder' },
      { label: 'Reveal', src: 'assets/screens/muuz-3.jpg', alt: 'Muuz instant track reveal card' },
      { label: 'Recap', src: 'assets/screens/muuz-4.jpg', alt: 'Muuz session recap and playlist export' }
    ],
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/us/app/muuz/id6503652869', primary: true, icon: 'apple' }
    ]
  },
  {
    id: 'placethatpic',
    num: '04',
    name: 'Place That Pic',
    shortName: 'Place That Pic',
    category: 'Camera Roll Trivia',
    status: 'live',
    statusLabel: 'Live on App Store',
    featured: false,
    platforms: ['iOS', 'iPadOS'],
    icon: 'assets/icons/placethatpic.png',
    frameMode: 'poster',
    accent: '#78B3FF',
    cardBg: '#1D2736',
    cardBg2: '#101318',
    cardGlow: 'rgba(120, 179, 255, 0.34)',
    tagline: 'Turn your camera roll into a game.',
    pitch: 'GeoGuessr meets your photo library: play the Daily 5 and 8 nostalgic memory modes, 100% private and on-device.',
    description: 'Every round pulls a real memory from your Apple Photos library and dares you to place when and where it happened. Play Time Capsule, Pin Drop, Timeline Order, Throwback VS, and Daily 5 streaks without a single photo leaving your phone.',
    highlights: [
      { label: '8 Distinct Memory Modes', text: 'Pin Drop map scoring, Timeline Order, Time Capsule, Place Check, Distance VS, and Same Trip?.' },
      { label: 'Daily 5 & Smart Decks', text: 'Daily throwback streaks plus Favorites, Wanderlust trips, and optional Vision People filters.' },
      { label: 'Zero Uploads, Zero Tracking', text: 'All indexing, text-screenshot rejection, and geographic scoring run locally on device.' }
    ],
    arch: {
      client: 'Native SwiftUI (iOS 17.6+), PhotoKit background indexer, MapKit, CoreLocation, and Apple Vision.',
      backend: '100% on-device privacy architecture with zero servers and zero collected data types.',
      highlight: 'Built an offline 50-state & global region classifier with border-ambiguity guards and Vision OCR filtering that skips receipts and memes.'
    },
    stack: ['SwiftUI', 'PhotoKit', 'Apple Vision', 'MapKit', 'CoreLocation'],
    screens: [
      { label: 'Daily 5 Home', src: 'assets/screens/ptp-1.jpg', alt: 'Place That Pic home screen with Daily 5 and smart decks' },
      { label: 'Pin Drop', src: 'assets/screens/ptp-2.jpg', alt: 'Place That Pic map pin drop bullseye reveal' },
      { label: 'Timeline Order', src: 'assets/screens/ptp-3.jpg', alt: 'Place That Pic four-photo chronological timeline mode' }
    ],
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/us/app/place-that-pic/id6755272720', primary: true, icon: 'apple' }
    ]
  },
  {
    id: 'pocketdeck',
    num: '05',
    name: 'Pocket Deck',
    shortName: 'Pocket Deck',
    category: 'Multiplayer Card Table',
    status: 'soon',
    statusLabel: 'App Store Soon',
    featured: false,
    platforms: ['iOS', 'iPadOS', 'Web Mirror'],
    icon: 'assets/icons/pocketdeck.png',
    frameMode: 'phone',
    accent: '#F2CA6B',
    cardBg: '#0B412A',
    cardBg2: '#041C12',
    cardGlow: 'rgba(242, 202, 107, 0.34)',
    tagline: 'A real card table in your pocket.',
    pitch: '120fps physics card table with zero rules lock-in: play flat on one phone, offline P2P across phones, over FaceTime, or cast live to any TV.',
    description: 'Acts like a real deck of cards with flick physics, hold-to-lift stacks, poker chips, 3D dice, and synthesized tabletop audio. Sync offline on airplanes with nearby iPhones, play over SharePlay, or cast a redacted table to playpocketdeck.com.',
    highlights: [
      { label: '4 Seamless Play Modes', text: 'Flat Table, offline multi-phone Split-View, Hand-Only FaceTime SharePlay, and live TV/browser mirror.' },
      { label: 'Real Physics & Audio', text: '120fps SpriteKit flicks, procedural riffle shuffles, chip clinks, Core Haptics, and 6 table felt themes.' },
      { label: 'One-Tap Game Presets', text: '4-Card & 6-Card Golf with instant auto-scorer, Hold\'em, Gin Rummy, Crazy Eights, and Kings Cup.' }
    ],
    arch: {
      client: 'SwiftUI + 120fps SpriteKit tabletop, deterministic PocketDeckCore Swift package, MultipeerConnectivity P2P, and GroupActivities SharePlay.',
      backend: 'Cloudflare Workers + SQLite Hibernating WebSocket Durable Objects (one room per 4-char code) plus an embedded local LAN HTTP server.',
      highlight: 'Private hands and face-down cards are redacted before leaving the host device, with zero-asset synthesized sound effects and haptics.'
    },
    stack: ['Swift', 'SpriteKit 120fps', 'Multipeer P2P', 'SharePlay', 'Cloudflare Workers', 'Durable Objects'],
    screens: [
      { label: '4-Card Golf', src: 'assets/screens/pocketdeck-1.jpg', alt: 'Pocket Deck 4-Card Golf flat table on green felt' },
      { label: 'Multi-Phone Sync', src: 'assets/screens/pocketdeck-2.jpg', alt: 'Pocket Deck split view with private curved hand fan' },
      { label: 'Gold Noir Poker', src: 'assets/screens/pocketdeck-3.jpg', alt: 'Pocket Deck Texas Holdem with Gold Noir deck' },
      { label: 'Kings & Dice', src: 'assets/screens/pocketdeck-4.jpg', alt: 'Pocket Deck Kings Cup ring and 3D dice' }
    ],
    links: [
      { label: 'App Store Review Pending', pending: true },
      { label: 'playpocketdeck.com', url: 'https://playpocketdeck.com', primary: true, icon: 'external' }
    ]
  },
  {
    id: 'compati',
    num: '06',
    name: 'Compati',
    shortName: 'Compati',
    category: 'Music Compatibility',
    status: 'live',
    statusLabel: 'Live on App Store',
    featured: false,
    platforms: ['iOS', 'iPadOS'],
    icon: 'assets/icons/compati.png',
    frameMode: 'compati2',
    accent: '#E2B857',
    cardBg: '#193729',
    cardBg2: '#0D1712',
    cardGlow: 'rgba(226, 184, 87, 0.34)',
    tagline: 'Two libraries. One shared sound.',
    pitch: 'Ground-up v2 editorial remake for Apple Music: 13-card compatibility deck, Gemini Liner Notes, solo Music DNA, and inline 30s previews.',
    description: 'Rebuilt from the ground up in Compati v2 with a warm vinyl-liner-notes aesthetic. Pair privately with one person to uncover your 4-signal score breakdown, Gemini Liner Notes story, Time Capsule diffs, solo Music DNA, and a shared Apple Music mixtape.',
    highlights: [
      { label: '13-Card Editorial Deck & Music DNA', text: '4-signal score breakdown, Shared Artists, Time Capsule diffs, instant solo Music DNA, card reactions, and 9:16 story exports.' },
      { label: 'Inline 30s Audio Previews', text: 'Play MusicKit song previews right inside your compatibility cards and save the joint mixtape straight to Apple Music.' },
      { label: 'Grounded AI Liner Notes', text: 'Gemini 2.5 Flash writes a personalized album-liner-notes story grounded strictly in your shared artists and listening eras.' }
    ],
    arch: {
      client: 'Zero-dependency native SwiftUI (Swift 6 / @Observable), MusicKit, native zlib gzipped uploads, Sign in with Apple, and Universal Links.',
      backend: 'TypeScript + Hono REST API on Google Cloud Run, GCS, Firestore Taste Fingerprints, direct APNs HTTP/2 push, and Gemini 2.5 Flash.',
      highlight: 'Compiled libraries into ~20KB Taste Fingerprints for sub-30ms pairwise ISRC/catalog scoring across 4 weighted musical signals.'
    },
    stack: ['Swift 6', 'MusicKit', 'Hono', 'Google Cloud Run', 'Firestore', 'Gemini 2.5 Flash'],
    screens: [
      { label: 'Score & Signals', cpTab: 'score' },
      { label: 'Liner Notes AI', cpTab: 'liner' },
      { label: 'Music DNA', cpTab: 'dna' },
      { label: 'Mixtape', cpTab: 'mixtape' }
    ],
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/us/app/compati/id6759585062', primary: true, icon: 'apple' },
      { label: 'compati.app', url: 'https://compati.app', icon: 'external' }
    ]
  },
  {
    id: 'upset',
    num: '07',
    name: 'Up-Set',
    shortName: 'Up-Set',
    category: 'On-Device AI Gym Log',
    status: 'live',
    statusLabel: 'Live on App Store',
    featured: false,
    platforms: ['iOS', 'iPadOS', 'HealthKit'],
    icon: 'assets/icons/upset.png',
    frameMode: 'phone',
    accent: '#00E676',
    cardBg: '#191734',
    cardBg2: '#0B0B14',
    cardGlow: 'rgba(108, 92, 231, 0.38)',
    tagline: 'Snap Machines. Track PRs.',
    pitch: 'Point your camera at any gym machine to build your workout live, 100% on-device with Apple Intelligence, Dynamic Island timers, and zero subscriptions.',
    description: 'A fast, zero-account lifting tracker powered entirely on-device. Snap any gym machine or import a routine screenshot via Apple Intelligence, track effort-aware progressive overload, and watch live Weight and 1RM PR badges fire mid-set.',
    highlights: [
      { label: 'Snap-to-Lift (On-Device AI)', text: 'Apple FoundationModels and Vision identify machines, read weights, and suggest cues without uploading photos.' },
      { label: 'Live PRs & Effort-Aware Overload', text: 'Real-time Weight, Rep, and Epley 1RM PR trophies paired with smart progression that respects grinder sets.' },
      { label: 'Dynamic Island & HealthKit', text: 'Live Activity rest timers on the Lock Screen, 7-day muscle volume charts, and bidirectional HealthKit sync.' }
    ],
    arch: {
      client: 'Native SwiftUI + SwiftData ground-up v2.0 rewrite, Apple FoundationModels (@Generable schemas), Vision OCR, WidgetKit, ActivityKit, and HealthKit.',
      backend: '100% on-device with zero servers, zero API fees, zero subscriptions, and full JSON export.',
      highlight: 'Engineered a zero-touch LegacyFlutterMigrator linking libsqlite3 directly to migrate existing users from the old Flutter SQLite database in place.'
    },
    stack: ['SwiftUI', 'SwiftData', 'Apple Intelligence', 'Vision', 'ActivityKit', 'HealthKit'],
    screens: [
      { label: 'Active & PRs', src: 'assets/screens/upset-1.jpg', alt: 'Up-Set active workout with rest timer and live weight PR badge' },
      { label: 'Snap Home', src: 'assets/screens/upset-2.jpg', alt: 'Up-Set home screen with Snap button and routine cards' },
      { label: 'Progress', src: 'assets/screens/upset-3.jpg', alt: 'Up-Set progress dashboard and 7-day muscle sets chart' }
    ],
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/us/app/up-set/id6759629099', primary: true, icon: 'apple' },
      { label: 'Website', url: 'https://chrisvaneron.github.io/upset-site/', icon: 'external' }
    ]
  },
  {
    id: 'ourstops',
    num: '08',
    name: 'OurStops',
    shortName: 'OurStops',
    category: 'GPS Surprise Stories',
    status: 'soon',
    statusLabel: 'App Store Soon',
    featured: false,
    platforms: ['iOS', 'Android', 'TestFlight'],
    icon: 'assets/icons/ourstops.png',
    frameMode: 'interactive',
    accent: '#F5A623',
    cardBg: '#361A12',
    cardBg2: '#160B08',
    cardGlow: 'rgba(232, 83, 58, 0.36)',
    tagline: 'Places made personal. Moments made yours.',
    pitch: 'Design real-world, GPS-unlocked surprise trails with 6 interactive reveals, hot/cold haptic radar, and Gemini memory-trail authoring.',
    description: 'Plan a date, anniversary, or city scavenger hunt where every stop\'s photos, voice memos, and letters stay locked until your recipient physically arrives. Currently polishing a brand-new v3.0 release with TestFlight open now.',
    highlights: [
      { label: '6 Interactive Unlocks', text: 'Metallic foil scratch-off, wax-sealed letter, shake-to-develop Polaroid, photo jigsaw, typewriter, and curtains.' },
      { label: '3 Discovery Modes', text: 'Guided Google Routes map, Hot/Cold Haptic Radar compass, or Stumble-Upon Surprise with Live Companion.' },
      { label: 'Gemini Trail Authoring', text: 'Draft a full Google Maps trail from one sentence or turn past trip photo EXIF GPS data into a nostalgic route.' }
    ],
    arch: {
      client: 'Flutter v3.0, Riverpod, Google Maps & Routes, native iOS CLCircularRegion & Android boot-restored geofencing, accelerometer sensors, and on-device EXIF GPS.',
      backend: 'Firebase Gen 2 Cloud Functions (TypeScript/Zod), server-gated stopSecrets in Firestore, @google/genai (Gemini), and proxied Google Places (New).',
      highlight: 'Server-verified arrival unlocking keeps hidden stop payloads unreadable until GPS arrival, with strict Firestore rules tests and Apple auth revocation.'
    },
    stack: ['Flutter', 'Firebase Gen 2', 'Google Gemini', 'Native Geofencing', 'Google Places', 'Riverpod'],
    screens: [
      { label: 'Interactive v3 Preview', interactive: true }
    ],
    links: [
      { label: 'Join iOS TestFlight', url: 'https://testflight.apple.com/join/hKGH8g8j', primary: true, icon: 'external' },
      { label: 'ourstops.app', url: 'https://ourstops.app', icon: 'external' },
      { label: 'App Store Soon', pending: true }
    ]
  },
  {
    id: 'passtheaux',
    num: '09',
    name: 'Pass the Aux',
    shortName: 'Pass the Aux',
    category: 'Social Music Game',
    status: 'live',
    statusLabel: 'Live on App Store',
    featured: false,
    platforms: ['iOS', 'iPadOS', 'Web & TV Cast'],
    icon: 'assets/icons/passtheaux.png',
    frameMode: 'passtheaux',
    accent: '#C8FF2E',
    cardBg: '#0E1C16',
    cardBg2: '#050809',
    cardGlow: 'rgba(200, 255, 46, 0.34)',
    tagline: 'Zero accounts. One private room. Battle for the aux.',
    pitch: 'Social music game for friends and couples: chill 1v1, 3+ Group Aux Battle, Aux Impostor, and Who Dropped This? Roulette with live Web and TV Cast sync.',
    description: 'Drop into a 4-letter room with zero sign-up and no music subscription required. Whisper-preview songs secretly through your iPhone earpiece, spin tracks back-to-back with live emoji reactions, cast to any TV, and let friends join straight from a browser.',
    highlights: [
      { label: '4 Adaptive Game Modes', text: 'Chill 1v1, 3+ Group Aux Battle (blind rounds, voting, sudden-death tiebreakers, winner perks), Aux Impostor, and Roulette.' },
      { label: 'Private Earpiece Preview & Live Cast', text: 'Whisper-preview picks through your iPhone earpiece so nobody nearby hears, then cast reveals to Google Cast or any TV browser.' },
      { label: 'Cross-Platform Rooms', text: 'Friends without the iOS app join the same 4-letter room at playpasstheaux.com with synced audio playback and Live Activities.' }
    ],
    arch: {
      client: 'Native SwiftUI + AVPlayer synced playback, Google Cast SDK, AirPlay external display, Bonjour Wi-Fi room discovery, Live Activities, and React/Vite web + TV Host SPA.',
      backend: 'Single Cloudflare Worker + SQLite Hibernating WebSocket Durable Object (AuxRoom) with server-side secret stripping, alarm() phase timers, and 3-tier Apple Music ES256 JWT / iTunes proxy.',
      highlight: 'Every state broadcast carries serverNow and playbackStartedAt anchors so late-joining TVs and phones seek to the exact same second with zero drift.'
    },
    stack: ['SwiftUI', 'Cloudflare Workers', 'Durable Objects', 'Google Cast', 'ActivityKit', 'React / Vite'],
    screens: [
      { label: 'Live Reveal', auxTab: 'reveal' },
      { label: 'Lobby & Modes', auxTab: 'lobby' }
    ],
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/app/id6849969461', primary: true, icon: 'apple' },
      { label: 'playpasstheaux.com', url: 'https://playpasstheaux.com', icon: 'external' }
    ]
  }
];

/* ==========================================================================
   State & DOM References
   ========================================================================== */
let activeIndex = 0;
let activeScreenIndex = 0;
let activeMode = 'product';
let activeFilter = 'all';

const railEl = document.getElementById('cartridge-rail');
const stageEl = document.getElementById('studio-stage');
const counterEl = document.getElementById('stage-counter');
const iconEl = document.getElementById('stage-icon');
const catalogEl = document.getElementById('stage-catalog');
const statusEl = document.getElementById('stage-status');
const statusTextEl = document.getElementById('stage-status-text');
const platformsEl = document.getElementById('stage-platforms');
const titleEl = document.getElementById('stage-title');
const taglineEl = document.getElementById('stage-tagline');
const descEl = document.getElementById('stage-desc');
const highlightsEl = document.getElementById('stage-highlights');
const archEl = document.getElementById('stage-arch');
const techPillsEl = document.getElementById('stage-tech-pills');
const actionsEl = document.getElementById('stage-actions');
const deviceMountEl = document.getElementById('device-mount');
const deviceOrbitEl = document.getElementById('device-orbit');
const imageWrapEl = document.getElementById('device-image-wrap');
const screenImgEl = document.getElementById('stage-screen-img');
const postbudSimEl = document.getElementById('postbud-sim');
const compatiSimEl = document.getElementById('compati-sim');
const auxSimEl = document.getElementById('aux-sim');
const ourstopsSimEl = document.getElementById('ourstops-sim');
const screenTabsEl = document.getElementById('screen-tabs');
const collectionGridEl = document.getElementById('collection-grid');
const footerDotsEl = document.getElementById('footer-dots');
const toastEl = document.getElementById('toast');

/* ==========================================================================
   SVG Icon Helpers
   ========================================================================== */
function iconSvg(kind) {
  if (kind === 'apple') {
    return '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.82 1.13-1.97 1.01-3.12-.98.04-2.17.65-2.87 1.48-.62.72-1.17 1.89-1.02 3.01 1.09.08 2.21-.55 2.88-1.37"/></svg>';
  }
  return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>';
}

/* ==========================================================================
   Build Cartridge Rail & Collection Grid
   ========================================================================== */
function renderRail() {
  railEl.innerHTML = APPS.map((app, index) => `
    <button
      type="button"
      class="cartridge-key ${index === activeIndex ? 'is-active' : ''}"
      role="tab"
      aria-selected="${index === activeIndex}"
      data-index="${index}"
      style="--key-accent: ${app.accent}"
    >
      <span class="cartridge-top">
        <span>${app.num}</span>
        <span class="cartridge-led ${app.status === 'soon' ? 'is-soon' : ''}" title="${app.statusLabel}"></span>
      </span>
      <img class="cartridge-icon" src="${app.icon}" alt="${app.name} icon" width="46" height="46" loading="eager">
      <span class="cartridge-name">${app.shortName}</span>
      <span class="cartridge-bar" aria-hidden="true"></span>
    </button>
  `).join('');

  railEl.querySelectorAll('.cartridge-key').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectApp(Number(btn.dataset.index));
    });
  });
}

function renderCollection() {
  collectionGridEl.innerHTML = APPS.map((app, index) => {
    const firstExternal = app.links.find((l) => l.url);
    let previewInner;
    if (app.frameMode === 'interactive') {
      previewInner = `
        <div class="card-ourstops-art" aria-hidden="true">
          <div class="mini-trail-bar">
            <span>OURSTOPS V3</span>
            <span>GPS LOCK</span>
          </div>
          <svg class="mini-trail-map" viewBox="0 0 180 76" fill="none">
            <rect width="180" height="76" rx="8" fill="#FAF0E4"/>
            <path d="M16 60C48 58 64 36 96 34C126 32 146 22 164 14" stroke="#E8533A" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="5 5"/>
            <circle cx="18" cy="60" r="4.5" fill="#2D6A4F" stroke="#FFF" stroke-width="1.5"/>
            <circle cx="96" cy="34" r="5.5" fill="#E8533A" stroke="#FFF" stroke-width="1.8"/>
            <circle cx="164" cy="14" r="4.5" fill="#F5A623" stroke="#FFF" stroke-width="1.5"/>
          </svg>
          <span class="mini-trail-pill">Interactive Demo Inside</span>
        </div>
      `;
    } else if (app.frameMode === 'postbud3') {
      previewInner = `
        <div class="card-postbud-art" aria-hidden="true">
          <div class="mini-pb-top">
            <span>PostBud 3.0</span>
            <span class="mini-pb-pill">On-Device</span>
          </div>
          <img class="mini-pb-frame" src="assets/screens/postbud-frame.jpg" alt="PostBud 3.0 on-device cut preview" loading="lazy">
          <div class="mini-pb-dots">
            <span style="background:#4FAEEB"></span>
            <span style="background:#4AD1A3"></span>
            <span style="background:#A392F5"></span>
            <span style="background:#F07EA8"></span>
            <span style="background:#F2C44B"></span>
            <span style="background:#F2826B"></span>
          </div>
        </div>
      `;
    } else if (app.frameMode === 'compati2') {
      previewInner = `
        <div class="card-compati-art" aria-hidden="true">
          <div class="mini-cp-hero">
            <span>SAME WAVELENGTH</span>
            <strong>86%</strong>
          </div>
          <div class="mini-cp-pills">
            <span>81% Art</span>
            <span>92% Gen</span>
            <span>88% Era</span>
          </div>
          <div class="mini-cp-liner">&#10022; Velvet Frequencies</div>
        </div>
      `;
    } else if (app.frameMode === 'passtheaux') {
      previewInner = `
        <div class="card-aux-art" aria-hidden="true">
          <div class="mini-aux-top">
            <span>ROOM AUX7</span>
            <span>BLIND</span>
          </div>
          <div class="mini-aux-disc"><div class="mini-aux-core"></div></div>
          <span class="mini-aux-pill">Live Web + TV Sync</span>
        </div>
      `;
    } else {
      previewInner = `<img class="card-shot" src="${app.screens[0].src}" alt="${app.screens[0].alt}" loading="lazy">`;
    }

    const extAction = firstExternal
      ? `<a class="card-ext-link" href="${firstExternal.url}" target="_blank" rel="noopener noreferrer">${firstExternal.label} &nearr;</a>`
      : `<span class="card-ext-muted">App Store Soon</span>`;

    return `
      <article
        class="app-card ${app.featured ? 'is-featured' : ''}"
        data-status="${app.status}"
        style="--card-bg:${app.cardBg}; --card-bg-2:${app.cardBg2}; --card-glow:${app.cardGlow};"
      >
        <div class="card-preview" data-inspect="${index}" role="button" tabindex="0" aria-label="Inspect ${app.name} in Interactive Stage">
          <span class="card-catalog">NO. ${app.num}</span>
          <span class="card-status-pill ${app.status === 'soon' ? 'is-soon' : ''}">${app.statusLabel}</span>
          ${previewInner}
        </div>
        <div class="card-body">
          <div class="card-head-row">
            <img class="card-icon" src="${app.icon}" alt="${app.name} icon" width="44" height="44" loading="lazy">
            <div class="card-title-group">
              <h3 class="card-title">${app.name}</h3>
              <span class="card-category">${app.category} · ${app.platforms.join(' / ')}</span>
            </div>
          </div>
          <p class="card-pitch">${app.pitch}</p>
          <div class="card-footer">
            <button type="button" class="card-stage-btn" data-inspect="${index}">
              Inspect in Stage <span aria-hidden="true">&uarr;</span>
            </button>
            ${extAction}
          </div>
        </div>
      </article>
    `;
  }).join('');

  collectionGridEl.querySelectorAll('[data-inspect]').forEach((el) => {
    const activate = () => {
      const idx = Number(el.dataset.inspect);
      selectApp(idx);
      document.getElementById('stage').scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    el.addEventListener('click', activate);
    if (el.getAttribute('role') === 'button') {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });
    }
  });
}

function renderFooterDots() {
  footerDotsEl.innerHTML = APPS.map((app, idx) => `
    <button
      type="button"
      class="palette-dot"
      style="background:${app.accent}"
      title="Jump to ${app.name}"
      aria-label="Jump to ${app.name}"
      data-index="${idx}"
    ></button>
  `).join('');

  footerDotsEl.querySelectorAll('.palette-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      selectApp(Number(dot.dataset.index));
      document.getElementById('stage').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ==========================================================================
   Select & Render Active App in Chromatic Stage
   ========================================================================== */
function selectApp(index, updateHash = true) {
  activeIndex = (index + APPS.length) % APPS.length;
  activeScreenIndex = 0;
  const app = APPS[activeIndex];

  // Update dock keys
  railEl.querySelectorAll('.cartridge-key').forEach((key, idx) => {
    const isActive = idx === activeIndex;
    key.classList.toggle('is-active', isActive);
    key.setAttribute('aria-selected', String(isActive));
  });

  counterEl.textContent = `${app.num} / 09`;
  stageEl.setAttribute('data-app', app.id);

  // Sync or clear custom PostBud 3.0 Bud color override
  if (app.id === 'postbud') {
    const activeBud = postbudSimEl.getAttribute('data-bud') || 'blue';
    const budTheme = BUD_THEMES[activeBud];
    if (budTheme) {
      stageEl.style.setProperty('--stage-accent', budTheme.accent);
      stageEl.style.setProperty('--stage-glow-a', budTheme.glow);
      iconEl.src = budTheme.icon;
    }
  } else {
    stageEl.style.removeProperty('--stage-accent');
    stageEl.style.removeProperty('--stage-glow-a');
    iconEl.src = app.icon;
  }

  // Meta & Copy
  iconEl.alt = `${app.name} app icon`;
  catalogEl.textContent = `APP ${app.num}`;
  statusTextEl.textContent = app.statusLabel;
  statusEl.classList.toggle('is-soon', app.status === 'soon');

  platformsEl.innerHTML = app.platforms
    .map((p) => `<span class="platform-chip">${p}</span>`)
    .join('');

  titleEl.textContent = app.name;
  taglineEl.textContent = app.tagline;
  descEl.textContent = app.description;

  highlightsEl.innerHTML = app.highlights
    .map((h) => `<li><span><strong>${h.label}:</strong> ${h.text}</span></li>`)
    .join('');

  // Architecture / Under the Hood
  archEl.innerHTML = `
    <div class="arch-card">
      <span class="arch-label">Client Engineering</span>
      <p class="arch-text">${app.arch.client}</p>
    </div>
    <div class="arch-card">
      <span class="arch-label">Backend &amp; AI Pipeline</span>
      <p class="arch-text">${app.arch.backend}</p>
    </div>
    <div class="arch-card">
      <span class="arch-label">Favorite Engineering Detail</span>
      <p class="arch-text">${app.arch.highlight}</p>
    </div>
  `;

  techPillsEl.innerHTML = app.stack
    .map((s) => `<span class="tech-pill">${s}</span>`)
    .join('');

  // Actions
  actionsEl.innerHTML = app.links.map((link) => {
    if (link.pending) {
      return `<span class="stage-btn stage-btn-pending">${link.label}</span>`;
    }
    return `
      <a
        class="stage-btn ${link.primary ? 'stage-btn-primary' : ''}"
        href="${link.url}"
        target="_blank"
        rel="noopener noreferrer"
      >
        ${iconSvg(link.icon)}
        <span>${link.label}</span>
      </a>
    `;
  }).join('');

  // Hardware Mount & Screen
  deviceMountEl.setAttribute('data-frame', app.frameMode);
  imageWrapEl.classList.add('is-hidden');
  postbudSimEl.classList.add('is-hidden');
  compatiSimEl.classList.add('is-hidden');
  auxSimEl.classList.add('is-hidden');
  ourstopsSimEl.classList.add('is-hidden');

  if (app.frameMode === 'interactive') {
    ourstopsSimEl.classList.remove('is-hidden');
    screenTabsEl.innerHTML = '<span class="screen-pill is-active">Live v3 Prototype · Tap Seal Inside Phone</span>';
  } else if (app.frameMode === 'postbud3') {
    postbudSimEl.classList.remove('is-hidden');
    renderScreenTabs(app);
    setPostBudTab(0);
  } else if (app.frameMode === 'compati2') {
    compatiSimEl.classList.remove('is-hidden');
    renderScreenTabs(app);
    setCompatiTab(0);
  } else if (app.frameMode === 'passtheaux') {
    auxSimEl.classList.remove('is-hidden');
    renderScreenTabs(app);
    setAuxTab(0);
  } else {
    imageWrapEl.classList.remove('is-hidden');
    renderScreenTabs(app);
    setScreen(0, false);
  }

  // Deep link hash
  if (updateHash && history.replaceState) {
    history.replaceState(null, '', `#app=${app.id}`);
  }
}

function renderScreenTabs(app) {
  screenTabsEl.innerHTML = app.screens.map((sc, i) => `
    <button
      type="button"
      class="screen-pill ${i === activeScreenIndex ? 'is-active' : ''}"
      data-screen="${i}"
    >${sc.label}</button>
  `).join('');

  screenTabsEl.querySelectorAll('.screen-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      const idx = Number(pill.dataset.screen);
      if (app.frameMode === 'postbud3') {
        setPostBudTab(idx);
      } else if (app.frameMode === 'compati2') {
        setCompatiTab(idx);
      } else if (app.frameMode === 'passtheaux') {
        setAuxTab(idx);
      } else {
        setScreen(idx, true);
      }
    });
  });
}

function setAuxTab(idx) {
  const app = APPS[activeIndex];
  const target = app.screens[idx];
  if (!target || !target.auxTab) return;
  activeScreenIndex = idx;

  screenTabsEl.querySelectorAll('.screen-pill').forEach((pill, i) => {
    pill.classList.toggle('is-active', i === idx);
  });

  document.getElementById('aux-view-reveal').classList.toggle('is-hidden', target.auxTab !== 'reveal');
  document.getElementById('aux-view-lobby').classList.toggle('is-hidden', target.auxTab !== 'lobby');
}

function setCompatiTab(idx) {
  const app = APPS[activeIndex];
  const target = app.screens[idx];
  if (!target || !target.cpTab) return;
  activeScreenIndex = idx;

  screenTabsEl.querySelectorAll('.screen-pill').forEach((pill, i) => {
    pill.classList.toggle('is-active', i === idx);
  });

  document.getElementById('cp-view-score').classList.toggle('is-hidden', target.cpTab !== 'score');
  document.getElementById('cp-view-liner').classList.toggle('is-hidden', target.cpTab !== 'liner');
  document.getElementById('cp-view-dna').classList.toggle('is-hidden', target.cpTab !== 'dna');
  document.getElementById('cp-view-mixtape').classList.toggle('is-hidden', target.cpTab !== 'mixtape');
}

function setPostBudTab(idx) {
  const app = APPS[activeIndex];
  const target = app.screens[idx];
  if (!target || !target.pbTab) return;
  activeScreenIndex = idx;

  screenTabsEl.querySelectorAll('.screen-pill').forEach((pill, i) => {
    pill.classList.toggle('is-active', i === idx);
  });

  document.getElementById('pb-view-editor').classList.toggle('is-hidden', target.pbTab !== 'editor');
  document.getElementById('pb-view-home').classList.toggle('is-hidden', target.pbTab !== 'home');
  document.getElementById('pb-view-themes').classList.toggle('is-hidden', target.pbTab !== 'themes');
}

function setScreen(screenIdx, animate) {
  const app = APPS[activeIndex];
  if (!app.screens[screenIdx] || app.screens[screenIdx].interactive) return;
  activeScreenIndex = screenIdx;
  const target = app.screens[screenIdx];

  screenTabsEl.querySelectorAll('.screen-pill').forEach((pill, i) => {
    pill.classList.toggle('is-active', i === screenIdx);
  });

  if (animate) {
    screenImgEl.classList.add('is-fading');
    setTimeout(() => {
      screenImgEl.src = target.src;
      screenImgEl.alt = target.alt;
      screenImgEl.classList.remove('is-fading');
    }, 140);
  } else {
    screenImgEl.src = target.src;
    screenImgEl.alt = target.alt;
  }
}

/* ==========================================================================
   Mode Switch (Product vs Under the Hood)
   ========================================================================== */
function setStageMode(mode) {
  activeMode = mode;
  document.querySelectorAll('.mode-tab').forEach((tab) => {
    const isMatch = tab.dataset.mode === mode;
    tab.classList.toggle('is-active', isMatch);
    tab.setAttribute('aria-selected', String(isMatch));
  });
  document.getElementById('panel-product').classList.toggle('is-hidden', mode !== 'product');
  document.getElementById('panel-tech').classList.toggle('is-hidden', mode !== 'tech');
}

document.querySelectorAll('.mode-tab').forEach((tab) => {
  tab.addEventListener('click', () => setStageMode(tab.dataset.mode));
});

/* ==========================================================================
   PostBud 3.0 Live Interactive Controls (Presets, Captions, Light/Dark, 6 Bud Themes)
   ========================================================================== */
const BUD_THEMES = {
  blue: { accent: '#7CC4EF', glow: 'rgba(124, 196, 239, 0.28)', icon: 'assets/icons/bud-blue.png' },
  mint: { accent: '#5EE0B4', glow: 'rgba(94, 224, 180, 0.28)', icon: 'assets/icons/bud-mint.png' },
  lavender: { accent: '#B4A5FA', glow: 'rgba(180, 165, 250, 0.28)', icon: 'assets/icons/bud-lavender.png' },
  pink: { accent: '#F48FB4', glow: 'rgba(244, 143, 180, 0.28)', icon: 'assets/icons/bud-pink.png' },
  butter: { accent: '#F6CD5D', glow: 'rgba(246, 205, 93, 0.26)', icon: 'assets/icons/bud-butter.png' },
  coral: { accent: '#F5907A', glow: 'rgba(245, 144, 122, 0.28)', icon: 'assets/icons/bud-coral.png' }
};

const pbSchemeBtn = document.getElementById('pb-scheme-btn');
pbSchemeBtn.addEventListener('click', () => {
  const isLight = postbudSimEl.getAttribute('data-scheme') === 'light';
  const next = isLight ? 'dark' : 'light';
  postbudSimEl.setAttribute('data-scheme', next);
  pbSchemeBtn.textContent = next === 'light' ? 'Light' : 'Dark';
});

const pbDurationEl = document.getElementById('pb-duration');
const pbBeatsCountEl = document.getElementById('pb-beats-count');
const pbTrackFillEl = document.getElementById('pb-track-fill');

document.querySelectorAll('.pb-chip[data-preset]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pb-chip[data-preset]').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    pbDurationEl.textContent = btn.dataset.dur;
    pbBeatsCountEl.textContent = `${btn.dataset.clips} clips in cut`;
    const widths = { auto: '38%', '30s': '28%', '60s': '62%', '90s': '84%' };
    pbTrackFillEl.style.width = widths[btn.dataset.preset] || '38%';
  });
});

const pbCaptionsBtn = document.getElementById('pb-captions-btn');
const pbCaptionIndicator = document.getElementById('pb-caption-indicator');
pbCaptionsBtn.addEventListener('click', () => {
  const next = pbCaptionsBtn.getAttribute('aria-pressed') !== 'true';
  pbCaptionsBtn.setAttribute('aria-pressed', String(next));
  pbCaptionIndicator.textContent = next ? 'Captions On' : 'Captions Off';
  pbCaptionIndicator.style.opacity = next ? '1' : '0.45';
});

document.querySelectorAll('#pb-color-grid .pb-color-opt').forEach((opt) => {
  opt.addEventListener('click', () => {
    const color = opt.dataset.bud;
    const theme = BUD_THEMES[color];
    if (!theme) return;
    postbudSimEl.setAttribute('data-bud', color);
    document.querySelectorAll('#pb-color-grid .pb-color-opt').forEach((o) => {
      o.classList.toggle('is-active', o === opt);
    });
    document.getElementById('pb-home-bud').src = theme.icon;
    document.getElementById('pb-theme-bud').src = theme.icon;
    if (APPS[activeIndex].id === 'postbud') {
      iconEl.src = theme.icon;
      stageEl.style.setProperty('--stage-accent', theme.accent);
      stageEl.style.setProperty('--stage-glow-a', theme.glow);
    }
  });
});

/* ==========================================================================
   Compati v2 Live Interactive Controls (Audio Preview & Mixtape Save)
   ========================================================================== */
const cpPreviewBtn = document.getElementById('cp-preview-btn');
const cpPlayIcon = document.getElementById('cp-play-icon');
const cpPreviewTag = document.getElementById('cp-preview-tag');

cpPreviewBtn.addEventListener('click', () => {
  const playing = cpPreviewBtn.classList.toggle('is-playing');
  cpPreviewBtn.setAttribute('aria-pressed', String(playing));
  cpPlayIcon.textContent = playing ? '||' : '▶';
  cpPreviewTag.textContent = playing ? 'Playing' : '30s';
});

const cpSaveMixtapeBtn = document.getElementById('cp-save-mixtape-btn');
cpSaveMixtapeBtn.addEventListener('click', () => {
  const saved = cpSaveMixtapeBtn.classList.toggle('is-saved');
  cpSaveMixtapeBtn.textContent = saved ? '✓ Saved to Apple Music' : '+ Save Mixtape to Apple Music';
});

/* ==========================================================================
   Pass the Aux Live Interactive Controls (Reactions & Game Modes)
   ========================================================================== */
const auxReactHint = document.getElementById('aux-react-hint');
document.querySelectorAll('.aux-react-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const countEl = btn.querySelector('.aux-count');
    if (countEl) {
      countEl.textContent = String(Number(countEl.textContent) + 1);
    }
    auxReactHint.textContent = 'Reaction broadcast to room & TV!';
  });
});

const AUX_MODES = {
  battle: '<strong>3+ Group Battle:</strong> Blind rounds, live voting, sudden-death tiebreakers, winner perks, and Rotating Crown.',
  impostor: '<strong>Aux Impostor:</strong> Everyone answers the same prompt except one secret Impostor who gets a twist prompt. Spot who bluffed.',
  roulette: '<strong>Who Dropped This?:</strong> Tracks spin blind while the crew guesses which friend secretly queued each song.'
};

const auxModeDesc = document.getElementById('aux-mode-desc');
document.querySelectorAll('.aux-mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.aux-mode-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
    if (AUX_MODES[btn.dataset.auxMode]) {
      auxModeDesc.innerHTML = AUX_MODES[btn.dataset.auxMode];
    }
  });
});

/* ==========================================================================
   OurStops Live Interactive Wax Seal
   ========================================================================== */
const osRevealBtn = document.getElementById('os-reveal-btn');
const osUnlockedState = document.getElementById('os-unlocked-state');
const osRadarStatus = document.getElementById('os-radar-status');

osRevealBtn.addEventListener('click', () => {
  const isOpen = osRevealBtn.classList.toggle('is-opened');
  osRevealBtn.setAttribute('aria-pressed', String(isOpen));
  osUnlockedState.setAttribute('aria-hidden', String(!isOpen));
  osRadarStatus.textContent = isOpen ? 'Unlocked · Saved' : 'Arrived · 12 ft';
});

/* ==========================================================================
   Subtle 3D Hardware Tilt on Hover
   ========================================================================== */
if (window.matchMedia('(pointer: fine)').matches) {
  deviceOrbitEl.addEventListener('pointermove', (e) => {
    const rect = deviceOrbitEl.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = x * 11;
    const rotateX = -y * 9;
    deviceMountEl.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
  });

  deviceOrbitEl.addEventListener('pointerleave', () => {
    deviceMountEl.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });
}

/* ==========================================================================
   Transport, Keyboard Shortcuts, Filter Pills, Career Accordion
   ========================================================================== */
document.getElementById('btn-prev').addEventListener('click', () => selectApp(activeIndex - 1));
document.getElementById('btn-next').addEventListener('click', () => selectApp(activeIndex + 1));

const heroCluster = document.getElementById('hero-icon-cluster');
if (heroCluster) {
  heroCluster.addEventListener('click', () => {
    selectApp(activeIndex + 1);
  });
}

document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;

  if (e.key >= '1' && e.key <= '9') {
    selectApp(Number(e.key) - 1);
  } else if (e.key === 'ArrowRight') {
    selectApp(activeIndex + 1);
  } else if (e.key === 'ArrowLeft') {
    selectApp(activeIndex - 1);
  }
});

// Collection filters
document.querySelectorAll('.filter-pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    activeFilter = pill.dataset.filter;
    document.querySelectorAll('.filter-pill').forEach((p) => {
      p.classList.toggle('is-active', p === pill);
    });
    collectionGridEl.querySelectorAll('.app-card').forEach((card) => {
      const match = activeFilter === 'all' || card.dataset.status === activeFilter;
      card.classList.toggle('is-hidden', !match);
    });
  });
});

// Career ledger accordions
document.querySelectorAll('.ledger-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const item = trigger.closest('.ledger-item');
    const willOpen = !item.classList.contains('is-open');
    item.classList.toggle('is-open', willOpen);
    trigger.setAttribute('aria-expanded', String(willOpen));
  });
});

/* ==========================================================================
   Live NYC Clock & Copy Email Toast
   ========================================================================== */
function updateClock() {
  const clockEl = document.getElementById('ny-clock');
  if (!clockEl) return;
  try {
    const now = new Date();
    const formatted = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      hour: 'numeric',
      minute: '2-digit',
      timeZoneName: 'short'
    }).format(now);
    clockEl.textContent = formatted;
  } catch (_) {
    clockEl.textContent = 'New York';
  }
}

let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2400);
}

const copyBtn = document.getElementById('copy-email-btn');
const copyLabel = document.getElementById('copy-email-label');

copyBtn.addEventListener('click', async () => {
  const email = 'chrisvaneron@gmail.com';
  try {
    await navigator.clipboard.writeText(email);
    copyLabel.textContent = 'Copied chrisvaneron@gmail.com';
    showToast('Email copied to clipboard');
    setTimeout(() => {
      copyLabel.textContent = email;
    }, 2200);
  } catch (_) {
    window.location.href = `mailto:${email}`;
  }
});

/* ==========================================================================
   Init (Supports Deep Links like #app=postbud)
   ========================================================================== */
renderRail();
renderCollection();
renderFooterDots();
updateClock();
setInterval(updateClock, 30000);

const hashMatch = window.location.hash.match(/^#app=([a-z0-9-]+)$/i);
if (hashMatch) {
  const foundIdx = APPS.findIndex((a) => a.id === hashMatch[1].toLowerCase());
  selectApp(foundIdx >= 0 ? foundIdx : 0, false);
} else {
  selectApp(0, false);
}
