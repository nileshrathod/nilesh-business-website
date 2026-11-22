import heroVisual from '../assets/images/hero_teal_architecture_1794953687542.jpg';
import solutionsVisual from '../assets/images/solutions_digital_workplace_1794929569428.jpg';
import insightsVisual from '../assets/images/insights_teal_prisms_1794953687776.jpg';
import { getConfiguredFormspreeEndpoint } from './formspree';

export type ServiceIconKey =
  | 'sparkles'
  | 'layers'
  | 'shield'
  | 'cloud'
  | 'folder'
  | 'workflow'
  | 'code'
  | 'globe'
  | 'chart'
  | 'compass';

export type TechIconKey =
  | 'microsoft365'
  | 'sharepoint'
  | 'powerapps'
  | 'powerautomate'
  | 'azure'
  | 'entraid'
  | 'ai'
  | 'apis'
  | 'analytics';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  positioning: string;
  shortDescription: string;
  icon: ServiceIconKey;
  deliverables: string[];
  commonChallenges: string[];
  solutionApproach: string;
}

export interface SolutionItem {
  id: string;
  category: string;
  title: string;
  summary: string;
  challengesSolved: string[];
  architectureHighlights: string[];
  relatedServiceIds: string[];
}

export interface InsightArticle {
  id: string;
  slug: string;
  category: string;
  statusLabel: string;
  readTime: string;
  title: string;
  excerpt: string;
  keyTakeaways: string[];
  bodyParagraphs: string[];
}

const baseUrl = import.meta.env.BASE_URL;

