// Single source of truth for the /my-works page.
// The same data renders the UI *and* the JSON-LD, so visible content and
// structured data can never drift apart (Google requires them to match).

export const SITE = {
  url: 'https://dhanparmar.netlify.app',
  name: 'Dhruv Parmar',
  jobTitle: 'Software Engineer',
  pageUrl: 'https://dhanparmar.netlify.app/my-works',
  ogImage: 'https://dhanparmar.netlify.app/main-logo-2.png',
}

const hostOf = (link) => {
  try {
    return new URL(link).hostname.replace(/^www\./, '')
  } catch {
    return link
  }
}

const RAW_PROJECTS = [
  {
    slug: 'grid-master-live',
    img: '/assets/images/project/grid-master.png',
    title: 'Grid Master Live',
    link: 'https://www.gridmaster.live/',
    category: 'Mobile Game',
    filter: 'Interactive',
    description:
      'An interactive F1 racing experience featuring real-time gameplay, multiplayer interactions, and seamless live updates powered by Socket.IO.',
    tags: ['React.js', 'Socket.IO'],
  },
  {
    slug: 'physiozine',
    img: '/assets/images/project/physiozine-preview-2.png',
    title: 'PhysioZine',
    link: 'https://physiozine.co.in/',
    category: 'Healthcare & Publication',
    filter: 'Publications',
    description:
      'A digital publication platform for physiotherapists featuring scholarly articles, research publications, DOI integration, and an accessible content experience.',
    tags: ['Next.js', 'Publication', 'SEO'],
  },
  {
    slug: 'indian-journal-of-physical-therapy',
    img: '/assets/images/project/ijopt-preview.png',
    title: 'Indian Journal of Physical Therapy',
    link: 'https://ijopt.co.in/',
    category: 'Publication & Research',
    filter: 'Publications',
    description:
      'An international peer-reviewed research journal delivering a digital publishing experience for scientific research, academic articles, and physical therapy knowledge.',
    tags: ['Next.js', 'SEO', 'Research'],
  },
  {
    slug: 'savarkundla-scales',
    img: '/assets/images/project/savarkundla-scale-preview.png',
    title: 'Savarkundla Scales',
    link: 'https://savarkundla-scales.vercel.app/',
    category: 'Industrial & Business',
    filter: 'Business',
    description:
      'A business website showcasing precision weighing solutions, industrial equipment, product information, and services through a clean, product-focused interface.',
    tags: ['Next.js', 'Sass', 'Business'],
  },
  {
    slug: 'bhagavad-gita-as-it-is',
    img: '/assets/images/project/bhagavadgita-preview.png',
    title: 'Bhagavad Gita — As It Is',
    link: 'https://bhagavad-gita-zeta.vercel.app/',
    category: 'Spiritual Platform',
    filter: 'Web Apps',
    description:
      'An interactive spiritual platform to explore Bhagavad Gita verses, chapters, devotional music, inspirational quotes, books, and spiritual wallpapers.',
    tags: ['Next.js', 'Sass', 'Content Platform'],
  },
  {
    slug: 'maakrupa-hardware-machine-tools',
    img: '/assets/images/project/maakrupa-preview.png',
    title: 'MaaKrupa Hardware & Machine Tools',
    link: 'https://dhruvparmar2310.github.io/MaaKrupa/index.html',
    category: 'Industrial & E-Commerce',
    filter: 'Business',
    description:
      'A digital storefront for industrial tools and machinery, featuring product categories, brand showcases, and a modern experience for exploring hardware solutions.',
    tags: ['Next.js', 'Sass', 'E-Commerce'],
  },
  // {
  //   slug: 'cybermentis',
  //   img: '/assets/images/project/cybermentis-preview.png',
  //   title: 'Cybermentis',
  //   link: 'https://cybermentis.vercel.app/',
  //   category: 'Cybersecurity',
  //   filter: 'Cybersecurity',
  //   description:
  //     'A cybersecurity-focused web experience exploring security awareness, technical concepts, and interactive tools through a modern interface.',
  //   tags: ['Next.js', 'Python', 'Cybersecurity'],
  // },
  {
    slug: 'macbook-air-keyboard-simulator',
    img: '/assets/images/project/macbook-air-keyboard-simulator-preview.png',
    title: 'MacBook Air Keyboard Simulator',
    link: 'https://dhruvkeyboard.netlify.app/',
    category: 'Interactive Web App',
    filter: 'Interactive',
    description:
      'An interactive keyboard simulator inspired by the MacBook Air M2, recreating keyboard input, responsive key interactions, and visual feedback in the browser.',
    tags: ['React.js', 'JavaScript', 'Interactive UI'],
  },
  {
    slug: 'roast-and-ember',
    img: '/assets/images/project/roast-and-ember-preview.png',
    title: 'Roast & Ember',
    link: 'https://roasterandember.netlify.app/',
    category: 'Brand Website Concept',
    filter: 'Concepts',
    description:
      'A premium coffee brand website concept combining expressive typography, immersive imagery, refined layouts, and a polished product-focused visual identity.',
    tags: ['HTML', 'CSS', 'UI/UX'],
  },
  {
    slug: 'fragrance-of-south',
    img: '/assets/images/project/fragrance-of-south-preview.png',
    title: 'Fragrance of South',
    link: 'https://southresturant.netlify.app/',
    category: 'Restaurant Website Concept',
    filter: 'Concepts',
    description:
      'A restaurant website concept celebrating South Indian cuisine through rich food photography, elegant visual storytelling, and an immersive digital dining experience.',
    tags: ['HTML', 'CSS', 'UI/UX'],
  },
]

