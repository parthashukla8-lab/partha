import aiNeuralImg from './assets/ai-neural-sculpture.jpg';
import dubaiArchImg from './assets/dubai-prompt-arch.jpg';
import unCharterImg from './assets/un-charter-emblem.jpg';

export const PROFILE = {
  fullName: 'Partha Sarthi Shukla',
  firstName: 'Partha Sarthi',
  lastName: 'Shukla',
  shortName: 'Partha Shukla',
  tagline: 'Model United Nations · Delegate · Executive Board',
  subTagline: 'AI & ML Scholar (IBM) · Crisis Committee Specialist · Published Researcher',
  age: '20 and running',
  email: 'parthashukla8@gmail.com',
  phone: '+91-6387106883',
  phoneHref: '+916387106883',
  linkedin: 'https://www.linkedin.com/in/partha-sarthi-shukla-002543326/',
  linkedinLabel: 'linkedin.com/in/partha-sarthi-shukla-002543326',
  location: 'Jaipur & Kanpur, India',
  munSince: 2016,
  totalMuns: '112+',
  inPersonEBCount: 34,
  onlineEBCount: 14,
  bio: [
    'My name is Partha Sarthi Shukla; I am 20 and running, currently studying at JECRC University pursuing BTech CSE with specialization in AI and ML (IBM). I have been doing Model United Nations since 2016, gaining significant exposure and valuable experience across national and international circuits.',
    'Nearly a decade in diplomacy has helped me secure a certification from the Office of the United Nations High Commissioner for Human Rights (OHCHR) and build deep expertise in fast-moving crisis committees, war cabinets, and Security Council moderation—alongside published research in Large Language Models and Neural Networks.'
  ],
  heroHighlights: [
    '112+ Model United Nations conferences since 2016',
    'Chairperson, UNSC — Change The World MUN, New York & Paris (Upcoming)',
    'Certified by the Office of the UN High Commissioner for Human Rights',
    'Published 2 research papers on LLMs & Neural Networks',
    'Certified Prompt Engineer — Dubai Centre of Artificial Intelligence'
  ],
  quote: {
    text: 'True diplomacy is not merely the art of winning the floor—it is the discipline of architecting consensus when',
    accent: 'the stakes are highest and time is running out.',
    author: 'Partha Sarthi Shukla'
  },
  credentialPills: [
    'UN OHCHR Certified',
    'Crisis Committee Specialist',
    'Dubai Centre of AI Certified',
    'BTech CSE · AI & ML (IBM)',
    '2 Published AI Papers',
    '18× Best Delegate',
    '48 Total Executive Boards'
  ]
};

export const TRUST_INSTITUTIONS = [
  'Change The World MUN · New York',
  'Change The World MUN · Paris',
  'UN OHCHR Certified',
  'Dubai Centre of AI',
  'JECRC University · IBM',
  'Wayspire Pvt Ltd'
];

export const HERO_STATS = [
  { value: 112, suffix: '+', label: 'Total MUN Conferences', sub: 'Active since 2016' },
  { value: 48, suffix: '', label: 'Executive Boards', sub: '34 In-Person · 14 Online' },
  { value: 18, suffix: '×', label: 'Best Delegate Awards', sub: '36 / 40 Delegate Rate' },
  { value: 2, suffix: '', label: 'Published Research Papers', sub: 'LLMs & Neural Networks' }
];

export const MARQUEE_ITEMS = [
  'United Nations Security Council',
  'UNHRC',
  'Joint Crisis Committee',
  'War Cabinet',
  'Lok Sabha',
  'UNCSW',
  'UNGA',
  'DISEC',
  'Historical Crisis Committee',
  'Futuristic Crisis Committee',
  'Continuous Crisis Committee',
  'WHO',
  'WTO',
  'UNHLPF',
  'G20 Sherpa Meeting',
  'OHCHR UN Certified',
  'Dubai Centre of Artificial Intelligence',
  'IBM AI & ML Specialization'
];

