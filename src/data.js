import {
  Wheat, Users, Banknote, Truck, Languages, Globe2, TrendingUp, Smartphone, Cpu, Handshake,
  ShoppingCart, GraduationCap, Bot, Wallet, Mic, ShieldCheck, Landmark, Layers,
  Sprout, Route, Coins, Store, MapPin, BrainCircuit, BadgeDollarSign, UserRound,
} from 'lucide-react'

export const heroStats = [
  { label: 'Market Size', to: 1, prefix: '$', suffix: 'T+' },
  { label: 'Target Farmers', to: 5, suffix: 'M+' },
  { label: 'Languages', to: 30, suffix: '+' },
  { label: 'Countries', to: 20, suffix: '+' },
]

export const problemStats = [
  { icon: Wheat, to: 80, suffix: '%+', text: 'of food in Sub-Saharan Africa is produced by smallholder farmers', color: '#00A86B' },
  { icon: Users, to: 60, suffix: '%', text: "Agriculture remains one of Africa's largest employers (approx. share of workforce)", color: '#F4B400' },
  { icon: Banknote, to: 0, suffix: '', display: 'Millions', text: 'still receive agricultural payments in cash', color: '#2563EB' },
  { icon: Truck, to: 0, suffix: '', display: '3 Barriers', text: 'Logistics, language and market-access barriers hold farmers back', color: '#ef4444' },
]

export const brokenChain = [
  { icon: Sprout, title: 'Farmer', metric: 'Produces 80%+ of food', color: '#00A86B' },
  { icon: Handshake, title: 'Middlemen', metric: 'Capture 30–50% of value', color: '#F4B400' },
  { icon: Route, title: 'Market Friction', metric: 'Up to 40% post-harvest loss', color: '#f97316' },
  { icon: Coins, title: 'Low Income', metric: 'Most live on < $3/day', color: '#ef4444' },
]

export const whyNow = [
  { icon: Wheat, title: 'Growing Food Demand', text: "Africa's population is on track to double by 2050, driving the fastest-growing food demand on earth." },
  { icon: Smartphone, title: 'Mobile Money Expansion', text: 'Africa leads the world in mobile money, creating payment rails for the unbanked.' },
  { icon: BrainCircuit, title: 'AI & Voice Technology', text: 'Low-resource language models finally make voice-first apps viable in 30+ languages.' },
  { icon: Globe2, title: 'AfCFTA Trade Integration', text: 'The world\u2019s largest free trade area by countries is dismantling intra-African tariffs.' },
  { icon: TrendingUp, title: 'Digital Agriculture Adoption', text: 'Smartphone and agritech adoption is compounding across farming communities.' },
]

export const timeline = [
  { year: '2025', text: 'Foundation: MVP & pilot corridors' },
  { year: '2026', text: 'Voice & language layer live' },
  { year: '2027', text: 'Logistics + training at scale' },
  { year: '2028', text: 'Financial services unlocked' },
  { year: '2030', text: 'Pan-African operating system' },
]

export const modules = [
  { id: 'marketplace', icon: Store, name: 'Marketplace', color: '#00A86B', purpose: 'Connect farmers directly to verified buyers across borders.', value: 'Transparent pricing, escrowed payments and no middleman margin.', impact: '+25–40% farmer price realisation' },
  { id: 'training', icon: GraduationCap, name: 'Training', color: '#F4B400', purpose: 'Deliver agronomy and business skills in local languages.', value: 'Bite-sized audio and video lessons that work offline.', impact: 'Yield uplift of 20%+ for trained farmers' },
  { id: 'logistics', icon: Truck, name: 'Logistics', color: '#2563EB', purpose: 'Match produce to transport, storage and cold chain capacity.', value: 'Shared loads, route optimisation and tracked deliveries.', impact: 'Post-harvest loss cut by half' },
  { id: 'ai', icon: Bot, name: 'AI', color: '#a855f7', purpose: 'Turn weather, soil and market data into daily decisions.', value: 'Crop, price and planting advice personalised to each plot.', impact: 'Better yields with fewer inputs' },
  { id: 'finance', icon: Wallet, name: 'Finance', color: '#ec4899', purpose: 'Payments, credit and insurance built on transaction history.', value: 'Mobile-money-native rails and data-driven credit scoring.', impact: 'Millions brought into formal finance' },
  { id: 'voice', icon: Mic, name: 'Voice Assistant', color: '#14b8a6', purpose: 'Make every feature accessible by speaking, not typing.', value: 'Voice-first UX in 30+ languages for low-literacy users.', impact: 'Inclusion for farmers excluded by text UIs' },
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
  { icon: Languages, title: 'Multilingual Marketplace', problem: 'Language barriers lock farmers out of trade.', capability: 'List, search and negotiate in 30+ languages with live translation.', outcome: 'Cross-border sales with no shared language needed.', color: '#00A86B' },
  { icon: Mic, title: 'Voice-First Experience', problem: 'Text apps exclude low-literacy users.', capability: 'Speak to list crops, check prices and get paid.', outcome: 'Full access without reading or typing.', color: '#14b8a6' },
  { icon: Cpu, title: 'AI Crop Advisor', problem: 'Farmers lack timely, local agronomic advice.', capability: 'Personalised planting, pest and price guidance.', outcome: 'Higher yields and lower input waste.', color: '#a855f7' },
  { icon: GraduationCap, title: 'Farmer Training Hub', problem: 'Extension services reach too few farmers.', capability: 'Audio-visual courses and peer communities, offline-ready.', outcome: 'Better practices adopted at scale.', color: '#F4B400' },
  { icon: Truck, title: 'Logistics Marketplace', problem: 'Transport is costly, fragmented and unreliable.', capability: 'Book shared transport, storage and cold chain.', outcome: 'Lower costs and far less spoilage.', color: '#2563EB' },
  { icon: Smartphone, title: 'Digital Payments', problem: 'Cash payments are risky and untraceable.', capability: 'Escrow and instant settlement via mobile money.', outcome: 'Safe, fast payments and a financial footprint.', color: '#f97316' },
  { icon: ShieldCheck, title: 'Agricultural Insurance', problem: 'Climate shocks wipe out smallholder income.', capability: 'Parametric, weather-indexed micro-insurance.', outcome: 'Resilience against drought and flood.', color: '#ec4899' },
  { icon: BadgeDollarSign, title: 'Credit & Financing', problem: 'Farmers have no credit history to borrow against.', capability: 'Transaction-based scoring for input and working-capital loans.', outcome: 'Affordable capital to grow.', color: '#eab308' },
]