export const PROJECTS = RAW_PROJECTS.map((p) => ({ ...p, host: hostOf(p.link) }))

export const STATS = [
  { value: PROJECTS.length, label: 'live projects' },
  {
    value: PROJECTS.filter((p) => p.filter === 'Publications').length,
    label: 'research publications',
  },
  {
    value: PROJECTS.filter((p) => p.filter === 'Business').length,
    label: 'business websites',
  },
]

export const SERVICES = [
  {
    title: 'Business and brand websites',
    text: 'Fast, responsive sites that explain what you sell and make it easy for customers to get in touch.',
  },
  {
    title: 'Publishing and research platforms',
    text: 'Journal and article sites with structured content, DOI links and search-friendly pages, so your work gets found.',
  },
  {
    title: 'Interactive web apps',
    text: 'Real-time and animation-rich experiences, from multiplayer games to browser simulators.',
  },
  {
    title: 'Speed and search visibility',
    text: 'Next.js rendering, clean markup and structured data so pages load quickly and are easy for search engines to read.',
  },
]

export const PROCESS = [
  {
    title: 'Understand the goal',
    text: 'We agree on what the site or app must do, who will use it and how success is measured.',
  },
  {
    title: 'Design the experience',
    text: 'Layout, type and motion are planned around your real content, starting with mobile.',
  },
  {
    title: 'Build and test',
    text: 'Clean React and Next.js code, checked on real devices and browsers.',
  },
  {
    title: 'Launch and improve',
    text: 'Deploy, check speed and search visibility, then refine based on real use.',
  },
]

export const FAQS = [
  {
    q: 'What technologies do you work with?',
    a: 'Mainly React.js and Next.js, with Sass, GSAP, Socket.IO and Python where a project needs them. Some business sites and concepts use plain HTML and CSS.',
  },
  {
    q: 'Can you build a website for a business or a publication?',
    a: 'Yes. Savarkundla Scales and MaaKrupa are business websites. PhysioZine and the Indian Journal of Physical Therapy are publishing platforms, and PhysioZine includes DOI integration.',
  },
  {
    q: 'Do you handle SEO?',
    a: 'Yes. Sites are built with semantic HTML, page metadata, structured data and fast Next.js rendering, so search engines can read and index them.',
  },
  {
    q: 'Are these projects live?',
    a: 'Yes. Every project links to its live site. Roast & Ember and Fragrance of South are design concepts rather than client sites.',
  },
  {
    q: 'How do I start a project with you?',
    a: "Use the Let's Talk button on this page, or download my resume first. Tell me what you want to build and I will reply with next steps.",
  },
]

// ---------- JSON-LD (rich-result friendly, linked with @id) ----------
export function buildJsonLd () {
  const personId = `${SITE.url}/#person`
  const pageId = `${SITE.pageUrl}#webpage`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: SITE.name,
        jobTitle: SITE.jobTitle,
        url: SITE.url,
        image: SITE.ogImage,
        knowsAbout: ['React.js', 'Next.js', 'GSAP', 'Web development', 'Technical SEO'],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        publisher: { '@id': personId },
      },
      {
        '@type': 'CollectionPage',
        '@id': pageId,
        url: SITE.pageUrl,
        name: 'Selected work by Dhruv Parmar',
        description:
          'React.js and Next.js websites, web apps and publishing platforms by Dhruv Parmar.',
        isPartOf: { '@id': `${SITE.url}/#website` },
        about: { '@id': personId },
        breadcrumb: { '@id': `${SITE.pageUrl}#breadcrumb` },
        mainEntity: { '@id': `${SITE.pageUrl}#projects` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE.pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
          { '@type': 'ListItem', position: 2, name: 'My Works', item: SITE.pageUrl },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE.pageUrl}#projects`,
        name: 'Featured projects',
        numberOfItems: PROJECTS.length,
        itemListElement: PROJECTS.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'CreativeWork',
            name: p.title,
            url: p.link,
            description: p.description,
            genre: p.category,
            keywords: p.tags.join(', '),
            image: `${SITE.url}${p.img}`,
            creator: { '@id': personId },
          },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE.pageUrl}#faq`,
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }
}