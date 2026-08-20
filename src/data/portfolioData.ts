import { ServiceItem, ProjectItem, ProcessStep, ToolItem, ValueProp, TestimonialItem } from '../types';

export const PORTRAIT_IMAGE = '/src/assets/images/aditya_real_founder_1786682685673.jpg';
export const FOUNDER_HEADSHOT_IMAGE = '/src/assets/images/aditya_real_founder_1786682685673.jpg';
export const HERO_IMAGE = '/src/assets/images/Firefly.jpg';
export const FOUNDER_EXECUTIVE_DESK = '/src/assets/images/Firefly.jpg';
export const OFFICE_WIDE_IMAGE = '/src/assets/images/aditya_office_wide_1786681508628.jpg';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'seo',
    number: '01',
    title: 'SEO & Search Authority',
    subtitle: 'Organic Visibility & Technical Architecture',
    description: 'Search strategies designed to improve visibility and attract relevant organic traffic that compounds over time.',
    deliverables: [
      'Comprehensive Technical SEO Audits',
      'High-Intent Keyword Architecture',
      'On-Page & Semantic Content Optimization',
      'Local SEO & Google Business Profile in Varanasi & Beyond',
      'Authoritative White-Hat Link Acquisition'
    ],
    icon: 'Search',
    accent: '#F4FF5A'
  },
  {
    id: 'google-ads',
    number: '02',
    title: 'Google Ads & PPC',
    subtitle: 'High-Intent Acquisition & Conversion Engineering',
    description: 'Targeted paid campaigns designed around business objectives, focused on capturing ready-to-buy search and demand.',
    deliverables: [
      'Search, Performance Max & Shopping Campaigns',
      'Negative Keyword Filtering & Budget Protection',
      'High-Converting Landing Page Optimization',
      'A/B Creative & Copy Split Testing',
      'Conversion Tracking & Server-Side Tagging'
    ],
    icon: 'Target',
    accent: '#F4FF5A'
  },
  {
    id: 'social-media',
    number: '03',
    title: 'Social Media Marketing',
    subtitle: 'Targeted Engagement & Paid Social Funnels',
    description: 'Strategic social media campaigns designed to build brand awareness, authentic community engagement, and qualified leads.',
    deliverables: [
      'Meta (Facebook & Instagram) Targeted Ad Funnels',
      'Creative Ad Angles & Hook Formulation',
      'Content Calendar & Narrative Strategy',
      'Audience Retargeting & Custom Lookalikes',
      'Community Growth & Brand Positioning'
    ],
    icon: 'Share2',
    accent: '#F4FF5A'
  },
  {
    id: 'website-design',
    number: '04',
    title: 'Website Design & CRO',
    subtitle: 'Fast, Modern & Conversion-Optimized',
    description: 'Modern responsive websites focused on intuitive user experience, rapid loading speeds, and frictionless lead conversion.',
    deliverables: [
      'Custom UI/UX & Responsive Web Layouts',
      'Conversion Rate Optimization (CRO)',
      'WordPress & Modern CMS Architecture',
      'Mobile-First Responsive Frameworks',
      'Speed Optimization & Core Web Vitals'
    ],
    icon: 'Layout',
    accent: '#F4FF5A'
  },
  {
    id: 'branding',
    number: '05',
    title: 'Digital Branding',
    subtitle: 'Executive Positioning & Visual Cohesion',
    description: 'Consistent digital identities designed to build instant market recognition, executive authority, and lasting client trust.',
    deliverables: [
      'Brand Visual Guidelines & Color Systems',
      'Value Proposition & Core Messaging Playbooks',
      'Omnichannel Asset Standardization',
      'Digital Collateral & Presentation Decks',
      'Executive Personal Branding Strategy'
    ],
    icon: 'Sparkles',
    accent: '#F4FF5A'
  },
  {
    id: 'digital-strategy',
    number: '06',
    title: 'Digital Strategy & Analytics',
    subtitle: 'Holistic Growth Roadmaps & Data Tracking',
    description: 'Data-informed strategies connecting every marketing activity directly with measurable top-line business goals.',
    deliverables: [
      'Multi-Channel Growth Roadmaps',
      'Google Analytics 4 & Tag Manager Setup',
      'Attribution Modeling & Channel Efficiency',
      'Competitor Intelligence & Market Gap Analysis',
      'Monthly Executive Performance Reviews'
    ],
    icon: 'TrendingUp',
    accent: '#F4FF5A'
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'project-d2c-growth',
    title: 'Artisan D2C Brand Scale',
    category: 'E-Commerce Growth & Google Ads',
    tagline: 'Multi-Channel Acquisition Funnel & ROAS Optimization',
    description: 'Developed a comprehensive search and paid social strategy to scale high-ticket product discovery and optimize checkout conversions.',
    services: ['Google Ads', 'Meta Ads', 'Conversion Tracking', 'CRO'],
    image: '/src/assets/images/portfolio_d2c_luxury_1786681609064.jpg',
    featured: true,
    aspectRatio: 'wide',
    caseStudy: {
      clientType: 'Premium Direct-to-Consumer Lifestyle Brand',
      timeline: '6-Month Execution & Ongoing Optimization',
      challenge: 'The client faced high customer acquisition costs (CAC) through generic social ads, with low conversion rates on product pages and unorganized search ad structure.',
      strategy: 'Restructured the paid advertising account into tightly focused search intent clusters, eliminated budget waste with stringent negative keywords, and established dedicated high-speed landing pages.',
      execution: [
        'Implemented Google Performance Max with custom high-intent asset groups',
        'Deployed Meta dynamic catalog ads targeted at abandoned cart visitors',
        'Configured Google Analytics 4 server-side conversion tracking',
        'Conducted usability teardowns to streamline single-page mobile checkout'
      ],
      verifiedFocus: 'High-intent search traffic targeting, lower cost per lead, and cleaner conversion tracking attribution.',
      learnings: 'Segmenting audience campaigns by purchase readiness rather than generic demographics significantly improves ad spend efficiency.',
      keyDeliverables: ['PPC Account Restructure', 'Custom Landing Page Layouts', 'GA4 Attribution Dashboard']
    }
  },
  {
    id: 'project-b2b-seo',
    title: 'Enterprise B2B Organic Engine',
    category: 'Search Engine Optimization',
    tagline: 'Technical Architecture & High-Intent Commercial Ranking',
    description: 'Transformed technical site architecture and content structure to capture high-value commercial search keywords in a competitive niche.',
    services: ['Technical SEO', 'Content Strategy', 'Search Console', 'Authority Building'],
    image: '/src/assets/images/portfolio_b2b_growth_1786681629369.jpg',
    featured: false,
    aspectRatio: 'wide',
    caseStudy: {
      clientType: 'B2B Software & Professional Services Firm',
      timeline: '4-Month Sprint',
      challenge: 'Website suffered from indexing issues, bloated code slowing page load to over 4.5s, and zero ranking for core commercial transactional keywords.',
      strategy: 'Conducted a deep 70-point technical audit, overhauled URL structures, streamlined site code to achieve sub-second load times, and mapped high-intent pillar pages.',
      execution: [
        'Eliminated 404 errors, redirected orphaned pages, and rebuilt XML sitemaps',
        'Implemented schema.org structured data for organization and service entities',
        'Optimized core service landing pages for primary regional and national search queries',
        'Built a strategic content calendar targeting high-intent long-tail inquiries'
      ],
      verifiedFocus: 'Google Search Console indexation health, Core Web Vitals green scores, and sustained upward organic ranking trajectory.',
      learnings: 'Search engines reward clean, structured technical foundations far more consistently than uncoordinated high-volume content.',
      keyDeliverables: ['Technical SEO Audit & Fixes', 'Semantic Topic Cluster Map', 'Rank Tracking Protocol']
    }
  },
  {
    id: 'project-real-estate-leads',
    title: 'High-Ticket Lead Generation Engine',
    category: 'Lead Generation & Local Marketing',
    tagline: 'Local Search Dominance & Hyper-Targeted Geo-Fenced PPC',
    description: 'Engineered a targeted local lead engine for luxury real estate and regional premium services in Varanasi and Uttar Pradesh.',
    services: ['Local SEO', 'Google Search Ads', 'Landing Pages', 'CRM Integration'],
    image: '/src/assets/images/portfolio_leads_engine_1786681649045.jpg',
    featured: false,
    aspectRatio: 'tall',
    caseStudy: {
      clientType: 'Regional Luxury Property & Consulting Firm',
      timeline: '3-Month Launch Sprint',
      challenge: 'Relying heavily on costly offline advertising and unqualified walk-in inquiries with no structured digital capture mechanism.',
      strategy: 'Built a geo-targeted search funnel with localized Google Ads targeting high-net-worth queries, paired with verified Google Business Profile local search optimization.',
      execution: [
        'Optimized Google Business Profile with verified categories, service listings, and weekly updates',
        'Configured location-specific Google Search campaigns with strict radius targeting',
        'Built ultra-fast mobile landing pages with one-click WhatsApp and call triggers',
        'Connected form leads directly to sales team via instant CRM notifications'
      ],
      verifiedFocus: 'Qualified lead inquiry rate, verified local map pack visibility, and instant inquiry response time.',
      learnings: 'For regional high-ticket services, combining Google Local Map ranking with hyper-specific search ads generates the highest trust and call-through rate.',
      keyDeliverables: ['Geo-Targeted Google Ads', 'GMB Profile Optimization', 'Instant Inquiry Funnel']
    }
  },
  {
    id: 'project-brand-ecosystem',
    title: 'Dizi Scale Digital Ecosystem',
    category: 'Web Architecture & Digital Branding',
    tagline: 'High-Performance Web Platform & Visual Brand Standard',
    description: 'Complete visual identity, responsive web platform, and performance marketing infrastructure for scalable digital growth.',
    services: ['Web Development', 'Brand Guidelines', 'SEO Foundation', 'Analytics'],
    image: '/src/assets/images/portfolio_brand_identity_1786681663363.jpg',
    featured: false,
    aspectRatio: 'tall',
    caseStudy: {
      clientType: 'Dizi Scale Flagship Platform',
      timeline: 'Core Launch & Continuous Iteration',
      challenge: 'Creating a cohesive, luxurious digital footprint that reflects modern marketing authority while maintaining maximum performance and responsiveness.',
      strategy: 'Formulated the brand visual standard (Navy #071B5C, Dizi Yellow #F4FF5A, Luxury Dark Canvas) and built an ultra-fast, accessible web system with full semantic SEO.',
      execution: [
        'Engineered responsive architecture with clean modern typography and smooth interactions',
        'Established full Schema.org structured data for SEO dominance in Varanasi and international markets',
        'Integrated multi-channel contact endpoints (WhatsApp, Direct Phone, Form Inquiries)',
        'Built interactive case study modules and strategy consultation booking engine'
      ],
      verifiedFocus: 'Sub-second page speeds, 100% responsive viewport scaling, and seamless user conversion paths.',
      learnings: 'High visual craft and deep technical performance must work in harmony to establish genuine executive trust.',
      keyDeliverables: ['Design System & Token Architecture', 'Production Web Application', 'SEO & Analytics Stack']
    }
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'DISCOVER',
    tagline: 'Deep Dive & Diagnostics',
    description: 'Understand the core business model, target audience behavior, competitive landscape, historical data, and specific growth objectives.',
    keyAction: 'Audits & Market Intelligence'
  },
  {
    step: '02',
    title: 'STRATEGIZE',
    tagline: 'Custom Growth Roadmap',
    description: 'Create a clear, structured digital marketing strategy mapping channel selection, keyword priorities, ad budget allocation, and messaging angles.',
    keyAction: 'Actionable Blueprint Creation'
  },
  {
    step: '03',
    title: 'EXECUTE',
    tagline: 'Implementation & Launch',
    description: 'Implement campaigns, landing pages, tracking mechanisms, SEO architecture, and creative assets with meticulous attention to detail.',
    keyAction: 'High-Precision Deployment'
  },
  {
    step: '04',
    title: 'OPTIMIZE',
    tagline: 'Data Analysis & Scale',
    description: 'Analyze real-time performance data, conduct rigorous A/B testing, eliminate inefficiencies, and continuously compound marketing ROI.',
    keyAction: 'Continuous Performance Refinement'
  }
];

