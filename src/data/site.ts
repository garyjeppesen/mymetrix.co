// Everything the pages say about the company, in one place.
export const SITE = {
  name: "MyMetrix",
  legalName: "MyMetrix LLC",
  url: "https://mymetrix.co",
  email: "support@mymetrix.co",
  phone: "(813) 391-1440",
  phoneE164: "+18133911440",
  city: "Parrish",
  region: "FL",
  country: "US",
  areas: ["Tampa", "St. Petersburg", "Sarasota", "Bradenton", "Lakewood Ranch", "Tampa Bay"],
  founder: "Gary Jeppesen",
  linkedin: "https://www.linkedin.com/in/garyjeppesen/",
  personal: "https://garyjeppesen.com",
  // Formspark form for the contact page (https://submit-form.com/<id>).
  formAction: "https://submit-form.com/riIYnGnWU",
  description:
    "Fractional CFO and CTO leadership and custom app development for growing companies in Tampa Bay and beyond, from a team that also builds and runs its own apps.",
};

export type Service = {
  slug: string;
  name: string;
  short: string;
  title: string;
  description: string;
  lead: string;
  who: string[];
  what: { h: string; p: string }[];
  outcomes: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "fractional-cfo",
    name: "Fractional CFO",
    short: "Senior finance leadership without a full-time salary: budgets, cash, controls and reporting you can trust.",
    title: "Fractional CFO Services in Tampa Bay",
    description:
      "Fractional CFO services in Tampa Bay: budgets, cash and treasury, internal controls, payroll, audit readiness and board reporting from a former school-district CFO.",
    lead:
      "Finance leadership from someone who has run it at scale, including as CFO of one of Florida's largest school districts and as CFO/COO in private industry, brought in for the days a month you actually need it.",
    who: [
      "Growing companies that have outgrown a bookkeeper but don't need a full-time CFO yet",
      "Owners heading into a raise, a sale, a lender review or an audit",
      "Teams in a turnaround that need controls and a clear view of cash",
      "Organizations whose finance and technology problems are tangled together",
    ],
    what: [
      { h: "Budget and forecasting", p: "An operating budget people can manage to, a rolling cash forecast, and variance reporting that explains what changed and why." },
      { h: "Cash and treasury", p: "Visibility into cash, banking structure, payment timing and the runway decisions that follow from it." },
      { h: "Internal controls", p: "Approval paths, segregation of duties and close processes sized to your company, so numbers are right the first time." },
      { h: "Payroll and purchasing", p: "Cleaner payroll and procure-to-pay processes, with the policies and systems to keep them that way." },
      { h: "Audit and lender readiness", p: "Reconciliations, schedules and documentation in order before the auditor, lender or buyer asks." },
      { h: "Board and owner reporting", p: "A monthly package that shows the few numbers that matter, with the story behind them." },
    ],
    outcomes: [
      "A monthly close you trust",
      "A cash forecast you plan from",
      "Controls that hold up to an audit",
      "Reporting your board or lender can read",
    ],
  },
  {
    slug: "fractional-cto",
    name: "Fractional CTO",
    short: "Technology leadership for companies that need direction, architecture and delivery, not just more developers.",
    title: "Fractional CTO Services in Tampa Bay",
    description:
      "Fractional CTO services in Tampa Bay: technology strategy, architecture, build-or-buy decisions, delivery, CI/CD and AI, from a CTO who still ships software.",
    lead:
      "Technology leadership from a CTO who has led product and engineering teams building customer-facing and internal systems, including platforms with millions of end users, and who still writes and ships software every week.",
    who: [
      "Founders without a technical co-founder",
      "Companies with a development team or agency but no one setting technical direction",
      "Businesses choosing between building, buying or replacing a core system",
      "Teams that want to use AI in development and operations without the hype",
    ],
    what: [
      { h: "Technology strategy", p: "A plan that connects what you build to how the business makes money, with priorities a team can execute." },
      { h: "Architecture and stack", p: "Decisions on platforms, data and integrations that will still make sense in three years." },
      { h: "Build, buy or replace", p: "Honest evaluations of vendors, agencies and in-house options, including cost to run, not just cost to build." },
      { h: "Delivery and DevOps", p: "Release practices, CI/CD, monitoring and on-call that turn shipping into a routine instead of an event." },
      { h: "AI in the workflow", p: "Practical use of AI in development, support and operations, with guardrails for data and cost." },
      { h: "Team and vendors", p: "Hiring help, team structure, and holding outside developers to clear standards." },
    ],
    outcomes: [
      "A technology roadmap tied to the business",
      "Predictable releases",
      "Systems you can see into when something breaks",
      "Fewer surprises from vendors",
    ],
  },
  {
    slug: "app-development",
    name: "App Development",
    short: "Mobile, web and internal apps built and run by the same people who build and run our own apps.",
    title: "Custom App Development for Businesses",
    description:
      "Custom iPhone, Android and web apps and internal tools for businesses, with payments, monitoring and App Store and Google Play releases handled end to end.",
    lead:
      "We have built more than 30 apps, and we design, build, launch and operate them for companies: customer-facing mobile apps, web apps and the internal tools that run your operations. We do the same for our own portfolio of apps, so the release, payments and monitoring work is routine for us.",
    who: [
      "Companies that need a customer-facing iPhone, Android or web app",
      "Operations teams living in spreadsheets that need a real internal tool",
      "Businesses with an existing app that needs rescuing, modernizing or operating",
    ],
    what: [
      { h: "Mobile apps", p: "iPhone, iPad and Android apps, from first design through App Store and Google Play review and release." },
      { h: "Web apps", p: "Web apps and customer portals that share data and accounts with your mobile apps." },
      { h: "Internal tools", p: "Dashboards, workflows and back-office tools that replace manual processes and spreadsheets." },
      { h: "Payments and subscriptions", p: "In-app purchases, subscriptions and web checkout, drawing on more than ten years in payments." },
      { h: "Backends and integrations", p: "Cloud backends, authentication and integrations with the systems you already use." },
      { h: "Launch and operations", p: "Store listings, releases, crash and error monitoring, and someone watching it after launch." },
    ],
    outcomes: [
      "An app in the stores, not a prototype",
      "Payments that work on day one",
      "Monitoring from the first release",
      "One team from idea to operations",
    ],
  },
  {
    slug: "payments-consulting",
    name: "Payments & FinTech",
    short: "Payments expertise from 10+ years in FinTech: processing, gateways, underwriting and merchant onboarding.",
    title: "Payments and FinTech Consulting",
    description:
      "Payments and FinTech consulting from 10+ years in the industry: Fiserv and TSYS BIN setups, gateways, underwriting and onboarding for 40,000+ merchants.",
    lead:
      "More than ten years of payments and FinTech leadership: full BIN setups with Fiserv and TSYS, gateway work, and underwriting through onboarding and support on platforms used by more than 40,000 merchants.",
    who: [
      "FinTech and software companies adding payments to their product",
      "ISOs and payment facilitators building or fixing onboarding",
      "Businesses reviewing their processing costs and providers",
    ],
    what: [
      { h: "Processing and gateways", p: "Choosing and integrating processors and gateways, and the reporting that comes with them." },
      { h: "Underwriting and onboarding", p: "Merchant underwriting, risk policies and onboarding flows that are fast without being loose." },
      { h: "Payments in your product", p: "Embedding payments, subscriptions and payouts into apps and platforms." },
      { h: "Operations and support", p: "Chargebacks, reconciliation and support processes for payment operations." },
    ],
    outcomes: [
      "The right processor and pricing",
      "Faster, safer merchant onboarding",
      "Payments built into your product",
    ],
  },
];

