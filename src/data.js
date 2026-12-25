// Roles, in order. Dates are YYYY-MM; end null = present.
export const ROLES = [
  { org: 'Romainder International', role: 'Co-Founder and CEO', start: '2021-10', end: null, place: 'Singapore',
    pts: ['Runs a food valorisation and upcycling organisation of 60+ members across 8 countries', 'Upcycles 3+ tonnes of produce weekly for low-income housing communities', 'Raised $12k+ from the UN Sustainable Development Solutions Network, the International Baccalaureate and the National Youth Council of Singapore'] },
  { org: 'Virginia Tech Thinkabit Lab', role: 'Data Science Research Intern', start: '2023-08', end: '2024-11', place: 'Remote',
    pts: ['Evaluated Sequential Monte Carlo for drawing 5,000 non-partisan redistricting maps of Texas', 'Built contiguous shapefile and demographic datasets in R'] },
  { org: 'Moonshot Pirates', role: 'Youth Advisory Board', start: '2023-11', end: '2024-11', place: 'Remote',
    pts: ['One of 7 global advisors to the founding team', 'Spearheaded an AI-driven social enterprise launchpad for young founders', 'Led workshops for 1,300+ youth across 150+ countries'] },
  { org: 'Cambridge Centre for International Research', role: 'Social Networks Researcher', start: '2024-06', end: '2024-09', place: 'Remote',
    pts: ['Studied political polarisation on Reddit with sentiment analysis', 'Awarded the CCIR STEM scholarship in Computer and Data Science'] },
  { org: 'Laude Institute', role: 'Technical Consultant', start: '2025-08', end: '2025-12', place: 'Berkeley',
    pts: ['Landscape analysis of 25+ top AI/ML research institutions, presented to co-founder Andy Konwinski', 'Built an NLP sentiment pipeline over data from 200+ researchers and Reddit'] },
  { org: 'ASUC Office of the President', role: 'Director of Data Disaggregation', start: '2025-08', end: '2026-05', place: 'Berkeley',
    pts: ['Consolidated campus demographic data into one unified Excel dashboard with UC Berkeley’s Demographic Data Working Group and ASUC TechOps',
      'Engaged OASIS and student organisations to improve race/ethnicity reporting, laying groundwork for campus-wide data collection'] },
  { org: 'The Berkeley Group', role: 'Strategy Consultant, then Project Leader and Equity Chair', start: '2025-08', end: null, place: 'Berkeley',
    pts: ['Non-profit strategy consulting at UC Berkeley, partnered with McKinsey & Company',
      'Clients: CAIDP, Laude Institute, Habitat for Humanity, ACLU of Hawaii and UC Berkeley Haas'] },
  { org: 'Habitat for Humanity East Bay/Silicon Valley', role: 'Technical Consultant', start: '2026-01', end: '2026-05', place: 'Berkeley',
    pts: ['Built a 3-pillar KPI dashboard tracking 9 metrics, used daily by 70+ staff', 'Wrote Salesforce migration scripts and a toolkit for non-technical staff'] },
  { org: 'Center for AI and Digital Policy', role: 'Project Lead', start: '2026-08', end: '2026-12', place: 'Berkeley', pts: ['Led a Berkeley Group team on 6 media, research and fundraising tools across 2 workstreams',
      'Media coverage tracker benchmarking CAIDP against 3–5 peer organisations (Google Sheets, GDELT, Looker Studio)',
      'Interactive AI and Democratic Values Index map, journalist outreach CRM, press kit and modular donor deck'] },
  { org: 'Rapid Reviews\\Infectious Diseases', role: 'AI and DataOps Researcher', start: '2026-09', end: null, place: 'Berkeley',
    pts: ['Analysed 7,000+ AI-generated peer-reviewer recommendations with PostgreSQL and Airtable', 'Defined 7 metrics for the first standardised benchmark of Prophy', 'Built a Python dashboard presented to leadership for vendor reviews'] },
  { org: 'Berkeley Responsibility Lab, Local Laws Observatory', role: 'ML Research Apprentice', start: '2026-09', end: null, place: 'Berkeley',
    pts: ['Co-designed a two-tier housing-law taxonomy and codebook for 2.7M+ local laws', 'Benchmarked LLM labels at 96% macro accuracy (κ = 0.93) against human gold labels', 'Ran a codebook ablation adopted by Snorkel AI annotators and 2 papers in progress'] },
];