export const TOOLS_DATA: ToolItem[] = [
  { name: 'Google Ads', category: 'Paid Search & PPC', iconName: 'Target', badge: 'Core' },
  { name: 'Google Analytics 4', category: 'Data & Tracking', iconName: 'BarChart3', badge: 'Certified' },
  { name: 'Google Search Console', category: 'SEO & Indexing', iconName: 'Search', badge: 'Core' },
  { name: 'Meta Ads Manager', category: 'Paid Social', iconName: 'Share2', badge: 'Advanced' },
  { name: 'WordPress', category: 'CMS & Web', iconName: 'Globe', badge: 'Expert' },
  { name: 'Elementor', category: 'Web Architecture', iconName: 'Layout', badge: 'Design' },
  { name: 'Canva', category: 'Visual Assets', iconName: 'Palette', badge: 'Design' },
  { name: 'SEMrush', category: 'SEO & Competitor Intel', iconName: 'LineChart', badge: 'Analytics' },
  { name: 'Ahrefs', category: 'Backlinks & Keywords', iconName: 'Link', badge: 'Research' },
  { name: 'ChatGPT', category: 'AI Copy & Ideation', iconName: 'Bot', badge: 'AI Suite' },
  { name: 'AI Marketing Tools', category: 'Prompting & Automation', iconName: 'Sparkles', badge: 'Modern' }
];