export const roadmap = [
  { phase: 1, title: 'Marketplace MVP', goals: 'Validate direct farmer-to-buyer trade on one West Africa to South Africa corridor.', deliverables: 'Listings, buyer discovery, escrowed payments, web + mobile web.', users: '10K farmers · 500 buyers' },
  { phase: 2, title: 'Voice & Language Layer', goals: 'Make the platform usable by anyone, in their language.', deliverables: 'Voice assistant, speech-to-text, translation for 10+ languages.', users: '100K farmers' },
  { phase: 3, title: 'Logistics Network', goals: 'Close the physical gap between supply and demand.', deliverables: 'Transport and storage partners, tracking, load matching.', users: '300K farmers · 2K buyers' },
  { phase: 4, title: 'Training Platform', goals: 'Raise yields and quality with accessible education.', deliverables: 'Course library, offline content, certification badges.', users: '1M learners' },
  { phase: 5, title: 'AI Recommendation Engine', goals: 'Deliver hyper-local, data-driven decisions.', deliverables: 'Crop advisor, price forecasting, GIS-based plot insights.', users: '2M farmers' },
  { phase: 6, title: 'Financial Services', goals: 'Unlock credit, insurance and savings.', deliverables: 'Credit scoring, parametric insurance, lender integrations.', users: '3M farmers' },
  { phase: 7, title: 'Pan-African Expansion', goals: 'Scale to 20+ countries and 30+ languages.', deliverables: 'Regional hubs, AfCFTA compliance, partner ecosystem.', users: '5M+ farmers · 50K+ buyers' },
]

export const impactMetrics = [
  { to: 5, suffix: 'M+', label: 'Farmers Empowered' },
  { to: 50, suffix: 'K+', label: 'Buyers Connected' },
  { to: 30, suffix: '+', label: 'Languages Supported' },
  { to: 20, suffix: '+', label: 'Countries Reached' },
]

export const impactCards = [
  { icon: TrendingUp, title: 'Higher Farmer Income', text: 'Direct market access captures value lost to intermediaries.' },
  { icon: Landmark, title: 'Reduced Poverty', text: 'Stronger rural incomes lift households and communities.' },
  { icon: Wheat, title: 'Improved Food Security', text: 'Less waste and better distribution feed more people.' },
  { icon: Truck, title: 'Better Logistics', text: 'Shared, tracked transport shortens the path to market.' },
  { icon: Banknote, title: 'Financial Inclusion', text: 'Payments, credit and insurance for the unbanked.' },
  { icon: UserRound, title: 'Women Empowerment', text: 'Women farmers gain independent market and financial access.' },
]

export const techBadges = ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Python', 'PostgreSQL', 'Azure', 'OpenAI', 'GIS Mapping', 'Mobile Money APIs']

export const archLayers = [
  { icon: Smartphone, name: 'Frontend', text: 'React / Next.js, PWA, voice UI', color: '#00A86B' },
  { icon: Layers, name: 'API Layer', text: 'Python services, PostgreSQL, auth', color: '#2563EB' },
  { icon: BrainCircuit, name: 'AI Layer', text: 'OpenAI, speech and translation', color: '#a855f7' },
  { icon: Wallet, name: 'Payments', text: 'Mobile money APIs, escrow', color: '#F4B400' },
  { icon: Truck, name: 'Logistics', text: 'GIS mapping, routing, tracking', color: '#f97316' },
  { icon: MapPin, name: 'Analytics', text: 'Price, yield and impact insights', color: '#14b8a6' },
]

export const thesis = [
  { icon: Sprout, name: 'Agriculture' },
  { icon: BrainCircuit, name: 'AI' },
  { icon: Truck, name: 'Logistics' },
  { icon: Wallet, name: 'Fintech' },
  { icon: ShoppingCart, name: 'Digital Marketplaces' },
]

