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
      {
        id: 'cf-1',
        title: 'Introduction to Computers & Hardware Components',
        duration: '15 min',
        explanation:
          'A computer is an electronic machine that takes input, processes data using instructions, stores information, and produces useful output. Knowing the core internal parts helps you understand why a PC feels fast or slow and how to choose the right laptop for studies.',
        keyPoints: [
          'CPU (Central Processing Unit) acts as the brain that executes calculations and app instructions.',
          'RAM (Memory) temporarily holds open apps and tabs; more RAM means smoother multitasking.',
          'Motherboard connects the CPU, RAM, storage drive, and power supply so they work together.',
        ],
        practiceTip:
          'Open Task Manager (Ctrl + Shift + Esc on Windows) and check your CPU model, total RAM, and current memory usage.',
      },
      {
        id: 'cf-2',
        title: 'Input, Output, and Storage Devices Explained',
        duration: '20 min',
        explanation:
          'Every device plugged into or built into a computer plays one of three main roles: sending data in (input), showing results (output), or keeping data safe for later (storage).',
        keyPoints: [
          'Input devices: Keyboard, mouse, touchpad, microphone, webcam, and scanner.',
          'Output devices: Monitor, speakers, headphones, projector, and printer.',
          'Storage devices: Fast SSDs (Solid State Drives), traditional HDDs, USB pen drives, and SD cards.',
        ],
        practiceTip:
          'Check whether your PC uses an SSD or HDD inside Task Manager → Performance → Disk 0.',
      },
      {
        id: 'cf-3',
        title: 'Navigating Operating Systems (Windows & Linux)',
        duration: '25 min',
        explanation:
          'An Operating System (OS) is the main software that manages your computer hardware and gives you a desktop, taskbar, settings panel, and apps. Learning how OS basics work makes switching between Windows, macOS, and Linux effortless.',
        keyPoints: [
          'Desktop, Taskbar, Start Menu, and System Settings control Wi-Fi, display, sound, and updates.',
          'Window management: Snap windows side-by-side (Win + Left/Right) to take notes while reading.',
          'Linux (such as Ubuntu) is a free, open-source OS widely used in programming and servers.',
        ],
        practiceTip:
          'Try snapping your browser to the left half of your screen and Notepad to the right using Win + Left Arrow and Win + Right Arrow.',
      },
      {
        id: 'cf-4',
        title: 'Smart File Management, Zipping & Shortcuts',
        duration: '20 min',
        explanation:
          'Clean folder organization prevents losing homework or project files before deadlines. You will also learn file extensions (.pdf, .docx, .zip) and time-saving keyboard shortcuts every IT student uses daily.',
        keyPoints: [
          'Create structured folders by subject/year (e.g., Semester-1 → IT-Notes → Assignments).',
          'Compress multiple files into a single .zip archive before submitting or emailing projects.',
          'Essential shortcuts: Ctrl + C (Copy), Ctrl + V (Paste), Ctrl + Z (Undo), Alt + Tab (Switch apps), F2 (Rename).',
        ],
        practiceTip:
          'Create a folder called "IT-Course-Notes", place two files inside it, right-click → Compress to ZIP file, and rename it using F2.',
      },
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
      {
        id: 'mo-1',
        title: 'Formatting Assignments & Resumes in MS Word',
        duration: '25 min',
        explanation:
          'Well-formatted documents make school reports, lab records, and student resumes look clean and professional. Instead of manually spacing lines, you will use Heading styles, margins, and page numbers.',
        keyPoints: [
          'Use built-in Heading 1 & Heading 2 styles to generate an automatic Table of Contents.',
          'Insert headers, footers, page numbers, clean tables, and properly aligned images.',
          'Always export final assignments and resumes as PDF so the layout never shifts on another PC.',
        ],
        practiceTip:
          'Draft a 1-page Student Bio in Word or Google Docs using Heading styles, bullet points, and export it as a PDF.',
      },
      {
        id: 'mo-2',
        title: 'Excel Essentials: Tables, Formulas & AutoSum',
        duration: '30 min',
        explanation:
          'Spreadsheets organize numbers in rows and columns and calculate answers automatically using formulas. Once you set up a formula, changing any number instantly updates your totals and percentages.',
        keyPoints: [
          'Every Excel formula starts with an equals sign (=), such as =SUM(B2:B6) or =AVERAGE(B2:B6).',
          'Use =MIN(), =MAX(), and =IF(C2>=35, "Pass", "Fail") to analyze student marks automatically.',
          'Drag the fill handle (bottom-right corner of a cell) to copy formulas across rows in one second.',
        ],
        practiceTip:
          'Build a 5-subject marks sheet in Excel or Google Sheets and calculate Total, Percentage, and Highest Score using formulas.',
      },
      {
        id: 'mo-3',
        title: 'Visualizing Data with Charts & Filters',
        duration: '25 min',
        explanation:
          'Raw tables of numbers are hard to read quickly, so charts turn data into clear visual stories. Filters and sorting let you find top scores, expenses, or categories in large tables instantly.',
        keyPoints: [
          'Bar/Column charts compare subjects or categories; Pie charts show parts of a whole; Line charts show trends over time.',
          'Turn on Filters (Ctrl + Shift + L) to sort A–Z, highest-to-lowest, or view specific rows.',
          'Apply Conditional Formatting to automatically highlight low attendance or top grades in color.',
        ],
        practiceTip:
          'Select your 5-subject marks table and insert a Column Chart with a clear title and labeled axes.',
      },
      {
        id: 'mo-4',
        title: 'Designing Clean Class Presentations in PowerPoint',
        duration: '20 min',
        explanation:
          'Great presentations support your speaking instead of forcing the audience to read walls of text. Learn simple slide-design rules that make classroom seminars and project demos stand out.',
        keyPoints: [
          'Follow the 6×6 rule: keep slides concise with short bullet points and readable 24pt+ fonts.',
          'Maintain consistent colors, alignment, and high contrast between background and text.',
          'Use subtle transitions and Presenter View notes rather than distracting spinning animations.',
        ],
        practiceTip:
          'Create a 4-slide mini deck ("My Favorite Tech Invention"): Title Slide, How It Works, 3 Benefits, and Conclusion.',
      },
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
      {
        id: 'ie-1',
        title: 'How the Internet, URLs, and Browsers Work',
        duration: '15 min',
        explanation:
          'Whenever you type a website address, your browser asks DNS servers to find the website and loads its pages securely over HTTPS. Mastering browser tabs, bookmarks, and downloads saves hours every week.',
        keyPoints: [
          'Understand URL parts: protocol (https://), domain name (github.com), and page path (/courses).',
          'Browser power tips: Ctrl + T (new tab), Ctrl + Shift + T (reopen closed tab), Ctrl + D (bookmark).',
          'Check the padlock / HTTPS indicator and clear cache/cookies if a site stops loading properly.',
        ],
        practiceTip:
          'Create a Bookmark Folder named "Study Tools" and save 3 useful learning websites inside it.',
      },
      {
        id: 'ie-2',
        title: 'Writing Clear, Professional Student Emails',
        duration: '20 min',
        explanation:
          'Email is the standard communication tool in colleges, internships, and workplaces. Writing a polite, structured email with a clear subject line immediately leaves a strong impression.',
        keyPoints: [
          'Write a specific Subject Line (e.g., "Assignment 2 Submission – Roll No. 24").',
          'Know the difference between To (main recipient), CC (keep informed), and BCC (hidden copy).',
          'Structure: Greeting → Short purpose in 2–3 lines → Attachment check → Polite sign-off with your name & class.',
        ],
        practiceTip:
          'Draft a sample email to a teacher requesting notes for a missed class—check subject, greeting, and sign-off.',
      },
      {
        id: 'ie-3',
        title: 'Organizing & Sharing Files on Google Drive',
        duration: '20 min',
        explanation:
          'Cloud storage keeps your assignments backed up safely online so you can open them from a laptop, phone, or school lab computer—even if your PC crashes.',
        keyPoints: [
          'Upload folders, sync files automatically, and work offline or online with Google Docs/Sheets.',
          'Control sharing permissions carefully: Viewer (read-only), Commenter, or Editor.',
          'Use Version History to restore an earlier draft if someone accidentally deletes part of a group project.',
        ],
        practiceTip:
          'Create a folder in Google Drive, upload one file, and inspect the "Viewer" vs "Editor" link sharing settings.',
      },
      {
        id: 'ie-4',
        title: 'Fact-Checking & Effective Online Research',
        duration: '18 min',
        explanation:
          'Finding accurate information quickly is one of the most valuable digital skills for students. Search operators help filter out noise and locate trustworthy study material fast.',
        keyPoints: [
          'Use quotes ("exact phrase") to find exact definitions, and filetype:pdf to locate official notes or books.',
          'Use site:edu or site:gov to focus searches on universities and official educational sources.',
          'Verify dates, author credibility, and cross-check facts across at least two reliable sources before citing.',
        ],
        practiceTip:
          'Try searching: "computer hardware basics" filetype:pdf and notice how cleanly study guides appear.',
      },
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
      {
        id: 'cs-1',
        title: 'Creating Strong Passwords & Enabling 2FA',
        duration: '15 min',
        explanation:
          'Weak or reused passwords are the #1 way student email and social accounts get hacked. Combining unique passphrases with Two-Factor Authentication (2FA) blocks almost all unauthorized logins.',
        keyPoints: [
          'Never reuse your email password on other websites; use 12+ character passphrases (e.g., 4 random words + symbols).',
          'Use a trusted Password Manager so you only need to remember one master password.',
          'Turn on 2FA (Authenticator app or passkey) on Google, GitHub, banking, and social accounts.',
        ],
        practiceTip:
          'Check your Google Account Security page today and verify that 2-Step Verification is enabled.',
      },
      {
        id: 'cs-2',
        title: 'Spotting Fake Links, Phishing & Online Scams',
        duration: '20 min',
        explanation:
          'Phishing attacks use fake emails, SMS, or WhatsApp messages pretending to be your bank, college, or a prize giveaway to trick you into entering your password or OTP.',
        keyPoints: [
          'Hover over links to inspect the real domain before clicking (e.g., paypa1-login.xyz is fake).',
          'Watch out for red flags: urgent threats ("Account locked in 1 hour!"), spelling errors, and requests for OTPs.',
          'Never share an OTP, UPI PIN, or password—no legitimate company or teacher will ever ask for them.',
        ],
        practiceTip:
          'Open your Spam folder (without clicking any links!) and list 3 phishing clues you spot in real junk emails.',
      },
      {
        id: 'cs-3',
        title: 'Securing Social Media & Personal Privacy',
        duration: '18 min',
        explanation:
          'Everything posted publicly online builds a permanent digital footprint. Configuring privacy controls protects your personal identity, location, and future college or job applications.',
        keyPoints: [
          'Review who can see your posts, phone number, birthday, and tagged photos on social platforms.',
          'Avoid sharing sensitive details like school ID cards, live home location, or boarding passes publicly.',
          'Check "Connected Apps" in Google/Instagram settings and revoke access from apps you no longer use.',
        ],
        practiceTip:
          'Audit privacy settings on one social app you use daily and disable unnecessary location tagging.',
      },
      {
        id: 'cs-4',
        title: 'Safe Downloads, Updates & Antivirus Basics',
        duration: '20 min',
        explanation:
          'Malware and ransomware most often sneak onto student PCs through pirated software, fake "Download" ad buttons, or unpatched browsers. Simple habits keep your laptop clean and safe.',
        keyPoints: [
          'Download apps only from official websites, Microsoft Store, or verified open-source repositories.',
          'Keep Windows/OS, Chrome/Edge, and Windows Security (Defender) updated to patch security holes.',
          'Keep a backup of important projects on cloud storage or an external drive in case of device loss.',
        ],
        practiceTip:
          'Open Windows Security → Virus & threat protection and run a Quick Scan to verify real-time protection is active.',
      },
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
      {
        id: 'wb-1',
        title: 'Your First Web Page with HTML5 Tags',
        duration: '25 min',
        explanation:
          'HTML (HyperText Markup Language) is the skeleton of every website on the internet. It uses tags to organize headings, paragraphs, images, links, lists, and forms.',
        keyPoints: [
          'Basic document structure: <!DOCTYPE html>, <html>, <head> (page title/meta), and <body> (visible content).',
          'Semantic tags like <header>, <nav>, <main>, <section>, and <footer> improve accessibility and SEO.',
          'Core elements: <h1>–<h6> headings, <p> paragraphs, <a href="..."> links, and <img src="..." alt="..."> images.',
        ],
        practiceTip:
          'Create an index.html file with your name in <h1>, a short bio in <p>, and a <ul> list of your 3 favorite hobbies.',
      },
      {
        id: 'wb-2',
        title: 'Styling Layouts, Colors & Fonts with CSS',
        duration: '30 min',
        explanation:
          'CSS (Cascading Style Sheets) controls how your HTML looks—colors, typography, spacing, borders, and page layout. Understanding the CSS Box Model unlocks complete control over visual design.',
        keyPoints: [
          'The Box Model: Content → Padding (inside space) → Border → Margin (outside space).',
          'Flexbox aligns items in a row or column (display: flex; justify-content; align-items).',
          'Use browser DevTools (Right-click → Inspect) to test colors and spacing live in Chrome.',
        ],
        practiceTip:
          'Right-click any heading on this very page, click Inspect, and experiment with changing its color in DevTools.',
      },
      {
        id: 'wb-3',
        title: 'Building Responsive Grids with Tailwind CSS',
        duration: '30 min',
        explanation:
          'Tailwind CSS lets you style elements directly using readable utility classes like bg-indigo-600, p-6, and rounded-2xl—so your page automatically adapts to phones, tablets, and desktops.',
        keyPoints: [
          'Spacing & colors: p-4 (padding), mt-6 (margin-top), text-slate-900, bg-white, shadow-sm.',
          'Responsive prefixes: grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 stacks cards on mobile and shows 3 columns on desktop.',
          'State variants: hover:bg-indigo-700 and focus:ring-2 add smooth interactive feedback without custom CSS.',
        ],
        practiceTip:
          'Resize your browser window from wide to narrow and watch how this course grid switches from 3 columns to 2 to 1.',
      },
      {
        id: 'wb-4',
        title: 'Mini Project: Publish a Student Bio Website',
        duration: '35 min',
        explanation:
          'Combine HTML, Tailwind CSS, and GitHub to build and publish a real student portfolio webpage that you can share with teachers, classmates, and recruiters.',
        keyPoints: [
          'Include 4 clean sections: Hero intro, Skills & Tools, School/College Projects, and Contact links.',
          'Track your code changes with Git (git add, git commit, git push) and host it on GitHub.',
          'Deploy for free using GitHub Pages, Cloudflare Pages, or Vercel to get a live public link.',
        ],
        practiceTip:
          'Add your own name, skills, and a link to your GitHub profile to turn this template into your personal portfolio.',
      },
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
      {
        id: 'tt-1',
        title: 'Home-Row Touch Typing Techniques & Speed Goals',
        duration: '15 min',
        explanation:
          'Touch typing lets you type accurately without looking down at the keyboard. Faster typing helps you finish essays, coding labs, and online exams with much less stress.',
        keyPoints: [
          'Rest your fingers on the Home Row: A-S-D-F (left hand) and J-K-L-; (right hand), feeling the bumps on F and J.',
          'Focus on 95%+ accuracy first—speed (35 → 50+ WPM) improves naturally once muscle memory forms.',
          'Practice 10 minutes daily instead of cramming once a week to build lasting finger memory.',
        ],
        practiceTip:
          'Place your index fingers on F and J without looking down and practice typing two full sentences cleanly.',
      },
      {
        id: 'tt-2',
        title: 'Fixing Common Wi-Fi, Bluetooth & Sound Problems',
        duration: '20 min',
        explanation:
          'Most everyday laptop glitches have quick, logical fixes you can solve yourself in under two minutes without panicking before an online class or presentation.',
        keyPoints: [
          'Wi-Fi fixes: Toggle Airplane mode off/on, forget & reconnect to the network, or restart the router.',
          'Audio/Mic fixes: Click the taskbar speaker icon and verify the right Output/Input device is selected.',
          'Frozen app fix: Press Ctrl + Shift + Esc to open Task Manager and End Task on only the stuck program.',
        ],
        practiceTip:
          'Open Sound Settings on your computer and confirm which microphone and speaker device is set as default.',
      },
      {
        id: 'tt-3',
        title: 'Freeing Up Disk Space & Improving PC Speed',
        duration: '18 min',
        explanation:
          'When your C: drive gets nearly full or too many apps launch at startup, your laptop slows to a crawl. Simple monthly cleanup keeps your system fast and responsive.',
        keyPoints: [
          'Clear old installers in Downloads, empty the Recycle Bin, and run Windows Storage Sense.',
          'Disable unnecessary Startup Apps in Task Manager → Startup apps to make boot time much faster.',
          'Keep at least 15–20% of your SSD free so Windows updates and apps run smoothly.',
        ],
        practiceTip:
          'Open Settings → System → Storage to see which categories (Apps, Temporary files, Downloads) use the most space.',
      },
      {
        id: 'tt-4',
        title: 'Installing, Updating & Uninstalling Apps Safely',
        duration: '15 min',
        explanation:
          'Installing and removing software cleanly prevents bloatware, broken toolbars, and leftover junk files from slowing down your computer.',
        keyPoints: [
          'Read installer screens carefully and decline optional "bundled" browser toolbars or add-ons.',
          'Uninstall unwanted programs properly via Settings → Apps → Installed apps (never just delete desktop shortcuts).',
          'Use winget or official auto-updaters to keep browsers, VS Code, and Node.js safely up to date.',
        ],
        practiceTip:
          'Open Settings → Apps → Installed apps and check if there are any old unused apps taking up disk space.',
      },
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
