export const PORTFOLIO_SECTIONS = [
  {
    id: 'home',
    num: '01',
    code: '01 / HOME',
    boxType: 'orange',
    titleLine1: 'PORT',
    titleLine2: 'FOLIO',
    fullTitle: 'HOME',
    subtitle: 'Designer & Assistant Developer',
    tag: 'A BOX OF SOLID IDEAS',
    dotColor: '#FF5400',
    summary: 'Hi, I am Basil Thomas — Designer & Assistant Developer focused on full-stack development, AI integration, and tactile web engineering.',
    details: {
      headline: 'Basil Thomas',
      role: 'Designer & Assistant Developer',
      interests: [
        'Full-Stack Development',
        'AI Integration',
        'Software Engineering',
        'Research and Innovation'
      ],
      education: [
        {
          degree: 'Master of Computer Applications (MCA)',
          institution: 'Christ University'
        },
        {
          degree: 'Bachelor of Computer Applications (BCA)',
          institution: 'University of Calicut'
        }
      ],
      navigationGuide: 'Click any cargo box or use the crane console below (or arrow keys + spacebar) to inspect that module in detail.'
    }
  },
  {
    id: 'about',
    num: '02',
    code: '02 / ABOUT',
    boxType: 'white',
    titleLine1: 'ABOUT',
    titleLine2: 'ME',
    fullTitle: 'ABOUT ME',
    subtitle: 'Designer & Assistant Developer',
    tag: 'A BOX OF SOLID IDEAS',
    dotColor: '#10B981',
    summary: 'Designer & Assistant Developer with academic grounding in MCA (Christ University) and BCA (University of Calicut), actively building client solutions and exploring AI integration.',
    details: {
      bio: 'I am Basil Thomas, a Designer & Assistant Developer with a strong focus on modern full-stack development, intelligent AI integration, software engineering, and applied research. I bridge visual design thinking with dependable full-stack implementations across the PERN stack and emerging AI workflows.',
      interests: [
        'Full-Stack Development',
        'AI Integration',
        'Software Engineering',
        'Research and Innovation'
      ],
      educationList: [
        {
          degree: 'Master of Computer Applications (MCA)',
          institution: 'Christ University'
        },
        {
          degree: 'Bachelor of Computer Applications (BCA)',
          institution: 'University of Calicut'
        }
      ]
    }
  },
  {
    id: 'skills',
    num: '03',
    code: '03 / SKILLS',
    boxType: 'orange',
    titleLine1: 'TOOL',
    titleLine2: 'KIT',
    fullTitle: 'SKILLS & TECH',
    subtitle: 'Core competencies & tooling',
    tag: 'A BOX OF SOLID IDEAS',
    dotColor: '#FF5400',
    summary: 'Practical experience spanning full-stack development, database architecture, design, and AI integration.',
    details: {
      skillGroups: [
        {
          category: 'Full-Stack Development (PERN)',
          items: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Tailwind CSS', 'Vite', 'PWA']
        },
        {
          category: 'AI Integration',
          items: ['Llama AI Integration', 'Chatbot Architectures', 'Sentiment Analysis', 'Recovery Context Modeling']
        },
        {
          category: 'Software Engineering & Low-Level',
          items: ['C Programming', 'WebAssembly (Wasm)', 'Emscripten', 'RESTful API Design', 'Git & GitHub']
        },
        {
          category: 'Mapping & Payments',
          items: ['Razorpay Payment Integration', 'Leaflet.js', 'OpenStreetMap', 'Delivery Scheduling']
        },
        {
          category: 'Design & Interaction',
          items: ['Website Design', 'UI/UX Wireframing', 'Requirement Gathering', 'GSAP Animation']
        }
      ]
    }
  },
  {
    id: 'projects',
    num: '04',
    code: '04 / PROJECTS',
    boxType: 'white',
    titleLine1: 'THE',
    titleLine2: 'WORK',
    fullTitle: 'PROJECTS',
    subtitle: 'Real-world client & academic systems',
    tag: 'A BOX OF SOLID IDEAS',
    dotColor: '#FFAE00',
    summary: 'Production client applications, individual capstone systems, and experimental engineering projects.',
    details: {
      projectsList: [
        {
          name: 'Magnificat',
          context: 'Christ Music Society — "December to Remember"',
          tech: ['Interactive 3D Tree', 'Participant Auth', 'Photo Gallery', 'Admin Management'],
          description: 'A Christmas event website for Christ Music Society themed as "December to Remember". Features an interactive 3D Christmas tree, event information, a photo gallery, and sign-in for approved participants to submit one Christmas wish, with admin controls to manage wishes, gallery photos, and event settings.',
          contribution: 'Built for Christ Music Society under the "December to Remember" theme, integrating the interactive 3D Christmas tree experience, wish submissions, gallery, and admin management.',
          links: [
            { label: 'Live Website', url: 'https://christmusicsociety.com/' }
          ]
        },
        {
          name: "God's Own Dairy",
          context: 'Individual BCA Final-Year Project',
          tech: ['PostgreSQL', 'Express.js', 'React.js', 'Node.js (PERN)'],
          description: 'A comprehensive dairy management and e-commerce platform connecting local cattle farmers with customers. Built with multi-role access (customer, admin, and staff), product management, order workflows, delivery scheduling, subscription orders, payments, and milk quality verification.',
          contribution: 'Designed and engineered the full platform independently as a BCA final-year project, covering database schema design, backend REST APIs, responsive React frontend, role-based workflows, and subscription systems. (Note: AI-based milk quality analysis is planned future scope, not currently implemented).',
          links: []
        },
        {
          name: 'Care-Connect',
          context: 'Client Project — Synbyte Technologies',
          tech: ['Website Design', 'Client Requirements', 'UI Architecture'],
          description: 'A dedicated palliative care platform built to provide healthcare coordination, patient support visibility, and community outreach.',
          contribution: 'Worked on requirement gathering, understanding client expectations, and crafting the complete website design.',
          links: [
            { label: 'Live Website', url: 'https://www.palliativepookkottumpadam.com/' }
          ]
        },
        {
          name: 'ReLive',
          context: 'Client Project — Synbyte Technologies',
          tech: ['React.js', 'Node.js', 'Llama AI', 'Sentiment Analysis'],
          description: 'An addiction recovery platform featuring intelligent support tooling to assist individuals in continuous recovery tracking and emotional guidance.',
          contribution: 'Integrated Llama AI features into the platform, including an interactive recovery chatbot and emotional/sentiment analysis with historical context.',
          links: [
            { label: 'GitHub Repository', url: 'https://github.com/MuhammedJisil/relive' }
          ]
        },
        {
          name: 'Gym Management System',
          context: 'Client Project — Synbyte Technologies',
          tech: ['Web Architecture', 'Website Design', 'Full-Stack Development'],
          description: 'An operational management suite for fitness centers featuring member profiles, payment tracking, tiered membership plans, dashboard analytics, and notifications.',
          contribution: 'Worked on application architecture, website design, and full development.',
          links: []
        },
        {
          name: 'Wi-Fi Shop Tracker',
          context: 'Client Project — Synbyte Technologies',
          tech: ['React.js', 'Express.js', 'PostgreSQL', 'PWA'],
          description: 'A Progressive Web Application (PWA) for retail and connectivity shops, featuring real-time income and expense tracking, a financial dashboard, and monthly summaries.',
          contribution: 'Contributed to application design, database integration with PostgreSQL, and PWA dashboard development.',
          links: []
        },
        {
          name: 'Pixel Image Generator',
          context: 'Experimental Personal Project',
          tech: ['C', 'WebAssembly (Wasm)', 'Emscripten', 'HTML5 Canvas'],
          description: 'A high-performance in-browser image processor that converts standard digital images into stylized pixel-art representations.',
          contribution: 'Built using C compiled into WebAssembly via Emscripten for fast client-side pixel manipulation.',
          links: []
        }
      ]
    }
  },
  {
    id: 'experience',
    num: '05',
    code: '05 / EXPERIENCE',
    boxType: 'orange',
    titleLine1: 'PAST',
    titleLine2: 'WORK',
    fullTitle: 'EXPERIENCE',
    subtitle: 'Synbyte Technologies Freelancing Team',
    tag: 'A BOX OF SOLID IDEAS',
    dotColor: '#F59E0B',
    summary: 'Practical experience delivering client-facing web solutions with the Synbyte Technologies freelancing team.',
    details: {
      team: 'Synbyte Technologies — Freelancing Team',
      roleDescription: 'Collaborated on end-to-end client applications across healthcare, addiction recovery, fitness management, and financial tracking.',
      clientContributions: [
        {
          name: 'Care-Connect',
          summary: 'Palliative care platform — handled requirement gathering, client discovery, and website design.'
        },
        {
          name: 'ReLive',
          summary: 'Addiction recovery platform — integrated Llama AI chatbot and sentiment analysis with recovery-history context.'
        },
        {
          name: 'Gym Management System',
          summary: 'Fitness management platform — worked on application architecture, website design, and development.'
        },
        {
          name: 'Wi-Fi Shop Tracker',
          summary: 'Progressive Web Application — built with React, Express, and PostgreSQL for income/expense management.'
        }
      ]
    }
  },
  {
    id: 'currently-building',
    num: '06',
    code: '06 / BUILDING',
    boxType: 'white',
    titleLine1: 'BUILD',
    titleLine2: 'ING',
    fullTitle: 'CURRENTLY BUILDING',
    subtitle: 'PlaySphere & ongoing initiatives',
    tag: 'A BOX OF SOLID IDEAS',
    dotColor: '#3B82F6',
    summary: 'Active projects in development, led by PlaySphere — a local sports ecosystem platform.',
    details: {
      activeWork: [
        {
          title: 'PlaySphere',
          status: 'Currently Building (Ongoing)',
          stack: ['PostgreSQL', 'Express.js', 'React.js', 'Node.js (PERN)', 'Razorpay', 'OpenStreetMap', 'Leaflet'],
          description: 'A local sports ecosystem platform designed to connect players, streamline sports venue discovery and booking, and manage tournament coordination.',
          highlights: 'Integrates Razorpay for seamless payment processing, alongside OpenStreetMap and Leaflet for geospatial turf and venue discovery.'
        },
        {
          title: 'AI Service Integration Roadmap',
          status: 'Planned Extension',
          stack: ['Python', 'FastAPI', 'PostgreSQL'],
          description: 'Architecting a lightweight Python + FastAPI microservice layer for future contextual AI search and intelligent portfolio interaction.'
        }
      ]
    }
  },
  {
    id: 'research',
    num: '07',
    code: '07 / RESEARCH',
    boxType: 'orange',
    titleLine1: 'RE',
    titleLine2: 'SEARCH',
    fullTitle: 'RESEARCH & INNOVATION',
    subtitle: 'Explorations in software & AI integration',
    tag: 'A BOX OF SOLID IDEAS',
    dotColor: '#10B981',
    summary: 'Areas of technical inquiry, software architecture patterns, and practical AI implementations.',
    details: {
      topics: [
        {
          title: 'Llama AI Context Integration in Mental Health & Recovery',
          domain: 'AI Integration & Sentiment Analysis',
          description: 'Investigating prompt architectures and conversational history context modeling for recovery platforms (demonstrated in ReLive).'
        },
        {
          title: 'High-Performance WebAssembly (Wasm) with C',
          domain: 'Low-Level Web Engineering',
          description: 'Compiling native C algorithms with Emscripten to achieve zero-latency image transformation in standard browsers (Pixel Image Generator).'
        },
        {
          title: 'PERN Stack Scalability for Localized Platforms',
          domain: 'Software Engineering & Databases',
          description: 'Evaluating PostgreSQL relational normalization, indexing strategies, and Express middleware architectures for local commerce and sports logistics.'
        }
      ]
    }
  },
  {
    id: 'contact',
    num: '08',
    code: '08 / CONTACT',
    boxType: 'white',
    titleLine1: 'SAY',
    titleLine2: 'HELLO',
    fullTitle: 'CONTACT',
    subtitle: 'Connect with Basil Thomas',
    tag: 'A BOX OF SOLID IDEAS',
    dotColor: '#0EA5E9',
    summary: 'Open for discussions on full-stack development, software engineering, and AI integration.',
    details: {
      name: 'Basil Thomas',
      title: 'Designer & Assistant Developer',
      links: [
        {
          platform: 'GitHub',
          url: 'https://github.com/basilthomasx',
          handle: 'github.com/basilthomasx'
        },
        {
          platform: 'LinkedIn',
          url: 'https://www.linkedin.com/in/basilthomasx/',
          handle: 'linkedin.com/in/basilthomasx'
        },
        {
          platform: 'X (Twitter)',
          url: 'https://x.com/basilthomasx',
          handle: 'x.com/basilthomasx'
        },
        {
          platform: 'Instagram',
          url: 'https://www.instagram.com/basilthomasx/',
          handle: 'instagram.com/basilthomasx'
        }
      ]
    }
  }
];
