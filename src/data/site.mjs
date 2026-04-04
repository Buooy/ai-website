export const site = {
  name: "Buooy",
  domain: "https://buooy.com",
  email: "aaron.lee@buooy.com",
  year: 2026,
  socialImage: "/assets/images/brand/name-square.png",
  tagline: "Applied AI execution for leadership teams that need operating leverage, not theatre.",
  navigation: [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/capabilities/" },
    { label: "Approach", href: "/approach/" },
    { label: "Company", href: "/company/" },
  ],
  footerLinks: [
    { label: "Capabilities", href: "/capabilities/" },
    { label: "Approach", href: "/approach/" },
    { label: "Company", href: "/company/" },
    { label: "Contact", href: "/contact/" },
  ],
};

export const homePage = {
  title: "Buooy | Applied AI Studio",
  description:
    "Buooy partners with senior leaders to design AI products, deploy agentic systems, and build the operating capability required for durable AI transformation.",
  hero: {
    eyebrow: "Applied AI Studio",
    title: "AI execution for operators who need outcomes, not theatre.",
    intro:
      "Buooy works with senior leadership teams that need to convert AI ambition into working systems, disciplined operating models, and leadership-level capability. We do not stop at decks. We scope, build, and embed what matters.",
    primaryCta: { label: "Start a Conversation", href: "/contact/" },
    secondaryCta: { label: "Explore Capabilities", href: "/capabilities/" },
    deckTitle: "Where we step in",
    deckItems: [
      {
        label: "Mandate",
        text: "Translate board-level urgency into a credible execution path.",
      },
      {
        label: "Delivery",
        text: "Design and ship AI products, agentic workflows, and governance foundations in parallel.",
      },
      {
        label: "Capability",
        text: "Equip leadership and operating teams to own the system after launch.",
      },
    ],
    clientTags: ["Executive teams", "Business unit leaders", "CTO and product orgs", "Transformation sponsors"],
  },
  vantagePoints: [
    {
      title: "Agentic AI implementation",
      text: "Autonomous systems for document-heavy workflows, operating decisions, service orchestration, and internal copilots with real accountability.",
    },
    {
      title: "Enterprise AI transformation",
      text: "Roadmaps, operating model redesign, use-case sequencing, and delivery programs that connect strategy to shipped capability.",
    },
    {
      title: "Executive AI enablement",
      text: "Leadership immersion, decision frameworks, and practical governance patterns for teams steering adoption at enterprise scale.",
    },
  ],
  executionLanes: [
    {
      title: "Diagnose",
      text: "We clarify where AI can move a commercial, operational, or risk outcome and where it will create drag.",
    },
    {
      title: "Design",
      text: "We define the target workflow, product surface, governance guardrails, and metrics before engineering starts.",
    },
    {
      title: "Deliver",
      text: "We ship production-ready systems with the right human handoffs, data flows, and change-management support.",
    },
    {
      title: "Embed",
      text: "We transfer capability into your organisation so the operating model gets stronger after the first release.",
    },
  ],
  outcomes: [
    {
      title: "Leadership-grade clarity",
      text: "A practical view of where to invest, how to sequence the work, and which operating constraints matter.",
    },
    {
      title: "Shipped AI systems",
      text: "Working products and workflow automations, not innovation theatre and stranded prototypes.",
    },
    {
      title: "Capability that stays",
      text: "Decision patterns, documentation, and team fluency that let your organisation compound what we build together.",
    },
  ],
  closing:
    "The organisations that move with discipline will shape what AI becomes inside their market. Buooy helps leadership teams make that move without outsourcing judgement.",
};

