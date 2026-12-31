export const brand = {
  name: 'CodeOren',
  tagline: 'You imagine it. We build it.',
  description: 'Websites, apps and software designed around your business, tested for real people and ready for launch.',
  founder: 'Khushboo Mishra',
  location: 'Hyderabad, India',
  attribution: 'Team experience through Codenia Technologies.',
  workSource: 'https://blog.codeniatechnologies.com/case-studies',
};

export const navigation = [
  ['Home', '/'], ['Services', '/services'], ['Work', '/work'], ['Why CodeOren', '/benefits'], ['Our story', '/about'],
  ['Vision', '/vision'],
];

export const services = [
  {
    slug: 'website-development', name: 'Web experiences', label: 'Website development',
    pitch: 'Make your first impression impossible to miss.',
    description: 'A website should make your offer easy to understand and give people a clear reason to act. We build responsive marketing websites and redesign existing ones around that journey, with room for cinematic motion and interactive 3D where they help tell the story.',
    capabilities: ['Website Development', 'Premium Animated Websites', 'Interactive 3D Websites', 'Website Redesign', 'SEO', 'Website Maintenance'],
    deliverables: ['A responsive website and reusable page components', 'Editable content and a search-ready page structure', 'Performance and accessibility checks', 'A launch and maintenance handover'],
    stages: ['Map pages and define the main conversion paths.', 'Prototype key screens, transitions and reduced-motion alternatives.', 'Build, test and launch against agreed device and performance targets.'],
    example: 'A founder explains a new product through an interactive landing page, then leads interested visitors to a short demo form.',
    question: 'Can I see a direction before committing?', answer: 'Yes. Request a free personalized homepage concept. We agree the production scope separately once you’ve seen a direction.',
    demo: ['Your next website', 'A first impression with purpose.', 'View the experience']
  },
  {
    slug: 'ecommerce', name: 'E-commerce', label: 'E-commerce development',
    pitch: 'Make buying feel like the obvious next step.',
    description: 'We design the journey from discovery to checkout, with practical tools for the team running the store. The scope can include a new storefront, an existing shop redesign or integrations for inventory, payment and fulfilment.',
    capabilities: ['Product Catalogues', 'Storefront Development', 'Checkout Design', 'Store Integrations'],
    deliverables: ['Catalogue, product pages and checkout flows', 'Inventory and payment integration scope', 'Mobile purchase and cart recovery checks', 'Store operations handover'],
    stages: ['Learn how customers compare and buy your products.', 'Design browsing, product and checkout flows.', 'Verify orders, stock changes and interrupted payments before launch.'],
    example: 'A specialty retailer makes product variants easy to compare and lets shoppers return to a cart after closing the page.',
    question: 'Can you work with an existing store?', answer: 'Yes. We review the platform, theme, integrations and catalogue first so the redesign accounts for existing orders and operations.',
    demo: ['Studio Supply', 'Everyday essentials.', 'Add to bag']
  },
  {
    slug: 'mobile-apps', name: 'Mobile apps', label: 'Mobile application development',
    pitch: 'Build for the way people actually use their phones.',
    description: 'We design and build mobile applications around a small number of clear everyday actions. Offline behavior, permissions and recovery get the same attention as the main screens.',
    capabilities: ['Mobile Application Development', 'Mobile Prototyping', 'App Release Support'],
    deliverables: ['Product flows and interactive screen prototypes', 'A scoped app build with agreed integrations', 'Device and connection-state testing', 'Release documentation and handover'],
    stages: ['Identify the first useful session and recurring tasks.', 'Prototype gestures, screens and feedback.', 'Build and test on agreed devices and OS versions.'],
    example: 'A field team records updates on the move and sees whether each change has synced.',
    question: 'How do you decide which platforms to build for?', answer: 'We look at your audience, device capabilities, maintenance needs and release plan before recommending a platform approach.',
    demo: ['Field Notes', 'Today’s activity', 'Log an update']
  },
  {
    slug: 'custom-software', name: 'Custom software', label: 'Custom software development',
    pitch: 'Fit the software to the way your team works.',
    description: 'From internal dashboards to customer portals, we translate complex business rules into interfaces your team can understand. We account for permissions, historical records and the everyday exceptions that shape real operations.',
    capabilities: ['Custom Software Development', 'Internal Tools', 'Client Portals', 'API Integrations'],
    deliverables: ['Workflow and permissions map', 'Incremental software releases', 'Documented data and integration behavior', 'Acceptance checks and team handover'],
    stages: ['Trace current workflows and the records they depend on.', 'Prototype the highest-value workflow with its exceptions.', 'Release in milestones and test against working scenarios.'],
    example: 'An operations team reviews pending approvals in one workspace and can trace changes back to an owner.',
    question: 'Can you integrate with existing systems?', answer: 'Yes, when the existing systems expose suitable APIs or exports. We confirm access and data ownership during discovery.',
    demo: ['Operations', 'Requests in review', 'Approve request']
  },
  {
    slug: 'ui-ux', name: 'UI/UX design', label: 'UI/UX design',
    pitch: 'Make complex products easy to find your way around.',
    description: 'We clarify how a product works before polishing how it looks. The design process covers user journeys, information architecture, prototypes and reusable interface patterns.',
    capabilities: ['UI/UX Design', 'Interaction Design', 'Design Systems'],
    deliverables: ['Journey maps and information architecture', 'Responsive designs and interactive prototypes', 'Reusable component patterns and documented states', 'Developer-ready design handover'],
    stages: ['Find the decisions and points of confusion in each journey.', 'Prototype, review and revise using representative tasks.', 'Document responsive behavior, errors and empty states.'],
    example: 'A subscription management flow makes plan details and renewal dates visible before users confirm a change.',
    question: 'Can you design a product we plan to develop ourselves?', answer: 'Yes. We can deliver documented interaction patterns and prototypes for your development team.',
    demo: ['Design system', 'Components in context', 'Preview system']
  },
  {
    slug: 'ai-automation', name: 'AI & automation', label: 'AI integration and business automation',
    pitch: 'Give people more time for work that needs judgment.',
    description: 'We find repetitive work worth automating, connect the right systems and introduce AI where it has a measurable purpose. Review and exception handling are part of the workflow.',
    capabilities: ['AI Integration', 'Business Automation', 'Workflow Integrations'],
    deliverables: ['Workflow map and integration boundaries', 'Scoped automations and review points', 'Monitoring, exception and fallback paths', 'Documentation for operators'],
    stages: ['Measure the current task and its sources of delay.', 'Prototype one workflow with sample inputs and human review.', 'Verify edge cases and hand over a documented operating process.'],
    example: 'Incoming enquiries are summarized and routed to the right team after a person reviews uncertain cases.',
    question: 'Does every automation need AI?', answer: 'No. Predictable rules are often enough. We reserve AI for tasks where interpreting language or other unstructured data helps.',
    demo: ['Workflow', 'Receive → Review → Route', 'Run workflow']
  },
  {
    slug: 'quality-assurance', name: 'Quality assurance', label: 'Software quality assurance',
    pitch: 'Find the details your customers would have found.',
    description: 'We test how people use a product when they tap twice, change languages or lose a connection. We work with your team to reproduce issues clearly, prioritize findings and retest fixes.',
    capabilities: ['Software Quality Assurance', 'Manual Testing', 'Automation Testing', 'Game Testing', 'Localization Testing', 'API Testing'],
    deliverables: ['Risk-based test plan and representative scenarios', 'Reproducible reports with severity and supporting evidence', 'Retesting and regression coverage', 'A release summary with outstanding issues'],
    stages: ['Define critical journeys, supported environments and scope.', 'Test expected behavior, edge cases and recovery paths.', 'Retest corrections and record known gaps for release.'],
    example: 'A release test catches a duplicate order when a user taps twice on a slow connection.',
    question: 'Can I request QA for a product CodeOren didn’t build?', answer: 'Yes. We agree on environments, access, devices and test coverage before starting.',
    demo: ['QA session', 'Checkout regression', 'Run test']
  },
  {
    slug: 'launch-creatives', name: 'Launch creatives', label: 'Digital launch creatives',
    pitch: 'Give your launch a clear introduction.',
    description: 'We translate product and brand decisions into creative for launch. Completed website development projects include a complimentary Meta ad creative and Instagram promotional Reel.',
    capabilities: ['Digital Launch Creatives', 'Meta Advertisement Creative', 'Instagram Promotional Reel'],
    deliverables: ['Launch message and visual direction', 'Meta creative prepared for the agreed placement', 'Vertical promotional Reel', 'Exported files and handover'],
    stages: ['Agree on the audience and main message.', 'Develop the campaign composition and motion direction.', 'Review the creative against the product and deliver exports.'],
    example: 'A new storefront launches with a product-led ad and a vertical reveal using the same visual identity.',
    question: 'Does the offer include ad spend or campaign management?', answer: 'Ad expenditure and campaign management are separate from creative production.',
    demo: ['Launch kit', 'Introducing your next idea.', 'Play preview']
  }
];

