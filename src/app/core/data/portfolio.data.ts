import { PortfolioCategory, PortfolioProject } from '../models/site.models';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Websites',
  'Web Applications',
  'E-Commerce',
  'Networking',
  'CCTV',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'bahari-estates-portal',
    title: 'Caritas Microfinance Bank',
    category: 'Websites',
    client: 'Caritas Properties Group',
    location: 'Thika, Nairobi',
    year: '2024',
    summary: 'A secure and reliable platform designed to support churches in managing their operations, strengthening stewardship, and serving their communities with excellence.',
    description:
      'Designed and developed a fast, SEO-engineered corporate platform tailored for Kenyan financial and institutional clients. Features clean service navigation, high-resolution layouts, and lead capture directly linked to the advisory desk.',
    image: 'images/caritas-kanisa.png',
    technologies: ['Angular', 'TypeScript', 'Tailwind CSS', 'SEO', 'Google Maps'],
    highlights: [
      'Sub-1.5s page load times on Kenyan 4G mobile networks',
      '64% increase in qualified service inquiries within 90 days',
      'Structured schema markup for top Nairobi search rankings',
    ],
    liveUrl: 'https://caritas-kanisa.emtechhouse.co.ke',
    featured: true,
  },
  {
    id: 'pwani-erp-suite',
    title: 'Farmersvoice & Logistics',
    category: 'Web Applications',
    client: 'Farmers & Clearing Ltd',
    location: 'Mt. Kenya Region',
    year: '2026',
    summary:
      'Full-stack shipment tracking, automated invoicing, and logistics management. bringing farmers, stores and wholesale business together',
    description:
      'Replaced fragmented spreadsheets with a unified role-based Angular and Spring Boot web application. Operations managers monitor container milestones, dispatch trucks, generate client statements, and export KRA-ready billing summaries in real time.',
    image: 'images/farmers-voice.png',
    technologies: ['Angular', 'Spring Boot', 'MySQL', 'JWT Auth', 'REST APIs'],
    highlights: [
      'Real-time consignment tracking across 4 branch desks',
      'Automated invoice & dispatch note generation saving 18 hours weekly',
      'Role-based permissions with complete audit trail logging',
    ],
    liveUrl: 'https://farmersvoice.kenbrains.com',
    featured: true,
  },
  {
    id: 'swahili-artisan-market',
    title: 'Coastline Living E-Commerce Store',
    category: 'E-Commerce',
    client: 'Coastline Home & Decor',
    location: 'Westlands, Nairobi',
    year: '2025',
    summary:
      'Modern online retail platform with smart category filtering, live inventory sync, delivery zone pricing, and M-Pesa checkout UX.',
    description:
      'Built a sleek omnichannel e-commerce system uniting showroom stock in Westlands, Nairobi with nationwide online delivery. Customers enjoy effortless mobile browsing, curated collections, real-time stock checks, and automated order status updates.',
    image: 'images/software-project.jpg',
    technologies: ['Angular', 'Tailwind CSS', 'Spring Boot', 'M-Pesa Ready', 'MySQL'],
    highlights: [
      'Mobile-first checkout built for Kenyan shoppers',
      'Automated stock deduction across showroom and online orders',
      '42% higher repeat purchase rate via customer order tracking',
    ],
    liveUrl: 'https://villatechsolutions.co.ke/demos/coastline-living',
    featured: true,
  },
  {
    id: 'westlands-hotel-wifi',
    title: 'Enterprise Resort Wi-Fi & Fiber Backbone',
    category: 'Networking',
    client: 'Coral Palm Boutique Hotel',
    location: 'Westlands, Nairobi',
    year: '2026',
    summary:
      'Property-wide high-density Wi-Fi 6 deployment, segmented guest/staff VLANs, and dual-ISP failover covering 72 rooms and conference halls.',
    description:
      'Engineered a resilient hospitality network spanning 4 floors, poolside lounges, and conference suites. Included structured Cat6A cabling, rack modernization, captive guest portal branding, and zero-drop roaming across 28 enterprise access points.',
    image: 'images/network-installation.png',
    technologies: ['Wi-Fi 6', 'MikroTik', 'UniFi', 'VLAN Segmentation', 'Fiber Backbone'],
    highlights: [
      '99.95% measured uptime with automatic dual-ISP failover',
      'Isolated corporate POS, CCTV & guest network VLANs',
      'Supports 350+ simultaneous conference and guest devices smoothly',
    ],
    featured: true,
  },
  {
    id: 'nairobi-warehouse-cctv',
    title: '32-Channel IP CCTV & Perimeter Security',
    category: 'CCTV',
    client: 'Metro Cold Storage & Logistics',
    location: 'Industrial Area, Nairobi',
    year: '2025',
    summary:
      'High-definition 4K perimeter and loading-bay IP surveillance system with color night vision, 60-day NVR retention, and mobile director viewing.',
    description:
      'Designed and installed a weather-sealed IP camera architecture engineered to withstand heavy dust, rain, and round-the-clock industrial activity. Provides crisp license plate visibility at entry gates, motion alerts, and encrypted smartphone monitoring for management.',
    image: 'images/networking-cctv.jpg',
    technologies: ['4K IP Cameras', 'PoE Switches', 'NVR Storage', 'Remote Mobile View', 'UPS Backup'],
    highlights: [
      'Heavy-duty weatherproof IP67 housings suited for industrial Nairobi facilities',
      '60-day continuous high-definition recording with surge & UPS protection',
      'Dedicated preventative quarterly maintenance SLA',
    ],
    featured: false,
  },
  {
    id: 'westlands-medical-website',
    title: 'Westlands Care Diagnostics Corporate Site',
    category: 'Websites',
    client: 'Westlands Care Medical Centre',
    location: 'Westlands, Nairobi',
    year: '2025',
    summary:
      'Clean, accessible healthcare website featuring department directories, lab service guides, insurance panel lookup, and instant appointment requests.',
    description:
      'Crafted a trustworthy, calming digital presence for a multi-specialty Westlands clinic. Patients quickly locate specialist hours, verify accepted insurance covers including SHA, and message reception via WhatsApp with one tap.',
    image: 'images/coastal-web.jpg',
    technologies: ['Angular', 'Angular Material', 'Tailwind CSS', 'Local SEO'],
    highlights: [
      'WCAG-conscious typography and clear mobile navigation',
      'Ranked #1 locally for key Westlands diagnostic clinic queries',
      'Reduced phone switchboard congestion through online booking forms',
    ],
    liveUrl: 'https://villatechsolutions.co.ke/demos/westlands-care',
    featured: false,
  },
  {
    id: 'school-campus-network',
    title: 'Campus Structured LAN & Computer Lab Setup',
    category: 'Networking',
    client: 'Tudor Crest Academy',
    location: 'Nairobi County',
    year: '2025',
    summary:
      'Complete 45-seat computer lab networking, managed gigabit switching, content filtering, and faculty Wi-Fi across three academic blocks.',
    description:
      'Delivered neat, labeled trunking and patch-panel infrastructure connecting administration offices and student coding labs, paired with safe web filtering and bandwidth prioritization for e-learning exams.',
    image: 'images/academy-coding.jpg',
    technologies: ['Cat6A Cabling', 'Managed Switches', 'Content Filtering', 'Rack Management'],
    highlights: [
      'Clean cable management with full port labeling & testing reports',
      'Safe DNS filtering protecting student browsing sessions',
      'Zero downtime during national digital examination periods',
    ],
    featured: false,
  },
  {
    id: 'westlands-apartments-cctv',
    title: 'Smart Residential Estate CCTV & Intercom Link',
    category: 'CCTV',
    client: 'Palm View Apartments',
    location: 'Westlands, Nairobi',
    year: '2026',
    summary:
      'Integrated 16-camera HD surveillance covering basement parking, elevators, rooftops, and gatehouse monitoring station.',
    description:
      'Upgraded a residential apartment complex from legacy analog cameras to crisp digital IP surveillance with central guardhouse live-wall displays, night-time perimeter alerts, and remote management access for property caretakers.',
    image: 'images/operations-hub.jpg',
    technologies: ['IP Surveillance', 'Guardhouse Monitor Wall', 'Night Vision', 'PoE Cabling'],
    highlights: [
      'Eliminated blind spots across parking bays and entry corridors',
      'Low-light full-color night capture for gate security verification',
      'Completed in 3 days with minimal disruption to residents',
    ],
    featured: false,
  },
];
