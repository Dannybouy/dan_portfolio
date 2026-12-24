export const email = "danielokpara29@gmail.com";
export const github = "https://github.com/Dannybouy";
export const linkedin = "https://www.linkedin.com/in/daniel-okpara/";

export const roles = [
  {
    company: "SEND Freight (YC W20)",
    role: "Software Engineer",
    dates: "Jun 2026 – Present",
    text: "I build customer-facing interfaces and REST APIs, and I’m improving the harness for our AI product.",
  },
  {
    company: "Moniepoint Group",
    role: "Software Engineering Trainee",
    dates: "Feb – May 2025",
    text: "During DreamDevs, I proposed a credit scoring service for our final project and led a team of four interns building it. We used transaction history from a simulated bank to assess eligibility for a small loan. I also worked on statement generation and deployment to Google Kubernetes Engine.",
  },
  {
    company: "The Programmer’s University",
    role: "React Developer",
    dates: "Aug 2024 – Jan 2025",
    text: "I built dashboards and scheduling tools for instructors and students. I connected four social platforms with OAuth and used Firestore to keep updates in sync. Splitting bundles and caching frequently used data cut load times by about 30%.",
  },
  {
    company: "NATGAB Consultancy",
    role: "Frontend Developer",
    dates: "Mar – Oct 2023",
    text: "I moved page rendering to the server with Next.js, cutting load times by three seconds. I also rebuilt the sign-in and password recovery flows so users could get back into their accounts without help.",
  },
  {
    company: "Raoatech IT-Electromech",
    role: "Frontend Developer",
    dates: "Feb – Aug 2023",
    text: "I built a React voting interface that let people vote across several categories in one session. I also worked on account recovery and tools for managing shared resources.",
  },
  {
    company: "JavaPlus Innovation",
    role: "Frontend Developer Intern",
    dates: "May – Oct 2022",
    text: "In my first frontend role, I worked alongside senior developers to turn designs into responsive components and tested layouts across screen sizes.",
  },
];

