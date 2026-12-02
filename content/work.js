// THE WORK — every project on the site, as data.
//
// The homepage index and every case-study page are built from this file.
// Words wrapped in *asterisks* are set in the italic serif.
// Every fact here comes from the previous site, the résumé, or public record.
// Keep it that way: never add a number that isn't true.

export const WORK = [
  {
    slug: 'moneyware-one',
    name: 'MoneyWare One',
    title: 'A wealth platform, *redesigned from the inside.*',
    line: 'EBIXCash’s wealth-management platform for relationship managers: dashboards, fund factsheets and orders, now shipped partly in code.',
    company: 'EBIXCash Technologies',
    year: '2025 — now',
    sector: 'Fintech · Wealth',
    platforms: 'Web',
    current: true,
    accent: '#6D4BD8',
    cover: { src: '/gamma/rm-dashboard.png', frame: 'browser', url: 'gamma · rm dashboard' },
    thumb: '/gamma/dashboard-after.png',
    quick: {
      problem: 'Money decisions, on screens that buried the numbers.',
      role: 'Product designer · I also ship UI in code.',
      outcome: 'Dashboard and factsheet rebuilt; work ongoing.',
      idea: 'Design and delivery in the same hands.',
    },
    chapters: [],
  },
  {
    slug: 'las',
    name: 'Loan Against Securities',
    title: 'Borrow against your portfolio, *without selling it.*',
    line: 'A UI revamp of the Digital LAS borrowing journey: 17 screens, from login and pledge to e-mandate and e-sign.',
    company: 'EBIXCash',
    year: '2026',
    sector: 'Fintech · Lending',
    platforms: 'Web',
    accent: '#0E8A6A',
    cover: null,
    thumb: '/las/product.png',
    quick: {
      problem: 'A long journey of OTPs, KYC and pledges.',
      role: 'Product designer · UI revamp from a 28-page brief.',
      outcome: '17 screens, one clickable journey, before code.',
      idea: 'Two reusable parts carry the trust.',
    },
    chapters: [],
  },
  {
    slug: 'arc',
    name: 'ARC',
    title: 'One operating system for the *entire field workforce.*',
    line: 'Onboarding, training, targets, field execution, verification, governance and payout for 28,000+ agents across India and Malaysia.',
    company: 'Sapio Analytics',
    year: '2024',
    sector: 'Enterprise SaaS · Field operations',
    platforms: 'Android · iOS · Web console',
    flagship: true,
    accent: '#2F5BEA',
    cover: { src: '/arc/dashboard.jpg', frame: 'browser', url: 'arc.sapio.systems/dashboard' },
    thumb: '/arc/dashboard.jpg',
    quick: {
      problem: 'Field reporting fought the work itself.',
      role: 'Product designer · web console + field app.',
      outcome: 'Live at BMC Mumbai and KBZ Bank. Efficiency up 35%.',
      idea: 'Verify at the source: four signals per record.',
    },
    chapters: [
      {
        label: 'The problem',
        blocks: [
          { type: 'text', kicker: 'The problem · signal integrity', title: 'The more the system demanded proof of work, *the less reliable that proof became.*', body: "ARC existed to give organisations visibility into field teams. But real-time reporting competed with the work itself. Under pressure, agents batch-updated from memory at day's end. What looked like operational truth was partly reconstruction." },
          { type: 'gap' },
        ],
      },
      {
        label: 'What made it hard',
        blocks: [
          { type: 'text', kicker: 'What made it hard', title: 'One product, *many kinds of field force.*' },
          { type: 'hard', items: [
            { p: 'One person, many agent IDs', f: 'Face match at onboarding and on every visit' },
            { p: 'Any company with a field force', f: 'Configured per organisation' },
            { p: 'One domain, many verticals', f: 'One loop, vertical settings inside it' },
            { p: 'Reporting fought the work', f: 'Captured at the moment of work' },
          ] },
        ],
      },
      {
        label: 'The loop',
        blocks: [
          { type: 'steps', kicker: 'The operating system · one governed loop', title: 'Seven stages. *One loop.*', items: [
            { k: 'Configure', v: 'Company, hierarchy and product master configured before anyone logs a visit.' },
            { k: 'Train', v: 'Induction tracked location-wise. Effectiveness measured, never assumed.' },
            { k: 'Target', v: 'Balanced scorecards weight KPIs across four categories, to exactly 100%.' },
            { k: 'Execute', v: 'Visits, calls and proof logged from the field, geo-stamped at the source.' },
            { k: 'Verify', v: 'Face match, location match, timestamp, human context. Trust as a pipeline.' },
            { k: 'Govern', v: 'Anomalies detected at system level: the Potential Misuse Index.' },
            { k: 'Pay', v: 'Performance flows into payout through approval workflows. The loop closes.' },
          ] },
        ],
      },
      {
        label: 'Onboard & train',
        blocks: [
          { type: 'text', kicker: '01–02 · Onboard & train', title: 'Getting to the field is itself *a governed process.*', body: 'No agent reaches a customer until the organisation, product master, training programmes and performance frameworks exist. ARC sequences each step, and verifies it, before fieldwork begins.' },
          { type: 'image', src: '/arc/onboarding.png', alt: 'ARC admin onboarding, a seven-stage governed setup', frame: 'browser', url: 'arc.sapio.systems/onboarding', caption: 'Admin onboarding · 7-stage governed setup sequence' },
        ],
      },
      {
        label: 'Target',
        blocks: [
          { type: 'text', kicker: '03 · Target', title: 'Performance designed, *not assumed.*', body: 'Balanced scorecards weight KPIs across four categories. The weights must add to exactly 100%: performance becomes a designed contract, assigned and approved per agent.' },
          { type: 'image', src: '/arc/scorecard.png', alt: 'ARC balanced scorecard templates', frame: 'browser', url: 'arc.sapio.systems/scorecards', caption: 'Balanced scorecard · 4 KPI categories weighted to 100%' },
          { type: 'image', src: '/arc/target-approval.png', alt: 'ARC per-agent target approval and progress', frame: 'browser', url: 'arc.sapio.systems/targets', caption: 'Target approval · per-agent progress and pending review' },
        ],
      },
      {
        label: 'Execute',
        blocks: [
          { type: 'text', kicker: '04 · Execute', title: 'Where the system *meets reality.*', body: 'Agents log visits and calls, update target progress and upload proof, geo-stamped at the source. The field app serves their workflow instead of competing with it: data collected at the right moment, not the worst one.' },
          { type: 'phones', items: [
            { src: '/arc/field-home.png', caption: 'Agent home · KPIs & assistant' },
            { src: '/arc/field-target.png', caption: 'Target update · geo-verified proof' },
            { src: '/arc/training.png', caption: 'Certification in hand' },
          ] },
        ],
      },
      {
        label: 'Verify',
        blocks: [
          { type: 'text', kicker: '05 · Verify', title: 'Trust in a distributed workforce is *a design problem.*', body: 'Every field record carries four independent signals: face, location, timestamp and a human comment. Verification that respects operational reality, where "customer was not available" is as valid a record as a completed visit.' },
          { type: 'signals', items: ['Face match', 'Location match', 'Timestamp', 'Human context'] },
        ],
      },
      {
        label: 'Govern',
        blocks: [
          { type: 'text', kicker: '06 · Govern', title: 'A distributed workforce made into *a single decision surface.*', body: 'Live workforce distribution across India, regional headcount, attendance and productivity scoring, expense breakdowns, and an alert stream surfacing anomalies the moment they happen. Instead of demanding more proof from agents, ARC watches for anomalies at the system level: detection over demand.' },
          { type: 'image', src: '/arc/command-center.png', alt: 'ARC command center, the full decision surface', frame: 'browser', url: 'arc.sapio.systems/command-center', caption: 'Command center · distribution map, regional KPIs, live alerts' },
        ],
      },
      {
        label: 'Pay',
        blocks: [
          { type: 'text', kicker: '07 · Pay', title: 'Performance connects to money *through design.*', body: 'Payout templates by channel, function, role and hierarchy close the loop from field execution to compensation, with approval workflows between governed performance and released payment.' },
          { type: 'image', src: '/arc/payout.png', alt: 'ARC payout configuration', frame: 'browser', url: 'arc.sapio.systems/payout', caption: 'Payout configuration · channel · function · role · hierarchy' },
        ],
      },
      {
        label: 'Key decisions',
        blocks: [
          { type: 'text', kicker: 'Key decisions · and what each one cost', title: 'Four calls that *shaped the product.*' },
          { type: 'decisions', items: [
            { d: 'Capture proof at the moment of work, not at the end of the day.', why: 'Agents batch-updated from memory after their shift, so the data was partly reconstruction.', cost: 'The field app has to be quick enough to use mid-visit. Every extra tap competes with the job itself.', principle: 'Match between system and the real world' },
            { d: 'Four independent signals on every record: face, location, timestamp and a human comment.', why: 'One person could hold several agent IDs. No single signal was enough to trust a record.', cost: 'More data per record. In return, “customer was not available” counts as a valid, verified visit instead of a failure to hide.', principle: 'Error prevention' },
            { d: 'Watch for anomalies at system level instead of demanding more proof from agents.', why: 'Asking the field for more proof made the proof less reliable.', cost: 'Governance moves to the admin side: the Potential Misuse Index and live alerts carry the load the field app no longer does.' },
            { d: 'One loop, configured per organisation, with each vertical as settings inside it.', why: 'Banks, municipal bodies and any company with a field force had to run on the same product.', cost: 'A governed seven-stage setup before the first visit is logged. Slower to start, but no new product per client.' },
          ] },
        ],
      },
      {
        label: 'Judgment',
        blocks: [
          { type: 'quote', text: 'Accountability was preserved by decoupling reporting from completion, not by demanding more from the field.', note: 'Data collected at the right moment, not the worst one. The system absorbs the burden of proof so the field can absorb the work.' },
        ],
      },
      {
        label: 'Interview stories',
        blocks: [
          { type: 'text', kicker: 'In an interview, ask me about', title: 'Where this project *answers the hard questions.*' },
          { type: 'ask', items: [
            { q: 'Tell me about a system you designed that had to scale.', a: 'ARC runs one governed loop, from onboarding to payout, for 28,000+ agents. It is configured per organisation, which is how the same product went live at BMC Mumbai and KBZ Bank Malaysia.' },
            { q: 'Tell me about a trade-off you made on purpose.', a: 'Treating “customer was not available” as a valid record. Forcing a completed visit would have looked cleaner on a dashboard and made the data less true.' },
            { q: 'How do you design against fraud without punishing honest users?', a: 'Face match at onboarding and on every visit stops one person running several agent IDs, and anomaly detection at system level means honest agents are not asked for more proof.' },
          ] },
        ],
      },
    ],
    outcome: { title: 'From tracking the workforce to *understanding it.*', body: 'ARC shipped across web and mobile as a complete workforce operating system, adopted across financial organisations and municipal operations, including BMC Mumbai and KBZ Bank Malaysia.' },
  },

  {
    slug: 'indhi',
    name: 'INDHI',
    title: "A home is not a network. It's *a set of intentions.*",
    line: 'A smart-infrastructure operating system: one data model running web governance and mobile control.',
    company: 'Dhi Technologies',
    year: '2023',
    sector: 'IoT SaaS · Smart infrastructure',
    platforms: 'Web · Android · iOS',
    accent: '#C7781A',
    cover: { src: '/indhi/dashboard.png', frame: 'browser', url: 'indhi.dhi.systems/dashboard' },
    thumb: '/indhi/dashboard.png',
    quick: {
      problem: 'Devices made sense to engineers, not occupants.',
      role: 'UI/UX designer · web, Android, iOS · 300+ screens.',
      outcome: 'One ecosystem: control, automation, energy, billing.',
      idea: 'Admin governs from above; occupant controls inside.',
    },
    chapters: [
      {
        label: 'The problem',
        blocks: [
          { type: 'text', kicker: 'The problem · mental models', title: 'IoT platforms mirror device topology, *not how people think about spaces.*', body: "People don't think in protocols and pairing. They think in spaces, intentions and outcomes, and the people running buildings need to govern infrastructure, not just toggle gadgets." },
        ],
      },
      {
        label: 'What made it hard',
        blocks: [
          { type: 'text', kicker: 'What made it hard', title: 'Many tenants, many devices, *two very different users.*' },
          { type: 'hard', items: [
            { p: 'Devices made sense to engineers, not occupants', f: 'Spaces and scenes on the surface' },
            { p: 'Admins and occupants want different things', f: 'One data model, two altitudes' },
            { p: 'Organisations, properties, billing, plans', f: 'Policy flows down one hierarchy' },
            { p: '300+ screens across web, Android and iOS', f: 'Every screen hangs off the same model' },
          ] },
        ],
      },
      {
        label: 'The data model',
        blocks: [
          { type: 'steps', kicker: 'One data model · top to bottom', title: 'Five levels, *one hierarchy.*', items: [
            { k: 'Organisation', v: 'One account governs every property beneath it. Policy flows down, never sideways.' },
            { k: 'Property', v: 'Buildings and homes, each with its own occupants, billing and rules.' },
            { k: 'Space', v: 'Rooms and zones: bedroom, living room, lobby. Spaces, not wires.' },
            { k: 'Device', v: 'Lights, locks, sensors, AC: provisioned, inventoried, accountable.' },
            { k: 'Scene', v: 'Intentions made executable: comfort, away, night, energy-saver.' },
          ] },
        ],
      },
      {
        label: 'Two altitudes',
        blocks: [
          { type: 'text', kicker: 'The split · admin & occupant', title: 'Same hierarchy, *two altitudes.*', body: 'One data model for two users. The web administrator provisions, governs and bills from above; the mobile occupant monitors and controls from inside the space. The navigation is the product strategy: users, roles, organisations, billing, security, plans. Multi-tenant infrastructure, not a smart-home gadget.' },
          { type: 'image', src: '/indhi/dashboard.png', alt: 'INDHI web command center', frame: 'browser', url: 'indhi.dhi.systems/dashboard', caption: 'Web command center · users · groups · devices · power usage' },
        ],
      },
      {
        label: 'The touch layer',
        blocks: [
          { type: 'text', kicker: 'The touch layer', title: 'Complexity at the platform layer, *simplicity at the touch layer.*', body: 'For the occupant, controlling a device is one screen: warm, colour or romantic mode, a radial intensity dial, instant feedback. The governance logic lives underneath; the person inside the space never feels it.' },
          { type: 'phones', items: [
            { src: '/indhi/mobile-home.png', caption: 'Mobile · occupant home' },
            { src: '/indhi/device-control.png', caption: 'Light control · radial dial' },
            { src: '/indhi/mobile-group.png', caption: 'Group view · weekly usage' },
          ] },
        ],
      },
      {
        label: 'Automation',
        blocks: [
          { type: 'text', kicker: 'The automation engine · the centerpiece', title: 'IF the room is too warm, *THEN cool it, before anyone asks.*', body: 'Time-based or event-based triggers, seven sensor conditions, comparison operators, alert notifications. The moment INDHI stops being a remote control and becomes infrastructure that acts on its own.' },
          { type: 'image', src: '/indhi/automation.png', alt: 'INDHI automation builder', frame: 'browser', url: 'indhi.dhi.systems/automation', caption: 'Automation builder · IF condition → THEN scene or device' },
        ],
      },
      {
        label: 'Energy & plans',
        blocks: [
          { type: 'text', kicker: 'Energy · monetisation', title: 'Every device accountable. *Every tier legible.*', body: "Consumption surfaces on every group card and every device entry, on web and mobile: kWh as the platform's native unit of truth, not a buried report. And a transparent tier matrix, Starters to Professional, scaling from a single-space trial to enterprise-managed properties." },
          { type: 'image', src: '/indhi/subscription.png', alt: 'INDHI subscription plans', frame: 'browser', url: 'indhi.dhi.systems/plans', caption: 'Subscription · free trial to enterprise', tall: true },
        ],
      },
      {
        label: 'Key decisions',
        blocks: [
          { type: 'text', kicker: 'Key decisions · and what each one cost', title: 'Four calls that *shaped the product.*' },
          { type: 'decisions', items: [
            { d: 'Model spaces, not devices: organisation, property, space, device, scene.', why: 'People think in rooms and intentions, not protocols and pairing.', cost: 'Every device has to be placed in a space before it is useful. More set-up for the admin, less thinking for the occupant.', principle: 'Match between system and the real world' },
            { d: 'One data model with two altitudes: the web admin governs, the mobile occupant controls.', why: 'The person running a building and the person living in a room need different products.', cost: 'Two surfaces that must stay in step on the same model, across 300+ screens.', principle: 'Consistency and standards' },
            { d: 'Make automation the centrepiece: IF a condition, THEN a scene or device.', why: 'A platform that only toggles gadgets is a remote control, not infrastructure.', cost: 'A rule builder is harder to learn than a switch, so it lives with the admin, while the occupant gets one-screen control.' },
            { d: 'Show energy in kWh on every group card and device, on web and mobile.', why: 'Consumption buried in a report is consumption nobody acts on.', cost: 'More numbers on everyday screens, kept small so control still comes first.', principle: 'Visibility of system status' },
          ] },
        ],
      },
      {
        label: 'Judgment',
        blocks: [
          { type: 'quote', text: 'The interface mirrors how people think about spaces, not how devices network.', note: 'Spaces, intentions and outcomes at the surface. Protocols, pairing and policy beneath it.' },
        ],
      },
      {
        label: 'Interview stories',
        blocks: [
          { type: 'text', kicker: 'In an interview, ask me about', title: 'Where this project *answers the hard questions.*' },
          { type: 'ask', items: [
            { q: 'How do you approach complex information architecture?', a: 'I started from the data model, not the screens: five levels from organisation down to scene, with policy flowing down. Navigation followed from that hierarchy.' },
            { q: 'How do you design one product for two very different users?', a: 'Same hierarchy, two altitudes. The admin provisions and bills from the web; the occupant controls a room from the phone and never sees the governance underneath.' },
            { q: 'How do you keep hundreds of screens consistent?', a: 'Over 300 screens across web, Android and iOS hang off one data model, so a device, a space or a scene means the same thing everywhere.' },
          ] },
        ],
      },
    ],
    outcome: { title: 'From devices to *infrastructure.*', body: 'INDHI shipped across web, Android and iOS as one ecosystem: monitoring, control, automation, energy, administration and monetisation. An operating system for the built environment.' },
  },

  {
    slug: 'trumac',
    name: 'TruMac',
    title: 'It looked like e-commerce. It ran like *embedded finance.*',
    line: 'A B2B procurement app for construction merchants: a familiar storefront on top, GST verification and a revolving credit line underneath.',
    company: 'Sapio Analytics',
    year: '2023',
    sector: 'B2B procurement · Embedded credit',
    platforms: 'iOS · Android',
    accent: '#6A4CF5',
    cover: { src: '/trumac/app/home-long.jpg', frame: 'scroll-phone', r: 4490 / 720 },
    thumb: '/trumac/app/home.jpg',
    thumbTall: true,
    quick: {
      problem: 'Merchants buy on credit, offline, on trust.',
      role: 'Product designer · iOS and Android.',
      outcome: 'Storefront, GST checks, credit line, repayment.',
      idea: 'A familiar shop on top; credit underneath.',
    },
    chapters: [
      {
        label: 'The problem',
        blocks: [
          { type: 'text', kicker: 'The problem', title: "Construction merchants don't shop. *They procure, on credit, on trust.*", body: "They buy against project timelines, on credit, in an industry that runs offline and on relationships. Designing TruMac with consumer-commerce patterns produced a product that felt familiar and failed operationally. The real challenge wasn't the catalog. It was extending trust without a credit bureau." },
        ],
      },
      {
        label: 'What made it hard',
        blocks: [
          { type: 'text', kicker: 'What made it hard', title: 'An offline trade, *running on trust.*' },
          { type: 'hard', items: [
            { p: 'Merchants buy on credit, offline, on trust', f: 'A credit line built into the app' },
            { p: 'No credit bureau to lean on', f: 'GST document and shop photo at the door' },
            { p: 'A trade that was new to apps', f: 'A storefront they already understand' },
            { p: 'Procurement, not shopping', f: 'GST, HSN codes and net price in the cart' },
          ] },
        ],
      },
      {
        label: 'The surface',
        blocks: [
          { type: 'text', kicker: 'The surface', title: 'Familiar *on purpose.*', body: 'Search by HSU code, best-sellers, categories, brand and size filters, Add+. Consumer-commerce patterns chosen deliberately, because adoption in an offline trade depends on the product feeling like something merchants already understand.' },
          { type: 'phones', items: [
            { src: '/trumac/app/home.jpg', caption: 'Home · search by HSN code' },
            { src: '/trumac/app/allcat.jpg', caption: 'All categories' },
            { src: '/trumac/app/list.jpg', caption: 'Brand · size · Add+' },
          ] },
        ],
      },
      {
        label: 'The journey',
        blocks: [
          { type: 'text', kicker: 'One order · end to end', title: 'From a pipe on a shelf *to a payment plan.*', body: 'One merchant order, screen by screen, as it moves through the app. Each step is a real screen from TruMac; tap any step to jump to it.' },
          { type: 'journey', steps: [
            { src: '/trumac/app/allcat.jpg', r: 1600 / 720, title: 'Pick a trade', text: 'Plumbing, electrical and construction materials, each one tap from the start.' },
            { src: '/trumac/app/subcat.jpg', r: 1600 / 720, title: 'Narrow it down', text: 'Inside plumbing: Agri pipe, SWR, UPVC, CPVC. The same way the stock is sorted on a shop shelf.' },
            { src: '/trumac/app/list.jpg', r: 2026 / 720, title: 'Compare and add', text: 'Brand and size filters, the net price beside the MRP, and Add+ on every card.' },
            { src: '/trumac/app/product.jpg', r: 2326 / 720, title: 'Check the details', text: 'Size options, the delivery pincode with an express date, and a spec table down to the HSN code.' },
            { src: '/trumac/app/cart.jpg', r: 2380 / 720, title: 'Load the truck', text: 'The cart is called My truck. Quantities, optional express delivery, and CGST and SGST shown separately.' },
            { src: '/trumac/app/address.jpg', r: 1600 / 720, title: 'Deliver to the shop', text: 'Saved addresses are shops, so a repeat order goes to the right counter in one tap.' },
            { src: '/trumac/app/estimate.jpg', r: 1812 / 720, title: 'Get the estimate', text: 'A GST estimate with HSN codes, rates and discounts: the document a merchant actually works from. Edit the order, or pay part of it now.' },
            { src: '/trumac/app/emi.jpg', r: 1638 / 720, title: 'Pay in parts', text: 'The balance splits into EMIs: paid, due and upcoming, each with its date, in one sheet.' },
            { src: '/trumac/app/credit.jpg', r: 1600 / 720, title: 'Use the credit line', text: 'Available credit against the limit, with paying the due amount and shopping again side by side.' },
          ] },
        ],
      },
      {
        label: 'The pivot',
        blocks: [
          { type: 'text', kicker: 'The pivot', title: 'The cart is where *the disguise drops.*', body: 'Deliver-to pincodes. MRP versus net price. CGST and SGST broken out. Wholesale discount. Express delivery as a procurement decision, not a consumer treat. This is procurement accounting: the moment the consumer mask comes off.' },
        ],
      },
      {
        label: 'The front door',
        blocks: [
          { type: 'text', kicker: 'The front door', title: 'Before credit can exist, *trust must be established.*', body: 'Onboarding captures the GST document and a photo of the shop, proving the merchant is a real, registered, physical business. Not a settings page. The front door. Credit does not exist without it.' },
          { type: 'phones', items: [
            { src: '/trumac/documents.png', caption: 'GST document + shop photo' },
            { src: '/trumac/app/credit.jpg', caption: 'Credit, unlocked' },
          ] },
        ],
      },
      {
        label: 'The credit engine',
        blocks: [
          { type: 'text', kicker: 'The credit engine · the real product', title: "The credit limit wasn't a number. *It was the relationship.*", body: 'Verification unlocks credit, and credit is the real product. A merchant allocates how much of a purchase to charge against their TruMac line, pays the balance, then repays the revolving credit. Try it: drag the allocation and watch the limit respond.' },
          { type: 'credit' },
        ],
      },
      {
        label: 'The trust loop',
        blocks: [
          { type: 'text', kicker: 'Growth, denominated in credit', title: 'Referrals that pay back into *the trust economy.*', body: "Referrals don't pay cash. They pay credits: one referral equals 100 credits, and every new merchant enters the same verification-and-credit loop that retains the existing ones. Growth and product are the same system." },
          { type: 'phones', items: [
            { src: '/trumac/credit-payment.png', caption: 'Allocate credit at checkout' },
            { src: '/trumac/referral.png', caption: 'Refer & earn · 1 referral = 100 credits' },
          ] },
        ],
      },
      {
        label: 'Key decisions',
        blocks: [
          { type: 'text', kicker: 'Key decisions · and what each one cost', title: 'Four calls that *shaped the product.*' },
          { type: 'decisions', items: [
            { d: 'A familiar consumer storefront on top.', why: 'Adoption in an offline trade depends on the app feeling like something merchants already understand.', cost: 'The disguise has to drop at the cart, where procurement accounting (GST split, HSN codes, net price) takes over.', principle: 'Match between system and the real world' },
            { d: 'Verification is the front door: GST document and a photo of the shop.', why: 'With no credit bureau, the product had to prove a real, registered, physical business before extending credit.', cost: 'More effort at sign-up, accepted because credit does not exist without it.', principle: 'Error prevention' },
            { d: 'Show the credit line before the order, not after it.', why: 'For these merchants the credit limit is the relationship; they plan purchases around it.', cost: 'A busier checkout: an allocation step decides how much of each order goes on credit.', principle: 'Visibility of system status' },
            { d: 'Referrals pay in credits, not cash.', why: 'Every new merchant should enter the same verification-and-credit loop that keeps existing ones.', cost: 'A less flashy reward than cash, in exchange for growth that strengthens the core product.' },
          ] },
        ],
      },
      {
        label: 'Judgment',
        blocks: [
          { type: 'quote', text: 'The credit limit belonged before the order, not buried after it.', note: 'Familiarity on top. Embedded finance underneath.' },
        ],
      },
      {
        label: 'Interview stories',
        blocks: [
          { type: 'text', kicker: 'In an interview, ask me about', title: 'Where this project *answers the hard questions.*' },
          { type: 'ask', items: [
            { q: 'When did you use a familiar pattern on purpose?', a: 'TruMac looks like e-commerce so merchants trust it on day one. The cart is where it shows its real job: procurement accounting and credit.' },
            { q: 'How do you design for trust in a financial product?', a: 'Verification comes before credit: a GST document and a shop photo prove the business is real. Then the credit limit is shown before the order, not buried after it.' },
            { q: 'How did growth fit into the product design?', a: 'Referrals pay 100 credits each, not cash, so every new merchant enters the same verification-and-credit loop.' },
          ] },
        ],
      },
    ],
    outcome: { title: 'From a storefront to *a credit relationship.*', body: 'TruMac shipped as a mobile-native procurement platform: discovery, GST and shop verification, embedded credit, repayment, and a credit-based referral economy, bringing trust-based purchasing to an offline construction-materials industry.' },
  },

  {
    slug: 'saksham',
    name: 'SAKSHAM',
    title: 'A job portal for people the internet was *never designed for.*',
    line: "The candidate side of a Government of India livelihood programme, for first-time smartphone users in India's informal workforce.",
    company: 'Sapio Analytics · for TIFAC',
    year: '2022 — 2023',
    sector: 'Gov-tech · Public sector',
    platforms: 'Candidate-facing platform',
    accent: '#D2491B',
    cover: { src: '/saksham/team.jpg', frame: 'photo', alt: 'The team at Sapio Analytics, Mumbai', caption: 'Sapio Analytics, Mumbai' },
    thumb: '/saksham/team.jpg',
    quick: {
      problem: 'Jobs reached workers through middlemen.',
      role: 'Designer of the candidate side.',
      outcome: 'A Government of India livelihood portal.',
      idea: 'Assume no prior knowledge, on any phone.',
    },
    chapters: [
      {
        label: 'The programme',
        blocks: [
          { type: 'text', kicker: 'Shramik Shakti Manch · Government of India', title: 'Skills matched to work, *without the middlemen.*', body: "SAKSHAM matches the skills of shramiks, India's informal workforce, against what MSMEs actually need, and removes the middlemen who normally sit in between. Run by TIFAC under the Ministry of Science & Technology." },
          { type: 'record' },
        ],
      },
      {
        label: 'My part',
        blocks: [
          { type: 'site', src: '/saksham/site.jpg', r: 3331 / 1200, url: 'saksham · home', alt: 'The SAKSHAM website: about, registrations, impact, WhatsApp chatbot, success stories and news', caption: 'The SAKSHAM website · registrations, a WhatsApp chatbot, impact and success stories' },
          { type: 'video', id: 'z1P204ZJZNs', name: 'SAKSHAM', label: 'Watch SAKSHAM in action' },
          { type: 'text', kicker: 'My part', title: 'I designed *the candidate side.*', body: 'The onboarding journey, the job-discovery flows, and the platform screens. The constraint shaped everything: a first-time smartphone user, low literacy, patchy connection, often filling this in on someone else’s phone. Nothing could assume prior knowledge.' },
        ],
      },
      {
        label: 'Reach',
        blocks: [
          { type: 'stats', items: [ { v: '80,000+', l: 'Candidates matched' }, { v: '250+', l: 'Talukas covered' }, { v: '11,000+', l: 'Job seekers connected' } ], note: 'Programme reach, delivered by TIFAC with Sapio Analytics as implementation partner.' },
          { type: 'logos', items: [ { src: '/logos/ministry-wordmark.png', alt: 'Ministry of Science and Technology' }, { src: '/logos/samarth.png', alt: 'Samarth' }, { src: '/logos/saksham.png', alt: 'Saksham' }, { src: '/logos/mysba.png', alt: 'Swavalambi Bharat Abhiyan' } ] },
        ],
      },
      {
        label: 'Why it matters',
        blocks: [
          { type: 'quote', text: 'Fintech pays the bills. This is the work I’d point at if someone asked whether design can matter.', note: 'A screen that ends with somebody getting a job.' },
        ],
      },
    ],
  },
  {
    slug: 'securedebt',
    name: 'Secure Debt',
    title: 'Who to chase, *and who sees what.*',
    line: 'A debt-recovery workspace: admins load borrower data, spot matching records, and hand each case to a field agent with exactly the access they need.',
    company: 'Secure Debt',
    year: '2022',
    sector: 'Debt recovery · Operations',
    platforms: 'Web · admin + agent',
    accent: '#D7261E',
    cover: { src: '/securedebt/login.jpg', frame: 'browser', url: 'securedebt · all profiles' },
    thumb: '/securedebt/login.jpg',
    quick: {
      problem: 'Spreadsheets of borrowers, no priority.',
      role: 'Designed the admin and agent apps.',
      outcome: 'Upload, bucket, assign, match, control access.',
      idea: 'Access is a setting, per agent level.',
    },
    chapters: [
      {
        label: 'What made it hard',
        blocks: [
          { type: 'text', kicker: 'What made it hard', title: 'Lots of data, *very little direction.*' },
          { type: 'hard', items: [
            { p: 'Data arrives as spreadsheets', f: 'Excel upload and bulk search' },
            { p: 'Thousands of borrowers, no priority', f: 'Shortlist into a bucket, then assign' },
            { p: 'Agents should not see everything', f: 'Access levels set by the admin' },
            { p: 'One person, scattered records', f: 'Match score on name, numbers and address' },
          ] },
        ],
      },
      {
        label: 'The loop',
        blocks: [
          { type: 'steps', kicker: 'One case, start to finish', title: 'Five steps. *One recovery loop.*', items: [
            { k: 'Upload', v: 'Borrower data in from Excel.' },
            { k: 'Find', v: 'Search, bulk search, quick filters.' },
            { k: 'Bucket', v: 'Shortlist the profiles worth chasing.' },
            { k: 'Assign', v: 'Pick an agent, an access level, a category.' },
            { k: 'Match', v: 'See every record that points to the same person.' },
          ] },
        ],
      },
      {
        label: 'The screens',
        blocks: [
          { type: 'shots', product: 'Secure Debt', items: [
            { tab: 'All profiles', who: 'Admin', src: '/securedebt/dashboard.jpg', url: 'securedebt · all profiles', text: 'Every borrower in one table. Upload, bucket and bulk search sit at the top.' },
            { tab: 'Assign', who: 'Admin', src: '/securedebt/assign.jpg', url: 'securedebt · assign', text: 'Select profiles, choose an agent, set how much they can see.' },
            { tab: 'Filter', who: 'Admin', src: '/securedebt/filter.jpg', url: 'securedebt · quick filter', text: 'State, district, pincode, name, father’s name, numbers, email.' },
            { tab: 'Profile match', who: 'Admin', src: '/securedebt/profile.jpg', url: 'securedebt · profile', text: 'Matching name, number, address and alternate number, each marked good or poor match.' },
            { tab: 'Access levels', who: 'Admin', src: '/securedebt/settings.jpg', url: 'securedebt · settings', text: 'Each level switches individual fields on or off for agents.' },
            { tab: 'Agents', who: 'Admin', src: '/securedebt/agents.jpg', url: 'securedebt · agents', text: 'Add, edit, search and switch agents active or inactive.' },
            { tab: 'Agent view', who: 'Agent', src: '/securedebt/agent-dash.jpg', url: 'securedebt · my profiles', text: 'An agent sees only the profiles assigned to them.' },
            { tab: 'Agent profile', who: 'Agent', src: '/securedebt/agent-match.jpg', url: 'securedebt · profile', text: 'Full profile and matched records, minus the fields their level hides.' },
          ] },
        ],
      },
    ],
    outcome: { title: 'From a spreadsheet *to a recovery desk.*', body: 'One admin decides who is chased and who sees what. Each agent gets a short, safe list.' },
  },
];

export const workBySlug = (slug) => WORK.find((w) => w.slug === slug) || null;