export type AppInfo = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  about: string[];
  features: string[];
  category: string;
  platforms: string[];
  website?: string;
  privacy?: string;
  appStore?: string;
  googlePlay?: string;
  status: "available" | "coming-soon";
  seoTitle: string;
};

// Store links only where the listing was checked and is public (December 2026).
export const APPS: AppInfo[] = [
  {
    slug: "norummage",
    seoTitle: "NoRummage: Storage Box Labels and Inventory App",
    name: "NoRummage",
    tagline: "Label, scan and find what's in your storage boxes.",
    description: "NoRummage helps you find any box in the garage, attic or storage unit: print QR labels at home, add a photo of what's inside and search everything in seconds.",
    about: [
      "Print QR labels at home, stick them on your boxes and add a photo of what's inside. When you need something, search for it or scan a label instead of opening every box.",
      "Free to start on iPhone, Android, iPad and the web.",
    ],
    features: ["Printable QR labels", "Photos of what's inside each box", "Search across every box", "iPhone, iPad, Android and web"],
    category: "Productivity",
    platforms: ["iOS", "Android", "Web"],
    website: "https://norummage.com",
    privacy: "https://norummage.com/privacy",
    appStore: "https://apps.apple.com/us/app/id6738139909",
    googlePlay: "https://play.google.com/store/apps/details?id=com.mymetrixllc.ustor",
    status: "available",
  },
  {
    slug: "petloo",
    seoTitle: "PetLoo: Shared Pet Care Log App",
    name: "PetLoo",
    tagline: "The shared pet care log for your whole household.",
    description: "PetLoo is one shared log for everyone who looks after your pets: meals, walks, potty breaks and meds in one tap, seen by the whole household.",
    about: [
      "Did anyone feed the dog? PetLoo answers that. Everyone who looks after your pets shares one log, so a meal, walk, potty break or dose of medicine logged by one person shows up for everyone.",
    ],
    features: ["One-tap logging for meals, walks, potty breaks and meds", "One shared log for the whole household", "Everyone sees what's been done"],
    category: "Lifestyle",
    platforms: ["Android", "iOS"],
    website: "https://petloo.dev",
    privacy: "https://petloo.dev/privacy",
    googlePlay: "https://play.google.com/store/apps/details?id=com.mymetrixllc.petloo",
    status: "available",
  },
  {
    slug: "bindertastic",
    seoTitle: "BinderTastic: Digital Binders with Tabs",
    name: "BinderTastic",
    tagline: "Binders with real tabs for iPad, iPhone, Mac and the web.",
    description: "BinderTastic keeps PDFs, scans and handwritten notes in binders with real tabs, with Apple Pencil writing, search across every page, tasks and sharing.",
    about: [
      "Keep PDFs, scans and handwritten notes in binders with tabs, the way paper binders work, without the paper.",
      "Write with Apple Pencil, search every page, keep tasks alongside your documents and share a binder with others. On iPad, iPhone, Mac and the web.",
    ],
    features: ["Binders with real tabs", "Apple Pencil handwriting", "Search every page", "Tasks and sharing", "iPad, iPhone, Mac and web"],
    category: "Productivity",
    platforms: ["iOS", "macOS", "Web"],
    website: "https://bindertastic.com",
    privacy: "https://bindertastic.com/privacy",
    status: "available",
  },
  {
    slug: "readysetgrad",
    seoTitle: "ReadySetGrad: High School Graduation Planner for Families",
    name: "ReadySetGrad",
    tagline: "One family record of a student's path to graduation.",
    description: "ReadySetGrad gives parents and teens one shared plan to high school graduation, grades 7–12, built from the papers the school already sends. Starts with Florida.",
    about: [
      "ReadySetGrad gives a family one shared record of a student's path to high school graduation, so a parent and their teen work from the same plan instead of a pile of school portal screenshots. It covers grades 7–12 and starts with Florida's graduation requirements.",
      "Bring in the papers the school already sends, like the calendar, class schedule and report card, and the app turns them into a living plan. You check every row before it's saved.",
      "It's free to use by hand. ReadySetGrad Pro adds AI that reads those documents and answers questions, saving a family an evening of retyping. It isn't a school portal or a counselor: it keeps the family organized and on track from middle school to graduation day.",
    ],
    features: [
      "Home: how the student is doing and what's next",
      "Schedule: real class times, holidays and exam days",
      "Plan: courses, GPA and progress toward graduation, then applications and scholarships",
      "Activities: sports and clubs alongside the academics",
      "Pro: AI that reads school documents and answers questions",
    ],
    category: "Education",
    platforms: ["iOS"],
    website: "https://readysetgrad.net",
    privacy: "https://readysetgrad.net/privacy",
    status: "available",
  },
  {
    slug: "notaryrun",
    seoTitle: "NotaryRun: Mobile Notary Business App",
    name: "NotaryRun",
    tagline: "Run your mobile notary business.",
    description: "NotaryRun gives mobile notaries bookings, a calendar, clients, invoices and a white-label booking site in one app.",
    about: [
      "Everything a mobile notary needs to run the business: bookings, a calendar, client records and invoices, plus a white-label booking site clients can book from.",
    ],
    features: ["Bookings and calendar", "Client records", "Invoices", "White-label booking site"],
    category: "Business",
    platforms: [],
    website: "https://notary-run.com",
    privacy: "https://notary-run.com/privacy",
    status: "available",
  },
  {
    slug: "pesterpal",
    seoTitle: "PesterPal: Family Reminder App",
    name: "PesterPal",
    tagline: "The family app that keeps asking until it's done.",
    description: "PesterPal re-delivers each family request on a schedule until it is seen and done, and the sender can see how many times they were told.",
    about: [
      "Ask once and let PesterPal do the reminding. Each request is delivered again on a schedule until it is seen and done.",
      "The person who asked can see how many times it was sent, so \"nobody told me\" stops being an answer.",
    ],
    features: ["Requests that repeat until done", "Reminder schedules", "See how many times someone was told", "Made for families"],
    category: "Lifestyle",
    platforms: [],
    website: "https://pesterpal.com",
    privacy: "https://pesterpal.com/privacy",
    status: "available",
  },
  {
    slug: "emberbench",
    seoTitle: "EmberBench: Firebase and Firestore Admin",
    name: "EmberBench",
    tagline: "A Firebase and Firestore admin companion.",
    description: "EmberBench is a Firebase and Firestore admin companion for web, iOS and Android, built and operated by MyMetrix LLC.",
    about: [
      "An admin companion for teams that run on Firebase: browse and manage Firestore and your Firebase projects from the web, iPhone or Android.",
    ],
    features: ["Firestore administration", "Firebase project tools", "Web, iOS and Android"],
    category: "Developer Tools",
    platforms: ["Web", "iOS", "Android"],
    website: "https://emberbench.com",
    privacy: "https://emberbench.com/privacy",
    status: "available",
  },
  {
    slug: "pinparkspot",
    seoTitle: "PinParkSpot: Parking Spot and Meter Timer App",
    name: "PinParkSpot",
    tagline: "Remember where you parked, and when your time runs out.",
    description: "PinParkSpot pins your parked car in one tap, counts down your meter time with reminders and points you back to your car.",
    about: [
      "One tap pins the car. Add a time limit, the level or bay, a note or photos if you want.",
      "A meter-style countdown and reminders before your time runs out, then a compass arrow, distance and walking time back to the car, with hand-off to Apple Maps, Google Maps or Waze. Parking history stays on your device.",
    ],
    features: ["One-tap parking pin", "Meter countdown and reminders", "Compass and walking time back to the car", "History kept on your device"],
    category: "Navigation",
    platforms: ["iOS"],
    website: "https://pinparkspot.com",
    privacy: "https://pinparkspot.com/privacy",
    status: "available",
  },
  {
    slug: "clowndays",
    seoTitle: "ClownDays: Days-Since Counter with Friends",
    name: "ClownDays",
    tagline: "Days since your last screw-up, with friends.",
    description: "ClownDays is a \"days since my last screw-up\" counter you share with friends: log a mistake, rate it and watch your streak reset.",
    about: [
      "Log a mistake, rate it from one to five and watch your streak reset. Add friends to your Clown Circle and see how long they've gone without clowning.",
    ],
    features: ["Days-since counter", "Rate each mistake 1–5", "Clown Circle of friends"],
    category: "Entertainment",
    platforms: ["iOS"],
    status: "coming-soon",
  },
];