// Passages for the "Ask about Arshad" search
export const DOCS = [
  ['Education', 'Resume', 'Studying a B.A. in Data Science with a minor in Public Policy at UC Berkeley, graduating Spring 2028.'],
  ['Courses', 'Resume', 'Relevant courses: Probability for Data Science, Structure and Interpretation of Computer Programs, Foundations of Data Science, Foundations of Business, and Data and Decisions.'],
  ['Local Laws Observatory', 'Resume', 'ML Research Apprentice at the Berkeley Responsibility Lab since September 2026. Co-designed a two-tier housing-law taxonomy and annotation codebook (3 macro and 11 sub-categories) for classifying 2.7 million+ local laws, building a ground-truth set from human labels.'],
  ['LLM labelling benchmark', 'Resume', 'Benchmarked LLM labelling against human gold labels at 96% macro-category accuracy (Cohen’s κ = 0.93) and ran a codebook ablation study, informing the codebook adopted by Snorkel AI annotators and 2 papers in progress.'],
  ['Rapid Reviews\\Infectious Diseases', 'Resume', 'AI and DataOps Researcher since September 2026. Analysed 7,000+ AI-generated peer-reviewer recommendations with PostgreSQL and Airtable, defining 7 performance metrics to create the first standardised benchmark for Prophy, the AI recommendation tool.'],
  ['Reviewer dashboard', 'Resume', 'Built an interactive Python dashboard, prototyped in Cursor and Claude, tracking reviewer outcomes by preprint, editor and refinement status, and presented it to leadership for vendor performance reviews.'],
  ['Habitat for Humanity', 'Resume', 'Technical Consultant, January to May 2026. Cleaned and validated Habitat’s data and built a 3-pillar KPI dashboard as a clickable HTML/CSS/JS frontend tracking 9 metrics, used daily by 70+ staff. Wrote Salesforce data migration scripts and an implementation toolkit for non-technical staff.'],
  ['Laude Institute', 'Resume', 'Technical Consultant, August to December 2025. Delivered a landscape analysis of 25+ top AI/ML research institutions presented to co-founder Andy Konwinski, and built an end-to-end NLP sentiment analysis pipeline over data from 200+ researchers and Reddit.'],
  ['Romainder International', 'LinkedIn', 'Co-Founder and CEO of Romainder since October 2021, a Singapore-based youth organisation and the youngest social enterprise in the global Slow Food Youth Network, working on food valorisation and the circular economy across 8 countries on 4 continents.'],
  ['Romainder operations', 'Resume', 'Runs end-to-end operations for 60+ members across 8 countries, upcycling 3+ tonnes of produce weekly for redistribution to low-income housing communities. Secured $12k+ in funding from the UN and the IBO, managing budgeting, cash flow and grant reporting.'],
  ['Moonshot Pirates', 'LinkedIn', 'Youth Advisory Board member from November 2023 to November 2024, one of only 7 global advisors. Spearheaded an AI-driven social enterprise launchpad and led workshops for 1,300+ youth across 150+ countries.'],
  ['Virginia Tech', 'LinkedIn', 'Data Science Research Intern at the Virginia Tech Thinkabit Lab, 2023 to 2024, researching computational redistricting: evaluated Sequential Monte Carlo for 5,000 non-partisan redistricting maps for Texas and built shapefile datasets in R.'],
  ['Cambridge Centre for International Research', 'LinkedIn', 'Social Networks Researcher in 2024, investigating political polarisation on Reddit through sentiment analysis. Awarded the CCIR STEM scholarship.'],
  ['ASUC Office of the President', 'Resume', 'Director of Data Disaggregation, August 2025 to May 2026. Consolidated campus demographic data into one unified Excel dashboard with UC Berkeley’s Demographic Data Working Group and ASUC TechOps, and engaged OASIS and student organisations to improve race/ethnicity reporting.'],
  ['The Berkeley Group', 'LinkedIn', 'Strategy Consultant at The Berkeley Group from August 2025, then Project Leader and Equity Chair. Consulting clients include the Center for AI and Digital Policy, Laude Institute, Habitat for Humanity, ACLU of Hawaii and UC Berkeley Haas.'],
  ['Center for AI and Digital Policy', 'LinkedIn', 'Project Lead at the Center for AI and Digital Policy, August to December 2026, leading a Berkeley Group team on 6 media, research and fundraising tools: a media coverage tracker benchmarking CAIDP against peer organisations, an interactive AI and Democratic Values Index map, a journalist outreach CRM, a press kit, a policy brief kit and a modular donor deck.'],
  ['Leadership at Berkeley', 'Resume', 'President of the Berkeley Haas Pride Business Association; Project Leader and Equity Chair at The Berkeley Group; Project Lead at the Center for AI and Digital Policy; Director of Data Disaggregation at the ASUC.'],
  ['Climate Science Olympiad', 'Resume', 'International Climate Science Olympiad finalist, 7th of 50,600, presenting a supervised ML model for optimising concrete with graphene to reduce embodied carbon emissions.'],
  ['Redistricting research', 'Research', 'Compared Sequential Monte Carlo and genetic algorithms for drawing fair congressional maps, simulating 5,000 California redistricting plans from 2020 Census data and measuring them with Polsby-Popper compactness, efficiency gap and partisan symmetry. Try the gerrymandering demo in Projects.'],
  ['Berkeley Professor Guide', 'Resume', 'Built an end-to-end RAG system for semantic search and Q&A over Rate My Professors and Reddit data, using sentence-transformer embeddings and ChromaDB retrieval for grounded answers with citations. Code: github.com/arshadshiju/berkeley-professor-guide'],
  ['Letterboxd Discourse Categorizer', 'Resume', 'Fine-tuned DistilBERT and benchmarked it against zero-shot Llama 3.3 70B via Groq to classify film discourse into critique, hot take and reaction, using confusion matrices, per-class F1 and confidence calibration. Code: github.com/arshadshiju/letterboxd-discourse-categorizer'],
  ['Technical projects', 'Resume', 'Technical projects: the Letterboxd Discourse Categorizer, which fine-tunes DistilBERT and benchmarks it against zero-shot Llama 3.3 70B with per-class F1 and calibration, and the Berkeley Professor Guide, an end-to-end RAG system with sentence-transformer embeddings and ChromaDB. Try both demos in Projects.'],
  ['Experience with LLMs', 'Resume', 'Experience with LLMs: benchmarked LLM labelling of local laws against human gold labels (96% macro accuracy, Cohen’s κ = 0.93); built a RAG system with embeddings and ChromaDB; compared zero-shot Llama 3.3 70B via Groq with fine-tuned DistilBERT; and benchmarked 7,000+ AI-generated peer-reviewer recommendations for Prophy. Prototypes with Cursor, Claude and Claude Code.'],
  ['Graduation', 'Resume', 'Graduation date: Arshad graduates from UC Berkeley in Spring 2028 (class of 2028) with a B.A. in Data Science and a minor in Public Policy.'],
  ['Communication skills', 'Resume', 'Communication skills: presented a landscape analysis of 25+ AI/ML research institutions to Laude Institute co-founder Andy Konwinski; presented a reviewer-outcomes dashboard to Rapid Reviews leadership for vendor performance reviews; led workshops for 1,300+ youth across 150+ countries with Moonshot Pirates; wrote an implementation toolkit so non-technical Habitat staff could use new data tools; and built press, policy brief and donor materials for the Center for AI and Digital Policy.'],
  ['Open to roles', 'Site', 'Looking for ML, data, product and strategy research roles and internships, especially where data work meets real decisions in policy, business or social impact. The fastest way to reach Arshad is email: arshadshiju@berkeley.edu.'],
  ['Skills', 'Resume', 'Python (Pandas, NumPy, Scikit-learn, PyTorch), SQL (MySQL, PostgreSQL), R, Java, HTML/CSS/JS, ML and NLP (fine-tuning, RAG, dataset construction, classification), LLM APIs (Groq, Claude), Git, Cursor and Claude Code.'],
  ['Interests', 'Resume', 'Hiking, gardening, aquaponic farming, Christopher Nolan’s and Denis Villeneuve’s sci-fi, Duolingo, photography and karate.'],
  ['Contact', 'Resume', 'Email arshadshiju@berkeley.edu, LinkedIn linkedin.com/in/arshadshiju, GitHub github.com/arshadshiju.'],
];

