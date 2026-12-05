/*
 * All copy, data and structured data (JSON-LD) for the About page lives here,
 * so wording and SEO can be edited without touching animation code.
 */

export const SITE_URL = 'https://dhanparmar.netlify.app'
export const PAGE_URL = `${SITE_URL}/about-me`

export const PROFILE = {
  name: 'Dhruv Parmar',
  role: 'Senior Software Engineer',
  image: '/assets/images/gallery/img-10.webp',
  email: 'mailto:dhanparmar23@gmail.com',
  github: 'https://github.com/dhruvparmar2310',
  linkedin: 'https://in.linkedin.com/in/dhruv-parmar-484636227',
  resume: '/assets/data/Dhruv_Parmar.pdf'
}

export const SEO = {
  title: 'About Dhruv Parmar | Senior React & Next.js Engineer',
  description:
    'Meet Dhruv Parmar, a Senior Software Engineer with 3+ years building fast, scalable React.js and Next.js applications. Experience, education and tech stack.',
  ogImage: `${SITE_URL}/main-logo-2.png`
}

/* In-page navigation. `id` must match the section ids in the components. */
export const SECTIONS = [
  { id: 'top', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'focus', label: 'Focus' },
  { id: 'journey', label: 'Journey' },
  { id: 'stack', label: 'Stack' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' }
]

export const MANIFESTO = [
  "I’m a Software Engineer with 3+ years of experience building scalable web experiences, combining strong frontend expertise with architectural thinking, problem-solving, and a passion for turning complex ideas into meaningful products.",
  "What sets me apart is my curiosity beyond the code; exploring AI-driven development, learning cybersecurity to think beyond functionality, and sharing knowledge to help others grow, because I believe great engineers don't just build software; they build trust, create impact, and keep evolving."
]

export const CHAPTERS = [
  {
    id: 'development',
    ghost: 'Building',
    title: 'Turning ideas into experiences',
    text: 'I enjoy taking an idea from its early stages and turning it into something people can actually use. My focus is on building thoughtful web experiences that solve real problems and make everyday interactions simpler.',
    points: [
      'Developing modern web applications with React.js and Next.js',
      'Creating intuitive interfaces with attention to detail',
      'Balancing functionality, design and user experience'
    ]
  },
  {
    id: 'problem-solving',
    ghost: 'Thinking',
    title: 'Finding clarity in complexity',
    text: 'I enjoy the challenge behind the code just as much as writing it. Understanding problems, exploring different approaches and finding simple solutions is what keeps me interested in engineering.',
    points: [
      'Breaking complex problems into practical solutions',
      'Thinking about maintainability before adding complexity',
      'Making thoughtful decisions beyond just getting things to work'
    ]
  },
  {
    id: 'collaboration',
    ghost: 'Together',
    title: 'Learning and growing together',
    text: 'I believe software is rarely built by one person alone. Sharing ideas, learning from different perspectives and helping others become better at what they do makes the work more meaningful.',
    points: [
      'Sharing knowledge through React and Webpack sessions',
      'Supporting teammates through discussions and code reviews',
      'Staying open to feedback and different ways of thinking'
    ]
  },
  {
    id: 'innovation',
    ghost: 'Intelligence',
    title: 'Building with an AI-first mindset',
    text: 'I’m fascinated by how AI is reshaping the way we build software. From AI-assisted development to exploring intelligent applications, I enjoy experimenting with new possibilities while keeping engineering quality, human judgement and security at the centre.',
    points: [
      'Working with AI tools like ChatGPT, Claude, Cursor and emerging AI-powered workflows',
      'Exploring prompt engineering and AI integration in modern applications',
      'Understanding responsible AI, code quality and security in an AI-driven world'
    ]
  }
]

/* Newest first. */
export const JOURNEY = [
  {
    year: '2026',
    when: '2026 to present',
    type: 'Work',
    org: 'Universal Software',
    role: 'Sr. Software Developer',
    current: true
  },
  {
    year: '2022',
    when: '2022 to 2026',
    type: 'Work',
    org: 'Yudiz Solutions Ltd., Ahmedabad',
    role: 'Sr. Software Developer',
    path: 'Started as an Internship Trainee in 2022'
  },
  {
    year: '2019',
    when: '2019 to 2023',
    type: 'Education',
    org: 'Darshan University, Rajkot',
    role: 'Bachelor of Engineering (B.E.)'
  }
]

const L = (n) => `/assets/images/tech/${n}`

export const STACK = [
  {
    title: 'Frontend',
    reps: 3,
    items: [
      { name: 'ReactJs', img: L('react.png') },
      { name: 'NextJs', img: L('nextjs-icon.png') },
      { name: 'Tailwind CSS', img: L('Tailwind_CSS.png') },
      { name: 'Sass', img: L('Sass-Logo.png') },
      { name: 'Webpack', img: L('webpack.png') },
      { name: 'JavaScript', img: L('javascript.png') },
      { name: 'React Query', img: L('react-query.png') },
      { name: 'GraphQL', img: L('graphql.png') },
      { name: 'React Router', img: L('react-router.png') },
      { name: 'Redux', img: L('redux.png') }
    ]
  },
  {
    title: 'Backend',
    reps: 7,
    items: [
      { name: 'NodeJs', img: L('node-logo.png') },
      { name: 'ExpressJs', img: L('Express.png') },
      { name: 'Socket IO', img: L('socket-io-icon.png') }
    ]
  },
  {
    title: 'Workflow',
    reps: 6,
    items: [
      { name: 'Git', img: L('git_icon.png') },
      { name: 'Github', img: L('github.png') },
      { name: 'Jenkins', img: L('jenkins.png') },
      { name: 'Jira', img: L('jira.png') }
    ]
  },
  {
    title: 'AI tools',
    reps: 7,
    items: [
      { name: 'Cursor AI', img: L('cursor-ai-logo.png') },
      { name: 'Claude Code', img: L('claude-code.png') },
      { name: 'Antigravity', img: L('antigravity-logo.png') }
    ]
  }
]

export const STACK_COUNT = STACK.reduce((n, g) => n + g.items.length, 0)

export const STATS = [
  { value: 3, suffix: '+', label: 'Years for building my Career' },
  { value: 2, suffix: '', label: 'Companies, from intern to senior' },
  { value: STACK_COUNT, suffix: '', label: 'Tools in my daily stack' }
]

const G = (n) => `/assets/images/gallery/${n}`

export const FRAMES = [
  { src: G('img-16.png'), label: 'Ride Legacy' },
  { src: G('profile-3.jpeg'), label: 'Quiet Luxury' },
  { src: G('img-18.jpeg'), label: 'Nature’s Golden Embrace' },
  { src: G('profile-2.jpeg'), label: 'Wedding Day Charm' },
  { src: G('img-20.jpeg'), label: 'Professional Charm' },
  { src: G('img-19.jpeg'), label: 'Traveling Vibe' }
]

export const FAQ_QUESTIONS = [
  {
    q: 'Who is Dhruv Parmar?',
    a: 'Dhruv Parmar is a Senior Software Engineer with 3+ years of experience building web applications with React.js and Next.js. He currently works at Universal Software and previously spent four years at Yudiz Solutions in Ahmedabad, starting as an intern.'
  },
  {
    q: 'Which technologies does Dhruv work with?',
    a: 'On the frontend: React.js, Next.js, JavaScript, Tailwind CSS, Sass, Webpack, React Query, GraphQL, React Router and Redux. On the backend: Node.js, Express.js and Socket.IO. For workflow: Git, GitHub, Jenkins and Jira.'
  },
  {
    q: 'How does Dhruv use AI tools in his work?',
    a: 'He uses ChatGPT, Claude and Cursor daily with structured prompting to move faster on routine work, and reviews every change before it ships so code quality stays high.'
  },
  {
    q: 'What is his approach to code quality?',
    a: 'He follows SOLID principles and component-driven architecture, keeps state and folder boundaries clear, and has led React and Webpack training sessions so the whole team shares the same standards.'
  },
  {
    q: 'How can I get in touch?',
    a: 'Send an email, message Dhruv on LinkedIn, or browse his code on GitHub. You can also download his resume from the Journey section on this page.'
  }
]

/* One @graph: ProfilePage + Person + WebSite + BreadcrumbList + FAQPage */
export const buildSchema = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: SEO.title,
      description: SEO.description,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#person` },
      mainEntity: { '@id': `${SITE_URL}/#person` },
      primaryImageOfPage: SEO.ogImage,
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` }
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: PROFILE.name,
      jobTitle: PROFILE.role,
      url: SITE_URL,
      image: `${SITE_URL}${PROFILE.image}`,
      sameAs: [PROFILE.github, PROFILE.linkedin],
      worksFor: { '@type': 'Organization', name: 'Universal Software' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Darshan University' },
      knowsAbout: [
        'React.js', 'Next.js', 'JavaScript', 'Frontend architecture', 'Web performance',
        'Node.js', 'GraphQL', 'Redux', 'Tailwind CSS', 'SEO', 'Cybersecurity'
      ]
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: PROFILE.name,
      inLanguage: 'en'
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'About me', item: PAGE_URL }
      ]
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: FAQ_QUESTIONS.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a }
      }))
    }
  ]
})