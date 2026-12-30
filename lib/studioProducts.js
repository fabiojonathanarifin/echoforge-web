import { products } from "./products";

export const STUDIO_PRODUCTS = {
  Oaktally: {
    category: "Budgeting",
    title: "Shared bills. Personal budgets.",
    description: "Plan shared expenses and savings goals while keeping personal purchases private.",
    action: "View Oaktally",
    tone: "oaktally",
    media: {
      primary: {
        src: "https://media.oaktally.app/2026-10-24/screens/today-shared.webp",
        alt: "Oaktally's actual Today screen, showing a shared savings goal and spending categories",
        width: 720,
        height: 1565,
      },
      secondary: {
        src: "https://media.oaktally.app/2026-10-24/screens/reports.webp",
        alt: "Oaktally's actual Reports screen with monthly spending and income",
        width: 720,
        height: 1565,
      },
    },
  },
  Airlophone: {
    category: "International calls",
    title: "Call abroad from your browser.",
    description: "Reach landlines and mobile phones. Pay as you go, with the rate shown before you call.",
    action: "View Airlophone",
    tone: "airlophone",
    media: {
      primary: {
        src: "https://airlophone.com/demo/call-poster.jpg",
        video: "https://airlophone.com/demo/call.mp4",
        alt: "Airlophone's actual browser interface placing a call and showing its running cost",
        width: 900,
        height: 530,
        isWeb: true,
      },
    },
  },
  ReadersGuild: {
    category: "Social reading",
    title: "Read with your friends.",
    description: "Track your reading, organize your library, and share what you're reading with friends.",
    action: "View ReadersGuild",
    tone: "readers",
    media: {
      primary: {
        src: "https://cdn.readers-guild.com/press/feed.png",
        alt: "ReadersGuild's actual feed, showing reading sessions from other readers",
        width: 1170,
        height: 2532,
      },
      secondary: {
        src: "https://cdn.readers-guild.com/press/library.png",
        alt: "ReadersGuild's actual library of currently reading and finished books",
        width: 1170,
        height: 2532,
      },
    },
  },
  Protos: {
    category: "Bible study",
    title: "Put Scripture in context.",
    description: "Read the Bible with commentary, historical context, and original-language definitions alongside each verse.",
    action: "View Protos",
    tone: "protos",
    media: {
      primary: {
        src: "https://assets.protos-app.com/web/video/study-mode-loop-poster.jpg",
        video: "https://assets.protos-app.com/web/video/study-mode-loop.mp4",
        alt: "A recording of Protos opening passage context and study notes alongside Scripture",
        width: 720,
        height: 1552,
      },
    },
  },
  Oarsworn: {
    category: "Coastal strategy game",
    title: "Build by day. Defend by night.",
    description: "Raise a coastal fort and rally your followers to hold the shore through nightly raids.",
    tone: "oarsworn",
    media: {
      primary: {
        src: "https://media.oarsworn.com/site/brackenstead-key-art-v2.webp?edition=2",
        alt: "A timber fort and landing on the Brackenstead coast at dusk",
        width: 1280,
        height: 720,
        isCover: true,
      },
    },
  },
  Lumen: {
    category: "Audit review software",
    title: "Review audit files against the evidence",
    description: "Compare workpapers with supporting documents, see where evidence is missing, and track changes between reviews.",
    tone: "lumen",
    media: {
      primary: {
        src: "https://media.oaktally.app/echoforge/2026-12-04/lumen-review.webp?v=1",
        alt: "Lumen's audit review screen with a sample cash ledger open beside the supporting files",
        width: 1008,
        height: 681,
        isWeb: true,
      },
    },
  },
  Almanack: {
    category: "Voice journal",
    title: "Ask your journal what you said",
    description: "Record a thought or conversation. Ask about it later and jump to the entry behind the answer.",
    tone: "almanack",
    media: {
      primary: {
        src: "/almanack/web-ask.png",
        alt: "Almanack answering a question about pricing and citing the original journal entry",
        width: 1440,
        height: 900,
        isWeb: true,
      },
    },
  },
  Township: {
    category: "Workspace for AI agents",
    title: "A shared workspace for your agents",
    description: "Township gives your agents one place to pick up tasks, share files, and hand off work. They ask you before they publish, spend, or delete.",
    tone: "township",
    media: {
      title: "Township",
      primary: {
        src: "https://app.usetownship.com/township/hero/dusk-1600.webp",
        alt: "Township's official illustration of a town at dusk",
        width: 1600,
        height: 940,
      },
      alternate: {
        src: "https://app.usetownship.com/township/hero/day-1600.webp",
        alt: "",
        width: 1600,
        height: 940,
      },
    },
  },
};

export const STUDIO_SUMMARIES = {
  Brainecho: "Turn voice notes into structured notes.",
  TinyOrange: "A to-do list that syncs across devices.",
  Magda: "Schedule tasks by voice.",
  Relic: "Keep notes on people, meetings, and follow-ups.",
  Sentinel: "Track aircraft and satellites on a 3D globe.",
  Vial: "Track peptide protocols and calculate doses.",
  DiggerInsights: "A newsletter about startups and technology.",
  Aksara: "Show your work in a portfolio built for your bio link.",
  BLOCKBOARD: "Play a block puzzle to move your product up the daily leaderboard.",
  Kume: "Build a travel itinerary around your preferences.",
};

export const isFeaturedProduct = (product) => Object.hasOwn(STUDIO_PRODUCTS, product.name);

export const HOME_FEATURED_PRODUCTS = [
  ...products.filter(product => product.name === "Township"),
  ...products.filter(product => product.name !== "Township" && isFeaturedProduct(product)),
];

export const getProductSummary = (product) =>
  STUDIO_PRODUCTS[product.name]?.description || STUDIO_SUMMARIES[product.name] || product.tagline;
