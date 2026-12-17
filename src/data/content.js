/**
 * ────────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit this one file to personalise the portfolio.
 * ────────────────────────────────────────────────────────────────
 *  Images: every `image` is a path inside /public. If the file does
 *  not exist yet, the site renders a designed placeholder in its place
 *  (labelled with what to put there). Drop your real file at that path
 *  and it appears automatically — no code changes needed.
 *
 *  Anything marked  // PLACEHOLDER  is invented filler: replace it.
 */

const profile = {
  firstName: 'Defia',
  middleName: 'Azza',
  lastName: 'Zafira',
  shortName: 'Defia Azza',
  role: 'Communication Student & Creative Explorer',
  location: 'Jakarta, Indonesia',
  university: 'Universitas Al Azhar Indonesia',
  major: 'Bachelor of Communication Studies', majorEn: 'Communication Studies',
  availability: 'Open for internships & freelance in 2026',
  email: 'deviaazzazafira@gmail.com',
  phone: '+62 858-1190-2304', // from CV, not shown on the site yet
  gpa: '3.79 / 4.00',
  socials: [
    { label: 'Instagram', handle: '@defiazfr', url: 'https://www.instagram.com/defiazfr/', icon: 'camera' },
    { label: 'LinkedIn', handle: 'in/defia-azza-zafira', url: 'https://www.linkedin.com/in/defia-azza-zafira-98a294331/', icon: 'briefcase' },
    { label: 'Email', handle: 'deviaazzazafira@gmail.com', url: 'mailto:deviaazzazafira@gmail.com', icon: 'mail' }
  ],
  intro:
    'I study how messages travel, and then I make them travel further. Social content, visual identities, photographs and the words that hold them together.',
  bio: [
    'I am a Communication Studies student at Universitas Al Azhar Indonesia (GPA 3.79 / 4.00) with a big interest in social media and digital communication.',
    'I turn information into content that is engaging, informative and persuasive, through copywriting tuned to the character of each target audience. I also bring good communication, teamwork and time management to every project.'
  ],
  philosophy:
    'Good communication is not louder. It is clearer, kinder, and a little bit unexpected.',
  interests: ['Social media culture', 'Editorial design', 'Portrait photography', 'Short-form video', 'Brand storytelling', 'Copywriting'],
  education: [
    { years: 'Since Sep 2024', title: 'Bachelor of Communication Studies', place: 'Universitas Al Azhar Indonesia', note: 'GPA 3.79 / 4.00' }
  ],
  languages: ['Indonesian (fluent)', 'English (basic)'],
  tools: ['Microsoft Office (Word, Excel, PowerPoint)', 'Google Workspace (Docs, Sheets, Slides, Drive)', 'CapCut', 'Canva'],
  softSkills: ['Communication', 'Teamwork', 'Problem solving', 'Adaptability', 'Time management'],
  portrait: '/images/profile/portrait-1.jpg',
  portraitAlt: '/images/profile/portrait-2.jpg',
  heroCollage: ['/images/hero/collage-1.jpg', '/images/hero/collage-2.jpg', '/images/hero/collage-3.jpg']
};

/** Skill “level” is 1–5 and is shown as a row of stars, not a progress bar. */
const expertise = [
  { name: 'Content Creation', level: 5, note: 'Reels, carousels, stories', image: '/images/works/photomatics-1.jpg' },
  { name: 'Social Media Management', level: 5, note: 'Planning, calendars, community', image: '/images/works/photomatics-2.jpg' },
  { name: 'Graphic Design', level: 4, note: 'Posters, campaign visuals, layout', image: '/images/works/cerebral-palsy-1.webp' },
  { name: 'Photography', level: 4, note: 'DSLR · studio, product, fashion, food', image: '/images/works/kebaya-1.webp' },
  { name: 'Copywriting', level: 5, note: 'Persuasive copy for Instagram, TikTok & web', image: '/images/works/copy-1.webp' },
  { name: 'Web Design & UX', level: 4, note: 'Sitemaps, wireframes, prototypes', image: '/images/works/komunikasi-web-1.webp' },
  { name: 'Digital Communication', level: 5, note: 'Strategy for the feed era', image: '/images/works/chamber-run-1.jpg' }
];