export const projects = [
  {
    slug: 'vipani', name: 'VIPANI', kind: 'Food & grocery discovery', theme: 'vipani', image: '/art/vipani.webp',
    summary: 'A food and grocery discovery platform for finding products and making everyday shopping decisions.',
    details: 'The concept explores a market-style browse experience, balancing rich product photography with clear categories and useful shopping information.',
    journey: ['Find groceries by category or search.', 'Compare relevant products and availability.', 'Confirm choices before moving to the next step.'],
    qa: ['Search with alternate spellings and empty results', 'Availability changes while browsing', 'Prices, units and responsive product labels'],
    screen: ['Fresh finds', 'Seasonal', 'Pantry', 'Everyday'], source: 'https://blog.codeniatechnologies.com/case-studies',
  },
  {
    slug: 'mama-and-peaches', name: 'Mama and Peaches', kind: 'Children’s e-commerce', theme: 'mama', image: '/art/mama.webp',
    summary: 'An e-commerce experience for discovering products for babies and young children.',
    details: 'The concept puts fit, material and use information beside a warm catalogue presentation to help caregivers choose what they need.',
    journey: ['Browse by the child’s age or product type.', 'Check variants and product information.', 'Review the bag and prepare to check out.'],
    qa: ['Variant availability and size selection', 'Cart recovery after a connection interruption', 'Accessible product details and purchase controls'],
    screen: ['Made for little days', 'Newborn', 'Playtime', 'Essentials'], source: 'https://blog.codeniatechnologies.com/case-studies',
  },
  {
    slug: 'buildsystem', name: 'BuildSystem', kind: 'Construction cost data & ERP', theme: 'build', image: '/art/build.webp',
    summary: 'A construction cost database and ERP experience for organizing project and cost information.',
    details: 'The concept pairs a structured cost workspace with high-level project context, keeping units and source information close to each line item.',
    journey: ['Find a cost item with search or filters.', 'Review costs and units in context.', 'Organize related records in a project workspace.'],
    qa: ['Unit conversions and rounding consistency', 'Filters, table navigation and export boundaries', 'Permissions and editing across roles'],
    screen: ['Cost workspace', 'Estimates', 'Materials', 'Reports'], source: 'https://blog.codeniatechnologies.com/case-studies',
  },
  {
    slug: 'oxa-fleet', name: 'OXA Fleet', kind: 'Transportation & quotations', theme: 'oxa', image: '/art/oxa.webp',
    summary: 'A transportation platform for reviewing and comparing quotations.',
    details: 'The concept emphasizes a clear request and comparison flow with shipment requirements, offer availability and quoted totals visible together.',
    journey: ['Enter shipment and route details.', 'Review comparable quotes.', 'Confirm the selected option and check the request status.'],
    qa: ['Expired quotes and delayed responses', 'Comparable totals and units', 'Request confirmation and duplicate submission states'],
    screen: ['Move with clarity', 'Compare quotes', 'Routes', 'Activity'], source: 'https://codeniatechnologies.com/case-study/oxa-fleet',
  }
];

