import vishnuHeroImg from '../assets/vishnu-hero.png';
import vishnuWorkspaceImg from '../assets/vishnu-workspace.jpg';
import vishnuConnectImg from '../assets/vishnu-connect.jpg';

export const PERSONAL_INFO = {
  fullName: 'Vishnu Raj R',
  shortName: 'Vishnu Raj',
  monogram: 'VR',
  role: 'Python Developer',
  heroGreeting: "Hello, I'm Vishnu Raj R",
  heroTagline:
    'Python Developer focused on developing, testing, and maintaining robust backend systems and clean web interfaces using Django, Flask, FastAPI, PostgreSQL, MySQL, and React.js.',
  location: 'Thiruvananthapuram, Kerala',
  availabilityBadge: 'Open to Python & Full-Stack Opportunities',
  resumeUrl: (import.meta.env && import.meta.env.VITE_RESUME_URL) || '/Vishnu_Raj_R_Resume.pdf',
  resumeFilename: 'Vishnu_Raj_R_Resume.pdf',
  profileImage: vishnuHeroImg,
  workspaceImage: vishnuWorkspaceImg,
  connectImage: vishnuConnectImg,
  aboutParagraphs: [
    'I am a Python Developer with hands-on experience in developing, testing, and maintaining robust applications using Python. I am proficient in frameworks such as Django and Flask, with a solid understanding of object-oriented programming, REST APIs, and database management using PostgreSQL and MySQL.',
    'Passionate about writing clean, efficient code and solving real-world problems through software development, I bring a strong foundation in data structures, algorithms, and version control with Git—committed to continuous learning and delivering high-quality solutions in collaborative team environments.',
  ],
  highlights: [
    {
      id: 'python-frameworks',
      title: 'Python & Web Frameworks',
      description:
        'Developing, testing, and maintaining applications with Python, Django, Django REST Framework, Flask, and FastAPI.',
      icon: 'Server',
    },
    {
      id: 'rest-oop',
      title: 'REST APIs & OOP Design',
      description:
        'Building structured REST APIs grounded in object-oriented programming principles and clean modular code.',
      icon: 'Workflow',
    },
    {
      id: 'databases',
      title: 'PostgreSQL & MySQL',
      description:
        'Managing relational database schemas, queries, and persistent storage across PostgreSQL and MySQL.',
      icon: 'Database',
    },
    {
      id: 'react-ui',
      title: 'React.js & JavaScript UI',
      description:
        'Creating responsive frontend views using JavaScript and React.js integrated cleanly with Python services.',
      icon: 'Layers',
    },
    {
      id: 'dsa-debugging',
      title: 'DSA, Debugging & Linux',
      description:
        'Applying data structures, algorithms, methodical debugging, and basic Linux command workflows.',
      icon: 'Cpu',
    },
    {
      id: 'git-collab',
      title: 'Git & Team Collaboration',
      description:
        'Managing code cleanly with Git, GitHub, VS Code, and Postman in collaborative engineering workflows.',
      icon: 'Sparkles',
    },
  ],
};