export const siteConfig = {
  brand: {
    companyName: 'KRUSONE',
    shortName: 'KRUSONE',
    tagline: 'Where Enterprise Strategy Meets Intelligent Execution.',
    supportingMessage:
      'Production-grade AI implementation, enterprise software rollout, and managed support.',
    description:
      'KRUSONE designs, deploys, and supports production-grade AI systems and enterprise software, turning complex operational workflows into measurable, reliable growth.',
    location: 'Regina, Saskatchewan, Canada',
    serviceArea: 'Serving enterprise and growing organizations locally and internationally',
    prototypeNotice:
      'KRUSONE website content and draft legal templates are presented for informational purposes.',
    logoLightPath: `${baseUrl}assets/aistudio/Gemini_Generated_Image_suwidlsuwidlsuwi_1e1189de.png`,
    logoDarkPath: `${baseUrl}assets/aistudio/Gemini_Generated_Image_d40slod40slod40s_aad9c43b.png`,
    faviconPath: `${baseUrl}favicon.png`,
    accentColors: {
      navy: '#0F172A',
      charcoal: '#1F282F',
      emerald: '#10B981',
      cyan: '#06B6D4',
      lightBg: '#F8FAFC',
      darkBg: '#0B1117',
    },
  },

  assets: {
    heroVisual,
    solutionsVisual,
    insightsVisual,
  },

  contact: {
    contactName: 'Nilesh Rathod',
    phone: '+1 639-997-9925',
    phoneHref: 'tel:+16399979925',
    email: 'njrathod@gmail.com',
    isEmailConfigured: true,
    emailPlaceholderLabel: 'Configure contact email in src/config/siteConfig.ts',
    location: 'Regina, Saskatchewan, Canada',
    /**
     * Formspree submission endpoint injected via VITE_FORMSPREE_ENDPOINT,
     * falling back to the project's configured Formspree endpoint when unset.
     */
    formEndpoint: getConfiguredFormspreeEndpoint(import.meta.env.VITE_FORMSPREE_ENDPOINT),
  },

  navigation: {
    links: [
      { label: 'Home', path: '/' },
      { label: 'Services', path: '/services' },
      { label: 'Solutions', path: '/solutions' },
      { label: 'Insights', path: '/insights' },
      { label: 'Contact', path: '/contact' },
    ],
    primaryCta: {
      label: 'Discuss Your Project',
      path: '/contact',
    },
    legalLinks: [
      { label: 'Privacy Policy (Draft)', path: '/privacy-policy' },
      { label: 'Terms of Use (Draft)', path: '/terms-of-use' },
    ],
  },

  seo: {
    defaultTitle: 'KRUSONE | Enterprise AI, Software and Business Automation',
    titleTemplate: '%s | KRUSONE',
    defaultDescription:
      'KRUSONE helps businesses implement practical AI solutions, deploy enterprise software, automate workflows, and improve operational reliability through software development and technology consulting.',
  },

  hero: {
    headline: 'Where Enterprise Strategy Meets Intelligent Execution.',
    supportingCopy:
      'KRUSONE designs, deploys, and supports production-grade AI systems and enterprise software, turning complex operational workflows into measurable, reliable growth.',
    primaryCtaLabel: 'Explore Our Solutions',
    primaryCtaPath: '/solutions',
    secondaryCtaLabel: 'Discuss Your Project',
    secondaryCtaPath: '/contact',
  },

  about: {
    eyebrow: 'About KRUSONE',
    heading: 'The Convergence Point Between Business Objectives and Modern Software',
    elevatorPitch:
      'At KRUSONE, we act as the central convergence point between your business goals and modern software. From architecting practical AI implementations to rolling out mission-critical applications and providing ongoing, responsive support, we ensure your technology stack delivers consistent performance every single day.',
    supportingParagraph:
      'Organizations rarely fail from a lack of software tools—they stall when systems, data, and daily processes fail to align. KRUSONE bridges strategy and engineering so AI workflows, enterprise applications, and cloud platforms work cohesively under real operational pressure.',
    focusAreas: [
      {
        title: 'Business-Focused Technology Execution',
        detail:
          'Every technical architecture is anchored directly to operational priorities, governance requirements, and clear business outcomes.',
      },
      {
        title: 'Practical AI Adoption',
        detail:
          'Scoped AI agents, document intelligence, and decision-support workflows integrated inside real business systems.',
      },
      {
        title: 'Software Integration and Deployment',
        detail:
          'Structured application rollouts that connect identity, data pipelines, and line-of-business software cleanly.',
      },
      {
        title: 'Workflow Automation',
        detail:
          'Replacing repetitive handoffs, manual re-entry, and fragmented approvals with auditable, automated pipelines.',
      },
      {
        title: 'Operational Reliability',
        detail:
          'Disciplined architecture, clean observability, and security-conscious engineering built for dependable daily execution.',
      },
      {
        title: 'Ongoing Technical Support',
        detail:
          'Responsive maintenance, root-cause diagnostics, and steady continuous improvement after go-live.',
      },
    ],
  },

  services: [
    {
      id: 'ai-implementation',
      number: '01',
      title: 'AI Implementation',
      positioning: 'Practical artificial intelligence built for real-world business outcomes.',
      shortDescription:
        'Custom AI agents, workflow automation, and data integration built for real-world ROI rather than experimental hype.',
      icon: 'sparkles',
      deliverables: [
        'Custom AI applications and agents',
        'Business process automation',
        'AI-powered workflow optimization',
        'Enterprise data integration',
        'Intelligent document processing',
        'Integration of AI with existing business applications',
      ],
      commonChallenges: [
        'Teams spending excessive manual effort sorting, extracting, and reconciling data across documents and inboxes.',
        'Standalone AI proofs-of-concept disconnected from enterprise permissions, governance, and core systems.',
        'Difficulty distinguishing high-value operational AI use cases from unnecessary technical complexity.',
      ],
      solutionApproach:
        'KRUSONE designs scoped, production-minded AI implementations connected directly to your operational data and existing permissions—prioritizing verifiable accuracy, human review checkpoints, and practical return on effort.',
    },
    {
      id: 'enterprise-software-rollout',
      number: '02',
      title: 'Enterprise Software Rollout',
      positioning:
        'Structured software deployments designed for business continuity and adoption.',
      shortDescription:
        'Structured deployments engineered to minimize disruption, accelerate team adoption, and maintain clean governance.',
      icon: 'layers',
      deliverables: [
        'Enterprise software implementation',
        'Application deployment and configuration',
        'Business application integration',
        'Workflow and process modernization',
        'User adoption and technical documentation',
        'Identity, access, and governance integration',
      ],
      commonChallenges: [
        'Complex rollouts stalling because legacy workflows, permissions, and data migrations were not aligned upfront.',
        'Low team adoption caused by unclear documentation, abrupt cutovers, or disconnected user interfaces.',
        'Fragmented identity and access policies creating governance overhead across cloud and internal systems.',
      ],
      solutionApproach:
        'We plan phased deployments with clear validation milestones, role-based access integration, and practical team documentation—working deliberately toward smooth cutovers and strong business continuity.',
    },
    {
      id: 'managed-support',
      number: '03',
      title: 'Managed Support',
      positioning: 'Ongoing support focused on operational reliability.',
      shortDescription:
        'Proactive monitoring, rapid root-cause resolution, and dependable ongoing support to help keep business operations running smoothly.',
      icon: 'shield',
      deliverables: [
        'Application maintenance and support',
        'Technical troubleshooting',
        'Monitoring and incident response',
        'Root-cause analysis',
        'Performance optimization',
        'Ongoing software maintenance',
      ],
      commonChallenges: [
        'Recurring software issues patched symptomatically without identifying or fixing the underlying cause.',
        'Performance degradation and configuration drift accumulating silently after initial project handoff.',
        'Internal teams pulled away from core operations to troubleshoot integrations, workflows, and permissions.',
      ],
      solutionApproach:
        'KRUSONE pairs proactive monitoring with methodical root-cause diagnostics and disciplined maintenance cycles—helping keep critical workflows stable, responsive, and aligned with evolving operational needs.',
    },
  ] as ServiceItem[],

  approachSteps: [
    {
      step: '01',
      name: 'Discover',
      summary: 'Map operational realities and technical constraints.',
      detail:
        'Evaluate existing workflows, system dependencies, identity boundaries, and business objectives before proposing architecture.',
    },
    {
      step: '02',
      name: 'Design',
      summary: 'Architect clear, governance-ready solutions.',
      detail:
        'Define data flows, integration contracts, security controls, and phased rollout milestones with transparent scope.',
    },
    {
      step: '03',
      name: 'Implement',
      summary: 'Engineer production-grade AI and software.',
      detail:
        'Build custom applications, AI workflows, and cloud configurations iteratively with structured testing and validation.',
    },
    {
      step: '04',
      name: 'Integrate',
      summary: 'Connect seamlessly with your existing stack.',
      detail:
        'Link APIs, identity providers, cloud platforms, and operational databases so data moves reliably without manual re-entry.',
    },
    {
      step: '05',
      name: 'Support',
      summary: 'Maintain stability and resolve issues at the root.',
      detail:
        'Monitor live environments, investigate incidents thoroughly, and support teams with clear technical documentation.',
    },
    {
      step: '06',
      name: 'Improve',
      summary: 'Refine performance as business needs evolve.',
      detail:
        'Optimize throughput, expand successful automations, and adapt software capabilities steadily over time.',
    },
  ],

  businessOutcomes: [
    {
      number: '01',
      title: 'Operational Efficiency',
      description:
        'Reduce manual preparation, repetitive data handling, and administrative bottlenecks across high-frequency business processes.',
    },
    {
      number: '02',
      title: 'Streamlined Workflows',
      description:
        'Replace disconnected spreadsheets and ad-hoc email approvals with transparent, auditable end-to-end operational flows.',
    },
    {
      number: '03',
      title: 'Improved Integration',
      description:
        'Unify cloud platforms, enterprise applications, AI services, and reporting layers under consistent identity and data boundaries.',
    },
    {
      number: '04',
      title: 'Reliable Software',
      description:
        'Keep mission-critical applications maintainable, well-documented, and supported through structured monitoring and root-cause resolution.',
    },
  ],

  whyPrinciples: [
    {
      number: '01',
      title: 'Practical execution over hype',
      description:
        'We focus on scoped AI and software implementations that solve real operational friction rather than chasing short-lived experiments.',
    },
    {
      number: '02',
      title: 'Enterprise-aware architecture',
      description:
        'Identity hygiene, role-based access, clean governance, and security-conscious design are treated as core requirements from day one.',
    },
    {
      number: '03',
      title: 'Aligned with business objectives',
      description:
        'Technical decisions are evaluated against operational clarity, team adoption, and long-term maintainability.',
    },
    {
      number: '04',
      title: 'Integration with existing systems',
      description:
        'Rather than forcing unnecessary rip-and-replace overhauls, KRUSONE connects cleanly with your existing cloud, identity, and line-of-business tools.',
    },
    {
      number: '05',
      title: 'Structured rollout and adoption',
      description:
        'Phased deployment planning and straightforward technical documentation help teams transition smoothly into new systems.',
    },
    {
      number: '06',
      title: 'Dependable post-launch continuity',
      description:
        'From monitoring and troubleshooting to ongoing optimization, KRUSONE stays focused on long-term operational reliability.',
    },
  ],

  technologyEcosystem: [
    { id: 'ai', name: 'Enterprise AI & Agents', category: 'Applied Intelligence', icon: 'ai' as TechIconKey },
    { id: 'apis', name: 'APIs & Custom Web Engineering', category: 'Software Development', icon: 'apis' as TechIconKey },
    { id: 'azure', name: 'Microsoft Azure & Cloud', category: 'Cloud Infrastructure', icon: 'azure' as TechIconKey },
    { id: 'entraid', name: 'Microsoft Entra ID', category: 'Identity & Governance', icon: 'entraid' as TechIconKey },
    { id: 'microsoft365', name: 'Microsoft 365', category: 'Enterprise Workplace', icon: 'microsoft365' as TechIconKey },
    { id: 'sharepoint', name: 'SharePoint', category: 'Knowledge & Documents', icon: 'sharepoint' as TechIconKey },
    { id: 'powerapps', name: 'Power Apps', category: 'Business Applications', icon: 'powerapps' as TechIconKey },
    { id: 'powerautomate', name: 'Power Automate', category: 'Workflow Automation', icon: 'powerautomate' as TechIconKey },
    { id: 'analytics', name: 'Data Integration & Reporting', category: 'Operational Visibility', icon: 'analytics' as TechIconKey },
  ],

  solutions: [
    {
      id: 'ai-business-processes',
      category: 'AI Implementation',
      title: 'Custom AI agents and intelligent document workflows',
      summary:
        'Embed structured document extraction, request triage, and internal AI assistants directly into operational pipelines with human review controls.',
      challengesSolved: [
        'High manual effort classifying, extracting, and routing incoming documents, invoices, or service requests.',
        'Knowledge trapped across lengthy internal manuals, policies, and historical records.',
      ],
      architectureHighlights: [
        'Scoped AI agents operating behind secure API and permission boundaries',
        'Structured JSON data extraction integrated into downstream business applications',
        'Human-in-the-loop verification checkpoints before critical record updates',
      ],
      relatedServiceIds: ['ai-implementation'],
    },
    {
      id: 'automated-approvals',
      category: 'Workflow Automation',
      title: 'Automated approvals and cross-system orchestration',
      summary:
        'Standardize intake forms, multi-step sign-offs, and automated notifications with centralized audit visibility across departments.',
      challengesSolved: [
        'Operational approvals stalling in email threads without status tracking or accountability.',
        'Manual copy-and-paste handoffs creating data discrepancies between systems.',
      ],
      architectureHighlights: [
        'Structured intake workflows connected to cloud orchestration pipelines',
        'Automated routing, escalation paths, and archival governance',
        'Centralized status visibility for requesters, managers, and auditors',
      ],
      relatedServiceIds: ['ai-implementation', 'enterprise-software-rollout'],
    },
    {
      id: 'enterprise-rollout-governance',
      category: 'Enterprise Software Rollout',
      title: 'Structured enterprise application deployment and identity governance',
      summary:
        'Deploy and configure cloud platforms, Microsoft 365 environments, and internal business applications with clean access controls and adoption readiness.',
      challengesSolved: [
        'Legacy systems and unmanaged file shares creating security gaps and onboarding friction.',
        'Disjointed software deployments that leave teams without clear documentation or governance.',
      ],
      architectureHighlights: [
        'Phased migration and configuration plans designed to minimize operational disruption',
        'Single sign-on and role-based access aligned with Microsoft Entra ID',
        'Clear technical runbooks and practical user adoption guides',
      ],
      relatedServiceIds: ['enterprise-software-rollout'],
    },
    {
      id: 'custom-internal-apps',
      category: 'Software Engineering',
      title: 'Custom internal portals and line-of-business applications',
      summary:
        'Build focused web portals, operational tools, and API integrations tailored precisely to your organization’s workflows.',
      challengesSolved: [
        'Critical spreadsheet trackers breaking as data volume, compliance, or team size grows.',
        'Disconnected enterprise software requiring duplicate manual data entry.',
      ],
      architectureHighlights: [
        'Modular TypeScript web applications with clean role-based permissions',
        'Resilient REST API integrations linking ERP, CRM, and cloud data stores',
        'Maintainable cloud-ready deployment architecture',
      ],
      relatedServiceIds: ['enterprise-software-rollout', 'managed-support'],
    },
    {
      id: 'reporting-dashboards',
      category: 'Data & Visibility',
      title: 'Enterprise data integration and operational dashboards',
      summary:
        'Consolidate fragmented operational data into consistent dashboards and automated reports so leadership works from a single source of truth.',
      challengesSolved: [
        'Hours spent weekly compiling recurring management reports from manual exports.',
        'Conflicting metric definitions across finance, operations, and delivery teams.',
      ],
      architectureHighlights: [
        'Automated data ingestion and normalization pipelines',
        'Consistent KPI definitions tailored to operational decision-making',
        'Scheduled reporting exports for stakeholder reviews',
      ],
      relatedServiceIds: ['ai-implementation', 'enterprise-software-rollout'],
    },
    {
      id: 'managed-operations-reliability',
      category: 'Managed Support',
      title: 'Proactive application monitoring and root-cause maintenance',
      summary:
        'Protect business continuity after go-live through structured monitoring, incident triage, root-cause fixes, and performance tuning.',
      challengesSolved: [
        'Recurring integration failures or slow workflows disrupting everyday operations.',
        'Unplanned troubleshooting pulling internal teams away from strategic priorities.',
      ],
      architectureHighlights: [
        'Operational health monitoring and structured incident escalation paths',
        'Methodical root-cause analysis preventing repeat failures',
        'Scheduled maintenance, dependency updates, and performance optimization',
      ],
      relatedServiceIds: ['managed-support'],
    },
  ] as SolutionItem[],

  insights: [
    {
      id: 'practical-ai-workflows',
      slug: 'practical-ai-implementation-for-real-roi',
      category: 'AI Implementation',
      statusLabel: 'Sample Article',
      readTime: '4 min read',
      title: 'Integrating AI Into Enterprise Workflows Without Disrupting Core Operations',
      excerpt:
        'Why structured document intake, workflow triage, and human-reviewed automation consistently outperform standalone AI experiments.',
      keyTakeaways: [
        'Embed AI steps directly inside existing business systems rather than creating isolated tools teams forget to use.',
        'Treat permissions, data boundaries, and human verification checkpoints as core architecture requirements.',
        'Validate operational accuracy and time savings on one high-friction workflow before scaling.',
      ],
      bodyParagraphs: [
        'Many organizations want to adopt AI practically but hesitate when proposals sound disconnected from daily operational constraints. In practice, dependable enterprise AI implementations rarely require replacing core software.',
        'Targeted workflows—such as extracting structured fields from incoming documents, routing operational requests by context, or surfacing authoritative internal policies—integrate cleanly into existing cloud and application pipelines.',
        'Maintaining clear human verification steps before critical downstream updates builds organizational trust while steadily reducing manual preparation effort.',
      ],
    },
    {
      id: 'structured-software-rollout',
      slug: 'structured-enterprise-software-rollout-governance',
      category: 'Enterprise Software Rollout',
      statusLabel: 'Sample Article',
      readTime: '5 min read',
      title: 'Planning Enterprise Software Rollouts for Continuity, Governance, and Adoption',
      excerpt:
        'Aligning identity controls, phased cutovers, and practical team documentation before deployment day.',
      keyTakeaways: [
        'Map real operational workflows and access roles before configuring permissions or migrating records.',
        'Sequence rollouts in verifiable phases to reduce operational disruption and validate integrations early.',
        'Pair technical architecture with clear documentation so teams adopt new tools confidently.',
      ],
      bodyParagraphs: [
        'When an enterprise software rollout struggles, the root cause is usually alignment rather than software capability. Migrating legacy processes directly into new tools without clarifying ownership often carries old friction forward.',
        'A disciplined rollout establishes identity governance, data structure, and integration tests upfront, then introduces workflows in measured stages with direct user feedback.',
        'Clear documentation and role-aligned permissions turn software deployment from an administrative disruption into a dependable operational upgrade.',
      ],
    },
    {
      id: 'when-to-build-custom-apps',
      slug: 'custom-software-versus-off-the-shelf-integrations',
      category: 'Software Architecture',
      statusLabel: 'Sample Article',
      readTime: '4 min read',
      title: 'Deciding Between Workflow Configuration, System Integration, and Custom Software',
      excerpt:
        'A practical architectural framework for choosing maintainable enterprise solutions as operational complexity grows.',
      keyTakeaways: [
        'Use cloud workflow automation when processes align cleanly with existing Microsoft 365 and enterprise platforms.',
        'Invest in custom applications when specialized interfaces, external portals, or multi-system orchestration are central.',
        'Build around clean APIs so individual platforms can evolve without forcing full system rewrites.',
      ],
      bodyParagraphs: [
        'Growing organizations routinely outgrow shared spreadsheets and manual workarounds long before they require monolithic enterprise suites. Broken formulas, duplicate entry, and missing audit trails quietly erode productivity.',
        'Selecting the right architectural tier depends on user roles, integration depth, and long-term maintenance capacity. Combining structured workflow automation with targeted custom engineering often delivers the cleanest balance of speed and durability.',
        'Evaluating lifecycle support alongside initial delivery helps ensure software remains practical years after launch.',
      ],
    },
    {
      id: 'proactive-managed-support',
      slug: 'root-cause-reliability-in-managed-support',
      category: 'Managed Support',
      statusLabel: 'Sample Article',
      readTime: '4 min read',
      title: 'Moving From Reactive Fixes to Root-Cause Operational Reliability',
      excerpt:
        'How structured monitoring, incident diagnostics, and disciplined maintenance protect day-to-day software performance.',
      keyTakeaways: [
        'Surface integration errors and performance bottlenecks early through targeted application monitoring.',
        'Document root-cause findings and structural fixes instead of relying on repeated manual restarts.',
        'Schedule ongoing maintenance cycles so dependencies, permissions, and workflows stay healthy.',
      ],
      bodyParagraphs: [
        'Launching a new application or automation workflow is only the beginning of its operational lifecycle. Over time, API updates, schema changes, and growing data volumes introduce subtle friction if left unmonitored.',
        'Effective managed support combines proactive observability with methodical root-cause analysis—identifying why an incident occurred and eliminating the underlying weakness.',
        'Consistent post-launch stewardship preserves both software performance and user confidence across the organization.',
      ],
    },
  ] as InsightArticle[],

  finalCta: {
    heading: 'Ready to Align Strategy With Intelligent Execution?',
    supportingText:
      'Discuss your AI implementation, enterprise software rollout, or ongoing support requirements with KRUSONE.',
    buttonLabel: 'Discuss Your Project',
    buttonPath: '/contact',
  },
};