export const process = [
  ['Discover', 'Understand the business, its audience and the problem we’re solving.', '◎'],
  ['Demonstrate', 'Review the personalized homepage concept and agree on a direction.', '◈'],
  ['Design', 'Map journeys, prototype the interface and work through feedback.', '✦'],
  ['Develop', 'Build in milestones and review working increments together.', '⌘'],
  ['Test', 'Verify customer journeys across devices, languages and connection states.', '✓'],
  ['Launch', 'Release the product and prepare the agreed launch creatives.', '↗'],
  ['Support', 'Maintain and improve the product under an agreed support scope.', '⟳'],
];

export const faq = [
  ['What is the free homepage demo?', 'A personalized homepage concept that shows a possible direction for your business. You can review the concept before deciding whether to commission the website.'],
  ['What comes with a completed website project?', 'A complimentary Meta ad creative and an Instagram promotional Reel. Ad expenditure and campaign management are separate.'],
  ['Can we start with a redesign or a QA engagement?', 'Yes. Tell us what exists, where people run into friction and what you want to improve. We can scope a focused engagement.'],
  ['How will I know what is happening with the project?', 'We agree on deliverables, milestones and feedback points together so you can review progress throughout the project.'],
  ['Can you help after launch?', 'Yes. We agree on a support scope that can cover maintenance, improvements, testing and updates.'],
];