export const GLOBE_PINS = [
  {
    id: 'jaipur',
    name: 'Jaipur, India',
    lat: 26.9124,
    lon: 75.7873,
    role: 'Academic Base',
    detail: 'JECRC University · BTech CSE with AI & ML (IBM) · Joint Secretary-General, JECRC MUN’26'
  },
  {
    id: 'kanpur',
    name: 'Kanpur, India',
    lat: 26.4499,
    lon: 80.3319,
    role: 'Origins · Since 2016',
    detail: 'Delhi Public School Kalyanpur · CBSE Class X (2022) & XII (2024) · Early Executive Boards'
  },
  {
    id: 'newyork',
    name: 'New York, USA',
    lat: 40.7128,
    lon: -74.006,
    role: 'International Chair',
    detail: 'Change The World MUN, New York — Chairperson, United Nations Security Council (UNSC)'
  },
  {
    id: 'paris',
    name: 'Paris, France',
    lat: 48.8566,
    lon: 2.3522,
    role: 'Upcoming Conference',
    detail: 'Change The World MUN, Paris — Executive Board, United Nations Security Council (UNSC)'
  },
  {
    id: 'dubai',
    name: 'Dubai, UAE',
    lat: 25.2048,
    lon: 55.2708,
    role: 'AI Certification',
    detail: 'Certified Prompt Engineer — Dubai Centre of Artificial Intelligence'
  }
];

export const EDUCATION = [
  {
    course: 'BTech CSE with AI and ML (IBM)',
    institution: 'JECRC University, Jaipur',
    year: '2024–2028',
    batch: 'Batch: 2024–2028',
    note: 'Specialization in Artificial Intelligence & Machine Learning in collaboration with IBM'
  },
  {
    course: 'CBSE; Class XII',
    institution: 'Delhi Public School Kalyanpur, Kanpur',
    year: '2024',
    batch: 'Batch: 2023–24',
    note: 'Senior Secondary School Certificate'
  },
  {
    course: 'CBSE; Class X',
    institution: 'Delhi Public School Kalyanpur, Kanpur',
    year: '2022',
    batch: 'Year: 2022',
    note: 'Secondary School Certificate'
  }
];

export const DELEGATE_ACHIEVEMENTS = [
  { label: 'Best Delegate', count: 18, height: 1.0, share: '45%', tone: 'gold', note: 'Highest individual honor' },
  { label: 'High Commendation', count: 7, height: 0.48, share: '17.5%', tone: 'lightgold', note: 'Distinguished diplomacy' },
  { label: 'Special Mention', count: 7, height: 0.48, share: '17.5%', tone: 'slate', note: 'Notable committee impact' },
  { label: 'Verbal Mention', count: 4, height: 0.3, share: '10%', tone: 'navy', note: 'Formal chair recognition' }
];

export const DELEGATE_TOTAL = 40;
export const DELEGATE_AWARDS_TOTAL = 36;