/**
 * Projects. `category` must match one of `categories` (by key).
 * `size` controls the editorial grid: 'tall' | 'wide' | 'square'.
 */
const categories = [
  { key: 'campaign', label: 'Campaign' },
  { key: 'design', label: 'Design' },
  { key: 'photography', label: 'Photography' },
  { key: 'video', label: 'Video' },
  { key: 'copy', label: 'Copywriting' }
];

const projects = [
  {
    slug: 'photomatics-campus-ambassador',
    title: 'Photomatics Campus Ambassador',
    short: 'Photomatics',
    category: 'campaign',
    discipline: 'Digital Campaign & Content Strategy',
    year: '2025',
    role: 'Campus Ambassador · Content Creator',
    tools: ['Canva', 'CapCut', 'Instagram'],
    size: 'tall',
    fit: 'full', // portrait group photos: show them whole
    description: 'A campus ambassador campaign that made a photobooth brand feel like part of student life, with boarding passes, cosplay polls and playful portraits.',
    image: '/images/works/photomatics-1.jpg',
    background:
      'Photomatics wanted to grow awareness among university students without sounding like an advert. As a campus ambassador, my job was to translate the brand into the language of my own feed.',
    concept:
      '“Your next trip starts in a photobooth.” The series borrowed travel-ticket graphics, interactive story stickers and on-trend formats so each post felt native to Instagram rather than promotional.',
    process: [
      { title: 'Listening', text: 'Collected what friends actually posted after a photobooth session. The hooks were nostalgia, outfits and inside jokes.' },
      { title: 'Formats', text: 'Planned a mix of story templates, a “What are we cosplaying as?” teaser and personal portrait posts.' },
      { title: 'Production', text: 'Designed the boarding-pass layouts, shot and edited the short clips, and wrote captions in a casual campus voice.' },
      { title: 'Community', text: 'Replied to every DM and question sticker to keep the conversation going between posts.' }
    ],
    results: [
      { value: '3', label: 'content formats launched' }, // PLACEHOLDER figures
      { value: '12+', label: 'stories & posts' },
      { value: '1', label: 'consistent campus voice' }
    ],
    gallery: ['/images/works/photomatics-2.jpg', '/images/works/photomatics-3.jpg', '/images/works/photomatics-4.jpg']
  },
  {
    slug: 'ilmu-komunikasi-uai-website',
    title: 'UAI Communication Studies Website',
    short: 'UAI Comms Web',
    category: 'design',
    discipline: 'Web Design',
    fit: 'full', // design pieces are shown whole, never cropped
    year: '2025',
    role: 'Visual Direction · UI Layout',
    tools: ['Figma', 'Canva'],
    size: 'wide',
    description: 'A welcoming, information-first web presence for the Communication Studies programme, built around campus photography and clear activity listings.',
    image: '/images/works/komunikasi-web-1.webp',
    background:
      'Prospective students and parents needed a quick, trustworthy first impression of the programme (its campus, activities and people) on a single, readable page.',
    concept:
      'Let the campus speak first. A full-bleed architectural hero, a warm greeting (“Welcome to the UAI Communication Studies website”) and an “Our Activities” grid that shows real student life.',
    process: [
      { title: 'Audit', text: 'Mapped what visitors look for first: programme overview, activities, and how to get in touch.' },
      { title: 'Identity', text: 'Defined a calm blue-white palette and type scale that matches the university while feeling youthful.' },
      { title: 'Layout', text: 'Designed the hero, navigation and activity cards in Figma, testing hierarchy on mobile first.' }
    ],
    results: [
      { value: '1', label: 'unified visual language' },
      { value: '4', label: 'core page sections' },
      { value: '100%', label: 'mobile-first layouts' }
    ],
    gallery: ['/images/works/komunikasi-web-2.webp', '/images/works/komunikasi-web-3.webp', '/images/works/komunikasi-web-4.webp']
  },
  {
    slug: 'kebaya-stories',
    title: 'Kebaya Stories',
    short: 'Kebaya',
    category: 'photography',
    discipline: 'Visual Storytelling',
    year: '2024',
    role: 'Photographer · Art Direction',
    tools: ['Sony α', 'Lightroom'],
    size: 'square',
    description: 'A portrait series on modern kebaya: soft gardens against saturated studio blues, with a red parasol as the recurring thread.',
    image: '/images/works/kebaya-1.webp',
    background:
      'Traditional dress is often photographed as something from the past. I wanted portraits that feel present-day: candid, colourful and a little playful.',
    concept:
      'Two worlds, one wardrobe. Half the series is outdoors with flowing scarves and natural light; the other half is a deep-blue studio set where a red parasol becomes the visual anchor.',
    process: [
      { title: 'Moodboard', text: 'Paired batik and kebaya palettes with complementary backdrops: sage greens and cobalt blue.' },
      { title: 'Direction', text: 'Guided the model through movement (turns, scarf throws, parasol spins) rather than static poses.' },
      { title: 'Grading', text: 'Graded for skin warmth and fabric detail, keeping colours rich but natural.' }
    ],
    results: [
      { value: '4', label: 'hero frames selected' },
      { value: '2', label: 'sets, garden & studio' },
      { value: '1', label: 'recurring prop' }
    ],
    gallery: ['/images/works/kebaya-2.webp', '/images/works/kebaya-5.jpg', '/images/works/kebaya-3.jpg', '/images/works/kebaya-4.jpg']
  },
  {
    slug: 'chamber-run-2025',
    title: 'Chamber Run 2025',
    short: 'Chamber Run',
    category: 'design',
    discipline: 'Poster',
    fit: 'full', // design pieces are shown whole, never cropped
    year: '2025',
    role: 'Graphic Designer',
    tools: ['Photoshop', 'Canva'],
    size: 'tall',
    description: 'Key visual for a 5K run in Senayan: a runner bursting out of deep jungle green with sharp red display type.',
    image: '/images/works/chamber-run-1.jpg',
    background:
      'The event needed a poster that would stand out on Instagram feeds already full of fun-run flyers, and that communicated date, place and price at a glance.',
    concept:
      '“Break the rule, run as long as you can.” Energy first: a mid-stride runner, high-contrast red headline, and the essentials stacked in a clean column.',
    process: [
      { title: 'Hierarchy', text: 'Ranked information: event name → date & venue → price → tagline.' },
      { title: 'Composition', text: 'Placed the runner on the third line so the headline could cut across the body for motion.' },
      { title: 'Adaptation', text: 'Resized the key visual for feed, story and printed A3 versions.' }
    ],
    results: [
      { value: '3', label: 'formats delivered' },
      { value: 'A3', label: 'print-ready poster' },
      { value: '1', label: 'key visual system' }
    ],
    gallery: ['/images/works/chamber-run-2.webp']
  },
  {
    slug: 'cegah-cerebral-palsy',
    title: 'Preventing Cerebral Palsy from Pregnancy',
    short: 'Cerebral Palsy',
    category: 'design',
    discipline: 'Brochure',
    fit: 'full', // design pieces are shown whole, never cropped
    year: '2024',
    role: 'Graphic Designer · Copywriter',
    tools: ['Canva', 'Illustrator'],
    size: 'square',
    description: 'A public-health brochure for parents: how to prevent cerebral palsy from pregnancy to toddlerhood, made readable at a glance.',
    image: '/images/works/cerebral-palsy-1.webp',
    background:
      'Health information for parents is often dense and clinical. The goal was a poster that a busy parent could understand in under a minute.',
    concept:
      'Calm, trustworthy, scannable. A soft mint palette, bold red headline for urgency, and the prevention steps grouped into clear icon-led clusters.',
    process: [
      { title: 'Research', text: 'Summarised prevention guidance into short, plain-language points.' },
      { title: 'Structure', text: 'Grouped points by stage: during pregnancy, at birth, and early childhood.' },
      { title: 'Design', text: 'Used icons and photography to reduce reading load while keeping a warm, human tone.' }
    ],
    results: [
      { value: '3', label: 'life stages covered' },
      { value: '<1 min', label: 'target read time' },
      { value: '1', label: 'printable A3 poster' }
    ],
    gallery: ['/images/works/cerebral-palsy-2.webp']
  },
  {
    slug: 'copywriting-snack-ads',
    title: 'Crunchy Peyek, Crispy Chimi',
    short: 'Snack Copy',
    category: 'copy',
    discipline: 'Copywriting & Social Ads',
    fit: 'full', // ads are shown whole, never cropped
    year: '2024',
    role: 'Copywriter · Layout',
    tools: ['Canva', 'Google Docs'],
    size: 'square',
    description: 'Ad copy for two snack brands, one proudly traditional and one playful and mood-driven, written to sound like the people who buy them.',
    image: '/images/works/copy-1.webp',
    background:
      'Two local snacks, two very different audiences. Each needed a voice that sounded native to its buyers rather than generic “tasty and crunchy” copy.',
    concept:
      '“Enjoy the crunch, get to know the culture” and “peyek first, stories after!” for Cemal Cemils peyek, a snack with heritage; “Snack happy, mood up” with a #toocrunchytostop hashtag for Lemonilo Chimi and a younger, snack-break crowd.',
    process: [
      { title: 'Audience', text: 'Defined a persona for each brand: family gatherings vs. study-break snacking.' },
      { title: 'Writing', text: 'Drafted headline sets, tested rhythm out loud, and kept every line short enough for a thumbnail.' },
      { title: 'Layout', text: 'Placed copy on product visuals so the headline and the pack are read together.' }
    ],
    results: [
      { value: '2', label: 'brand voices' },
      { value: '2', label: 'finished social ads' },
      { value: '1', label: 'branded hashtag' }
    ],
    gallery: ['/images/works/copy-2.webp']
  }
];

