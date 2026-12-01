import {
  Wheat, Users, Banknote, Truck, Languages, Globe2, TrendingUp, Smartphone, Cpu,
  GraduationCap, Bot, Wallet, Mic, ShieldCheck, Landmark, Store, BrainCircuit,
  BadgeDollarSign, UserRound, Compass, Search, Boxes, Layers, Accessibility,
} from 'lucide-react'

export const meta = {
  categories: ['Marketplace', 'AI', 'Logistics', 'FinTech', 'Agriculture'],
  title: 'African Agricultural Operating System (AAOS)',
  summary:
    'A multilingual, voice-first platform connecting African farmers with buyers, logistics providers, financial services, and agricultural intelligence.',
  status: 'Concept / MVP Planning',
  role: 'Founder / Product Designer / Architect',
  timeline: '2026',
  github: 'https://github.com/amansoni/projects',
}

export const overview = [
  { label: 'Problem being solved', text: 'Smallholder farmers are cut off from fair markets, transport, credit and advice by language, logistics and payment barriers.' },
  { label: 'Target users', text: 'Smallholder farmers, agricultural buyers and processors, transport providers, and lenders and insurers.' },
  { label: 'Key features', text: 'Multilingual marketplace, voice-first UX, AI crop advisor, logistics matching, mobile-money payments, insurance and credit.' },
  { label: 'Expected outcomes', text: 'Higher farmer income, less post-harvest loss, and a financial footprint for millions of unbanked farmers.' },
]

export const problems = [
  { icon: Store, title: 'Market access', text: 'Farmers depend on middlemen who capture much of the value and set the price.', stat: 'Middlemen', color: '#00A86B' },
  { icon: Languages, title: 'Language barriers', text: 'Hundreds of local languages; most tools and trade platforms speak only English or French.', stat: '30+ languages', color: '#F4B400' },
  { icon: Truck, title: 'Logistics', text: 'Poor roads, scarce storage and no cold chain mean produce spoils before it sells.', stat: 'Post-harvest loss', color: '#2563EB' },
  { icon: Banknote, title: 'Financial inclusion', text: 'Cash-based sales leave no credit history, so loans and insurance stay out of reach.', stat: 'Cash economy', color: '#ec4899' },
  { icon: Accessibility, title: 'Digital literacy', text: 'Text-heavy apps exclude low-literacy and first-time smartphone users.', stat: 'Voice needed', color: '#a855f7' },
]

export const opportunities = [
  { icon: Wheat, big: '$1T', title: 'African food & agribusiness', text: 'One of the largest and fastest-growing food economies in the world.', color: '#00A86B' },
  { icon: Smartphone, big: 'Mobile', title: 'Growing connectivity', text: 'Smartphone and mobile internet coverage keeps expanding into rural areas.', color: '#2563EB' },
  { icon: BrainCircuit, big: 'AI', title: 'AI adoption', text: 'Speech and translation models now make voice-first apps viable in local languages.', color: '#a855f7' },
  { icon: Wallet, big: 'Payments', title: 'Digital payments growth', text: 'Mobile money gives a ready-made payment rail for farmers and buyers.', color: '#F4B400' },
  { icon: Globe2, big: 'AfCFTA', title: 'Trade opportunities', text: 'Continental free trade lowers barriers for cross-border agricultural trade.', color: '#14b8a6' },
]

export const modules = [
  { id: 'marketplace', icon: Store, name: 'Marketplace', color: '#00A86B', purpose: 'Connect farmers directly to verified buyers across borders.', value: 'Transparent pricing, escrowed payments and no middleman margin.', impact: 'Higher price realisation for farmers' },
  { id: 'training', icon: GraduationCap, name: 'Training', color: '#F4B400', purpose: 'Deliver agronomy and business skills in local languages.', value: 'Bite-sized audio and video lessons that work offline.', impact: 'Better yields and quality' },
  { id: 'voice', icon: Mic, name: 'Voice Assistant', color: '#14b8a6', purpose: 'Make every feature usable by speaking, not typing.', value: 'Voice-first UX in 30+ languages for low-literacy users.', impact: 'Access for people text UIs exclude' },
  { id: 'logistics', icon: Truck, name: 'Logistics', color: '#2563EB', purpose: 'Match produce to transport, storage and cold-chain capacity.', value: 'Shared loads, route optimisation and tracked deliveries.', impact: 'Lower spoilage and transport cost' },
  { id: 'ai', icon: Bot, name: 'AI Advisory', color: '#a855f7', purpose: 'Turn weather, soil and market data into daily decisions.', value: 'Crop, price and planting advice personalised to each plot.', impact: 'More yield with fewer inputs' },
  { id: 'finance', icon: Landmark, name: 'Financial Services', color: '#ec4899', purpose: 'Payments, credit and insurance built on transaction history.', value: 'Mobile-money-native rails and data-driven credit scoring.', impact: 'Financial inclusion at scale' },
]

export const sam = ['Nigeria', 'Ghana', "Côte d'Ivoire"]

// Illustrative planning scenario, not a forecast
export const growth = [
  { year: 2026, farmers: 0.05, buyers: 0.5 },
  { year: 2027, farmers: 0.3, buyers: 3 },
  { year: 2028, farmers: 1.0, buyers: 10 },
  { year: 2029, farmers: 2.8, buyers: 28 },
  { year: 2030, farmers: 5.0, buyers: 50 },
]