export const WHY_WORK_DATA: ValueProp[] = [
  {
    title: 'Strategic Thinking',
    description: 'No cookie-cutter templates. Every campaign is designed around your specific market positioning and real business profitability goals.',
    icon: 'Compass'
  },
  {
    title: 'Data-Driven Approach',
    description: 'Every decision is validated by hard metrics, search volumes, and conversion tracking — never by guesswork or intuition.',
    icon: 'BarChart2'
  },
  {
    title: 'Creative Execution',
    description: 'Combining persuasive copywriting, sleek visuals, and psychological angles that capture attention and build genuine brand authority.',
    icon: 'Sparkles'
  },
  {
    title: 'Business Focus',
    description: 'Marketing serves one purpose: scalable business growth. We focus on qualified leads, revenue pipeline, and sustainable ROI.',
    icon: 'TrendingUp'
  },
  {
    title: 'Continuous Learning',
    description: 'Constantly testing the latest algorithm shifts, AI marketing tools, and ad strategies to give your business an unfair advantage.',
    icon: 'Cpu'
  },
  {
    title: 'Transparent Communication',
    description: 'Clear reporting, direct communication with the founder, and zero marketing jargon. You always know what is being built and why.',
    icon: 'ShieldCheck'
  }
];

export const CREDIBILITY_PILLARS = [
  {
    title: 'Strategic Thinking',
    subtitle: 'Business-first frameworks tailored to high-value customer acquisition.'
  },
  {
    title: 'Data-Driven Decisions',
    subtitle: 'Comprehensive tracking, heatmaps, and attribution for every rupee spent.'
  },
  {
    title: 'Continuous Optimization',
    subtitle: 'Iterative split-testing of hooks, landing pages, and search keywords.'
  },
  {
    title: 'Growth Mindset',
    subtitle: 'Relentless focus on long-term compound organic visibility & market leadership.'
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 't-1',
    quote: "Aditya brought clear strategic clarity to our digital presence. His methodical approach to Google Ads and search intent transformed how we acquire qualified inquiries.",
    author: "Consulting Director",
    role: "Managing Partner",
    company: "Professional Advisory Services",
    serviceCategory: "Google Ads & Strategic Consulting"
  },
  {
    id: 't-2',
    quote: "Working with Dizi Scale gave our brand the executive polish and search visibility we were missing. Aditya understands both the technical and business sides of marketing.",
    author: "Founder & CEO",
    role: "Founder",
    company: "Regional Commerce Enterprise",
    serviceCategory: "SEO & Brand Web Development"
  },
  {
    id: 't-3',
    quote: "Transparent, responsive, and relentless with optimization. Aditya doesn't hide behind confusing jargon; he delivers real digital strategy that aligns with our revenue goals.",
    author: "Operations Lead",
    role: "Head of Growth",
    company: "Real Estate & Infrastructure Group",
    serviceCategory: "Performance Marketing & Local SEO"
  }
];