export const EXECUTIVE_BOARDS = [
  { id: 1, conference: 'G20 Model Summit APSK', committee: 'Kumarapur Sherpa Meeting', category: 'indian', badge: '' },
  { id: 2, conference: 'IIMUN Saharanpur 2024', committee: 'Lok Sabha', category: 'indian', badge: '' },
  { id: 3, conference: 'Jaipuria MUN Lucknow', committee: 'UNHRC', category: 'un', badge: '' },
  { id: 4, conference: 'DPSKMUN 2020', committee: 'UNCSW', category: 'un', badge: '' },
  { id: 5, conference: 'DPSKMUN 2019', committee: 'UNGA', category: 'un', badge: '' },
  { id: 6, conference: 'PS Concord MUN 2019', committee: 'UNHRC', category: 'un', badge: '' },
  { id: 7, conference: 'AVMUN', committee: 'DISEC', category: 'un', badge: '' },
  { id: 8, conference: 'GAURS MUN', committee: 'HCC', category: 'crisis', badge: 'Crisis' },
  { id: 9, conference: 'HMMUN', committee: 'CCC', category: 'crisis', badge: 'Crisis' },
  { id: 10, conference: 'TEDISMUN', committee: 'UNSC', category: 'un', badge: 'SC' },
  { id: 11, conference: 'UDNMUN', committee: 'UNHRC', category: 'un', badge: '' },
  { id: 12, conference: 'EKAMUN', committee: 'UNSC', category: 'un', badge: 'SC' },
  { id: 13, conference: 'JSKRC', committee: 'JCC', category: 'crisis', badge: 'Crisis' },
  { id: 14, conference: 'IIITL', committee: 'UNGA', category: 'un', badge: '' },
  { id: 15, conference: 'RIMUN', committee: 'War Cabinet', category: 'crisis', badge: 'War Cabinet' },
  { id: 16, conference: "IVMUN'25", committee: 'UNHRC', category: 'un', badge: '' },
  { id: 17, conference: "NEXTGEN'25", committee: 'Executive Board', category: 'international', badge: '' },
  { id: 18, conference: "SMCMUN'25", committee: 'UNHRC', category: 'un', badge: '' },
  { id: 19, conference: 'Brahmlok MUN', committee: 'Lok Sabha', category: 'indian', badge: '' },
  { id: 20, conference: 'Sarvagya MUN Maiden Edition', committee: 'FCC', category: 'crisis', badge: 'Crisis' },
  { id: 21, conference: 'Consilium MUN', committee: 'JCC', category: 'crisis', badge: 'Crisis' },
  { id: 22, conference: 'GMIS MUN', committee: 'UNGA', category: 'un', badge: '' },
  { id: 23, conference: 'Sarvagya MUN Winter Edition', committee: 'OJCC', category: 'crisis', badge: 'Crisis' },
  { id: 24, conference: 'Aphorisim MUN', committee: 'WHO', category: 'un', badge: '' },
  { id: 25, conference: 'GYW MUN', committee: 'JCC', category: 'crisis', badge: 'Crisis' },
  { id: 26, conference: 'Change The World MUN, New York', committee: 'UNSC (Chairperson)', category: 'international', badge: 'Flagship · Chair', featured: true },
  { id: 27, conference: "CMS CHOWK’26", committee: 'UNCSW', category: 'un', badge: '' },
  { id: 28, conference: "Lok Sabha Sportscon’26", committee: 'Moderator', category: 'indian', badge: 'Moderator' },
  { id: 29, conference: "AXILOM MUN’26", committee: 'HCC', category: 'crisis', badge: 'Crisis' },
  { id: 30, conference: 'JSKRC INTRA', committee: 'UNHRC', category: 'un', badge: '' },
  { id: 31, conference: "UOL’26", committee: 'UNHLPF', category: 'un', badge: '' },
  { id: 32, conference: "Mun Concordia’26", committee: 'WTO', category: 'international', badge: '' },
  { id: 33, conference: 'Change The World MUN, Paris', committee: 'UNSC (Upcoming conference)', category: 'international', badge: 'Upcoming · Global', upcoming: true, featured: true },
  { id: 34, conference: "SMC MUN’26", committee: 'FCC', category: 'crisis', badge: 'Crisis' }
];

export const SECRETARIAT_ROLES = [
  { role: 'USG for Administration', org: 'Yughandhar MUN', tier: 'Secretariat' },
  { role: 'Co-Communication Director', org: 'The Yogesh Forum', tier: 'Core' },
  { role: 'Managing Director', org: 'Caladrius MUN', tier: 'Core' },
  { role: 'Secretary-General', org: 'Synergies MUN', tier: 'Top Secretariat' },
  { role: 'IMF Team Operations', org: 'Operations Division', tier: 'Operations' },
  { role: 'UDG Internal Affairs', org: 'Efforia MUN', tier: 'Secretariat' },
  { role: 'Joint Secretary-General', org: 'SSMUN25', tier: 'Top Secretariat' },
  { role: 'Deputy Secretary-General', org: 'NEXT Debate', tier: 'Top Secretariat' },
  { role: 'Joint Secretary-General', org: 'JECRC MUN’26', tier: 'Top Secretariat' }
];