/** Timeline. `type` shows as a small label. */
const experience = [
  {
    year: '2025', period: 'Since Sep 2025', title: 'Web Design', org: 'Course · Communication Studies, UAI', type: 'Coursework',
    text: 'Planned the information architecture (sitemap) and a UX research plan, turned research data into wireframes, curated digital assets with attention to copyright, and produced and presented a final interactive website prototype.'
  },
  {
    year: '2025', period: 'Since Sep 2025', title: 'Advertising Photography', org: 'Course · Advertising Photography Techniques, UAI', type: 'Coursework',
    text: 'Shot with a DSLR using the basics of lighting, composition and shutter speed; did studio and commercial work (product, fashion, food and still life); and made photographs that support promotion, branding and communication research.'
  },
  {
    year: '2025', period: 'May 2025 · 1 month', title: 'Volunteer · National Education Day', org: 'Kitabisa · Education', type: 'Volunteer',
    text: 'Brought back Indonesia’s traditional games for National Education Day: stilt walking, tug of war and more, played together so the children keep these national games alive.',
    photos: [
      { src: '/images/experience/kitabisa-may-1.jpg', w: 853, h: 1280, alt: 'Playing a traditional game in a line with a girl at the Kitabisa education day' },
      { src: '/images/experience/kitabisa-may-2.jpg', w: 1280, h: 853, alt: 'Group selfie of volunteers and children at the Kitabisa education day' }
    ]
  },
  {
    year: '2025', period: 'Mar 2025 · 1 month', title: 'Volunteer · Ramadan with the Children', org: 'Kitabisa · Children', type: 'Volunteer',
    text: 'Made new memories with the children through diorama making, iftar together and lots of games. A reminder of how helping each other brings people closer without us even noticing.',
    photos: [
      { src: '/images/experience/kitabisa-mar-1.jpg', w: 853, h: 1280, alt: 'Standing with two boys holding their Story of Prophet Sulaiman diorama' },
      { src: '/images/experience/kitabisa-mar-2.jpg', w: 853, h: 1280, alt: 'Guiding children while they build a cardboard diorama' },
      { src: '/images/experience/kitabisa-mar-3.jpg', w: 853, h: 1280, alt: 'Four Kitabisa volunteers in navy vests smiling together' }
    ]
  },
  {
    year: '2024', period: 'Since Sep 2024', title: 'Copywriting', org: 'Course · Communication Studies, UAI', type: 'Coursework',
    text: 'Wrote engaging, persuasive copy matched to each target audience; made promotional content for Instagram, TikTok and websites; and shaped marketing messages around campaign goals while keeping communication ethics in mind.'
  }
];

