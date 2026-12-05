export interface Project {
  name: string;
  tag: string;
  category: string;
  stack: string[];
  blurb: string;
  footL: string;
  footR: string;
  repo: string;
  card: string; // background + text classes
  dark: boolean;
}

const ALL_REPOS = 'https://github.com/rachid-serraf?tab=repositories';

export const PROJECTS: Project[] = [
  {
    name: 'BUYMESH', tag: 'BUY', category: 'E-Commerce · Microservices',
    stack: ['Java Spring Boot', 'Angular', 'MongoDB', 'Jenkins · SonarQube · Nexus'],
    blurb: 'marketplace where buyers, sellers, and services mesh together..',
    footL: 'ZONE01 PROJECT', footR: 'JAVA',
    repo: 'https://github.com/rachid-serraf/BuyMesh',
    card: 'bg-char text-white', dark: true,
  },
  {
    name: 'LOCALSERVER', tag: 'JAVA', category: 'HTTP Server · Systems',
    stack: ['Java', 'HTTP server from scratch'],
    blurb: 'An HTTP server written from scratch in Java.',
    footL: 'ZONE01 PROJECT', footR: 'JAVA',
    repo: 'https://github.com/rachid-serraf/LocalServer', 
    card: 'bg-kraft text-ink', dark: false,
  },
  {
    name: '0-SHELL', tag: 'RUST', category: 'Unix Shell · Systems',
    stack: ['Rust', 'Unix Systems'],
    blurb: 'A Unix-style shell written from scratch in Rust.',
    footL: 'SYSTEMS PROGRAMMING', footR: 'ZONE01 PROJECT',
    repo: 'https://github.com/rachid-serraf/0-shell',
    card: 'bg-sage text-ink', dark: false,
  },
  {
    name: '01BLOG', tag: 'JAVA', category: 'Blogging Platform',
    stack: ['Java'],
    blurb: 'Blogging platform built with Java.',
    footL: 'ZONE01 PROJECT', footR: 'JAVA',
    repo: 'https://github.com/rachid-serraf/01Blog',
    card: 'bg-lime text-ink', dark: false,
  },
  {
    name: 'BOMBERMAN-DOM', tag: 'JS', category: 'Browser Game',
    stack: ['JavaScript', 'DOM'],
    blurb: 'Bomberman game running in the browser DOM, built with JavaScript.',
    footL: 'JAVASCRIPT', footR: 'ZONE01 PROJECT',
    repo: 'https://github.com/rachid-serraf/bomberman-dom',
    card: 'bg-low text-ink border border-line', dark: false,
  },
  {
    name: 'FACEBOOK-LIKE', tag: 'JS', category: 'Social Network App',
    stack: ['JavaScript'],
    blurb: 'Social network app built with JavaScript.',
    footL: 'JAVASCRIPT', footR: 'ZONE01 PROJECT',
    repo: 'https://github.com/rachid-serraf/facebook-like',
    card: 'bg-white text-ink border border-line', dark: false,
  },
];

export interface StackGroup {
  title: string;
  hint: string;
  items: string[];
  note: string;
}

export const STACK: StackGroup[] = [
  {
    title: '01 Frontend', hint: 'UI / UX / DOM',
    items: ['React.js', 'Angular', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'Angular Material', 'HTML5 / CSS3'],
    note: 'Component architecture, responsive layouts, web application state management.',
  },
  {
    title: '02 Backend & Systems', hint: 'Concurrency & APIs',
    items: ['Java', 'Spring Boot', 'Go (Golang)', 'Rust', 'Node.js', 'WebSockets', 'GraphQL', 'REST APIs'],
    note: 'Microservices, Unix system programming, real-time communication.',
  },
  {
    title: '03 DevOps & Storage', hint: 'Deploy & Runtime',
    items: ['Docker', 'Oracle Cloud', 'Nginx', 'Jenkins', 'SonarQube', 'PostgreSQL', 'MongoDB', 'Redis', 'Git / Gitea', 'Linux / Bash'],
    note: 'Containers, CI/CD, reverse proxy, firewall rules, self-hosted server.',
  },
];

export interface ServerCard {
  label: string;
  badge: string;
  title: string;
  text: string;
  footL: string;
  footR: string;
}

export const SERVER: ServerCard[] = [
  { label: '01 / Compute', badge: 'UBUNTU', title: 'Cloud Instance', text: 'Ubuntu instance on Oracle Cloud Infrastructure (Morocco West), set up and configured from the terminal.', footL: 'REGION: MOROCCO WEST', footR: 'SELF-MANAGED' },
  { label: '02 / Networking', badge: 'IPTABLES', title: 'Docker Nginx', text: 'Nginx running in Docker and exposed to the internet, with hand-configured Security List rules and iptables.', footL: 'NGINX IN DOCKER', footR: 'SECURITY LIST' },
  { label: '03 / Domain', badge: 'CLOUDFLARE', title: 'Domain & DNS', text: 'Domain rachidserraf.com managed on Cloudflare and pointed to the instance.', footL: 'DNS MANAGED BY', footR: 'CLOUDFLARE' },
];