export const ADVISORY_ROLES = [
  { role: 'Chief Advisor', org: 'EKAMUN' },
  { role: 'Chief Advisor', org: 'RIMUN' },
  { role: 'Chief Advisor', org: 'SFGCMUN' },
  { role: 'Chief Advisor', org: 'AXORA MUN' },
  { role: 'Chief Advisor', org: 'Imperium MUN' },
  { role: 'Chief Advisor / Mentor', org: 'International Youth Congress' },
  { role: 'Chief Mentor', org: 'Sangam International MUN' }
];

export const KEY_ACHIEVEMENTS = [
  {
    index: '01',
    eyebrow: 'Research & AI',
    title: 'Published Two Research Papers',
    subtitle: 'Large Language Models & Neural Networks',
    description: 'Authored and published two research papers examining Large Language Models and Neural Network architectures—bridging rigorous academic investigation with practical generative AI engineering.',
    image: aiNeuralImg,
    alt: 'Sculptural brass and frosted glass neural network polyhedron floating above dark navy marble plinth'
  },
  {
    index: '02',
    eyebrow: 'Global AI Credential',
    title: 'Certified Prompt Engineer',
    subtitle: 'Dubai Centre of Artificial Intelligence',
    description: 'Earned formal certification in Prompt Engineering from the Dubai Centre of Artificial Intelligence, recognizing mastery in structured prompting, reasoning workflows, and applied generative AI systems.',
    image: dubaiArchImg,
    alt: 'Brushed gold torus interlocking with a sleek matte deep navy marble arch'
  },
  {
    index: '03',
    eyebrow: 'United Nations Recognition',
    title: 'OHCHR UN Certification',
    subtitle: 'Office of the UN High Commissioner for Human Rights',
    description: 'Certified by The Office of the United Nations High Commissioner for Human Rights—validating nearly a decade of commitment to international law, human rights discourse, and multilateral diplomacy.',
    image: unCharterImg,
    alt: 'Carved ivory limestone olive wreath framing a brushed gold crystalline globe'
  }
];

export const WORK_EXPERIENCE = [
  {
    org: 'Wayspire Pvt Ltd',
    role: 'AI-ML Intern',
    period: 'Nov 1, 2024 – Jan 31, 2025 (2-Month Internship)',
    type: 'Internship',
    summary: 'Collaborated with talented peers and industry mentors on applied AI-ML projects, advancing from foundational machine learning concepts to neural networks and generative models.',
    bullets: [
      'Worked as an AI-ML Intern from November 1, 2024 to January 31, 2025 on real-world AI-ML projects.',
      'Collaborated alongside peers and industry mentors across end-to-end model workflows.',
      'Explored foundational concepts through advanced techniques including neural networks and generative models.'
    ]
  },
  {
    org: 'Launch Ed',
    role: 'Campus Ambassador',
    period: 'Campus Leadership',
    type: 'Ambassador',
    summary: 'Represented and promoted student initiatives fostering entrepreneurship, innovation, and career readiness.',
    bullets: [
      'Promoted initiatives that foster entrepreneurship, innovation, and career growth.',
      'Strengthened organizational and communication skills across campus outreach.',
      'Developed marketing strategies and learned how to study markets effectively.'
    ]
  }
];

