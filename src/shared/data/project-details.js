/*
 * Case-study content for every project, keyed by the project slug in work-data.
 * Written in a soft, plain-language tone so anyone can understand what each project is,
 * who it is for and why it was built the way it was.
 *
 * Please read each entry once and adjust anything that is not exactly how it happened.
 *
 * Fields
 *  metaDescription : shown in Google results (keep under about 155 characters)
 *  subtitle        : one friendly sentence under the project title
 *  overview        : 2 to 3 sentences, the "what is this" story
 *  audience        : who the project is for
 *  role / status   : shown in the fact bar. year is optional, add it if you want it shown
 *  challenge / solution : the story in plain language
 *  features        : exactly three, each { number, title, description }
 *  stack           : technologies shown in the animated strip
 *  gallery         : first item is the cover. To add more screenshots, append
 *                    { src, alt, caption, size: 'wide' | 'normal' }
 */

export const PROJECT_DETAILS = {
    'grid-master-live': {
      metaDescription:
        'Grid Master Live is a real-time F1 racing game for friends, built with React.js and Socket.IO. See how live updates and multiplayer play come together.',
      subtitle: 'A live F1 racing experience you can share with friends, where every moment updates as it happens.',
      overview:
        'Grid Master Live brings the excitement of Formula 1 into a game you can play together. Scores, races and updates move in real time, so everyone sees the same moment at the same time, without refreshing or waiting.',
      audience: 'Formula 1 fans and friends who enjoy playing together',
      role: 'Frontend development',
      status: 'Live',
      liveUrl: 'https://www.gridmaster.live/',
      challenge:
        'Live multiplayer only feels good when it feels instant. Every player needed to see the same moment together, on phones and on larger screens, without the game ever feeling heavy or confusing.',
      solution:
        'I used Socket.IO to keep everyone connected in real time and built the interface in React so updates land smoothly in the right place. Screens were kept simple and focused, so the thrill of the race stays in front and the technology stays out of the way.',
      features: [
        { number: '01', title: 'Live updates', description: 'Scores and race moments appear instantly for every player, with no refreshing needed.' },
        { number: '02', title: 'Play together', description: 'Multiplayer interactions let friends compete in the same game and feel each other’s moves.' },
        { number: '03', title: 'Made for fans', description: 'An energetic, clear interface that suits the pace and feeling of a racing game.' }
      ],
      stack: ['React.js', 'Socket.IO'],
      gallery: [
        {
          src: '/assets/images/project/grid-master.png',
          alt: 'Grid Master Live home screen with the welcome message and app download buttons',
          caption: 'The welcome screen of Grid Master Live'
        },
        {
          src: '/assets/images/project/grid-master/c1.png',
          alt: 'Grid Master Live home screen with the welcome message and app download buttons',
          caption: 'Formula 1 Car'
        },
        {
          src: '/assets/images/project/grid-master/c2.png',
          alt: 'Grid Master Live home screen with the welcome message and app download buttons',
          caption: 'About the Grid Master Live App'
        },
        {
          src: '/assets/images/project/grid-master/c3.png',
          alt: 'Grid Master Live home screen with the welcome message and app download buttons',
          caption: 'Results Declaration'
        },
        {
          src: '/assets/images/project/grid-master/c4.png',
          alt: 'Grid Master Live home screen with the welcome message and app download buttons',
          caption: 'All Blogs on Formula Races'
        }
      ]
    },
  
    physiozine: {
      metaDescription:
        'PhysioZine is a digital publication for physiotherapists with research articles and DOI links, built with Next.js for speed and search visibility.',
      subtitle: 'A calm and trustworthy home for physiotherapy knowledge, articles and research.',
      overview:
        'PhysioZine is a digital publication made for physiotherapists. It brings scholarly articles and research together in one place, with DOI links so every piece can be referenced properly, and a reading experience that feels comfortable for everyone.',
      audience: 'Physiotherapists, students and researchers',
      role: 'Frontend development',
      status: 'Live',
      liveUrl: 'https://physiozine.co.in/',
      challenge:
        'Research is dense by nature. The site needed to feel credible, stay easy to read, follow academic habits like DOI references, and still be found by the people who are searching for this knowledge.',
      solution:
        'I built it with Next.js so pages load quickly and can be understood by search engines. Articles use a clean reading layout, and DOI integration keeps each publication easy to cite and discover.',
      features: [
        { number: '01', title: 'Comfortable reading', description: 'Clean layouts keep long articles easy on the eyes, on any screen size.' },
        { number: '02', title: 'DOI integration', description: 'Publications carry DOI references, which supports proper citation and trust.' },
        { number: '03', title: 'Built to be found', description: 'A search-friendly structure helps research reach the readers who need it.' }
      ],
      stack: ['Next.js', 'Digital publishing', 'SEO'],
      gallery: [
        {
          src: '/assets/images/project/physiozine-preview-2.png',
          alt: 'PhysioZine home page, a digital publication platform for physiotherapists',
          caption: 'PhysioZine home page'
        },
        {
          src: '/assets/images/project/physiozine/p1.png',
          alt: 'PhysioZine home page, a digital publication platform for physiotherapists',
          caption: 'PhysioZine | About Us'
        },
        {
          src: '/assets/images/project/physiozine/p2.png',
          alt: 'PhysioZine home page, a digital publication platform for physiotherapists',
          caption: 'PhysioZine | Magazines'
        },
        {
          src: '/assets/images/project/physiozine/p3.png',
          alt: 'PhysioZine home page, a digital publication platform for physiotherapists',
          caption: 'PhysioZine | Editorial Board'
        },
      ]
    },
  
    'indian-journal-of-physical-therapy': {
      metaDescription:
        'A website for the Indian Journal of Physical Therapy, an international peer-reviewed journal, built with Next.js for clear reading and search visibility.',
      subtitle: 'A peer-reviewed research journal, presented in a clear and organised way.',
      overview:
        'The Indian Journal of Physical Therapy is an international peer-reviewed journal. Its website presents scientific research and academic articles in a calm, organised way, so readers can find and read exactly what they came for.',
      audience: 'Researchers, clinicians, students and academic readers',
      role: 'Frontend development',
      status: 'Live',
      liveUrl: 'https://ijopt.co.in/',
      challenge:
        'A journal website carries real responsibility. It has to feel credible, make many articles easy to browse, and be discoverable by researchers all around the world.',
      solution:
        'Next.js gives fast pages that search engines can read well. The layouts are kept clean and consistent so the articles stay the focus, and the structure is planned with search in mind to help the research get found.',
      features: [
        { number: '01', title: 'A clear home for research', description: 'Articles and issues are organised so readers can find what they need without effort.' },
        { number: '02', title: 'Consistent layouts', description: 'Every page follows the same calm structure, which makes reading feel familiar.' },
        { number: '03', title: 'Search-friendly', description: 'Thoughtful page structure helps scholars discover the journal through search.' }
      ],
      stack: ['Next.js', 'SEO', 'Research'],
      gallery: [
        {
          src: '/assets/images/project/ijopt-preview.png',
          alt: 'Indian Journal of Physical Therapy home page',
          caption: 'The journal’s home page'
        },
        {
          src: '/assets/images/project/ijopt/i1.png',
          alt: 'Indian Journal of Physical Therapy home page',
          caption: 'About Journal Page'
        },
        {
          src: '/assets/images/project/ijopt/i2.png',
          alt: 'Indian Journal of Physical Therapy home page',
          caption: 'Editorial Board Page'
        },
        {
          src: '/assets/images/project/ijopt/i3.png',
          alt: 'Indian Journal of Physical Therapy home page',
          caption: 'All Archives Page'
        },
        {
          src: '/assets/images/project/ijopt/i4.png',
          alt: 'Indian Journal of Physical Therapy home page',
          caption: 'All Articles Page'
        },
        {
          src: '/assets/images/project/ijopt/i5.png',
          alt: 'Indian Journal of Physical Therapy home page',
          caption: 'Single Article Page'
        },
      ]
    },
  
    'savarkundla-scales': {
      metaDescription:
        'Savarkundla Scales is a clean, product-focused business website for precision weighing solutions and industrial equipment, built with Next.js and Sass.',
      subtitle: 'Precision weighing solutions, presented simply and clearly.',
      overview:
        'This is a business website for Savarkundla Scales. It shows weighing solutions, industrial equipment and services in a clean, product-focused way, so customers can quickly understand what is offered and feel confident getting in touch.',
      audience: 'Business and industrial customers looking for weighing equipment',
      role: 'Frontend development',
      status: 'Live',
      liveUrl: 'https://savarkundla-scales.vercel.app/',
      challenge:
        'Industrial products can feel technical and overwhelming. Visitors want to see what is available, understand it quickly, and know how to reach the business.',
      solution:
        'I kept the interface calm and product-first, and grouped equipment and services into clear sections. It is built with Next.js and Sass, so it stays fast and easy to maintain as the business grows.',
      features: [
        { number: '01', title: 'Product-first layout', description: 'Equipment takes centre stage, so visitors see what matters straight away.' },
        { number: '02', title: 'Clear services', description: 'Information about services is easy to find, with no digging through pages.' },
        { number: '03', title: 'Fast and tidy', description: 'Built with Next.js and Sass for quick loading and simple future updates.' }
      ],
      stack: ['Next.js', 'Sass', 'Business website'],
      gallery: [
        {
          src: '/assets/images/project/savarkundla-scale-preview.png',
          alt: 'Savarkundla Scales website showing precision weighing equipment',
          caption: 'The Savarkundla Scales home page'
        },
        {
          src: '/assets/images/project/savarkundla-scales/s1.png',
          alt: 'Savarkundla Scales website showing precision weighing equipment',
          caption: 'Catalogue Page'
        },
        {
          src: '/assets/images/project/savarkundla-scales/s2.png',
          alt: 'Savarkundla Scales website showing precision weighing equipment',
          caption: 'About Us Page'
        },
        {
          src: '/assets/images/project/savarkundla-scales/s3.png',
          alt: 'Savarkundla Scales website showing precision weighing equipment',
          caption: 'Products Page'
        },
      ]
    },
  
    'bhagavad-gita-as-it-is': {
      metaDescription:
        'Bhagavad Gita: As It Is is a peaceful platform to read verses and chapters, listen to devotional music and enjoy quotes, books and wallpapers. Built with Next.js.',
      subtitle: 'A peaceful place to read, listen and reflect.',
      overview:
        'Bhagavad Gita: As It Is is an interactive platform for exploring verses and chapters. Devotional music, inspirational quotes, books and spiritual wallpapers sit alongside them, all in one calm space.',
      audience: 'Readers, devotees and anyone curious about the Gita’s teachings',
      role: 'Design and frontend development',
      status: 'Live',
      liveUrl: 'https://bhagavad-gita-zeta.vercel.app/',
      challenge:
        'There is a lot of rich content here: verses, music, books, quotes and wallpapers. It needed to feel peaceful and easy to move through, rather than crowded.',
      solution:
        'Each kind of content has its own clear place, built with Next.js. Sass-based styling keeps the look calm and consistent, so moving between reading, listening and browsing feels natural.',
      features: [
        { number: '01', title: 'Verses and chapters', description: 'Explore the teachings chapter by chapter, at your own pace.' },
        { number: '02', title: 'Music and quotes', description: 'Devotional music and inspirational quotes for quiet moments.' },
        { number: '03', title: 'Books and wallpapers', description: 'Books to read and wallpapers to keep inspiration close.' }
      ],
      stack: ['Next.js', 'Sass', 'Content platform'],
      gallery: [
        {
          src: '/assets/images/project/bhagavadgita-preview.png',
          alt: 'Bhagavad Gita: As It Is home page with verses, music and quotes',
          caption: 'The Bhagavad Gita platform home page'
        },
        {
          src: '/assets/images/project/bhagavadgita/b1.png',
          alt: 'Bhagavad Gita: As It Is home page with verses, music and quotes',
          caption: 'The Bhagavad Gita | About Us Page'
        },
        {
          src: '/assets/images/project/bhagavadgita/b2.png',
          alt: 'Bhagavad Gita: As It Is home page with verses, music and quotes',
          caption: 'The Bhagavad Gita | Adhyay page'
        },
        {
          src: '/assets/images/project/bhagavadgita/b3.png',
          alt: 'Bhagavad Gita: As It Is home page with verses, music and quotes',
          caption: 'The Bhagavad Gita | Single Adhyay Page'
        },
        {
          src: '/assets/images/project/bhagavadgita/b4.png',
          alt: 'Bhagavad Gita: As It Is home page with verses, music and quotes',
          caption: 'The Bhagavad Gita | Bhajan Page'
        },
      ]
    },
  
    'maakrupa-hardware-machine-tools': {
      metaDescription:
        'MaaKrupa Hardware & Machine Tools is a digital storefront for industrial tools and machinery with clear categories and brand showcases.',
      subtitle: 'A digital storefront that makes finding the right industrial tool simple.',
      overview:
        'MaaKrupa Hardware & Machine Tools has an online storefront for industrial tools and machinery. Product categories and brand showcases make browsing simple, and the modern layout helps customers explore hardware solutions with confidence.',
      audience: 'Workshops, businesses and customers searching for hardware and tools',
      role: 'Frontend development',
      status: 'Live',
      liveUrl: 'https://dhruvparmar2310.github.io/MaaKrupa/index.html',
      challenge:
        'Hardware catalogues are large. Visitors need to find the right category quickly and feel they can trust the brands behind the products.',
      solution:
        'Categories and brands come first, inside a modern and uncluttered layout. Sass keeps the styling consistent across every page, which makes the whole store feel dependable.',
      features: [
        { number: '01', title: 'Clear categories', description: 'Products are grouped in a way that helps people find tools faster.' },
        { number: '02', title: 'Brand showcases', description: 'Trusted brands are presented clearly, which builds confidence to buy.' },
        { number: '03', title: 'A modern experience', description: 'A fresh, easy-to-browse layout that works across devices.' }
      ],
      stack: ['Next.js', 'Sass', 'E-commerce'],
      gallery: [
        {
          src: '/assets/images/project/maakrupa-preview.png',
          alt: 'MaaKrupa Hardware and Machine Tools storefront with product categories',
          caption: 'MaaKrupa storefront'
        },
        {
          src: '/assets/images/project/maakrupa/m1.png',
          alt: 'MaaKrupa Hardware and Machine Tools storefront with product categories',
          caption: 'MaaKrupa | Shop By Category Section'
        },
        {
          src: '/assets/images/project/maakrupa/m2.png',
          alt: 'MaaKrupa Hardware and Machine Tools storefront with product categories',
          caption: 'MaaKrupa | About Us Page'
        },
        {
          src: '/assets/images/project/maakrupa/m3.png',
          alt: 'MaaKrupa Hardware and Machine Tools storefront with product categories',
          caption: 'MaaKrupa | Product Page'
        },
        {
          src: '/assets/images/project/maakrupa/m4.png',
          alt: 'MaaKrupa Hardware and Machine Tools storefront with product categories',
          caption: 'MaaKrupa | Brand Page'
        },
      ]
    },
  
    // cybermentis: {
    //   metaDescription:
    //     'Cybermentis is a cybersecurity web experience that explains security awareness and technical concepts through a modern interface and interactive tools.',
    //   subtitle: 'Making cybersecurity feel friendly, clear and approachable.',
    //   overview:
    //     'Cybermentis is a cybersecurity-focused experience. It explores security awareness and technical concepts through a modern interface and interactive tools, so learning about staying safe online feels less intimidating.',
    //   audience: 'Learners and curious people who want to understand cybersecurity',
    //   role: 'Design and frontend development',
    //   status: 'Live',
    //   liveUrl: 'https://cybermentis.vercel.app/',
    //   challenge:
    //     'Security topics can feel intimidating. The goal was to explain ideas in a friendly way without losing the technical depth that makes them useful.',
    //   solution:
    //     'I built a modern interface in Next.js and used Python for the technical side. Ideas are introduced gently and paired with interactive tools, so people can learn by trying things.',
    //   features: [
    //     { number: '01', title: 'Security awareness', description: 'Everyday security ideas explained in simple, human language.' },
    //     { number: '02', title: 'Technical concepts', description: 'Deeper topics broken down step by step, without the jargon overload.' },
    //     { number: '03', title: 'Interactive tools', description: 'Hands-on tools that make learning more engaging than reading alone.' }
    //   ],
    //   stack: ['Next.js', 'Python', 'Cybersecurity'],
    //   gallery: [
    //     {
    //       src: '/assets/images/project/cybermentis-preview.png',
    //       alt: 'Cybermentis home page, a cybersecurity learning experience',
    //       caption: 'The Cybermentis home page'
    //     }
    //   ]
    // },
  
    'macbook-air-keyboard-simulator': {
      metaDescription:
        'An interactive MacBook Air M2 keyboard simulator built with React.js, with responsive keys and visual feedback you can try right in your browser.',
      subtitle: 'Try a MacBook Air keyboard right in your browser.',
      overview:
        'This is an interactive keyboard simulator inspired by the MacBook Air M2. It recreates typing in the browser, with keys that respond the moment you press them and clear visual feedback along the way.',
      audience: 'Anyone who enjoys detailed interactive experiments, and developers curious about keyboard events',
      role: 'Design and frontend development',
      status: 'Live',
      liveUrl: 'https://dhruvkeyboard.netlify.app/',
      challenge:
        'A keyboard has to feel right. Every key needed to respond instantly and look convincing, whether you type on a real keyboard or explore with a mouse.',
      solution:
        'React handles key presses and state, so each key reacts as soon as you touch it. Careful styling and small details give feedback that feels natural and satisfying.',
      features: [
        { number: '01', title: 'Keys that respond', description: 'Every key lights up and reacts the moment it is pressed.' },
        { number: '02', title: 'Clear visual feedback', description: 'You always know what you typed, thanks to gentle, instant cues.' },
        { number: '03', title: 'Inspired by the M2', description: 'The look and layout follow the MacBook Air M2 keyboard.' }
      ],
      stack: ['React.js', 'JavaScript', 'Interactive UI'],
      gallery: [
        {
          src: '/assets/images/project/macbook-air-keyboard-simulator-preview.png',
          alt: 'MacBook Air keyboard simulator showing the on-screen keyboard',
          caption: 'The keyboard simulator in the browser'
        },
        {
          src: '/assets/images/project/macbook/m1.png',
          alt: 'MacBook Air keyboard simulator showing the on-screen keyboard',
          caption: 'Macbook Air M2 | Starlight'
        },
        {
          src: '/assets/images/project/macbook/m2.png',
          alt: 'MacBook Air keyboard simulator showing the on-screen keyboard',
          caption: 'Macbook Air M2 | Space Grey'
        },
        {
          src: '/assets/images/project/macbook/m3.png',
          alt: 'MacBook Air keyboard simulator showing the on-screen keyboard',
          caption: 'Macbook Air M2 | Silver'
        },
        {
          src: '/assets/images/project/macbook/m4.png',
          alt: 'MacBook Air keyboard simulator showing the on-screen keyboard',
          caption: 'Macbook Air M2 | Midnight'
        },
      ]
    },
  
    'roast-and-ember': {
      metaDescription:
        'Roast & Ember is a premium coffee brand website concept with expressive typography, immersive imagery and a refined visual identity.',
      subtitle: 'A premium coffee brand, imagined as a warm and memorable website.',
      overview:
        'Roast & Ember is a brand website concept for a premium coffee company. It brings together expressive typography, immersive imagery and refined layouts to create a polished, product-focused identity.',
      audience: 'Coffee lovers, and anyone who enjoys thoughtful brand design',
      role: 'Design and frontend development',
      status: 'Design concept',
      liveUrl: 'https://roasterandember.netlify.app/',
      challenge:
        'A coffee brand should feel warm, premium and memorable on screen. Mood matters just as much as information, so every detail needed to feel deliberate.',
      solution:
        'Typography, imagery and spacing are carefully balanced to set the mood. The concept is written in plain HTML and CSS, which keeps it light and quick to load.',
      features: [
        { number: '01', title: 'Expressive typography', description: 'Bold, elegant lettering gives the brand its voice.' },
        { number: '02', title: 'Immersive imagery', description: 'Rich photography draws you into the coffee experience.' },
        { number: '03', title: 'Refined layout', description: 'Generous spacing keeps everything calm, balanced and easy on the eyes.' }
      ],
      stack: ['HTML', 'CSS', 'UI/UX'],
      gallery: [
        {
          src: '/assets/images/project/roast-and-ember-preview.png',
          alt: 'Roast and Ember coffee brand website concept',
          caption: 'The Roast & Ember concept'
        },
        {
          src: '/assets/images/project/roast-and-ember/r1.png',
          alt: 'Roast and Ember coffee brand website concept',
          caption: 'Roast & Ember | About Us'
        },
        {
          src: '/assets/images/project/roast-and-ember/r2.png',
          alt: 'Roast and Ember coffee brand website concept',
          caption: 'Roast & Ember | Menu'
        },
        {
          src: '/assets/images/project/roast-and-ember/r3.png',
          alt: 'Roast and Ember coffee brand website concept',
          caption: 'Roast & Ember | Products'
        },
      ]
    },
  
    'fragrance-of-south': {
      metaDescription:
        'Fragrance of South is a restaurant website concept celebrating South Indian cuisine with rich food photography and elegant visual storytelling.',
      subtitle: 'A restaurant website concept that celebrates the warmth of South Indian cuisine.',
      overview:
        'Fragrance of South is a restaurant website concept. It celebrates South Indian cuisine through rich food photography, elegant visual storytelling and an immersive digital dining experience.',
      audience: 'Food lovers, and restaurant owners looking for design inspiration',
      role: 'Design and frontend development',
      status: 'Design concept',
      liveUrl: 'https://southresturant.netlify.app/',
      challenge:
        'Food is felt before it is tasted. The site needed to share the colour, aroma and care of a cuisine through pictures and layout alone.',
      solution:
        'Photography leads the story, supported by elegant typography and calm spacing. The concept is built in HTML and CSS, so it stays light while still feeling rich.',
      features: [
        { number: '01', title: 'Rich food photography', description: 'Dishes are shown in a way that makes you want to taste them.' },
        { number: '02', title: 'Visual storytelling', description: 'Each section gently tells the story behind the food.' },
        { number: '03', title: 'An immersive feel', description: 'The layout invites you in, like stepping into the restaurant.' }
      ],
      stack: ['HTML', 'CSS', 'UI/UX'],
      gallery: [
        {
          src: '/assets/images/project/fragrance-of-south-preview.png',
          alt: 'Fragrance of South restaurant website concept with food photography',
          caption: 'Fragrance of South concept'
        },
        {
          src: '/assets/images/project/fragrance-of-south/f1.png',
          alt: 'Fragrance of South restaurant website concept with food photography',
          caption: 'Fragrance of South | About Us'
        },
        {
          src: '/assets/images/project/fragrance-of-south/f2.png',
          alt: 'Fragrance of South restaurant website concept with food photography',
          caption: 'Fragrance of South | Menu'
        },
        {
          src: '/assets/images/project/fragrance-of-south/f3.png',
          alt: 'Fragrance of South restaurant website concept with food photography',
          caption: 'Fragrance of South | Chef Team'
        },
      ]
    }
  }