export const siteConfig = {
  name: 'Sandhya',
  email: 'sandhyaaa597@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sandhya-ullagaddi-bbb62b352',
  github: 'https://github.com/sandhya1234492',
  resume: '/resume/Sandhya-Ullagaddi-Resume.pdf',
  resumeFileName: 'Sandhya-Ullagaddi-Resume.pdf',
  profilePhoto: '/images/sandhya.jpg' as string | null,
}

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#exploring', label: 'Exploring' },
  { href: '#contact', label: 'Contact' },
]

const devicon = (path: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`

export type Skill = { name: string; icon: string; invert?: boolean }

export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: 'Programming',
    skills: [
      { name: 'C', icon: devicon('c/c-original.svg') },
      { name: 'Python', icon: devicon('python/python-original.svg') },
      { name: 'JavaScript', icon: devicon('javascript/javascript-original.svg') },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML5', icon: devicon('html5/html5-original.svg') },
      { name: 'CSS3', icon: devicon('css3/css3-original.svg') },
      { name: 'Bootstrap', icon: devicon('bootstrap/bootstrap-original.svg') },
      { name: 'React.js', icon: devicon('react/react-original.svg') },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: devicon('nodejs/nodejs-original.svg') },
      { name: 'Express.js', icon: devicon('express/express-original.svg'), invert: true },
    ],
  },
  {
    title: 'Database',
    skills: [
      { name: 'MySQL', icon: devicon('mysql/mysql-original.svg') },
      { name: 'MongoDB', icon: devicon('mongodb/mongodb-original.svg') },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', icon: devicon('git/git-original.svg') },
      { name: 'GitHub', icon: devicon('github/github-original.svg'), invert: true },
      { name: 'Git Bash', icon: devicon('bash/bash-original.svg'), invert: true },
      { name: 'Postman', icon: devicon('postman/postman-original.svg') },
      { name: 'VS Code', icon: devicon('vscode/vscode-original.svg') },
    ],
  },
]

export const floatingTech = [
  { name: 'React', icon: devicon('react/react-original.svg'), className: 'left-0 top-6 sm:-left-6', delay: '0s' },
  { name: 'Node.js', icon: devicon('nodejs/nodejs-original.svg'), className: 'right-0 top-16 sm:-right-4', delay: '1.2s' },
  { name: 'JavaScript', icon: devicon('javascript/javascript-original.svg'), className: '-left-2 bottom-16 sm:-left-10', delay: '2.1s' },
  { name: 'MongoDB', icon: devicon('mongodb/mongodb-original.svg'), className: 'right-2 bottom-4 sm:-right-8', delay: '0.6s' },
  { name: 'Python', icon: devicon('python/python-original.svg'), className: 'left-1/2 -top-4 -translate-x-1/2', delay: '1.7s' },
]

export const projects = [
  {
    title: 'Mini Banking Management System',
    description:
      'A web-based banking system for managing customer accounts, deposits, withdrawals and transaction records with a MySQL-backed Express API.',
    image: '/images/projects/banking.png',
    tags: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'Node.js', 'Express.js', 'MySQL'],
    github: '#',
    demo: '#',
  },
  {
    title: 'MERN Task Management Application',
    description:
      'A full-stack task manager to create, update, organize and track tasks, built on the MERN stack with a REST API and MongoDB persistence.',
    image: '/images/projects/tasks.png',
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Machine Learning Projects',
    description:
      'A collection of Python notebooks exploring data preprocessing, model training and evaluation using core machine learning techniques.',
    image: '/images/projects/ml.png',
    tags: ['Python', 'Machine Learning'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Smart Electricity Bill Calculator',
    description:
      'A calculator that estimates electricity bills from units consumed and tariff slabs, showing a clear breakdown of the final amount.',
    image: '/images/projects/electricity.png',
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: '#',
    demo: '#',
  },
]

export const exploring = [
  { title: 'Data Structures and Algorithms', text: 'Building strong fundamentals in arrays, linked lists, trees, graphs and complexity analysis.' },
  { title: 'Problem Solving', text: 'Practicing logic and coding challenges regularly to think clearly and write efficient solutions.' },
  { title: 'Advanced JavaScript', text: 'Going deeper into closures, async patterns, the event loop and modern ES features.' },
  { title: 'React Development', text: 'Learning component architecture, hooks, state management and performance patterns.' },
  { title: 'Cloud Computing', text: 'Understanding deployment, hosting and how modern applications run at scale.' },
  { title: 'Artificial Intelligence', text: 'Exploring how AI and machine learning can power smarter applications.' },
  { title: 'Software Development Practices', text: 'Version control, clean code, code reviews, testing and collaborative workflows.' },
]