export const projects = [
  {
    slug: "skimless",
    name: "Skimless",
    category: "AI study tool",
    year: "2024",
    role: "Creator & developer",
    stack: "Next.js, React-PDF, LangChain, Pinecone, OpenAI",
    intro:
      "A PDF reader that lets students ask questions about a document while they read it.",
    cover: "/images/skimless/skimless-img2.png",
    image: "/images/skimless/skimless-img4.png",
    caption: "The reader keeps the original document beside the conversation.",
    link: {
      href: "https://www.youtube.com/watch?v=CVOk59blzjk",
      label: "Watch the demo",
    },
    repo: null,
    sections: [
      [
        "It started with my lecture notes",
        "At the University of Lagos, I’d often remember the idea I needed but forget the words my lecturer used. Searching a PDF for an exact phrase rarely helped. For my final-year Computer Engineering project, I built a reader that lets you ask the question in your own words.",
      ],
      [
        "Keeping the answer close to the page",
        "I split each upload into smaller passages with LangChain and stored their embeddings in Pinecone. When a student asks a question, the app retrieves relevant passages from that document and sends them to the model. The answer streams into a panel next to the PDF so the student can check it against the source.",
      ],
      [
        "What I learned",
        "More than 50 students have used Skimless. The hardest part was deciding what the model should do when the document didn’t contain the answer. I tested questions outside the material as well as questions I knew it could answer, then refined the instructions to keep responses tied to the text.",
      ],
    ],
  },
  {
    slug: "hok",
    name: "Home of Korean Beauty",
    category: "E-commerce",
    year: "2025",
    role: "Frontend engineer",
    stack:
      "Next.js, TypeScript, Shopify Storefront API, GraphQL, TanStack Query",
    intro:
      "A custom Shopify storefront for people shopping for Korean skincare in Nigeria.",
    cover: "/showcase/hok-wide.webp",
    image: "/images/hok/hok-img-2.png",
    caption:
      "The catalogue lets shoppers filter products without leaving the collection.",
    link: {
      href: "https://www.homeofkoreanbeauty.com/",
      label: "Visit the store",
    },
    repo: github + "/hokecommerce",
    sections: [
      [
        "From browsing to buying",
        "A shopper might compare several products before choosing one. I wanted them to be able to move between collections, check prices and return to a product without waiting for the same catalogue to load again.",
      ],
      [
        "Deciding what to cache",
        "I built the storefront in Next.js and used Shopify’s GraphQL API for the catalogue, variants and cart. TanStack Query let me reuse collection data on repeat visits. I kept cart updates tied to Shopify’s response so the checkout reflected the items the shopper actually selected.",
      ],
      [
        "A live store",
        "The storefront has supported more than 1,000 sales. One of the most useful engineering decisions was to keep the browsing experience custom while handing checkout back to Shopify. That gave us room to refine discovery without rebuilding the payment flow.",
      ],
    ],
  },
  {
    slug: "agentpay",
    name: "AgentPay",
    category: "Payment prototype",
    year: "2026",
    role: "Backend Engineer",
    stack: "Golang, Nomba, Paystack, Bachs, Checkout APIs, Signed Webhooks",
    intro:
      "An experiment testing whether an AI agent can generate checkout links and reliably confirm orders on its own.",
    cover: null,
    image: null,
    caption: "",
    link: null,
    repo: null,
    sections: [
      [
        "Confirming payment before accepting an order",
        "One common friction point for merchants in Nigeria is order confirmation: after a customer pays, someone still has to wait and verify that the money has actually entered the account before accepting the order. I wanted to test whether an AI agent could generate a checkout link for an order and confirm payment on its own. I used a cake shop as a test scenario to ground the experiment, rather than building a product only for bakeries.",
      ],
      [
        "Three providers, sandboxes and real funds",
        "I built the backend in Go and integrated the checkout APIs and signed webhooks of three payment providers: Nomba’s sandbox, Paystack and Bachs. For each provider, the service passes in the order details, generates a checkout link and listens for webhook events across both successful and failed transactions. Not all testing stayed in sandboxes—with Bachs, I integrated the live API and ran an actual transaction with real funds to see how the flow behaved in practice.",
      ],
      [
        "Two checks before confirming an order",
        "Comparing each provider’s checkout UI and confirmation flow showed why a buyer’s click or a single signal isn’t enough to accept an order. For every transaction, the backend runs two checks—verifying the signed webhook payment event and checking the order’s payment status against the provider—so both agree before the agent confirms the order.",
      ],
    ],
  },
  {
    slug: "bank-of-anthos",
    name: "Bank of Anthos",
    category: "Cloud infrastructure",
    year: "2025",
    role: "DreamDevs team project",
    stack: "Java, Python, PostgreSQL, Docker, Kubernetes, Google Cloud",
    intro:
      "A credit scoring service and loan flow built on Google’s sample banking application.",
    cover: "/images/anthos/1.png",
    image: "/images/anthos/bank-of-anthos-architecture.png",
    caption: "How the services fit together in the team’s deployment.",
    link: null,
    repo: github + "/group-3-hackathon",
    sections: [
      [
        "Starting with a working bank",
        "For our final project at Moniepoint’s DreamDevs programme, four of us extended Bank of Anthos, an open-source banking simulation. I proposed using the transaction history already in the ledger to demonstrate how the bank could assess a loan request.",
      ],
      [
        "My part in the build",
        "I led our intern team on the credit scoring service. We used transaction frequency and account activity to calculate a score and show the factors behind it. The Quick Cash flow used that score to demonstrate a lending decision. We also added downloadable bank statements.",
      ],
      [
        "Beyond the interface",
        "We packaged the services with Docker and deployed them on Google Kubernetes Engine. Following a request from the interface through several services taught me where to look when a balance, statement or score didn’t match. We worked with simulated accounts throughout.",
      ],
    ],
  },
];

