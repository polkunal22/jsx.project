export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Courses', href: '#courses' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Why Us', href: '#features' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

export const CATEGORIES = [
  'All',
  'Fundamentals',
  'Office Tools',
  'Internet & Safety',
  'Web & Coding',
]

export const STATS = [
  {
    id: 'modules',
    value: '6',
    label: 'Core IT Courses',
    sublabel: 'Structured from scratch',
    accent: 'indigo',
  },
  {
    id: 'lessons',
    value: '77+',
    label: 'Practical Lessons',
    sublabel: 'Hands-on exercises included',
    accent: 'sky',
  },
  {
    id: 'students',
    value: '100%',
    label: 'Beginner Friendly',
    sublabel: 'No prior tech skills needed',
    accent: 'emerald',
  },
  {
    id: 'certificate',
    value: 'Free',
    label: 'Student Certificate',
    sublabel: 'Earn upon finishing modules',
    accent: 'amber',
  },
]

export const COURSES = [
  {
    id: 'computer-fundamentals',
    title: 'Computer Fundamentals & Hardware',
    category: 'Fundamentals',
    level: 'Beginner',
    duration: '4 Weeks',
    lessonCount: 12,
    badgeColor: 'indigo',
    icon: 'desktop',
    summary:
      'Understand how computers work from the inside out—hardware parts, operating systems, files, folders, and essential keyboard shortcuts.',
    skills: ['CPU & Memory Basics', 'Windows & Linux UI', 'File Organization', 'Keyboard Shortcuts'],
    lessons: [
      { id: 'cf-1', title: 'Introduction to Computers & Hardware Components', duration: '15 min' },
      { id: 'cf-2', title: 'Input, Output, and Storage Devices Explained', duration: '20 min' },
      { id: 'cf-3', title: 'Navigating Operating Systems (Windows & Linux)', duration: '25 min' },
      { id: 'cf-4', title: 'Smart File Management, Zipping & Shortcuts', duration: '20 min' },
    ],
  },
  {
    id: 'ms-office-productivity',
    title: 'MS Office & Student Productivity',
    category: 'Office Tools',
    level: 'Beginner',
    duration: '5 Weeks',
    lessonCount: 18,
    badgeColor: 'emerald',
    icon: 'document',
    summary:
      'Create polished assignments, spreadsheets, and class presentations using Word, Excel, PowerPoint, and Google Workspace.',
    skills: ['MS Word Reports', 'Excel Formulas & Charts', 'Slide Design', 'Google Docs & Sheets'],
    lessons: [
      { id: 'mo-1', title: 'Formatting Assignments & Resumes in MS Word', duration: '25 min' },
      { id: 'mo-2', title: 'Excel Essentials: Tables, Formulas & AutoSum', duration: '30 min' },
      { id: 'mo-3', title: 'Visualizing Data with Charts & Filters', duration: '25 min' },
      { id: 'mo-4', title: 'Designing Clean Class Presentations in PowerPoint', duration: '20 min' },
    ],
  },
  {
    id: 'internet-email-cloud',
    title: 'Internet, Email & Cloud Basics',
    category: 'Internet & Safety',
    level: 'Beginner',
    duration: '3 Weeks',
    lessonCount: 10,
    badgeColor: 'sky',
    icon: 'globe',
    summary:
      'Master web browsers, write professional emails to teachers or recruiters, collaborate on cloud drives, and research effectively online.',
    skills: ['Smart Web Search', 'Professional Email', 'Google Drive & Cloud', 'Online Meetings'],
    lessons: [
      { id: 'ie-1', title: 'How the Internet, URLs, and Browsers Work', duration: '15 min' },
      { id: 'ie-2', title: 'Writing Clear, Professional Student Emails', duration: '20 min' },
      { id: 'ie-3', title: 'Organizing & Sharing Files on Google Drive', duration: '20 min' },
      { id: 'ie-4', title: 'Fact-Checking & Effective Online Research', duration: '18 min' },
    ],
  },
  {
    id: 'cybersecurity-safety',
    title: 'Cybersecurity & Digital Safety',
    category: 'Internet & Safety',
    level: 'Beginner',
    duration: '3 Weeks',
    lessonCount: 9,
    badgeColor: 'rose',
    icon: 'shield',
    summary:
      'Stay safe online by learning strong password habits, spotting phishing scams, protecting your privacy, and avoiding malware.',
    skills: ['Password Hygiene & 2FA', 'Phishing Detection', 'Privacy Settings', 'Malware Protection'],
    lessons: [
      { id: 'cs-1', title: 'Creating Strong Passwords & Enabling 2FA', duration: '15 min' },
      { id: 'cs-2', title: 'Spotting Fake Links, Phishing & Online Scams', duration: '20 min' },
      { id: 'cs-3', title: 'Securing Social Media & Personal Privacy', duration: '18 min' },
      { id: 'cs-4', title: 'Safe Downloads, Updates & Antivirus Basics', duration: '20 min' },
    ],
  },
  {
    id: 'html-css-web-basics',
    title: 'HTML, CSS & Web Design Basics',
    category: 'Web & Coding',
    level: 'Beginner+',
    duration: '6 Weeks',
    lessonCount: 20,
    badgeColor: 'amber',
    icon: 'code',
    summary:
      'Take your first step into coding by building real, mobile-friendly web pages with HTML5, Tailwind CSS, and browser DevTools.',
    skills: ['HTML5 Structure', 'CSS & Tailwind', 'Responsive Design', 'Portfolio Project'],
    lessons: [
      { id: 'wb-1', title: 'Your First Web Page with HTML5 Tags', duration: '25 min' },
      { id: 'wb-2', title: 'Styling Layouts, Colors & Fonts with CSS', duration: '30 min' },
      { id: 'wb-3', title: 'Building Responsive Grids with Tailwind CSS', duration: '30 min' },
      { id: 'wb-4', title: 'Mini Project: Publish a Student Bio Website', duration: '35 min' },
    ],
  },
  {
    id: 'troubleshooting-typing',
    title: 'PC Troubleshooting & Typing Skills',
    category: 'Fundamentals',
    level: 'Beginner',
    duration: '2 Weeks',
    lessonCount: 8,
    badgeColor: 'slate',
    icon: 'wrench',
    summary:
      'Boost your typing speed and gain the confidence to fix everyday Wi-Fi, audio, printer, and storage issues on your own.',
    skills: ['Touch Typing Drills', 'Wi-Fi & Audio Fixes', 'Storage Cleanup', 'Safe App Installs'],
    lessons: [
      { id: 'tt-1', title: 'Home-Row Touch Typing Techniques & Speed Goals', duration: '15 min' },
      { id: 'tt-2', title: 'Fixing Common Wi-Fi, Bluetooth & Sound Problems', duration: '20 min' },
      { id: 'tt-3', title: 'Freeing Up Disk Space & Improving PC Speed', duration: '18 min' },
      { id: 'tt-4', title: 'Installing, Updating & Uninstalling Apps Safely', duration: '15 min' },
    ],
  },
]

