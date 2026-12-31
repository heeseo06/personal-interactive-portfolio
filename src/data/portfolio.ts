export type Entry = {
  id: string;
  type: 'Project' | 'Experience' | 'Education' | 'Skills' | 'Interests' | 'Learning' | 'About' | 'Contact';
  title: string;
  description: string;
  details?: string[];
  tags?: string[];
  aliases?: string[];
  caseStudy?: { heading: string; paragraphs: string[] }[];
  links?: { label: string; href: string }[];
};

// Add an entry here and it appears on the site and in search.
export const entries: Entry[] = [
  { id: 'about', type: 'About', title: 'Heeseo Kim',
    description: 'Computer Science Student | AI & Software Engineering',
    details: [
    "Hi! I'm Heeseo Kim, a second-year Honors Computer Science student at Oregon State University, specializing in Artificial Intelligence through the Applied Computer Science option.",
    "I'm particularly interested in artificial intelligence, software engineering, and simulation. I enjoy exploring how computational systems can solve complex, real-world problems and turning abstract ideas into meaningful, functional software.",
    "My experiences range from virtual reality development to autonomous drone simulation and undergraduate teaching. Through these experiences, I've developed an appreciation for collaborative engineering, continuous learning, and thoughtful problem-solving.",
    "Born and raised in South Korea before moving to the United States in 2021, I bring a multicultural perspective to my academic and professional experiences.",
    "I'm currently looking for Summer 2027 internships and research opportunities where I can deepen my understanding of intelligent systems and develop software that makes a meaningful impact."], aliases: ['introduction', 'bio', 'personal information'] },
  { id: 'drone-search', type: 'Project', title: 'Human-Guided Autonomous Drone Search System',
    description: '3D search-and-rescue drone simulator built in a seven-person Scrum team (Software Engineering I, Fall 2026).',
    details: [
      'Supports autonomous search, probability-based planning, replanning and operator guidance.',
      'My work: a real-time mission status layer shared by the 3D simulation and operator dashboard.',
      'My work: automated tests verifying status updates within 300 ms under delayed, dropped and out-of-order updates.',
    ],
    tags: ['Python', 'PyBullet', 'Tkinter', 'OpenStreetMap'], aliases: ['drone', 'simulation', 'autonomous'], 
    links: [{ label: 'GitHub repository', href: 'https://github.com/CS361-2026-Fall-Term/SM2DH2C' }],
    caseStudy: [
      { heading: 'Problem', paragraphs: [
        "In our scenario, a hiker is missing in a forest and a search-and-rescue operator needs to locate them quickly, starting from their last known position.",
        "Our goal was a human-in-the-loop drone system: the drone handles navigation, obstacle avoidance and search decisions, while the operator monitors the mission and adds new information, such as a possible sighting.",
      ] },
      { heading: 'My contributions', paragraphs: [
        "I developed a real-time mission status interface across the 3D simulation and Tkinter dashboard. It shows drone position, mission state, navigation targets, search plans and potential sightings, and confirms operator commands.",
      ] },
      { heading: 'Implementation', paragraphs: [
        "Our seven-person Scrum team built the simulator with Python and PyBullet, using OpenStreetMap data to model real-world environments.",
        "TODO: how status data flows from the simulation to the 3D view and dashboard.",
      ] },
      { heading: 'Challenges', paragraphs: [
        "TODO: one specific problem, its cause and how I solved it.",
      ] },
      { heading: 'Results', paragraphs: [
        "My automated tests used a simulated clock to verify that the display met a 300 ms update target under delayed, dropped and out-of-order updates, without reverting to stale data.",
        "TODO: what worked end to end, and any limitations.",
      ] },
      { heading: 'Lessons learned', paragraphs: [
        "TODO: what I learned or would do differently.",
      ] },
    ],},
  { id: 'vr-development', type: 'Project', title: 'Virtual Reality Application Development',
    description: 'Saturday Academy ASE internship, Summer 2024, mentored by Dr. Ehsan Aryafar at Portland State University.',
    details: ['Built a spacecraft cleanup VR game prototype in Unity through self-directed research and a YouTube tutorial.'],
    tags: ['Unity', 'C#'], aliases: ['VR', 'virtual reality', 'spacecraft', 'game'],
    caseStudy: [
      { heading: 'Goal', paragraphs: [
        "My goal was to create a VR application through self-directed research. I studied documentation and tutorials online, and a YouTube tutorial I chose to follow led to a spacecraft game.",
      ] },
      { heading: 'The game', paragraphs: [
        "The player walks around a spacecraft, picks up trash and puts it in a trash bin. A laser gun can break trash to reveal a core, which has its own designated spot.",
      ] },
      { heading: 'My work', paragraphs: [
        "I built the game in Unity and C# by following the tutorial, using existing assets for the visuals. I also wrote weekly progress reports and a VR development guide for future interns.",
      ] },
      { heading: 'Challenge', paragraphs: [
        "The VR headset I was given didn't work with my computer, so I tested the game with Unity's built-in simulator.",
      ] },
      { heading: 'Results', paragraphs: [
        "The prototype supports walking around, picking up multiple objects, throwing them away and breaking trash with the laser gun. It is unfinished: there is no end condition, and the trash bin has no capacity limit.",
      ] },
      { heading: 'Lessons learned', paragraphs: [
        "TODO: what I learned or would do differently.",
      ] },
    ], links: [{ label: 'Watch project video', href: 'https://youtu.be/h1DNtanzxpA?t=6283' }]
  },
   { id: 'learning-assistant', type: 'Experience', title: 'Undergraduate Learning Assistant',
    description: 'Oregon State University, September 2026 to present',
    details: ['Led two ENGR 110H studio sections serving approximately 50 first-year engineering students.',
      'Collaborated with faculty and TAs, gave presentation feedback and supported term project teams.',
      'Four student teams from my studio sections were invited to present at the Engineering Expo.'],
    aliases: ['work', 'leadership', 'mentoring', 'employment'] },
  { id: 'ase-intern', type: 'Experience', title: 'Virtual Reality Application Development Intern',
    description: 'Saturday Academy ASE (Apprenticeships in STEAM Exploration, formerly Apprenticeships in Science & Engineering) at Portland State University, June to August 2024',
    details: ['VR application development, independent research and technical documentation under faculty mentorship.'],
    tags: ['Unity', 'C#'], aliases: ['internship', 'research', 'work'] },
  { id: 'education', type: 'Education', title: 'Oregon State University',
  description: 'Honors B.S. in Computer Science, Applied option, AI focus. September 2025 to June 2029 (expected). GPA 3.98/4.0.',
  details: [
    'Completed coursework: Data Structures, Software Engineering I, Discrete Mathematics, Computer Architecture and Assembly Language, Web Development, Introduction to Statistics for Engineers',
    'Upcoming (Winter 2027): Analysis of Algorithms, Software Engineering II, Introduction to Systems Programming, Introduction to Databases'],
  aliases: ['university', 'degree', 'GPA', 'coursework', 'relevant coursework', 'AI', 'artificial intelligence'] },
  { id: 'skills', type: 'Skills', title: 'Technical Skills', description: 'Languages, web and tools',
    details: ['Web: HTML, CSS, Node.js, Express.js, Handlebars', 'AI-assisted development and large language model tools'],
    tags: ['Python', 'JavaScript', 'TypeScript', 'C++', 'C#', 'R', 'HTML', 'CSS', 'Node.js', 'Express.js', 'Handlebars', 'Git', 'GitHub', 'Unity', 'PyBullet', 'Tkinter'] },
  { id: 'interests', type: 'Interests', title: 'Research and Professional Interests',
    description: 'Areas of interest, not claimed expertise.',
    tags: ['Artificial intelligence', 'Software engineering', 'Autonomous systems', 'Intelligent simulation', 'Human-in-the-loop', 'Agentic AI'],
    aliases: ['AI'] },
  { id: 'currently-learning', type: 'Learning', title: 'Currently Learning',
    description: 'What I plan to study next.',
    details: [
      'Topic: AI agents (planned)',
      'Goal: build my first AI agent after finishing this portfolio'],
    aliases: ['learning', 'agent', 'agents', 'AI'] },
  { id: 'contact', type: 'Contact', title: 'Contact and Links',
    description: 'Open to internships, undergraduate research and collaborations.',
    links: [
      { label: 'Email', href: 'mailto:heeseo.kim.cs@gmail.com' },
      { label: 'GitHub', href: 'https://github.com/heeseo06' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/heeseo-kim-06k09o2006r' },
    ], aliases: ['email', 'github', 'linkedin', 'resume', 'CV'] },
];