export type StoryBlock = {
  title?: string;
  paragraphs?: string[];
  media?: {
    path: string;
    label: string;
    kind: "image" | "video";
    portrait?: boolean;
  };
};
export type Site = {
  key: string;
  icon: string;
  name: string;
  slug: string;
  type: string;
  detail: string;
  url: string;
  repo?: string;
  year?: string;
  role?: string;
  stack?: string;
  screen: string;
  label: string;
  sections?: StoryBlock[];
};
export const sites: Site[] = [
  {
    key: "tyrannus",
    icon: "/showcase/tyrannus-mark.ico",
    slug: "school-of-tyrannus",
    name: "School of Tyrannus",
    url: "https://tyrannus-web.schooloftyrannus144k.workers.dev/",
    type: "Education",
    year: "2026",
    stack: "Next.js 16, TypeScript, Tailwind CSS, shadcn/ui, GSAP, Vimeo",
    detail:
      "An online school where students can explore Bible courses and enrol from their phones.",
    screen: "tyrannus-detail",
    label: "Course details",
    sections: [
      {
        title: "Choosing a course",
        paragraphs: [
          "The course page gives students a lesson-by-lesson outline so they can see what they’ll study before they sign up.",
        ],
      },
    ],
  },
  {
    key: "hok",
    icon: "/showcase/hok-mark.png",
    name: "Home of Korean Beauty",
    url: "https://www.homeofkoreanbeauty.com/",
    type: "E-commerce",
    detail:
      "A custom Shopify storefront for exploring Korean skincare by brand, product and skin concern.",
    screen: "hok-shop",
    label: "Shop skincare",
    slug: "hok",
  },
  {
    key: "mojito",
    icon: "/showcase/mojito-mark.png",
    slug: "mojito",
    name: "Mojito",
    url: "https://mojiito.netlify.app/",
    repo: github + "/mojito-landing",
    type: "Motion",
    year: "2026",
    stack: "Vite, React.js, Tailwind CSS, GSAP, JavaScript",
    detail: "An interactive cocktail menu website and recipe guide for Velvet Pour.",
    screen: "mojito-menu",
    label: "Drinks menu",
    sections: [
      {
        title: "Exploring the menu",
        paragraphs: [
          "As you scroll, the drink comes together on screen. You can then browse the menu and choose a recipe.",
        ],
      },
    ],
  },
  {
    key: "savi",
    icon: "/showcase/savi-mark.ico",
    slug: "savi-design-studio",
    name: "Savi Design Studio",
    url: "https://savidesignstudios.com/",
    repo: github + "/savidesignstudio",
    type: "Studio",
    year: "2026",
    stack: "React.js, Vite, TypeScript, Motion, React Router",
    detail:
      "A portfolio for Savi Design Studio, showcasing the studio’s work for clients.",
    screen: "savi-work",
    label: "Studio projects",
    sections: [
      {
        title: "Browsing the studio’s work",
        paragraphs: [
          "Visitors can move from a brand identity to a website in the same gallery, with each project shown through its own imagery.",
        ],
      },
    ],
  },
];

export const about = {
  portrait: "/images/7.webp",
  portraitAlt: "Daniel Okpara in the sunshine",
  bio: [
    "I’m Daniel Okpara, a software engineer in Lagos. Growing up, I wanted to know how one machine could do so many different things. That question took me to the University of Lagos to study Computer Engineering.",
    "I started out building interfaces in React. Now I’m just as curious about what happens after a click. Lately I’ve been writing HTTP servers in Go and following payments from checkout to confirmation.",
    "I’ve taught web development to over 200 students. When someone asks why a piece of code works, I often end up learning something too.",
  ],
  interestsTitle: "Outside engineering",
  experiencesTitle: "Experiences",
  interests: [
    "My favourite way to unwind is a long conversation with family or friends. I love meeting new people, especially when a casual chat turns into a deep dive on a topic neither of us expected.",
    "I’m working on communicating better, and a big part of that for me is learning to listen. I also make time to grow in my faith in God.",
  ],
  photos: [
    [7, "Daniel Okpara in the sunshine"],
    [1, "Sitting in a sunlit room"],
    [2, "Outside a wood-panelled building"],
    [8, "In my number 21 jersey"],
    [4, "Arms wide open under the sky"],
    [6, "Smiling outdoors with friends"],
    [3, "Wearing traditional attire with a friend"],
    [5, "Close-up portrait in sunglasses"],
  ] as const,
};
export const profile = {
  name: "Daniel Okpara",
  title: "Software Engineer - Full Stack Engineer",
  location: "Lagos, Nigeria",
  experience: "4+ years",
  description:
    "Full stack software engineer in Lagos, Nigeria. Explore my work in online learning, e-commerce, AI and payments.",
  x: "https://x.com/IamDannybouy20",
};
export const nav = {
  main: "Main",
  skip: "Skip to content",
  home: "Daniel Okpara home",
  about: "About me",
  works: "Works",
  experience: "Experience",
  top: "Back to top",
  github: "GitHub",
  linkedin: "LinkedIn",
  x: "X",
  email: "Email Daniel",
  copy: "Copy email",
  copied: "Copied!",
  copyFailed: "Select the email to copy it manually.",
};
export const footerCopy = {
  title: "Let’s build what’s next.",
  message:
    "If you’re building a product and need a software engineer, I’d love to hear from you.",
};
export type BadgeContent = {
  label: string;
  logo: string;
  href?: string;
  slug?: string;
};

