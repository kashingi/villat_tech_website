import { BlogCategory, BlogPost } from '../models/site.models';

export const BLOG_CATEGORIES: BlogCategory[] = [
  'All',
  'Technology',
  'Web Development',
  'Career Tips',
  'SEO & Insights',
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'building-resilient-office-wifi-and-cctv-for-kenyan-businesses',
    title: 'Designing Reliable Office Wi-Fi & CCTV Networks for Kenyan Businesses',
    category: 'Technology',
    excerpt:
      'Discover why basic networking equipment can struggle in busy offices and hotels, and how structured cabling, VLAN segmentation and weather-resistant IP cameras help improve connectivity, security and system reliability.',
    author: {
      name: 'Villa Tech Infrastructure Team',
      role: 'Networking & Security Engineers',
    },
    date: 'October 28, 2026',
    readTime: '6 min read',
    image: 'images/network-installation.png',
    tags: ['Networking', 'Wi-Fi 6', 'CCTV', 'Kenyan Business'],
    featured: true,
    sections: [
      {
        heading: 'The Hidden Cost of Unplanned Network Architecture',
        paragraphs: [
          'For growing businesses across Kenya, reliable connectivity is essential to daily operations. Point-of-sale systems, cloud-based ERP platforms, VoIP communication and CCTV surveillance all depend on a stable network.. Yet many offices still rely on a single ISP-supplied router tucked behind a reception desk.',
          'Concrete walls, multi-floor layouts, and high device density rapidly expose the limits of consumer hardware, causing dropped video calls, sluggish cloud sync, and frustrating guest Wi-Fi experiences.',
        ],
      },
      {
        heading: 'Three Pillars of Enterprise-Grade Reliability',
        paragraphs: [
          'When assessing offices, hotels, commercial buildings and residential estates, our Networking Department focuses on three essential areas to improve network performance, security and reliability:',
        ],
        bullets: [
          'Ceiling-mounted enterprise access points fed by structured Cat6A cabling rather than weak wireless repeaters.',
          'VLAN segmentation that cleanly separates guest Wi-Fi, staff workstations, accounting systems, and CCTV traffic.',
          'IP67 weather-resistant CCTV enclosures and surge-protected PoE switches built to endure environmental conditions and power fluctuations.',
        ],
      },
      {
        heading: 'Plann for Growth. Prevent Constly Downtime.',
        paragraphs: [
          'A well-documented patch panel and labeled cabling rack turns hours of guesswork into five-minute troubleshooting. Pairing installation with scheduled quarterly health checks ensures firmware stays patched, NVR hard drives remain healthy, and your team stays online without interruption.',
        ],
      },
    ],
  },
  {
    slug: 'getting-started-with-angular-standalone-components-and-tailwind',
    title: 'Modern Frontend Architecture: Angular Standalone Components with Tailwind CSS',
    category: 'Web Development',
    excerpt:
      'A practical guide from Villa Tech Academy to building clean, maintainable Angular applications using standalone components, signals and Tailwind CSS.',
    author: {
      name: 'Villa Tech Academy Faculty',
      role: 'Senior Full-Stack Instructors',
    },
    date: 'October 14, 2026',
    readTime: '8 min read',
    image: 'images/academy-coding.jpg',
    tags: ['Angular', 'TypeScript', 'Tailwind CSS', 'Frontend Tutorial'],
    featured: true,
    sections: [
      {
        heading: 'Why Modern Angular Feels Lighter Than Ever',
        paragraphs: [
          'Angular has evolved into a more streamlined, high-performance framework. Standalone components simplify application structure, while Angular Signals make reactive state management more efficient.',
          'Combined with TypeScript and lazy-loaded routes, Angular provides a strong foundation for building scalable applications, from corporate websites to enterprise systems.',
        ],
      },
      {
        heading: 'Pairing Tailwind CSS with Angular Material',
        paragraphs: [
          'At Villa Tech Academy, our Frontend and Full-Stack programmes teach students how to combine these tools effectively:',
        ],
        bullets: [
          'Use Tailwind CSS to build responsive layouts with consistent spacing, typography and custom styling',
          'Use Angular Material to create accessible interface elements such as dialogs, snackbars and expansion panels.',
          'Reusabe components to organize shared UI elements and keep application features structured and maintainable.',
        ],
      },
      {
        heading: 'Build Real-World Development Skills',
        paragraphs: [
          'Good software engineering goes beyond writing components. Learn Git workflows, reusable code, responsive testing and automated CI/CD builds to develop projects that reflect real-world industry practices.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-craft-an-ats-friendly-cv-and-standout-linkedin-profile',
    title: 'How to Craft an ATS-Friendly CV & LinkedIn Profile That Gets Tech Interviews',
    category: 'Career Tips',
    excerpt:
      'Learn practical career branding strategies for creating ATS-friendly CVs, strengthening your LinkedIn presence and presenting your skills effectively to recruiters.',
    author: {
      name: 'Career & Branding Desk',
      role: 'Villa Tech Academy',
    },
    date: 'September 30, 2026',
    readTime: '5 min read',
    image: 'images/operations-hub.jpg',
    tags: ['ATS CV', 'LinkedIn', 'Career Growth', 'Job Search Kenya'],
    featured: false,
    sections: [
      {
        heading: 'Why Qualified Candidates Get Rejected Before Recruiters Read Their CVs',
        paragraphs: [
          'A strong CV can be overlooked because of poor formatting, excessive graphics, text embedded in images or vague descriptions of responsibilities. ATS may struggle to read these layouts or identify relevant skills.',
          'A clean, single-column format, clear headings, relevant keywords and measurable achievements make your CV easier for both ATS software and recruiters to evaluate.',
        ],
      },
      {
        heading: 'The 4-Point Recruiter Readiness Checklist',
        paragraphs: [
          'Before applying for jobs in Kenya or internationally, make sure your application is ready:',
        ],
        bullets: [
          'Use strong action verbs and measurable results to demonstrate your impact.',
          'Include relevant skills from the job description such as Angular, TypeScript, Spring Boot, MySQL, REST APIs.',
          'Ensure your LinkedIn headline, About section and featured projects support the experience presented in your CV.',
          'Include a concise cover letter that addresses the employer\'s specific requirements and explains your suitability.',
        ],
      },
    ],
  },
  {
    slug: 'local-seo-playbook-for-nairobi-and-kenyan-businesses',
    title: 'The 2026 Local SEO Playbook for Growing Businesses in Kenya & Across Africa',
    category: 'SEO & Insights',
    excerpt:
      'Discover how local SEO, website performance and helpful content can improve your Google visibility, attract potential customers and generate more business enquiries.',
    author: {
      name: 'Villa Tech Software Team',
      role: 'Web & SEO Specialists',
    },
    date: 'September 16, 2026',
    readTime: '7 min read',
    image: 'images/coastal-web.jpg',
    tags: ['SEO', 'Digital Strategy', 'Web Performance', 'Business Growth'],
    featured: false,
    sections: [
      {
        heading: 'Local Search Connects Businesses with Ready-to-Buy Customers',
        paragraphs: [
          'When someone searches for "Wi-Fi installation in Westlands" or "web development in Nairobi", they are often looking for a service provider they can contact.',
          'Appearing in relevant Google Search results and Google Maps helps your business reach these potential customers when they are actively looking for your services.'
        ],
      },
      {
        heading: 'Build a Strong Foundation for Search Visibility',
        paragraphs: [
          'Effective SEO starts with a website that performs well, communicates clearly and makes it easy for customers to find you.:',
        ],
        bullets: [
          'Website Performance: Optimize images, improve loading speeds and ensure smooth mobile navigation, including for users on mobile networks.',
          'Local SEO: Maintain accurate business information, optimize your Google Business Profile and create dedicated pages for your services and target locations.',
          'Helpful Content: Publish useful information that answers customer questions, uses clear headings and makes it easy to enquire through WhatsApp or contact forms.',
        ],
      },
      {
        heading: 'Measure SEO by Business Results',
        paragraphs: [
          'Higher rankings are valuable, but the real goal is attracting customers.',
          'Track website traffic, search visibility, phone calls, WhatsApp enquiries and quotation requests. Regular SEO reviews help identify opportunities, improve performance and turn online visibility into measurable business growth.'
        ],
      },
    ],
  },
  {
    slug: 'spring-boot-rest-apis-and-jwt-security-explained',
    title: 'Securing Full-Stack Apps: Spring Boot REST APIs & JWT Authentication Explained',
    category: 'Web Development',
    excerpt:
      'Understand how JWT authentication, role-based authorization and secure API integration work together in modern applications built with Angular and Java Spring Boot.',
    author: {
      name: 'Villa Tech Academy Faculty',
      role: 'Backend Engineering Mentors',
    },
    date: 'August 29, 2026',
    readTime: '7 min read',
    image: 'images/software-project.jpg',
    tags: ['Java', 'Spring Boot', 'JWT', 'Backend Development'],
    featured: false,
    sections: [
      {
        heading: 'Why Businesses Choose Java & Spring Boot',
        paragraphs: [
          'From banking and logistics to e-commerce and institutional platforms, Java and Spring Boot provide a reliable foundation for building secure, scalable backend systems. Their strong typing, mature security features and robust development ecosystem make them well suited to enterprise applications.',
        ],
      },
      {
        heading: 'How Stateless JWT Authentication Works',
        paragraphs: [
          'When an Angular frontend communicates with a Spring Boot REST API, JSON Web Tokens (JWT) provide a way to authenticate users and secure subsequent requests.:',
        ],
        bullets: [
          'Users submit their credentials, which the backend validates against securely hashed passwords stored in MySQL.',
          'Spring Security issues a digitally signed JWT containing relevant user claims and role information.',
          'The frontend includes the token in the Authorization header of subsequent API requests.',
          'A security filter validates the token before allowing authorized requests to reach the application\'s endpoints'
        ],
      },
    ],
  },
];