export const capabilitiesPage = {
  title: "Capabilities | Buooy",
  description:
    "Explore Buooy's delivery capabilities across agentic AI implementation, enterprise transformation, executive enablement, and applied AI product strategy.",
  hero: {
    eyebrow: "Capabilities",
    title: "A delivery model built across the full AI value chain.",
    intro:
      "Most firms separate strategy, engineering, and adoption into different workstreams. We treat them as one system. That is how AI efforts survive contact with the organisation.",
  },
  tracks: [
    {
      title: "Agentic AI implementation",
      summary:
        "We design and deploy AI agents that handle bounded responsibility inside real workflows, with clear escalation paths and measurable operating value.",
      bullets: [
        "Workflow decomposition and task orchestration",
        "Knowledge retrieval, decision support, and tool use",
        "Human-in-the-loop checkpoints and exception handling",
        "Operational instrumentation, feedback loops, and guardrails",
      ],
    },
    {
      title: "Enterprise AI transformation",
      summary:
        "We connect leadership intent to execution sequencing so AI adoption can move through the business without fragmenting into isolated pilots.",
      bullets: [
        "Use-case prioritisation and portfolio design",
        "Operating model and process redesign",
        "AI product scoping and delivery governance",
        "Cross-functional rollout planning and change management",
      ],
    },
    {
      title: "Executive AI enablement",
      summary:
        "We raise the judgement of the people steering the work so leadership can commission, evaluate, and scale AI with confidence.",
      bullets: [
        "Leadership workshops and AI immersion sessions",
        "Decision frameworks for investment and oversight",
        "Responsible adoption, governance, and risk fluency",
        "Capability transfer for sponsors and operators",
      ],
    },
  ],
  disciplines: [
    "Large language models",
    "Agent orchestration",
    "Retrieval-augmented generation",
    "Intelligent process automation",
    "Knowledge management systems",
    "Decision intelligence",
    "Computer vision",
    "Predictive and prescriptive analytics",
    "Responsible AI controls",
  ],
  serviceLayers: [
    "AI transformation strategy",
    "AI product development",
    "Workflow redesign",
    "AI readiness assessment",
    "Operating model design",
    "Governance architecture",
    "Executive education",
    "Technical diligence",
    "Capability transfer",
  ],
  deliverables: [
    {
      title: "Discovery outputs",
      text: "Opportunity maps, workflow diagnostics, target-state definitions, and business cases for the right starting point.",
    },
    {
      title: "Build outputs",
      text: "Production-ready applications, internal tools, agentic workflows, and the operating controls that make them usable.",
    },
    {
      title: "Adoption outputs",
      text: "Playbooks, governance patterns, role clarity, and leadership alignment that allow the work to continue after launch.",
    },
  ],
};

export const approachPage = {
  title: "Approach | Buooy",
  description:
    "See how Buooy moves from diagnosis to deployment with a structured AI delivery approach designed for executive visibility and operational durability.",
  hero: {
    eyebrow: "Approach",
    title: "Structure first. Velocity second. Adoption all the way through.",
    intro:
      "AI delivery fails when organisations rush into building before the workflow, governance, and ownership model are clear. Our approach creates speed by removing ambiguity before it compounds.",
  },
  phases: [
    {
      step: "01",
      title: "Discover the operating truth",
      text: "We review strategic priorities, workflow friction, data reality, and leadership appetite so we know where AI will actually move the needle.",
    },
    {
      step: "02",
      title: "Architect the intervention",
      text: "We define the operating model, product scope, governance boundaries, and success measures that will guide delivery.",
    },
    {
      step: "03",
      title: "Build the system",
      text: "We deliver the product, workflow, or agentic layer with instrumentation, handoffs, and change support in place from the start.",
    },
    {
      step: "04",
      title: "Embed and evolve",
      text: "We tune live workflows, transfer knowledge, and help your teams turn the first release into a repeatable capability.",
    },
  ],
  engagementModels: [
    {
      title: "Advisory sprint",
      text: "A focused mandate to clarify use cases, shape the roadmap, and align sponsors around the right execution path.",
    },
    {
      title: "Build programme",
      text: "A working engagement that spans product design, implementation, pilot delivery, and adoption support.",
    },
    {
      title: "Leadership enablement track",
      text: "An executive-focused programme that builds shared judgement across sponsors, operators, and governance stakeholders.",
    },
  ],
  principles: [
    "We design for decision-making, not just automation.",
    "Governance is built in at the workflow level, not added after deployment.",
    "Every recommendation has to survive operational reality and stakeholder ownership.",
    "Capability transfer is part of delivery, not a postscript.",
  ],
  faqs: [
    {
      question: "When should an organisation bring Buooy in?",
      answer:
        "Usually when AI has moved from curiosity to mandate, but the path from strategic intent to operating execution is still unclear.",
    },
    {
      question: "Do you only work on greenfield builds?",
      answer:
        "No. We often step into partially formed AI initiatives that need tighter scope, stronger governance, and a better delivery sequence.",
    },
    {
      question: "Do you replace internal teams?",
      answer:
        "No. We work alongside leadership, product, technology, and operating teams. The goal is to increase internal capability while accelerating the work.",
    },
    {
      question: "What makes an engagement successful?",
      answer:
        "Clear sponsorship, a specific operating problem, and a willingness to redesign workflows instead of forcing AI into unchanged systems.",
    },
  ],
};