export const OVERVIEW = 'Arshad Shiju is a Data Science student at UC Berkeley, minoring in Public Policy, working across ML research, data and policy, and strategy. He is an ML Research Apprentice at the Berkeley Responsibility Lab, an AI and DataOps Researcher at Rapid Reviews\\Infectious Diseases, a Project Leader at The Berkeley Group, and co-founder and CEO of Romainder, a food rescue organisation in 8 countries.';
export const SUGGEST = ['What ML research have you done?', 'Tell me about Romainder', 'What are your skills?', 'How do I contact you?', 'Any awards?',
  'What roles are you looking for?', 'Technical projects?', 'Experience with LLMs?', 'Leadership experience?', 'Communication skills?', 'Gerrymandering algorithm research?'];

export const SYN = {
  ml: ['machine', 'learning', 'model', 'llm', 'labelling', 'benchmark'], research: ['researcher', 'lab', 'observatory', 'benchmark'], ai: ['ai', 'llm', 'ml', 'model'], nlp: ['nlp', 'sentiment', 'classify', 'language'],
  school: ['berkeley', 'courses'], study: ['berkeley', 'courses', 'data', 'science'], education: ['berkeley', 'courses'], major: ['data', 'science', 'policy'],
  startup: ['romainder', 'founder', 'enterprise'], founded: ['romainder', 'co-founder', 'founder'], founder: ['romainder', 'co-founder'], hobbies: ['interests', 'hiking'], hobby: ['interests'], fun: ['interests'],
  contact: ['email', 'linkedin', 'github'], reach: ['email', 'contact'], hire: ['email', 'contact'], skills: ['python', 'sql', 'skills'], languages: ['python', 'sql', 'java'],
  code: ['python', 'github'], policy: ['policy', 'law', 'digital'], law: ['law', 'laws', 'housing'], climate: ['climate', 'carbon', 'emissions', 'sustainability'],
  food: ['romainder', 'produce', 'upcycling'], award: ['awards', 'olympiad', 'scholarship', 'finalist'], awards: ['olympiad', 'scholarship', 'finalist'],
  leadership: ['president', 'leader', 'ceo', 'advisory'], projects: ['built', 'rag', 'fine-tuned'], rag: ['rag', 'retrieval', 'chromadb'], gerrymandering: ['redistricting', 'gerrymander'], redistricting: ['redistricting', 'monte', 'carlo'], experience: ['researcher', 'consultant', 'founder'], work: ['researcher', 'consultant'], jobs: ['researcher', 'consultant'], dashboard: ['dashboard'],
  roles: ['looking', 'internships'], looking: ['looking', 'internships'], internship: ['internships', 'looking'], internships: ['internships', 'looking'],
  algorithm: ['monte', 'carlo', 'genetic', 'algorithms'], algorithms: ['monte', 'carlo', 'genetic'], algo: ['monte', 'carlo', 'genetic'], communication: ['communication', 'presented', 'workshops', 'toolkit', 'press', 'outreach'], present: ['presented'], presenting: ['presented'], speaking: ['presented', 'workshops'], strongest: ['technical'], best: ['technical'], llms: ['llms'], llm: ['llms'],
  graduate: ['graduation', 'graduates', 'date'], graduation: ['graduation', 'graduates', 'date'], graduating: ['graduation', 'date'], when: ['date'],
};

