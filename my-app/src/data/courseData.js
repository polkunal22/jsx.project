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
  'Programming',
  'Databases',
]

export const STATS = [
  {
    id: 'modules',
    value: '12',
    label: 'IT & Coding Courses',
    sublabel: 'Basic IT to Python, Java & SQL',
    accent: 'indigo',
  },
  {
    id: 'lessons',
    value: '205+',
    label: 'Practical Lessons',
    sublabel: 'With 144 interactive MCQ tests',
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
  {
    id: 'python-programming',
    title: 'Python Programming for Beginners',
    category: 'Programming',
    level: 'Beginner',
    duration: '6 Weeks',
    lessonCount: 24,
    badgeColor: 'emerald',
    icon: 'terminal',
    summary:
      'Learn the #1 beginner programming language used in AI, automation, data science, and web backends with clean, readable code.',
    skills: ['Variables & Loops', 'Lists & Dicts', 'Functions', 'File Handling'],
    lessons: [
      {
        id: 'py-1',
        title: 'Python Setup, Variables & Data Types',
        duration: '20 min',
        explanation:
          'Python reads almost like plain English, making it ideal for first-time coders. You store values in variables without writing complicated type boilerplate and run scripts directly from VS Code or the terminal.',
        keyPoints: [
          'Core data types: int (whole numbers), float (decimals), str (text), and bool (True/False).',
          'Use print() to display output, input() to read student input, and f-strings like f"Hello {name}" to format text.',
          'Type conversion helpers int(), float(), and str() convert user input before doing math.',
        ],
        practiceTip:
          'Write a 4-line Python script that asks for a student name and birth year, then prints their current age.',
      },
      {
        id: 'py-2',
        title: 'Conditions (if/elif/else) & Loops (for/while)',
        duration: '25 min',
        explanation:
          'Control flow lets your Python programs make smart decisions and repeat boring tasks automatically. Python uses clean indentation (4 spaces) instead of curly braces to group code blocks.',
        keyPoints: [
          'if / elif / else evaluates comparisons (==, !=, >=, <) and logical operators (and, or, not).',
          'for loops iterate neatly over ranges (range(1, 11)) or items in a list.',
          'while loops keep running until a condition becomes False—use break and continue to control execution.',
        ],
        practiceTip:
          'Write a Python loop that prints the multiplication table for any number the user enters.',
      },
      {
        id: 'py-3',
        title: 'Lists, Dictionaries & Reusable Functions',
        duration: '30 min',
        explanation:
          'Real programs organize groups of values into lists and key-value dictionaries, then wrap reusable logic into functions using def so you never repeat code.',
        keyPoints: [
          'Lists store ordered items (marks = [85, 92, 78]) with helpful methods like .append(), .sort(), and len().',
          'Dictionaries map keys to values (student = {"name": "Aarav", "grade": "A"}) for fast lookup.',
          'Functions defined with def take parameters and return computed results cleanly.',
        ],
        practiceTip:
          'Create a calculate_grade(score) function that returns "A", "B", "C", or "Needs Review" and test it on a list of 5 marks.',
      },
      {
        id: 'py-4',
        title: 'Mini Project: Student Marks Analyzer & File I/O',
        duration: '30 min',
        explanation:
          'Combine lists, dictionaries, functions, and file handling to save student reports to disk so data stays saved even after the program closes.',
        keyPoints: [
          'Open files safely using with open("report.txt", "w") as f: so Python closes the file automatically.',
          'Use Python built-ins sum(), max(), and min() to compute class averages and toppers in one line.',
          'Handle bad input gracefully with try / except ValueError so your app never crashes.',
        ],
        practiceTip:
          'Build a script that reads 3 subject marks, calculates average percentage, and saves the report to summary.txt.',
      },
    ],
  },
  {
    id: 'java-oop',
    title: 'Java & Object-Oriented Programming',
    category: 'Programming',
    level: 'Beginner+',
    duration: '8 Weeks',
    lessonCount: 28,
    badgeColor: 'amber',
    icon: 'cpu',
    summary:
      'Master Java syntax, strict typing, and Object-Oriented Programming (OOP)—essential for college CS exams, Android, and software interviews.',
    skills: ['JDK & Syntax', 'OOP Pillars', 'Collections', 'Exception Handling'],
    lessons: [
      {
        id: 'jv-1',
        title: 'How Java Works (JDK, JVM) & Basic Syntax',
        duration: '25 min',
        explanation:
          'Java is famous for "Write Once, Run Anywhere"—your .java source compiles into bytecode that runs on the JVM across Windows, macOS, and Linux. Every Java program starts inside a class with a main method.',
        keyPoints: [
          'JDK includes the compiler (javac) and tools; JVM executes compiled .class bytecode.',
          'Java is strongly typed: declare int, double, boolean, char, or String for every variable.',
          'Statements end with a semicolon (;) and code blocks are grouped inside curly braces { }.',
        ],
        practiceTip:
          'Write a HelloStudent.java class with public static void main(String[] args) and print your name and goal.',
      },
      {
        id: 'jv-2',
        title: 'Control Flow, Arrays & Methods',
        duration: '25 min',
        explanation:
          'Organize program logic with switch statements, loops, fixed-size arrays, and modular methods that return typed values.',
        keyPoints: [
          'Use if/else, switch, for, enhanced for-each (for (int x : arr)), and while loops.',
          'Arrays store multiple values of the same type (int[] scores = {90, 84, 76};) with 0-based indexing.',
          'Define reusable methods with clear return types (int, String, or void when nothing is returned).',
        ],
        practiceTip:
          'Write a Java method findMax(int[] nums) that loops through an integer array and returns the largest number.',
      },
      {
        id: 'jv-3',
        title: 'OOP Pillars: Classes, Objects, Inheritance & Encapsulation',
        duration: '35 min',
        explanation:
          'Object-Oriented Programming models real-world things like Students, Courses, and Bank Accounts as blueprints (classes) and concrete instances (objects), making large projects clean and maintainable.',
        keyPoints: [
          'Encapsulation hides private fields behind getters/setters to protect data from invalid changes.',
          'Constructors initialize new objects cleanly when you call new Student("Priya", 101).',
          'Inheritance (extends) and Polymorphism let subclasses reuse and customize parent behavior.',
        ],
        practiceTip:
          'Design a Student class with private name and marks fields, a constructor, and an isPassed() method.',
      },
      {
        id: 'jv-4',
        title: 'Collections (ArrayList, HashMap) & Exception Handling',
        duration: '30 min',
        explanation:
          'Unlike fixed arrays, Java Collections grow dynamically as data changes. Paired with try/catch exception handling, they power real production applications and coding interview solutions.',
        keyPoints: [
          'ArrayList<String> stores a resizable list of items with .add(), .get(), .remove(), and .size().',
          'HashMap<String, Integer> stores fast key-value pairs (e.g., mapping roll numbers to scores).',
          'try / catch / finally catches runtime errors like division by zero or missing files cleanly.',
        ],
        practiceTip:
          'Store 4 student names and scores in a HashMap<String, Integer> and print every entry using a loop.',
      },
    ],
  },
  {
    id: 'sql-databases',
    title: 'SQL & Relational Databases',
    category: 'Databases',
    level: 'Beginner',
    duration: '5 Weeks',
    lessonCount: 18,
    badgeColor: 'indigo',
    icon: 'database',
    summary:
      'Learn how websites and apps store, search, filter, and connect millions of records using SQL (MySQL & PostgreSQL).',
    skills: ['CREATE & INSERT', 'SELECT & WHERE', 'GROUP BY', 'SQL JOINs'],
    lessons: [
      {
        id: 'sq-1',
        title: 'Tables, Primary Keys & CREATE / INSERT Queries',
        duration: '20 min',
        explanation:
          'Relational databases organize data into structured tables made of rows (records) and columns (fields). Every table uses a Primary Key (like student_id) so each record can be uniquely identified.',
        keyPoints: [
          'CREATE TABLE defines columns with data types like INT, VARCHAR(100), DATE, and PRIMARY KEY.',
          'INSERT INTO students (name, grade) VALUES (\'Rohan\', \'A\') adds new rows safely.',
          'Constraints like NOT NULL and UNIQUE prevent incomplete or duplicate entries.',
        ],
        practiceTip:
          'Write a CREATE TABLE courses statement with id (PRIMARY KEY), title (NOT NULL), and duration_weeks.',
      },
      {
        id: 'sq-2',
        title: 'Querying Data with SELECT, WHERE & ORDER BY',
        duration: '25 min',
        explanation:
          'SELECT is the most important command in SQL—it lets you pull exact rows and columns from huge datasets in milliseconds using clean filtering and sorting rules.',
        keyPoints: [
          'Use SELECT name, score FROM students WHERE score >= 80 ORDER BY score DESC;',
          'Combine filters with AND, OR, IN, BETWEEN, and pattern matching using LIKE \'A%\'.',
          'Use LIMIT 5 to return only the top results (such as top 5 scorers in a class).',
        ],
        practiceTip:
          'Write a query to find the top 3 students in "Computer Science" sorted from highest to lowest marks.',
      },
      {
        id: 'sq-3',
        title: 'Aggregations (GROUP BY, COUNT, AVG) & UPDATE / DELETE',
        duration: '25 min',
        explanation:
          'Aggregate functions turn thousands of raw rows into instant summaries like class averages, total enrollments, or highest scores per department.',
        keyPoints: [
          'Aggregate functions: COUNT(*), SUM(), AVG(), MIN(), and MAX() paired with GROUP BY and HAVING.',
          'UPDATE modifies existing rows—ALWAYS include a WHERE clause so you do not overwrite the entire table!',
          'DELETE FROM table WHERE id = 5 removes only the targeted record safely.',
        ],
        practiceTip:
          'Write a query using GROUP BY department and AVG(marks) to find the average score of each college branch.',
      },
      {
        id: 'sq-4',
        title: 'Joining Multiple Tables (INNER JOIN & LEFT JOIN)',
        duration: '30 min',
        explanation:
          'Real databases split data into related tables (like students, courses, and enrollments) linked by Foreign Keys. JOIN queries bring those connected tables back together cleanly.',
        keyPoints: [
          'Foreign Keys link a child table (e.g., enrollments.student_id) to a parent table (students.id).',
          'INNER JOIN returns only rows that have matching records in both tables.',
          'LEFT JOIN keeps every row from the left table—even students who have not enrolled in any course yet.',
        ],
        practiceTip:
          'Sketch two tables (students and enrollments) and write an INNER JOIN on students.id = enrollments.student_id.',
      },
    ],
  },
  {
    id: 'javascript-modern',
    title: 'JavaScript & Modern Frontend Logic',
    category: 'Web & Coding',
    level: 'Beginner+',
    duration: '6 Weeks',
    lessonCount: 22,
    badgeColor: 'amber',
    icon: 'code',
    summary:
      'Make websites interactive and prepare for React & MERN stack development by mastering modern ES6+ JavaScript, DOM events, and APIs.',
    skills: ['ES6+ Syntax', 'Arrays & Objects', 'DOM Events', 'Fetch & Async/Await'],
    lessons: [
      {
        id: 'js-1',
        title: 'Variables (let/const), Data Types & Functions',
        duration: '20 min',
        explanation:
          'JavaScript is the programming language built into every web browser—it turns static HTML/CSS pages into interactive apps like calculators, quizzes, and dashboards.',
        keyPoints: [
          'Prefer const by default and let when a value changes; avoid legacy var to prevent scope bugs.',
          'Always use strict equality (===) instead of loose equality (==) to avoid unexpected type coercion.',
          'Arrow functions (const add = (a, b) => a + b) keep callbacks short and readable.',
        ],
        practiceTip:
          'Open Chrome DevTools → Console (F12) and test writing a small arrow function that converts Celsius to Fahrenheit.',
      },
      {
        id: 'js-2',
        title: 'Arrays, Objects & ES6+ (map, filter, Destructuring)',
        duration: '25 min',
        explanation:
          'Modern JavaScript array methods and destructuring are the exact patterns used everywhere in React—just like how this TechStart site renders course cards and filters categories.',
        keyPoints: [
          '.map() transforms every item in an array into a new array; .filter() keeps only items matching a test.',
          'Destructuring (const { title, level } = course) extracts object properties cleanly in one line.',
          'Spread syntax (...items) copies arrays and objects safely without mutating original state.',
        ],
        practiceTip:
          'Given an array of student scores, use .filter() to keep scores >= 50 and .map() to add 5 bonus points.',
      },
      {
        id: 'js-3',
        title: 'DOM Manipulation & Interactive Events',
        duration: '25 min',
        explanation:
          'The DOM (Document Object Model) lets JavaScript read and update HTML elements live in response to button clicks, typing, and form submissions.',
        keyPoints: [
          'Select elements using document.querySelector() and update text with .textContent or classes via .classList.',
          'Listen for user actions using element.addEventListener("click", handler).',
          'Call event.preventDefault() inside form submit handlers to handle validation without reloading the page.',
        ],
        practiceTip:
          'Build a tiny dark/light theme toggle button that adds and removes a CSS class on document.body.',
      },
      {
        id: 'js-4',
        title: 'Fetching Live APIs with async/await & JSON',
        duration: '30 min',
        explanation:
          'Modern web apps load live weather, GitHub profiles, and database records over HTTP using JSON and asynchronous JavaScript without freezing the screen.',
        keyPoints: [
          'fetch(url) returns a Promise that resolves to a Response; call await res.json() to parse JSON data.',
          'Mark functions async to use clean await syntax instead of deeply nested .then() chains.',
          'Wrap network calls in try / catch and check res.ok so users see a friendly error if offline.',
        ],
        practiceTip:
          'In the browser Console, run fetch("https://api.github.com/users/polkunal22").then(r => r.json()).then(console.log).',
      },
    ],
  },
  {
    id: 'c-cpp-foundations',
    title: 'C & C++ Foundations for CS Students',
    category: 'Programming',
    level: 'Beginner+',
    duration: '7 Weeks',
    lessonCount: 24,
    badgeColor: 'sky',
    icon: 'cpu',
    summary:
      'Build rock-solid computer science fundamentals with C and C++—memory, pointers, fast algorithms, and STL for college labs and competitive coding.',
    skills: ['C/C++ Syntax', 'Pointers & Memory', 'Classes & Structs', 'C++ STL'],
    lessons: [
      {
        id: 'cc-1',
        title: 'Compiling C/C++, Variables & Input/Output',
        duration: '20 min',
        explanation:
          'C and C++ compile directly into blazing-fast machine code, which is why operating systems, game engines, and college Data Structures courses rely on them.',
        keyPoints: [
          'Use #include <iostream> with std::cin and std::cout in C++ (or printf/scanf in C).',
          'Understand compilation: source code (.cpp) → compiler (g++) → executable binary.',
          'Pick right-sized numeric types (int, long long, double, char) to avoid integer overflow.',
        ],
        practiceTip:
          'Write a simple C++ program that reads two numbers with cin and prints their sum, difference, and product.',
      },
      {
        id: 'cc-2',
        title: 'Pointers, References & Arrays Made Simple',
        duration: '30 min',
        explanation:
          'Pointers simply store the memory address of another variable. Understanding how addresses and arrays sit in RAM demystifies one of the trickiest topics in first-year CS.',
        keyPoints: [
          'The & operator gets a variable’s address; * dereferences a pointer to read or modify the value at that address.',
          'C++ references (int& ref = x) act as safer aliases for passing large data to functions without copying.',
          'Always stay inside array bounds (0 to n - 1) to prevent crashes and undefined behavior.',
        ],
        practiceTip:
          'Write a swap(int& a, int& b) function using C++ references and verify both variables swap in main().',
      },
      {
        id: 'cc-3',
        title: 'Functions, Structures & C++ Classes',
        duration: '25 min',
        explanation:
          'Structures and C++ classes bundle related variables and helper functions into clean custom data types for building student records, linked lists, and trees.',
        keyPoints: [
          'struct groups related fields (like Student { string name; int roll; float gpa; }).',
          'C++ classes add public/private access control, constructors, and member methods.',
          'Pass large objects by const reference (const Student& s) for both speed and safety.',
        ],
        practiceTip:
          'Create a Book struct with title, author, and pages, store 3 books in an array, and print the thickest book.',
      },
      {
        id: 'cc-4',
        title: 'C++ STL (vector, map, sort) & Problem Solving',
        duration: '30 min',
        explanation:
          'The Standard Template Library (STL) gives you battle-tested dynamic arrays, hash maps, and ultra-fast sorting so you can solve coding challenges in minutes.',
        keyPoints: [
          'std::vector<int> resizes automatically with .push_back(), .size(), and range-based for loops.',
          'std::sort(v.begin(), v.end()) sorts numbers or strings in O(n log n) time.',
          'std::unordered_map and std::set give near-instant lookups for frequency counting and duplicate checks.',
        ],
        practiceTip:
          'Store 5 unsorted exam scores in a std::vector<int>, sort them with std::sort(), and print the median score.',
      },
    ],
  },
  {
    id: 'git-github-dev-tools',
    title: 'Git, GitHub & Modern Developer Tools',
    category: 'Web & Coding',
    level: 'Beginner',
    duration: '3 Weeks',
    lessonCount: 12,
    badgeColor: 'rose',
    icon: 'git',
    summary:
      'Master Git version control, GitHub collaboration, VS Code workflows, and smart AI-assisted learning habits used by every software team.',
    skills: ['Git Commits', 'Branches & PRs', 'GitHub Portfolio', 'VS Code & AI Tools'],
    lessons: [
      {
        id: 'gt-1',
        title: 'Version Control Basics (init, add, commit, status)',
        duration: '20 min',
        explanation:
          'Git acts like a time machine for your code—recording clean checkpoints (commits) so you can always inspect what changed or undo a broken edit without making folders like "project_final_v3".',
        keyPoints: [
          'git status shows modified and untracked files; git add stages files; git commit -m "..." saves a snapshot.',
          'Always create a .gitignore file to exclude node_modules/, dist/, and secret .env files.',
          'Write clear, descriptive commit messages so teammates (and future you) know why a change was made.',
        ],
        practiceTip:
          'Run git log --oneline in a project folder to see how clean commit history tells the story of your app.',
      },
      {
        id: 'gt-2',
        title: 'Branches, Merging & Pull Requests on GitHub',
        duration: '25 min',
        explanation:
          'Branches let you build a new feature or experiment safely without breaking the stable main branch. When ready, you open a Pull Request (PR) on GitHub to review and merge your work.',
        keyPoints: [
          'Create and switch to a feature branch with git checkout -b feature-login (or git switch -c).',
          'Push branches to GitHub (git push -u origin branch-name) and open a Pull Request for review.',
          'Keep main always working and deployable while active experiments happen on separate branches.',
        ],
        practiceTip:
          'Practice creating a branch named "practice-readme", making one small edit, and checking git branch.',
      },
      {
        id: 'gt-3',
        title: 'Collaborating on Teams & Fixing Merge Conflicts',
        duration: '20 min',
        explanation:
          'When two students edit the same line of a file, Git asks you to choose which version to keep. Knowing how to pull updates and resolve conflicts calmly is a superpower in hackathons and group projects.',
        keyPoints: [
          'Always run git pull before starting new work so your local copy stays synced with GitHub.',
          'Merge conflict markers (<<<<<<<, =======, >>>>>>>) simply show "your change" vs "incoming change".',
          'After choosing the right code and removing the markers, run git add and git commit to finish the merge.',
        ],
        practiceTip:
          'Review how VS Code highlights Current Change vs Incoming Change with one-click Accept buttons.',
      },
      {
        id: 'gt-4',
        title: 'VS Code Shortcuts & Learning Faster with AI Tools',
        duration: '20 min',
        explanation:
          'Modern developers combine strong fundamentals with fast editor habits and AI assistants—using AI to explain errors, generate quizzes, and review code while still truly understanding every line.',
        keyPoints: [
          'VS Code essentials: Ctrl + P (Quick Open file), Ctrl + Shift + F (Search all files), Ctrl + ` (Terminal).',
          'Never blindly copy-paste code you cannot explain—ask AI to explain why a bug happened and test it yourself.',
          'Keep a strong GitHub profile with pinned student projects and clean README files for internships.',
        ],
        practiceTip:
          'Press Ctrl + P in VS Code right now and type "App.jsx" to jump straight to a file without touching your mouse.',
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