export const features = [
  { icon: Store, title: 'Marketplace', problem: 'Farmers lack direct access to buyers.', capability: 'List, search and negotiate in any language with live translation.', outcome: 'Fair prices and cross-border sales.', color: '#00A86B' },
  { icon: Truck, title: 'Logistics', problem: 'Transport is costly, fragmented and unreliable.', capability: 'Book shared transport, storage and cold chain.', outcome: 'Lower costs and far less spoilage.', color: '#2563EB' },
  { icon: GraduationCap, title: 'Training', problem: 'Extension services reach too few farmers.', capability: 'Audio-visual courses and peer communities, offline-ready.', outcome: 'Better practices adopted at scale.', color: '#F4B400' },
  { icon: Mic, title: 'Voice Layer', problem: 'Text apps exclude low-literacy users.', capability: 'Speak to list crops, check prices and get paid.', outcome: 'Full access without reading or typing.', color: '#14b8a6' },
  { icon: Cpu, title: 'AI Recommendations', problem: 'Farmers lack timely, local agronomic advice.', capability: 'Personalised planting, pest and price guidance.', outcome: 'Higher yields, lower input waste.', color: '#a855f7' },
  { icon: Smartphone, title: 'Payments', problem: 'Cash payments are risky and untraceable.', capability: 'Escrow and instant settlement via mobile money.', outcome: 'Safe, fast payments and a financial footprint.', color: '#f97316' },
  { icon: ShieldCheck, title: 'Insurance', problem: 'Climate shocks wipe out smallholder income.', capability: 'Parametric, weather-indexed micro-insurance.', outcome: 'Resilience to drought and flood.', color: '#ec4899' },
  { icon: BadgeDollarSign, title: 'Credit', problem: 'No credit history to borrow against.', capability: 'Transaction-based scoring for input and working-capital loans.', outcome: 'Affordable capital to grow.', color: '#eab308' },
]

export const roadmap = [
  { phase: 1, title: 'Marketplace MVP', goals: 'Validate direct farmer-to-buyer trade on one West Africa to South Africa corridor.', deliverables: 'Listings, buyer discovery, escrowed payments.' },
  { phase: 2, title: 'Voice & Language Expansion', goals: 'Make the platform usable by anyone, in their language.', deliverables: 'Voice assistant, speech-to-text, translation for 10+ languages.' },
  { phase: 3, title: 'Logistics Network', goals: 'Close the physical gap between supply and demand.', deliverables: 'Transport and storage partners, tracking, load matching.' },
  { phase: 4, title: 'Training Platform', goals: 'Raise yields and quality with accessible education.', deliverables: 'Course library, offline content, certification badges.' },
  { phase: 5, title: 'AI Recommendation Engine', goals: 'Deliver hyper-local, data-driven decisions.', deliverables: 'Crop advisor, price forecasting, GIS plot insights.' },
  { phase: 6, title: 'Financial Services', goals: 'Unlock credit, insurance and savings.', deliverables: 'Credit scoring, parametric insurance, lender integrations.' },
  { phase: 7, title: 'Pan-African Expansion', goals: 'Scale to 20+ countries and 30+ languages.', deliverables: 'Regional hubs, AfCFTA compliance, partner ecosystem.' },
]

export const impactMetrics = [
  { to: 5, suffix: 'M+', label: 'Farmers' },
  { to: 50, suffix: 'K+', label: 'Buyers' },
  { to: 30, suffix: '+', label: 'Languages' },
  { to: 20, suffix: '+', label: 'Countries' },
]

export const impactCards = [
  { icon: TrendingUp, title: 'Higher farmer income', text: 'Direct market access captures value lost to intermediaries.' },
  { icon: Landmark, title: 'Reduced poverty', text: 'Stronger rural incomes lift households and communities.' },
  { icon: Wheat, title: 'Improved food security', text: 'Less waste and better distribution feed more people.' },
  { icon: Banknote, title: 'Financial inclusion', text: 'Payments, credit and insurance for the unbanked.' },
  { icon: UserRound, title: 'Women empowerment', text: 'Women farmers gain independent market and financial access.' },
  { icon: Users, title: 'Stronger buyer supply', text: 'Buyers get reliable, traceable supply from new regions.' },
]

export const lessons = [
  { icon: Compass, title: 'Product thinking', text: 'Starting from one corridor and one painful job (selling a crop at a fair price) keeps a huge vision shippable. The operating-system story only works if the marketplace MVP earns trust first.' },
  { icon: Search, title: 'Market research', text: 'Sizing TAM, SAM and SOM forced me to separate the headline market from the reachable one, and to treat every number as an assumption to validate with real farmers.' },
  { icon: Layers, title: 'Platform design', text: 'Two-sided platforms need liquidity before features. Sequencing modules by what unlocks the next one (trade, then logistics, then finance) shaped the roadmap.' },
  { icon: Languages, title: 'Multilingual UX', text: 'Language is a product surface, not a translation layer. Voice, icons and short flows matter more than perfect copy for low-literacy users.' },
  { icon: Bot, title: 'AI opportunities', text: 'AI is most valuable where data is scarce and decisions are frequent: advice, price signals and credit scoring. It must degrade gracefully when connectivity does not.' },
  { icon: Boxes, title: 'Systems architecture', text: 'Modular services behind a single API let payments, logistics and AI evolve independently, and keep the door open for partners to plug in.' },
]

export const techBadges = ['React', 'Next.js', 'TypeScript', 'PostgreSQL', 'Python', 'Azure', 'OpenAI', 'GIS Mapping', 'Mobile Money APIs']