export const JOB_SIMULATIONS = [
  {
    org: 'JPMorgan Chase & Co.',
    title: 'Software Engineering Job Simulation',
    platform: 'Forage',
    tag: 'Backend & Systems',
    bullets: [
      'Integrated Kafka into a Spring Boot microservice to consume and deserialise high-volume transaction messages using a configurable topic and embedded Kafka test framework.',
      'Implemented transaction validation and persistence logic with Spring Data JPA and an H2 SQL database, including entity modelling and balance updates across relational User records.',
      'Connected the service to an external REST Incentive API using RestTemplate, processing incentive responses and incorporating them into transactional workflows.',
      'Developed a REST endpoint for querying user balances, returning JSON responses through a Spring controller while maintaining clean architectural boundaries.',
      'Verified system behaviour using Maven test suites and debugger-driven inspection, ensuring reliability across message ingestion, database operations, and external API interactions.'
    ]
  },
  {
    org: 'Tata Consultancy Services',
    title: 'Tata Data Visualisation: Empowering Business with Effective Insights',
    platform: 'Forage',
    tag: 'Data Visualization',
    bullets: [
      'Completed a simulation involving creating data visualisations for Tata Consultancy Services.',
      'Prepared questions for a meeting with the client’s senior leadership.',
      'Created visuals for data analysis to help executives with effective decision-making.'
    ]
  },
  {
    org: 'Deloitte Australia',
    title: 'Data Analytics Job Simulation',
    platform: 'Forage',
    tag: 'Analytics & Forensics',
    bullets: [
      'Completed a Deloitte job simulation involving data analysis and forensic technology.',
      'Created a data dashboard using Tableau.',
      'Used Excel to classify data and draw business conclusions.'
    ]
  },
  {
    org: 'JPMorgan Chase & Co.',
    title: 'Quantitative Research Job Simulation',
    platform: 'Forage',
    tag: 'Quantitative Finance',
    bullets: [
      'Completed a simulation focused on quantitative research methods.',
      'Analysed a book of loans to estimate a customer’s probability of default.',
      'Used dynamic programming to convert FICO scores into categorical data for default risk modeling.'
    ]
  },
  {
    org: 'Deloitte Australia',
    title: 'Technology Job Simulation',
    platform: 'Forage',
    tag: 'Technology & Coding',
    bullets: [
      'Completed a job simulation involving development and coding.',
      'Wrote a proposal for creating a dashboard.'
    ]
  }
];