export const companyPage = {
  title: "Company | Buooy",
  description:
    "Learn how Buooy works, what it values in delivery, and why leadership teams choose it when AI needs to become part of the operating model.",
  hero: {
    eyebrow: "Company",
    title: "A steady operating partner in a noisy AI market.",
    intro:
      "The Buooy name comes from the idea of a fixed reference point in turbulent conditions. That is the role we aim to play: precise, calm, and useful when the market is full of urgency and weak signal.",
  },
  differentiators: [
    {
      title: "Outcomes over outputs",
      text: "We define the operating or commercial result first, then design the AI intervention around it. Deliverables are only useful if they move the system.",
    },
    {
      title: "Delivery, not performance",
      text: "You should expect working systems, clear decisions, and honest constraints. Not inflated roadmaps or a choreography of jargon.",
    },
    {
      title: "AI-native thinking",
      text: "We do not retrofit intelligence into broken processes without questioning the process itself. Durable value comes from redesign, not decoration.",
    },
  ],
  commitments: [
    {
      title: "Precision in scope",
      text: "We narrow the problem until the intervention is credible and worth doing.",
    },
    {
      title: "Executive readability",
      text: "Leadership should be able to understand the decisions, risks, and value path without technical theatre.",
    },
    {
      title: "Operational realism",
      text: "The work has to fit the organisation that will run it, not a fictional greenfield environment.",
    },
    {
      title: "Capability transfer",
      text: "We build the organisation's judgement, documentation, and ownership model as part of delivery.",
    },
  ],
};

export const contactPage = {
  title: "Contact | Buooy",
  description:
    "Start a conversation with Buooy about AI transformation, product delivery, executive enablement, or agentic workflow implementation.",
  hero: {
    eyebrow: "Contact",
    title: "Start with the mandate, not the buzzwords.",
    intro:
      "If you are dealing with AI pressure from the board, an urgent product opportunity, or fragmented internal experimentation, send the outline. We can quickly determine whether there is a serious fit.",
  },
  pathways: [
    {
      title: "Transformation mandate",
      text: "For organisations shaping the overall AI roadmap, sequencing use cases, and clarifying where to invest first.",
    },
    {
      title: "Build opportunity",
      text: "For teams ready to scope and ship a specific AI product, workflow, or agentic operating layer.",
    },
    {
      title: "Leadership capability",
      text: "For executive teams that need stronger shared judgement before they scale investment or governance.",
    },
  ],
  checklist: [
    "The operating problem you are trying to solve",
    "Who owns the mandate internally",
    "Any relevant timeline or commercial pressure",
    "What has already been tried, built, or piloted",
  ],
};