// Locus housing codebook: tier 1 -> tier 2
export const TAXO = [
  { name: 'Core Housing', subs: ['Occupants and Tenants', 'Building Code & Habitability', 'Development Standards', 'Residential Zoning & Land Use'], w: [9, 7, 6, 5] },
  { name: 'Adjacent Housing', subs: ['Land Use & Zoning', 'Environment', 'Landscaping', 'Property Maintenance & Nuisance'], w: [6, 7, 3, 6] },
  { name: 'Not Housing', subs: ['Public Right-of-Way', 'Business', 'Parks & Public Spaces', 'Utilities & Env. Health', 'Gov. Admin & Enforcement'], w: [6, 8, 3, 7, 10] },
];
// [header, tier1 index (3 = garbled), tier2 index]
export const EXAMPLES = [
  ['10.100.080 Notice of tenant rights', 0, 0], ['Ch. 178 Certificate of occupancy transfer', 0, 1], ['Sec. 28-204 Accessory dwelling units', 0, 2],
  ['Sec. 122-130 Pruning, corner clearance', 1, 2], ['§ 40.42.120 Certificate of completion', 1, 1], ['10.1A Parking requirements', 1, 0],
  ['§ 213-5 Remedies for property nuisances', 1, 3], ['Sec. 315.03 Prohibited activities', 2, 1], ['11.04.090 Camping', 2, 2],
  ['§ 2-31-42 Water, sewers and sewage disposal', 2, 3], ['Sec. 32-3 Livable streets, applicability', 2, 0], ['Sec. 106-227 Curfew, authorized', 2, 4],
  ['Sec. 36.2-315 <table border="1">…', 3, 0], ['Sec. 15-78 Abatement of taxes, rent-regulated property', 0, 0],
];