/** Creative journal. `kind` is shown as a label. Bodies are short essays. */
const journal = [
  {
    slug: 'the-two-second-rule',
    kind: 'Essay',
    title: 'The two-second rule of the feed',
    date: 'Nov 2025',
    read: '4 min',
    image: '/images/journal/feed.jpg',
    excerpt: 'Why the first frame of a reel is really a headline, and what newspaper editors already knew about it.',
    body: [
      'Every reel is a front page. In the first two seconds the viewer decides whether to stay, the same way a reader once decided whether to buy a paper at the kiosk.',
      'Newspaper editors solved this a century ago: one clear promise, set big, above the fold. On a phone, “above the fold” is the first frame and the first line of on-screen text.',
      'So I write the hook before I shoot. If I cannot say what the viewer gets in eight words, the video is not ready yet.'
    ]
  },
  {
    slug: 'kebaya-in-cobalt',
    kind: 'Visual note',
    title: 'Kebaya in cobalt blue',
    date: 'Aug 2025',
    read: '3 min',
    image: '/images/journal/cobalt.jpg',
    excerpt: 'Notes from a portrait shoot: why a saturated backdrop made a traditional outfit feel new.',
    body: [
      'Batik is busy and beautiful. Put it in front of a busy background and both lose. A flat, saturated cobalt gave the pattern somewhere to rest.',
      'The red parasol was an accident from the props box. It became the series’ signature: the one colour the eye returns to in every frame.'
    ]
  },
  {
    slug: 'copy-that-sounds-like-people',
    kind: 'Insight',
    title: 'Copy that sounds like the people who buy it',
    date: 'May 2025',
    read: '5 min',
    image: '/images/journal/copy.jpg',
    excerpt: 'Two snack brands, two voices. A small case for listening before writing.',
    body: [
      'Before writing a single line, I read comments under competitors’ posts. That is where customers describe a product in their own words.',
      '“Kriuk” and “renyah” both translate as crunchy, but they live in different kitchens. Picking the right one is half the brief.'
    ]
  },
  {
    slug: 'a-poster-for-tired-parents',
    kind: 'Observation',
    title: 'Designing for tired parents',
    date: 'Feb 2025',
    read: '3 min',
    image: '/images/journal/poster.jpg',
    excerpt: 'Health communication is a design problem: the reader has one minute and one free hand.',
    body: [
      'Health posters often fail because they are written for the expert who made them. The parent reading it is holding a child and a phone.',
      'Fewer words, grouped by moment in life, each with an icon. Clarity is a form of care.'
    ]
  }
];

module.exports = { profile, expertise, categories, projects, experience, journal };
