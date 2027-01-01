/**
 * CENTRALIZED PORTFOLIO DATA
 * -------------------------------------------------------------------
 * Update your personal details, email, LinkedIn, photo, resume PDF,
 * project screenshots, and links in this single file!
 *
 * - Profile Photo: Put your image in `public/profile.jpg` and set
 *   `profilePhoto: './profile.jpg'` below.
 * - Resume PDF: Put your PDF in `public/Saloni_Upadhyay_Resume.pdf`
 *   and set `resumeUrl: './Saloni_Upadhyay_Resume.pdf'` below.
 * - Project Screenshots: Drop images in `public/projects/` and add
 *   their paths to each project's `screenshot` field.
 */

export const portfolioData = {
  personal: {
    name: 'Saloni Upadhyay',
    initials: 'SU',
    brandTag: 'saloni.dev',
    headline:
      'Computer Science Student | Aspiring Software Developer | Web & Mobile Application Developer',
    shortRoles: [
      'Aspiring Software Developer',
      'Web Developer Intern @ Wama Technology',
      'Mobile Application Developer',
      'BSCCS Student · Class of 2027',
    ],
    shortBio:
      'I am a passionate Computer Science student pursuing a Bachelor of Science in Computer Science (BSCCS). I enjoy learning new technologies and building practical projects that solve real-world problems.',
    aboutParagraphs: [
      'I am a Computer Science student at Dalmia Lions College, Malad West, Mumbai, working toward my goal of becoming a skilled Software Developer. I love turning ideas into clean, reliable, and user-friendly digital solutions across both web and mobile platforms.',
      'My hands-on journey combines coding fundamentals, mobile application development with React Native and Expo, web development, and database design using SQLite and SQL. I enjoy tackling real-world challenges, sharpening my problem-solving mindset, and continuously learning new tools and workflows.',
      'Currently gaining real industry experience as a Web Developer Intern at Wama Technology, I am focused on growing my engineering skills, contributing to meaningful projects, and preparing for Software Developer and Web Developer opportunities.',
    ],
    location: 'Nallasopara East, Maharashtra, India',
    profilePhoto: '', // e.g. './profile.jpg' (place file in public/profile.jpg)
    resumeUrl: './Saloni_Upadhyay_Resume.pdf',
    email: '', // Add your professional email, e.g. 'saloni@example.com'
    github: 'https://github.com/saloniupadhyay2490',
    linkedin: '', // Add your LinkedIn profile URL, e.g. 'https://linkedin.com/in/...'
    availabilityLabel: 'Open to Software & Web Dev Opportunities',
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],

  skillCategories: [
    {
      id: 'languages',
      title: 'Programming Languages',
      subtitle: 'Core languages used for coursework and projects',
      icon: 'Code2',
      accent: 'cyan',
      items: [
        { name: 'Python', icon: 'python', note: 'Basic' },
        { name: 'Java', icon: 'java', note: 'Basic' },
        { name: 'JavaScript', icon: 'javascript' },
        { name: 'SQL', icon: 'sql' },
      ],
    },
    {
      id: 'web-mobile',
      title: 'Web & Mobile Development',
      subtitle: 'Building responsive websites and mobile apps',
      icon: 'Layers',
      accent: 'blue',
      items: [
        { name: 'HTML5', icon: 'html5' },
        { name: 'CSS3', icon: 'css3' },
        { name: 'JavaScript', icon: 'javascript' },
        { name: 'React Native', icon: 'react' },
        { name: 'Expo', icon: 'expo' },
      ],
    },
    {
      id: 'backend-tools',
      title: 'Backend, Databases & Tools',
      subtitle: 'Storage, version control, and daily productivity tools',
      icon: 'Database',
      accent: 'cyan',
      items: [
        { name: 'SQLite', icon: 'sqlite' },
        { name: 'Git', icon: 'git' },
        { name: 'GitHub', icon: 'github' },
        { name: 'Android Studio', icon: 'androidstudio' },
        { name: 'VS Code', icon: 'vscode' },
        { name: 'Google Colab', icon: 'colab' },
        { name: 'Microsoft Excel', icon: 'excel' },
        { name: 'Microsoft Word', icon: 'word' },
      ],
    },
    {
      id: 'soft-skills',
      title: 'Other Skills',
      subtitle: 'Workplace strengths and collaborative abilities',
      icon: 'Sparkles',
      accent: 'blue',
      items: [
        { name: 'Problem Solving', icon: 'lightbulb' },
        { name: 'Quick Learning', icon: 'zap' },
        { name: 'Teamwork', icon: 'users' },
        { name: 'Communication', icon: 'messagesquare' },
        { name: 'Data Entry', icon: 'keyboard' },
        { name: 'Basic Computer Operations', icon: 'monitor' },
      ],
    },
  ],

  projects: [
    {
      id: 'securevault',
      title: 'SecureVault – Password Manager',
      category: 'Mobile Application',
      featured: true,
      status: 'Completed',
      statusType: 'completed',
      summary:
        'A security-focused mobile password management application built to safely store and manage user credentials with encryption, hashing, and two-step verification.',
      details:
        'SecureVault is designed to help users store and organize sensitive account credentials safely on their mobile device. The project emphasizes password security, encrypted local storage, SHA-256 hashing, and two-step verification workflows to deliver a safer everyday password management experience.',
      highlights: [
        'Local credential storage powered by SQLite database',
        'SHA-256 hashing and encryption-focused vault architecture',
        'Two-step verification workflow for stronger account protection',
        'Built with React Native and Expo for cross-platform Android deployment',
      ],
      tech: ['React Native', 'Expo', 'SQLite', 'JavaScript', 'SHA-256 Hashing'],
      github: 'https://github.com/saloniupadhyay2490/secureVault',
      liveDemo: '',
      screenshot: '', // Replace with e.g. './projects/securevault.png'
      visualType: 'securevault',
    },
    {
      id: 'smart-helmet',
      title: 'Smart Helmet for Workers',
      category: 'IoT & Hardware Concept',
      featured: false,
      status: 'Concept / Development',
      statusType: 'progress',
      summary:
        'A smart safety helmet concept designed to improve worker protection by using IoT and sensor-based technology to monitor workplace conditions.',
      details:
        'Focused on industrial and construction worker safety, this project explores integrating sensors with IoT technology inside a protective helmet. The objective is to assist with monitoring workplace conditions and enabling smarter, technology-driven safety awareness.',
      highlights: [
        'Safety-first wearable concept tailored for workers',
        'Explores IoT connectivity and sensor-based condition monitoring',
        'Focuses on proactive risk awareness and worker protection',
      ],
      tech: ['IoT', 'Sensor-Based Technology', 'Embedded Concept', 'Safety Systems'],
      github: '',
      liveDemo: '',
      screenshot: '',
      visualType: 'helmet',
    },
    {
      id: 'accessibility-system',
      title: 'Website Accessibility Evaluation System',
      category: 'Web & Research',
      featured: false,
      status: 'Research & Development',
      statusType: 'research',
      summary:
        'A web accessibility evaluation project focused on identifying usability barriers through screen-reader compatibility, keyboard navigation, and cross-device testing.',
      details:
        'This project aims to evaluate websites systematically by combining automated accessibility checks with real-user feedback. It investigates common barriers involving screen readers, keyboard-only navigation, and responsive usability across different devices so the web can be more inclusive for everyone.',
      highlights: [
        'Evaluates screen-reader compatibility and semantic HTML structure',
        'Tests keyboard navigation flows and focus accessibility',
        'Combines automated testing concepts with real-user feedback',
      ],
      tech: ['HTML', 'CSS', 'JavaScript', 'Web Development', 'Accessibility Testing'],
      github: '',
      liveDemo: '',
      screenshot: '',
      visualType: 'accessibility',
    },
  ],

  internship: {
    company: 'Wama Technology',
    role: 'Web Developer Intern',
    duration: 'December 2026 – January 2027',
    status: 'Ongoing',
    summary:
      'Gaining hands-on industry experience by working on real web development tasks, implementation workflows, and maintainable website design.',
    responsibilities: [
      'Working on practical web development tasks and feature updates.',
      'Gaining hands-on experience in real-world website development.',
      'Learning website design, implementation, and maintenance practices.',
      'Understanding collaborative, industry-standard development workflows.',
      'Improving technical problem-solving and debugging abilities.',
      'Applying academic computer science knowledge to live projects.',
    ],
  },

  previousExperience: [
    {
      company: 'Wama Trendz',
      role: 'Back Office Executive',
      type: 'Previous Work Experience',
      points: [
        'Worked on back-office operations and daily administrative tasks.',
        'Handled business-related data and structured office documentation.',
        'Built strong skills in business operations and organized data management.',
      ],
    },
    {
      company: 'Crown Health Care Disposable',
      role: 'Data Entry Operator',
      type: 'Previous Work Experience',
      points: [
        'Managed accurate data entry and maintained structured company records.',
        'Improved typing speed, precision, and everyday computer-handling skills.',
        'Gained hands-on experience organizing and verifying office data.',
      ],
    },
  ],

  education: {
    degree: 'Bachelor of Science in Computer Science (BSCCS)',
    college: 'Dalmia Lions College',
    campus: 'Malad West, Mumbai, Maharashtra',
    graduationYear: '2027',
    currentSemester: 'Semester 6',
    sgpa: '7.75',
  },

  highlightsAndCertifications: {
    note: 'No formal certifications currently — actively focused on hands-on project development, coursework, and industry experience.',
    items: [
      'Practical experience building full software and mobile development projects.',
      'Hands-on familiarity with programming languages, SQL/SQLite databases, and developer tools.',
      'Real-world industry exposure through an ongoing Web Development Internship at Wama Technology.',
      'Prior workplace discipline from administrative and data management roles.',
    ],
  },
};