// Habitat EBSV KPI dashboard: one section, synthetic data, one value per quarter
export const HAB = {
  quarters: ['Q1 Jul–Sep 24', 'Q2 Oct–Dec 24', 'Q3 Jan–Mar 25', 'Q4 Apr–Jun 25'],
  trend: [['Stably housed %', [72, 64, 58, 77]], ['72hr assist %', [55, 70, 52, 68]], ['Intake drop-off %', [40, 38, 61, 29]]],
  // [name, values, format, 1 = higher is better / -1 = lower is better, Q1 change vs Q4 FY23]
  tiles: [['Homes completed', [38, 41, 44, 47], 'n', 1, 6], ['Families served', [162, 171, 180, 188], 'n', 1, 5],
    ['Volunteer hours', [19200, 21500, 16800, 22400], 'n', 1, 7], ['Funds raised', [2.8, 3.4, 2.1, 3.0], 'm', 1, 8],
    ['Avg cost / home', [70, 69, 68, 67], 'k', -1, -3], ['Donor retention', [74, 76, 71, 79], 'p', 1, -3]],
  // [label, actual per quarter, target, unit, direction]
  pillars: [
    ['Housing outcomes', [['Individuals stably housed during support', [72, 64, 58, 77], 85, '%', 1], ['12-month housing retention check-in', [68, 66, 61, 74], 80, '%', 1], ['24-month long-term housing placement', [60, 61, 55, 68], 75, '%', 1]]],
    ['System performance', [['Cases given financial help within 72 hrs', [55, 70, 52, 68], 80, '%', 1], ['Avg days from intake to intervention', [2, 2, 5, 2], 7, 'days', -1], ['Cases processed per staff FTE / month', [18, 21, 15, 23], 22, 'cases', 1]]],
    ['Diagnostic cause', [['Drop-off rate: intake → approval', [40, 38, 61, 29], 20, '%', -1], ['Drop-off rate: approval → support', [22, 19, 27, 14], 15, '%', -1], ['Constraint / failing nodes identified', [4, 3, 6, 1], 0, 'nodes', -1]]],
  ],
};