export const ROADMAP_STEPS = [
  {
    step: '01',
    weeks: 'Weeks 1–2',
    title: 'Computer & Typing Basics',
    description:
      'Get comfortable with hardware, Windows/Linux navigation, file management, and faster everyday typing.',
    badge: 'Foundation',
    badgeColor: 'indigo',
  },
  {
    step: '02',
    weeks: 'Weeks 3–4',
    title: 'Office & Cloud Tools',
    description:
      'Build real school documents, Excel grade trackers, presentations, and collaborate smoothly in the cloud.',
    badge: 'Productivity',
    badgeColor: 'emerald',
  },
  {
    step: '03',
    weeks: 'Weeks 5–6',
    title: 'Internet & Cyber Safety',
    description:
      'Communicate professionally via email, research smarter, and protect your accounts and devices online.',
    badge: 'Digital Citizenship',
    badgeColor: 'sky',
  },
  {
    step: '04',
    weeks: 'Weeks 7–8',
    title: 'Build Your First Web Page',
    description:
      'Write clean HTML & Tailwind CSS to launch a personal student portfolio project you can share anywhere.',
    badge: 'Capstone',
    badgeColor: 'amber',
  },
]

export const FEATURES = [
  {
    id: 'practical',
    icon: 'laptop',
    title: 'Hands-On Practical Labs',
    description:
      'Every lesson includes guided step-by-step tasks so students learn by doing—not just memorizing theory.',
  },
  {
    id: 'projects',
    icon: 'folder',
    title: 'Real Student Projects',
    description:
      'Create a formatted resume, an Excel budget sheet, a presentation deck, and a live student webpage.',
  },
  {
    id: 'progress',
    icon: 'check',
    title: 'Live Progress Tracking',
    description:
      'Enroll in any course and check off completed lessons right inside the platform to stay motivated.',
  },
  {
    id: 'beginner',
    icon: 'sparkles',
    title: 'Zero Jargon Explanations',
    description:
      'Concepts are broken down in plain language tailored for high-school and college beginners.',
  },
  {
    id: 'safety',
    icon: 'shield',
    title: 'Modern Digital Safety',
    description:
      'Go beyond old computer textbooks with up-to-date lessons on cloud tools, 2FA, and scam awareness.',
  },
  {
    id: 'career',
    icon: 'award',
    title: 'Job & College Ready Skills',
    description:
      'Master the core IT foundations needed for college assignments, internships, and entry-level roles.',
  },
]

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Aarav Sharma',
    role: '11th Grade Student',
    initials: 'AS',
    course: 'MS Office & Student Productivity',
    rating: 5,
    quote:
      'Before this course I struggled with Excel formulas and formatting reports. Now I finish my school projects twice as fast and help my classmates too!',
  },
  {
    id: 't2',
    name: 'Priya Nair',
    role: 'First-Year B.Com Student',
    initials: 'PN',
    course: 'Computer Fundamentals & Cyber Safety',
    rating: 5,
    quote:
      'Everything is explained so clearly without scary technical words. The lessons on cloud folders, email writing, and staying safe online were super useful.',
  },
  {
    id: 't3',
    name: 'Rohan Patel',
    role: 'BCA Beginner',
    initials: 'RP',
    course: 'HTML, CSS & Web Design Basics',
    rating: 5,
    quote:
      'Building my very first personal website in Week 7 gave me so much confidence. This is the best starter IT course for any student.',
  },
]