export const badges = {
  send: {
    label: "SEND Freight (YC W20)",
    logo: "/logos/send.ico",
    href: "https://www.ycombinator.com/companies/send",
  },
  tyrannus: {
    label: "School of Tyrannus",
    logo: "/logos/tyrannus.webp",
    slug: "school-of-tyrannus",
  },
  moniepoint: {
    label: "Moniepoint",
    logo: "/logos/moniepoint.webp",
    slug: "bank-of-anthos",
  },
} satisfies Record<string, BadgeContent>;

export const homeCopy = {
  intro: [
    [
      `I’m a Software Engineer based in ${profile.location}, with ${profile.experience} of experience building functional, accessible, and enjoyable digital products across logistics, SaaS, EdTech, and fintech.`,
    ],
    [
      "I’m currently a Software Engineer at ",
      badges.send,
      ". I build customer-facing interfaces and REST APIs, and I’m improving the harness for our AI product.",
    ],
    [
      "I’m also leading the rebuild of ",
      badges.tyrannus,
      ", making it easier for students to explore courses and enrol from their phones. At ",
      badges.moniepoint,
      ", I led a team of four interns who built a credit scoring service for a simulated bank.",
    ],
    [
      "Outside work, I love long conversations with family and friends. I’m learning to ask better questions and listen more closely, especially when I meet someone new. My favourite conversations are the ones that change how I see something I thought I understood.",
    ],
  ] as const,
  about: "More about me",
  works: "See all works",
  notesTitle: "Product notes and case studies",
  notes: [
    "Some of my favourite projects start with a question. Can I find a passage in my lecture notes if I’ve forgotten the exact words? How does a shop know when a customer has really paid?",
    "Here’s how I worked through both.",
  ],
  featured: [projects[0], projects[2]],
};
export const bankOverlay = "/images/anthos/2.png";
export const receipt = {
  title: "Payment received",
  amount: "₦4,200.00",
  caption: "Test transaction",
};
export const gallery = {
  categories: ["All", "Websites", "Case studies"],
  search: "Search works",
  empty: "No matching work.",
  reset: "Show everything",
  preview: "Preview",
  open: "Open a project to explore",
  pause: "Pause gallery",
  play: "Play gallery",
  mobile: "Mobile walkthrough",
  desktop: "Desktop walkthrough",
  visit: "Visit site",
  source: "GitHub",
  tools: "Tools",
  close: "Close project",
  back: "Back to home",
  shortcut: "Press backspace or delete to go back",
  previous: "Previous project",
  next: "Next project",
  workType: "Web development",
};

// Reel projects and long-form case studies share a single permalink and reading order.
export type Study = (typeof projects)[number];
export type Work = {
  slug: string;
  name: string;
  category: string;
  intro: string;
  site?: Site;
  blocks: StoryBlock[];
  study?: Study;
  link: Study["link"];
  repo?: string | null;
};
function story(study?: Study, site?: Site) {
  const blocks: StoryBlock[] =
    study?.sections.map(([title, text]) => ({ title, paragraphs: [text] })) ??
    [];
  if (site) {
    blocks.push(...(site.sections ?? []));
    const detail: StoryBlock = {
      media: {
        path: "/showcase/" + site.screen + ".webp",
        kind: "image",
        label: site.label,
        portrait: true,
      },
    };
    if (blocks.length && !blocks[0].media)
      blocks[0] = { ...blocks[0], ...detail };
    else blocks.unshift(detail);
    blocks.splice(1, 0, {
      media: {
        path: "/showcase/" + site.key + "-wide.mp4",
        kind: "video",
        label: site.name + " · " + gallery.desktop,
      },
    });
  }
  if (study?.image) {
    blocks.splice(-1, 0, {
      media: { path: study.image, kind: "image", label: study.caption },
    });
  }
  return blocks;
}

export const works: Work[] = [
  ...sites.map((site) => {
    const study = projects.find((item) => item.slug === site.slug);
    return {
      slug: site.slug,
      name: site.name,
      category: site.type,
      intro: study?.intro ?? site.detail,
      site,
      study,
      blocks: story(study, site),
      link: study?.link ?? { href: site.url, label: gallery.visit },
      repo: study?.repo ?? site.repo ?? null,
    };
  }),
  ...projects
    .filter((project) => !sites.some((site) => site.slug === project.slug))
    .map((study) => ({ ...study, study, blocks: story(study) })),
];