export const SEASON_HIGHLIGHTS = [
  { id: 1, title: "AMIMUN'25", detail: 'UNICEF', year: '2025', tag: 'delegate' },
  { id: 2, title: "GAURSMUN'25", detail: 'Executive Board, CCC', year: '2025', tag: 'eb' },
  { id: 3, title: "HMMUN'25", detail: 'Executive Board, CCC', year: '2025', tag: 'eb' },
  { id: 4, title: "TEDISMUN'25", detail: 'Executive Board, UNSC', year: '2025', tag: 'eb' },
  { id: 5, title: "EKAMUN'25", detail: 'Executive Board, UNSC', year: '2025', tag: 'eb' },
  { id: 6, title: "RIMUN'25", detail: 'UNHRC (Best Delegate)', year: '2025', tag: 'award' },
  { id: 7, title: "BLMUN'25", detail: 'Executive Board, Lok Sabha', year: '2025', tag: 'eb' },
  { id: 8, title: "JSKRCMUN'25", detail: 'Executive Board, JCC', year: '2025', tag: 'eb' },
  { id: 9, title: "IIITLMUN'25", detail: 'Executive Board, UNGA', year: '2025', tag: 'eb' },
  { id: 10, title: "RIMUN'25", detail: 'Pahalgam Debate (Best Delegate)', year: '2025', tag: 'award' },
  { id: 11, title: 'TEDIS 2.0', detail: 'Executive Board, UNSC', year: '2025', tag: 'eb' },
  { id: 12, title: "RIMUN'25", detail: 'Executive Board, War Cabinet', year: '2025', tag: 'eb' },
  { id: 13, title: 'NEXTGEN 1st Edition', detail: 'Guest Speaker', year: '2025', tag: 'award' },
  { id: 14, title: "SMCMUN'25", detail: 'Executive Board', year: '2025', tag: 'eb' },
  { id: 15, title: "Youth Parliament Lok Sabha'25", detail: 'Featured Session', year: '2025', tag: 'delegate' },
  { id: 16, title: "Sarvagya MUN'25", detail: 'Executive Board, FCC', year: '2025', tag: 'eb' },
  { id: 17, title: "Consilium MUN'25", detail: 'Executive Board, JCC', year: '2025', tag: 'eb' },
  { id: 18, title: "Aphorisim MUN'25", detail: 'Executive Board, WHO', year: '2025', tag: 'eb' },
  { id: 19, title: "GYW MUN'26", detail: 'Executive Board, JCC', year: '2026', tag: 'eb' },
  { id: 20, title: 'Change The World MUN, New York', detail: 'Chairperson, UNSC', year: '2026', tag: 'eb', featured: true },
  { id: 21, title: "CMS CHOWK’26", detail: 'Executive Board, UNCSW', year: '2026', tag: 'eb' },
  { id: 22, title: "Lok Sabha Sportscon’26", detail: 'Moderator', year: '2026', tag: 'eb' },
  { id: 23, title: "AXILOM’26", detail: 'Executive Board, HCC', year: '2026', tag: 'eb' },
  { id: 24, title: 'JSKRC INTRA', detail: 'UNHRC EB', year: '2026', tag: 'eb' },
  { id: 25, title: "UOL’26", detail: 'UNHLPF EB', year: '2026', tag: 'eb' },
  { id: 26, title: "Mun Concordia’26", detail: 'WTO EB', year: '2026', tag: 'eb' },
  { id: 27, title: 'Youth Policy Forum JECRC', detail: 'Featured Forum', year: '2026', tag: 'delegate' },
  { id: 28, title: 'Change The World MUN, Paris', detail: 'UNSC (Upcoming conference)', year: '2026', tag: 'upcoming', featured: true },
  { id: 29, title: "SMC MUN’26", detail: 'Executive Board, FCC', year: '2026', tag: 'eb' }
];

export const CONCIERGE_TOPICS = [
  {
    key: 'delegate',
    label: 'Delegate Record',
    answer: 'Across 40 delegate MUNs, Partha has earned 36 awards (90% award rate): 18 Best Delegate, 7 High Commendation, 7 Special Mention, and 4 Verbal Mention.',
    jump: '#delegate'
  },
  {
    key: 'global',
    label: 'New York & Paris',
    answer: 'Partha served as Chairperson of UNSC at Change The World MUN, New York, and is scheduled on the UNSC Executive Board for Change The World MUN, Paris (upcoming conference).',
    jump: '#executive-board'
  },
  {
    key: 'eb',
    label: 'Executive Boards',
    answer: 'He has chaired and moderated 34 in-person Executive Boards plus 14 online Executive Boards — 48 total EB appointments across UNSC, JCC, War Cabinet, HCC, FCC, Lok Sabha, UNHRC, and more.',
    jump: '#executive-board'
  },
  {
    key: 'ai',
    label: 'AI/ML & Papers',
    answer: 'Pursuing BTech CSE with AI & ML (IBM) at JECRC University, Partha has published 2 research papers on LLMs & Neural Networks, holds a Prompt Engineering certification from the Dubai Centre of Artificial Intelligence, and interned in AI-ML at Wayspire Pvt Ltd.',
    jump: '#honors'
  },
  {
    key: 'un',
    label: 'UN Certification',
    answer: 'Partha is certified by The Office of the United Nations High Commissioner for Human Rights (OHCHR), complementing nearly a decade of MUN experience since 2016.',
    jump: '#honors'
  },
  {
    key: 'contact',
    label: 'Work Email',
    answer: 'Reach Partha directly at parthashukla8@gmail.com or +91-6387106883, or connect on LinkedIn.',
    jump: '#contact'
  }
];
