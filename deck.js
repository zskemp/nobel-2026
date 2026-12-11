"use strict";

const categories = [
  {
    id: "physics", name: "Physics", color: "#45658d", tint: "#e5ecf6", bright: "#b9ccea",
    work: "Listening to the <em>invisible universe.</em>",
    official: "High-energy astrophysical neutrinos & the IceCube observatory",
    summary: "Ghost particles. Tiny flashes. A new window on the cosmos.",
    people: [
      { name: "Francis Halzen", slug: "halzen", role: "A vision beneath the ice", image: "1-3_2-6ac4a1768f9cf-scaled.jpg" }
    ],
    puzzle: "How do you catch<br>a <em>ghost particle?</em>",
    problem: "Neutrinos have no charge and almost never stop. Yet they carry clues from faraway cosmic events.",
    question: "How do we catch one, and trace its path?",
    clue: "A rare neutrino collision in ice can create a fast-moving charged particle.",
    footnote: "Invisible visitor. A potentially visible trace.",
    hints: [
      { icon: "flash", title: "Catch a tiny flash.", text: "The charged particle gives off faint Cherenkov light.", question: "Could several sensors trace its path?" },
      { icon: "ice", title: "Go much bigger.", text: "A little block catches too few encounters. We need a LOT of clear ice.", question: "Where does nature keep that much?" },
      { icon: "shelter", title: "Hide from the noise.", text: "Atmospheric particles swamp the surface. Thick material blocks many of them.", question: "Where should we bury the sensors?" }
    ],
    hintAside: "Three steps from an elusive particle to a working detector.",
    discovery: "An observatory <em>inside the ice.</em>",
    steps: [
      ["A collision makes light", "Secondary charged particles emit Cherenkov light when moving faster than light travels in ice, not faster than light in a vacuum."],
      ["Thousands of eyes trace the visitor", "5,160 sensors span a cubic kilometre, about 1.5-2.5 km deep. Flash timing and brightness help estimate direction and energy."],
      ["Separate space from background", "Deep ice screens out many charged particles. Researchers analyse the remaining events for an astrophysical neutrino population."]
    ],
    takeaway: "Turn a kilometre of ice into a telescope.",
    contributions: "<strong>Halzen:</strong> the vision and leadership behind IceCube, built by an international collaboration.",
    limit: "Atmospheric neutrinos remain. A flash alone doesn't prove a cosmic origin.",
    closing: "A kilometre of ice became a telescope.",
    sources: [["Nobel scientific background", "https://www.nobelprize.org/prizes/physics/2026/advanced-information/"], ["How IceCube works", "https://icecube.wisc.edu/science/icecube/"]]
  },
  {
    id: "economics", name: "Economics", color: "#79629b", tint: "#ede7f4", bright: "#cdbde0",
    work: "Less boom.<br>Less bust.<br><em>More understanding.</em>",
    official: "Microeconomic foundations of macroeconomic stabilisation",
    summary: "An economy full of people, all thinking one move ahead.",
    people: [
      { name: "Robert E. Hall", slug: "hall", role: "Forward-looking households", image: "1-3_2-6acc90cf7298a-scaled.jpg" },
      { name: "Michael Woodford", slug: "woodford", role: "A framework for policy", image: "2-3_2-6acc90d665b9a-scaled.jpg" }
    ],
    puzzle: "Can we smooth<br>the <em>roller coaster?</em>",
    problem: "Slumps feed job losses. Overheated booms push up prices. Both can become a rough ride.",
    question: "How can a central bank soften these damaging highs and lows?",
    clue: "A central bank can move interest rates. People make plans years ahead.",
    footnote: "The goal is steadier employment and inflation, not preventing healthy growth.",
    hints: [
      { icon: "dial", title: "Brake or accelerator?", text: "Lower rates generally encourage spending. Higher rates cool it.", question: "Which suits a demand slump? An overheated boom?" },
      { icon: "calendar", title: "Look beyond today.", text: "Your factory loan is cheaper today. But rates might jump next month.", question: "Would years of lower rates change your decision more?" },
      { icon: "bank", title: "Make the path clear.", text: "A bank can explain how it will respond to changing conditions.", question: "Could a believable plan change decisions now?" }
    ],
    hintAside: "Each clue adds another piece to the policy puzzle.",
    discovery: "Policy works through<br><em>people's expectations.</em>",
    steps: [
      ["Hall: people plan ahead", "Spending reflects expected future resources, not just today's income. Under specific assumptions, predictable news is already reflected in spending; borrowing constraints matter too."],
      ["Woodford: connect the moving parts", "New Keynesian models link forward-looking spending, slow price adjustment and interest-rate policy to changes in output, jobs and inflation."],
      ["Shape expectations, not just today's rate", "Expected real borrowing costs influence decisions now. Credible, conditional communication works alongside actual policy to help stabilise the economy."]
    ],
    takeaway: "A steadier ride starts with forward-looking people.",
    contributions: "<strong>Hall:</strong> consumption. <strong>Woodford:</strong> stabilisation policy built on individual decisions.",
    limit: "Communication is only part of the prize. Supply shocks and imperfect models still create hard trade-offs.",
    closing: "The formal award: the Sveriges Riksbank Prize in Economic Sciences in Memory of Alfred Nobel.",
    sources: [["Nobel explanation", "https://www.nobelprize.org/prizes/economic-sciences/2026/popular-information/"], ["Scientific background", "https://www.nobelprize.org/prizes/economic-sciences/2026/advanced-information/"]]
  },
  {
    id: "chemistry", name: "Chemistry", color: "#a35462", tint: "#f5e5e7", bright: "#dfb6bf",
    work: "When chemistry<br>chooses a <em>side.</em>",
    official: "Nonlinear effects & autocatalysis in asymmetric synthesis",
    summary: "Two mirror images. One desired product. A tiny bias that grows.",
    people: [
      { name: "Henri B. Kagan", slug: "kagan", role: "The nonlinear insight", image: "1-3_2-6ac5fc65d9f4a-scaled.jpg" },
      { name: "Kenso Soai", slug: "soai", role: "The feedback loop", image: "2-3_2-6ac5fc6d518be-scaled.jpg" }
    ],
    puzzle: "How do we make<br>the <em>right mirror image?</em>",
    problem: "Molecules can come in mirror-image forms, like gloves. For a medicine, one hand may help; the other may act differently.",
    question: "Can we make the hand we want, instead of sorting both afterward?",
    clue: "A catalyst is a reusable reaction helper. A chiral helper can favour one hand.",
    footnote: "Same atoms, different 3D arrangement. Biological receptors can tell the difference.",
    hints: [
      { icon: "team", title: "Helpers team up.", text: "Some mixtures give a surprisingly one-sided product. Paired helpers can work differently.", question: "What if opposite pairs barely work?" },
      { icon: "pairs", title: "Sideline the opposites.", text: "Toy model: 6 R + 4 L make four inactive R-L pairs, leaving two R free.", question: "Which hand is still working?" },
      { icon: "feedback", title: "Let the product help.", text: "In Soai's reaction, new product helps make more of its own hand.", question: "With amplification too, how does that advantage grow?" }
    ],
    hintAside: "These explanations use teaching analogies, not a literal reaction mechanism.",
    discovery: "A small preference.<br><em>A powerful feedback loop.</em>",
    steps: [
      ["Why one hand matters", "Enantiomers are molecular mirror images. Chiral enzymes and receptors can respond differently to each, making selectivity important in manufacturing."],
      ["Kagan: amplify the preference", "Catalyst assemblies differ in activity. Product purity need not track catalyst purity proportionally, helping chemists understand and improve reactions."],
      ["Soai: add a feedback loop", "A product-derived zinc alkoxide catalyses further production. Asymmetric autocatalysis plus nonlinear amplification can yield nearly one-handed product."]
    ],
    takeaway: "Make the desired hand, not a sorting problem.",
    contributions: "<strong>Kagan:</strong> nonlinear selectivity. <strong>Soai:</strong> self-reinforcing asymmetric catalysis.",
    limit: "A teaching model, not a universal drug-making recipe or proof of life's origins. Nonlinear effects can also reduce selectivity.",
    closing: "A little imbalance can become a very big difference.",
    sources: [["Nobel explanation", "https://www.nobelprize.org/prizes/chemistry/2026/popular-information/"], ["Scientific background", "https://www.nobelprize.org/prizes/chemistry/2026/advanced-information/"]]
  },
  {
    id: "peace", name: "Peace", color: "#a46635", tint: "#f5eadc", bright: "#dfc19e",
    work: "When power<br>isn't the <em>last word.</em>",
    official: "Advancing peace through international law & accountability",
    summary: "Evidence, fair process and human dignity, beyond borders.",
    people: [
      { name: "Navi Pillay", slug: "pillay", role: "Peace requires justice", image: "1-3_2-6ac899c506809-scaled.jpg" }
    ],
    puzzle: "Who holds the<br><em>powerful accountable?</em>",
    problem: "A powerful official is implicated in grave abuses. Their own government refuses a credible investigation.",
    question: "What would fair accountability need?",
    clue: "Build a fair system. Demand evidence. Don't assume guilt.",
    footnote: "A fictional, non-graphic discussion. Design a fair system; no legal vocabulary required.",
    hints: [
      { icon: "world", title: "Beyond the border.", text: "The national system won't act. An international court may have authority.", question: "What independent route could exist?" },
      { icon: "evidence", title: "Follow the evidence.", text: "\"I didn't do it myself.\" Rank alone isn't guilt, but responsibility can extend beyond the act.", question: "What evidence would you ask for?" },
      { icon: "care", title: "Recognise the harm.", text: "Serious nonfatal harm can count too. Genocide requires specific intent and other elements.", question: "Why does explicit legal recognition matter?" }
    ],
    hintAside: "These are discussion prompts, not a test of hidden legal knowledge.",
    discovery: "Accountability<br><em>beyond impunity.</em>",
    steps: [
      ["Create an independent route", "International courts can reach beyond national protection, but each must have jurisdiction over the particular case."],
      ["Prove responsibility fairly", "Reliable evidence can establish responsibility beyond personally committing an act. Allegations and official titles alone cannot."],
      ["Recognise overlooked harms", "Pillay contributed to landmark recognition that sexual violence can constitute genocide when the required intent and other elements are established."]
    ],
    takeaway: "Power should not have the final word.",
    contributions: "<strong>Navi Pillay:</strong> landmark judgments, human-rights work and stronger international accountability.",
    limit: "This honours a career, not one discovery. Courts need jurisdiction and enforcement; justice cannot guarantee peace.",
    closing: "A fair system must protect against both impunity and presumed guilt.",
    sources: [["Nobel Peace Prize rationale", "https://www.nobelprize.org/prizes/peace/2026/press-release/"], ["Akayesu judgment explained", "https://unictr.irmct.org/en/news/historic-judgement-finds-akayesu-guilty-genocide"]]
  },
  {
    id: "medicine", name: "Medicine", color: "#4b765d", tint: "#e4eee2", bright: "#b9d1ae",
    work: "A little light.<br>A <em>new view of the brain.</em>",
    official: "Light-gated ion channels & optogenetics",
    summary: "How a sun-seeking alga gave neuroscientists a switch for selected nerve cells.",
    people: [
      { name: "Karl Deisseroth", slug: "deisseroth", role: "The neuronal leap", image: "1-3_2-scaled.jpg" },
      { name: "Peter Hegemann", slug: "hegemann", role: "The algal mystery", image: "2-3_2-scaled.jpg" },
      { name: "Georg Nagel", slug: "nagel", role: "The molecular switch", image: "3-3_2-scaled.jpg" }
    ],
    puzzle: "Could a neuron have<br>a <em>light switch?</em>",
    problem: "Watching a neuron doesn't tell us what it causes. We need to switch on chosen cells, not all their neighbours.",
    question: "Could we give just those neurons a switch?",
    clue: "A tiny alga swims toward light. It turns sunshine into action almost instantly.",
    footnote: "It doesn't glow. The mystery is how it senses light so quickly.",
    hints: [
      { icon: "alga", title: "Sunshine to current.", text: "Light triggers an electrical current. Charged ions cross the alga's membrane.", question: "What could open a path for them?" },
      { icon: "gate", title: "A light-operated gate.", text: "One protein senses light AND opens an ion channel.", question: "Does it need the whole alga?" },
      { icon: "gene", title: "Borrow the recipe.", text: "Give another cell the gene, and it makes the light-sensitive protein too.", question: "What other cells run on electricity?" },
      { icon: "neuron", title: "Pick your cells.", text: "The channel can trigger a nerve impulse. Only cells with the protein respond.", question: "What if just our chosen neurons made it?" }
    ],
    hintAside: "Four steps from a curious alga to a new experiment.",
    discovery: "Meet <em>optogenetics.</em>",
    steps: [
      ["Find nature's switch", "Hegemann and Nagel established that algal channelrhodopsins are directly light-gated ion channels: sensor and gate in one protein."],
      ["Put it in a neuron", "Deisseroth's team and collaborators introduced channelrhodopsin-2 into neurons. Blue light opens it; the current can trigger a nerve impulse."],
      ["Test a chosen circuit", "Genetic targeting selects which cells make the protein. Light then controls their activity with millisecond precision."]
    ],
    takeaway: "An algal protein becomes a switch for selected neurons.",
    contributions: "<strong>Hegemann + Nagel:</strong> the channel. <strong>Deisseroth and collaborators:</strong> neuronal control.",
    limit: "Activation tests sufficiency, not necessity. Gene delivery and light access are still required.",
    closing: "Curiosity about sunlight helped illuminate the brain.",
    sources: [["Nobel explanation", "https://www.nobelprize.org/prizes/medicine/2026/popular-information/"], ["Original neuronal-control paper", "https://www.nature.com/articles/nn1525"]]
  }
];

const literature = {
  id: "literature", name: "Literature", color: "#a34d4d", tint: "#f4e3df", bright: "#ddb6ae",
  people: [
    { name: "Anne Carson", slug: "carson", role: "Poet, classicist & translator", image: "1-3_2-6ac7705550d4e-scaled.jpg" }
  ]
};
const prizeCategories = [...categories, literature];

const phases = [
  { id: "laureates", label: "The laureates" },
  { id: "challenge", label: "The challenge" },
  { id: "clues", label: "Follow the clues" },
  { id: "discovery", label: "The discovery" }
];

const drawings = {
  physics: `<ellipse class="wash" cx="148" cy="78" rx="72" ry="50"/><path d="M14 101 105 74m-29 2 28-2-22 19M183 48l90-29M195 93l74 27" stroke-dasharray="4 7"/><path d="M112 92c-6-13-5-40 12-51 18-13 42-4 46 16 4 17-2 29-8 43l-10-8-10 12-10-10-12 9z"/><circle cx="134" cy="61" r="2"/><circle cx="152" cy="59" r="2"/><path class="gold" d="m193 61 8-7-1 11 11 2-10 5 5 10-10-6-7 9 2-12-11-3 11-2z"/><text x="20" y="139">a very elusive messenger</text>`,
  medicine: `<ellipse class="wash" cx="153" cy="78" rx="51" ry="43"/><path d="M128 43c-20 1-30 20-23 39s31 36 49 24 28-43 10-59c-8-7-22-9-36-4z"/><path d="M113 47C92 19 72 29 62 12m62 28C116 9 103 16 95 3"/><circle class="gold" cx="151" cy="57" r="7"/><path d="m213 22-36 29m49-3-46 15m47 13-46-2"/><circle class="gold" cx="241" cy="32" r="12"/><path class="gold" d="m241 10 1-7m16 13 6-5m-2 22 9 1m-15 17 6 6"/><path d="M118 74c10-7 19-4 25 6m-20 10c6-4 14-1 17 3"/><text x="26" y="140">a tiny sun-seeker</text>`,
  chemistry: `<ellipse class="wash" cx="88" cy="79" rx="50" ry="49"/><ellipse class="wash" cx="216" cy="79" rx="50" ry="49"/><path d="M152 12v119" stroke-dasharray="4 7"/><g id="left-hand"><path d="M61 113c-6-17-16-29-17-38-1-8 9-9 13-2l8 13-8-47c-2-12 9-14 11-3l7 32-1-45c0-11 11-12 12 0l3 44 5-38c2-12 12-9 11 2l-3 39 8-25c4-10 13-5 10 5l-13 51-6 15"/><path class="gold" d="m64 124 35 1"/></g><g transform="translate(304 0) scale(-1 1)"><path d="M61 113c-6-17-16-29-17-38-1-8 9-9 13-2l8 13-8-47c-2-12 9-14 11-3l7 32-1-45c0-11 11-12 12 0l3 44 5-38c2-12 12-9 11 2l-3 39 8-25c4-10 13-5 10 5l-13 51-6 15"/><path class="gold" d="m64 124 35 1"/></g><text x="77" y="149">L</text><text x="212" y="149">R</text>`,
  economics: `<path class="wash" d="M25 121V60l45-37 40 95 40-94 43 90 40-100 44 64v43z"/><path d="M23 13v111h257"/><path d="m29 64 41-41 40 95 40-94 43 90 40-100 44 64"/><path class="gold" d="M28 85c30-28 41-30 69-9s40 16 62 0 39-22 61-9 35 12 55-2" stroke-width="3"/><text x="51" y="148">a gentler ride?</text>`,
  peace: `<ellipse class="wash" cx="153" cy="78" rx="72" ry="48"/><path d="M151 29v90m-36 9h75M90 42l121-5m-61-20v17M95 43 72 88h47L95 43zm111-5-23 46h47l-24-46z"/><path d="M72 88c8 21 38 22 47 0m64-4c8 22 39 22 47 0"/><circle class="gold" cx="151" cy="26" r="7"/><path class="gold" d="m35 45 4-10 4 10 10 4-10 4-4 10-4-10-10-4z"/><text x="73" y="150">evidence, not power</text>`
};

const icons = {
  flash: `<ellipse class="wash" cx="82" cy="56" rx="49" ry="31"/><path stroke-dasharray="3 5" d="m8 77 57-23"/><path class="gold" d="m78 18 5 24 24-8-16 20 21 14-27-1-3 24-11-23-23 9 14-22-19-12 25 1z"/><circle cx="128" cy="25" r="7"/><circle cx="134" cy="78" r="7"/><path d="m112 41 11-10m-9 36 13 7"/>`,
  ice: `<ellipse class="wash" cx="83" cy="72" rx="63" ry="23"/><path class="paper-fill" d="m27 64 26-21 17-28 25 30 18-8 22 28-29 26-52-5z"/><path d="m53 43 19 13 23-11M70 15l2 41-18 30m18-30 34 35 7-54"/><path class="gold" d="M12 69c13-9 20 8 33 0s20 8 33 0 20 8 33 0 20 8 37 0M18 94c10-7 15 6 25 0m74 2c10-7 15 6 25 0"/>`,
  shelter: `<path class="wash" d="M18 46q63-25 124 0v48H18z"/><path d="M13 44q67-24 134 0M17 51h126"/><path stroke-dasharray="3 5" d="m30 7 11 31M81 4v30m49-25-10 29"/><path class="gold" d="m38 24 3 14-11-6m47-10 4 12 5-12m-5 41v20"/><circle class="paper-fill" cx="81" cy="85" r="10"/><path d="m56 70-12 4m60-4 12 4"/>`,
  alga: `<ellipse class="wash" cx="72" cy="63" rx="41" ry="31"/><path d="M58 34C39 12 32 26 20 9m47 23C62 11 52 15 49 4M64 33c-28 5-31 34-13 51 24 22 48-5 46-26S80 29 64 33z"/><circle class="gold-fill" cx="78" cy="49" r="5"/><path d="m47 62 12-5m-4 17 13 3"/><path class="gold" d="m110 59 9-21 8 38 10-25 15 1"/><circle cx="131" cy="22" r="9"/><path class="gold" d="M131 7V2m15 17 7-1m-13-7 4-5"/>`,
  gate: `<ellipse class="wash" cx="82" cy="56" rx="50" ry="34"/><path d="M12 48h48m39 0h49M12 70h48m39 0h49"/><path class="paper-fill" d="M61 38h10v41H61zm28 0h10v41H89z"/><path class="gold" d="m80 6 8 12-10 10 9 7M80 44v42m-6-8 6 8 6-8"/><circle cx="40" cy="27" r="7"/><path d="M36 27h8m-4-4v8"/><circle cx="117" cy="88" r="7"/><path d="M113 88h8m-4-4v8"/>`,
  gene: `<ellipse class="wash" cx="112" cy="61" rx="29" ry="31"/><path d="M31 8c-29 22 29 29 0 51s29 28 0 45M51 8c29 22-29 29 0 51s-29 28 0 45m-23-83h26M31 38h20M30 66h23M27 86h28"/><path class="gold" d="M69 56h24m-8-7 8 7-8 7"/><path d="M120 32c-25-4-37 25-23 44s41 8 40-11-4-28-17-33z"/><path class="gold" d="m110 49 8 9-9 12"/><path d="m137 17 8-8m-3 24 11-1"/>`,
  neuron: `<path class="faint" d="m17 16 15 13-7 15m7-15 17-5M8 80l19-9 16 11m-16-11-4-15m108-43-5 19 17 8m-17-8-15 5m21 57-8-17 12-12m-12 12-18 2"/><ellipse class="wash" cx="80" cy="55" rx="28" ry="28"/><path d="m64 41-9-13-18 2m18-2 2-16m37 35 13-16-2-15m2 15 16-2M65 67 50 82l-18 1m18-1-1 16m46-35 15 9 22-3"/><path class="paper-fill" d="m66 39 16-4 15 16-5 17-19 6-13-17z"/><circle class="gold-fill" cx="79" cy="54" r="6"/><path class="gold" d="m78 7 5 15-9 6m24 52 10 7 12-1"/>`,
  team: `<ellipse class="wash" cx="80" cy="57" rx="55" ry="31"/><circle class="paper-fill" cx="50" cy="54" r="16"/><circle class="paper-fill" cx="83" cy="54" r="16"/><path class="gold" d="M102 54h25m-8-7 8 7-8 7"/><path d="m36 24 9 6m44-14-2 12M66 79v10"/><text x="44" y="60">R</text><text x="78" y="60">L</text><path d="m134 41 8 13-8 13"/>`,
  pairs: `<path class="faint" d="M8 9h103v86H8z"/><g class="faint"><path d="M20 30h18m28 0h18M20 73h18m28 0h18"/><circle cx="20" cy="30" r="12"/><circle cx="42" cy="30" r="12"/><circle cx="71" cy="30" r="12"/><circle cx="93" cy="30" r="12"/><circle cx="20" cy="73" r="12"/><circle cx="42" cy="73" r="12"/><circle cx="71" cy="73" r="12"/><circle cx="93" cy="73" r="12"/><text x="15" y="35">R</text><text x="38" y="35">L</text><text x="66" y="35">R</text><text x="89" y="35">L</text><text x="15" y="78">R</text><text x="38" y="78">L</text><text x="66" y="78">R</text><text x="89" y="78">L</text></g><circle class="wash" cx="137" cy="30" r="17"/><circle class="wash" cx="137" cy="73" r="17"/><circle cx="137" cy="30" r="13"/><circle cx="137" cy="73" r="13"/><text x="132" y="35">R</text><text x="132" y="78">R</text><path class="gold" d="m121 9 3 7m27-4-5 6m4 69 5 5"/>`,
  feedback: `<ellipse class="wash" cx="79" cy="59" rx="51" ry="32"/><path class="paper-fill" d="M27 32h20m-16 0v22L16 81q-3 8 6 8h30q8 0 4-8L43 54V32M102 29h18m-14 0v19l-15 29q-3 8 5 8h29q8 0 4-8l-13-29V29"/><path d="M23 70h26m50-3h23"/><path class="gold" d="M53 20q35-25 61-3m-12-2 12 2-3-12M108 94q-34 18-55-1m12 0-12 0 3 10"/><path d="M65 52h15m-6-6 6 6-6 6"/><text x="29" y="84">R</text><text x="102" y="80">R</text>`,
  dial: `<ellipse class="wash" cx="80" cy="57" rx="47" ry="37"/><path d="M34 79a49 49 0 1 1 92 0M47 75a35 35 0 1 1 66 0"/><path d="m79 22 1 9m-29 2 6 7m49-7-6 7"/><path class="gold" d="m80 67 22-27"/><circle class="paper-fill" cx="80" cy="67" r="7"/><path d="M15 66h14m-7-7v14m111-7h14"/><text x="53" y="99">steady...</text>`,
  calendar: `<rect class="wash" x="30" y="20" width="100" height="70" rx="15"/><path class="paper-fill" d="M25 25h78v63H25z"/><path d="M25 43h78M43 16v18m41-18v18m-46 38 10-13 12 4 14-13"/><circle class="paper-fill" cx="115" cy="70" r="26"/><path class="gold" d="M115 53v18l12 6"/><path d="m118 11 7 4m10 11 8-2"/><path class="gold" d="M42 96h43m-7-6 7 6-7 6"/>`,
  bank: `<ellipse class="wash" cx="66" cy="66" rx="48" ry="29"/><path class="paper-fill" d="m17 44 45-25 44 25zM21 88h82v8H21z"/><path d="M30 50v33m20-33v33m23-33v33m20-33v33"/><path class="paper-fill" d="M101 8h47v35h-16l-12 12V43h-19z"/><path class="gold" d="m109 32 9-13 8 8 13-9"/><path d="M39 10v-6m-15 15-7-4"/>`,
  world: `<circle class="wash" cx="71" cy="52" r="41"/><circle cx="71" cy="52" r="37"/><ellipse cx="71" cy="52" rx="17" ry="37"/><path d="M34 52h74M41 31q31 15 60 0M41 73q30-16 59 0"/><path class="paper-fill" d="m103 70 21-14 23 14zM106 94h38m-32-20v15m12-15v15m12-15v15"/><path class="gold" d="m128 22 4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z"/>`,
  evidence: `<rect class="wash" x="30" y="12" width="76" height="80" rx="15"/><path class="paper-fill" d="M37 9h52l17 18v65H37z"/><path d="M89 9v20h17M49 40h40M49 53h29M49 67h15"/><circle class="paper-fill" cx="108" cy="67" r="23"/><path d="m124 84 19 18"/><path class="gold" d="m97 66 8 8 14-18"/><path d="m18 30 7 5m-8 23 9-2"/>`,
  care: `<ellipse class="wash" cx="81" cy="54" rx="45" ry="37"/><path class="paper-fill" d="M80 12q21 13 41 13v30q-3 27-41 42-38-15-41-42V25q21 0 41-13z"/><path class="gold" d="M80 73 59 51c-16-21 15-33 21-11 7-22 37-10 21 11z"/><path d="m21 22 4 6m113 6 8-2m-13 43 6 5"/>`,
  sparkle: `<path class="gold" d="m79 12 9 29 31 8-30 10-10 32-9-31-30-10 30-10z"/><path d="m28 17 3 8 9 3-9 3-3 9-3-9-9-3 9-3zm102 54 3 8 9 3-9 3-3 9-3-9-9-3 9-3z"/>`,
  orbit: `<circle class="wash" cx="80" cy="53" r="26"/><circle cx="80" cy="53" r="5"/><ellipse cx="80" cy="53" rx="60" ry="19" transform="rotate(-25 80 53)"/><ellipse cx="80" cy="53" rx="19" ry="44" transform="rotate(-25 80 53)"/><circle class="gold-fill" cx="131" cy="29" r="5"/>`,
  leaf: `<path class="wash" d="M45 87C22 45 64 14 114 16c3 48-28 83-69 71z"/><path d="M34 99 97 33M47 86C25 47 65 15 114 16c2 48-25 81-67 70zm15-16 1-25m15 10 20-1M48 84l28 1"/>`,
  molecule: `<path d="m34 65 39-41 48 22-17 39-70-20zM73 24l31 61"/><circle class="wash" cx="34" cy="65" r="15"/><circle class="paper-fill" cx="73" cy="24" r="11"/><circle class="wash" cx="121" cy="46" r="13"/><circle class="gold-fill" cx="104" cy="85" r="9"/>`
};

const scenes = {
  physics: `<path class="wash" d="M12 81q94-20 177-12t197-2v106H12z"/><path class="paper-fill" d="m12 77 56-9 48-30 50 22 61-12 55 15 51-19 53 24v94H12z"/><path class="wash" d="m12 94 82-8 81 7 91-12 120 4v77H12z"/><path d="m12 77 56-9 48-30 50 22 61-12 55 15 51-19 53 24M12 162h374"/><path class="faint" d="m12 173 30-6 28 8 34-5 36 7 35-6 39 5 36-8 39 7 34-6 33 6 30-7"/><path class="paper-fill" d="M246 48V25h33v25m-38-22 22-16 23 16M260 48V36h8"/><path d="M291 49V8m0 1 18 6-18 5"/><g class="faint"><path d="M128 82v65m34-66v69m34-69v69m34-69v69m34-69v69"/><path d="M128 98h136m-136 22h136m-136 22h136" stroke-dasharray="2 8"/></g><g class="gold-fill">${[128, 162, 196, 230, 264].map(x => [97, 119, 142].map(y => `<circle cx="${x}" cy="${y}" r="3"/>`).join("")).join("")}</g><path class="gold" d="m34 10 133 113m-11-22 11 22-23-8" stroke-dasharray="4 6"/><path class="gold" d="m184 103 4 10 11 2-10 5 2 11-8-8-10 5 4-11-8-7 12-1z"/><text x="20" y="199">South Pole land ice</text><text x="241" y="199">1.5-2.5 km deep</text>`,
  medicine: `<path class="wash" d="M168 32c61-40 129 6 112 72s-98 70-127 19-24-66 15-91z"/><path class="faint" d="m29 40 14 14-3 23m3-23 25-4m250-26-10 26 21 16m-21-16-25 5m39 91-18-18 6-18m-6 18-22 3"/><path d="m180 69-22-30-28-6m28 6 5-25m51 61 24-35 29-8m-29 8-1-24m-55 87-33 33-27 4m27-4 1 28m69-53 34 26 53-4"/><path class="paper-fill" d="m185 62 25-4 23 25-11 28-31 8-20-26z"/><circle class="gold-fill" cx="202" cy="88" r="10"/><path class="gold" d="m36 13 111 57m-44-13 44 13-28-32M247 121h75m-15-9 15 9-15 9"/><text x="22" y="186">light</text><text x="136" y="186">chosen neuron</text><text x="298" y="186">signal!</text>`,
  chemistry: `<ellipse class="wash" cx="287" cy="89" rx="77" ry="60"/><circle class="paper-fill" cx="54" cy="75" r="22"/><circle class="paper-fill" cx="82" cy="103" r="18"/><text x="47" y="82">R</text><text x="76" y="109">L</text><path class="gold" d="M117 88h66m-13-10 13 10-13 10M235 33q64-41 110 7m-17-1 17 1-2-17M345 145q-64 39-112-2m17 0h-17l2 17"/><g>${[[253,68],[292,65],[330,85],[269,109],[309,121]].map(([x,y])=>`<circle class="paper-fill" cx="${x}" cy="${y}" r="17"/><text x="${x-6}" y="${y+6}">R</text>`).join("")}</g><text x="20" y="186">a small bias</text><text x="231" y="186">a bigger preference</text>`,
  economics: `<path class="wash" d="M26 144V79l48-54 44 119 48-119 48 119 48-119 51 92 59-87v114z"/><path class="faint" d="m26 79 48-54 44 119 48-119 48 119 48-119 51 92 59-87"/><path class="gold" stroke-width="3" d="M26 100c39-34 55-32 89-10s56 23 91 0 54-22 86-4 50 15 80-3"/><path d="M21 13v142h358"/><circle class="paper-fill" cx="115" cy="90" r="5"/><circle class="paper-fill" cx="206" cy="90" r="5"/><circle class="paper-fill" cx="292" cy="86" r="5"/><text x="71" y="187">less boom. less bust.</text><text x="284" y="187">more steady.</text>`,
  peace: `<ellipse class="wash" cx="200" cy="87" rx="105" ry="70"/><path d="M200 37v98m-40 9h80M133 53l137-5m-70-25v20m-62 11-24 43h49zm128-5-24 44h49zM114 97q24 29 49 0m79-4q24 29 49 0"/><circle class="gold-fill" cx="200" cy="33" r="7"/><path class="gold" d="M103 145c-42-10-63-47-49-91m10 15L46 58m13 30L41 80m26 26-20-2m34 20-20 4m236 17c42-10 63-47 49-91m-10 15 18-11m-13 30 18-8m-26 26 20-2m-34 20 20 4"/><text x="74" y="186">evidence + fair process</text>`
};

function illustration(name, className = "hint-illustration") {
  return `<svg class="ink-drawing ${className}" viewBox="0 0 160 105" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

function sideDoodles(category) {
  const motif = { physics: "orbit", medicine: "leaf", chemistry: "molecule", economics: "sparkle", peace: "leaf", literature: "sparkle" }[category.id];
  return `<div class="margin-doodles" aria-hidden="true">${illustration(motif, "margin-doodle doodle-one")}${illustration("sparkle", "margin-doodle doodle-two")}</div>`;
}

function discoveryVisual(category) {
  return `<svg class="ink-drawing discovery-illustration" viewBox="0 0 400 210" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${scenes[category.id]}</svg>`;
}

function sketch(category) {
  return `<svg class="science-sketch" viewBox="0 0 304 160" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${drawings[category.id]}</svg>`;
}

function eyebrow(category, index, label) {
  return `<div class="eyebrow category-eyebrow"><span>${String(index + 1).padStart(2, "0")} / ${category.name}</span><span class="tiny-line"></span><span>${label}</span></div>`;
}

function portrait(person, category) {
  const url = `https://www.nobelprize.org/prizes/${category.id === "economics" ? "economic-sciences" : category.id}/2026/${person.slug}/facts/`;
  return `<figure class="portrait"><a class="portrait-link" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${person.name}, official Nobel biography"><img src="https://www.nobelprize.org/uploads/2026/10/${person.image}" alt="Official Nobel illustration of ${person.name}, by Niklas Elmehed" width="600" height="700" decoding="async" referrerpolicy="no-referrer"></a><span class="portrait-error" hidden>Portrait couldn't load. Check your internet connection.<button type="button" class="retry-portrait">Retry portrait</button></span><figcaption><span class="portrait-name">${person.name}</span><span class="portrait-role">${person.role}</span></figcaption></figure>`;
}

function winnerSlide(category, index) {
  return `<div class="slide-inner winner-layout"><div class="winner-copy"><div class="intro-tag"><span aria-hidden="true">&#10035;</span> BIG IDEAS. LITTLE MOMENTS OF WONDER.</div>${eyebrow(category, index, "2026")}<h1 class="display-title" id="${category.id}-laureates-title">${category.work}</h1><p class="work-description">${category.official}</p><p class="work-description">${category.summary}</p><div class="winner-footer"><span class="little-seal" aria-hidden="true">N</span><span>A discovery worth thinking through, together.</span></div></div><div class="portrait-stage"><span class="portrait-note" aria-hidden="true">meet the minds behind it</span><span class="sketch-star" aria-hidden="true">&#10035;</span><div class="portrait-gallery" data-count="${category.people.length}">${category.people.map(person => portrait(person, category)).join("")}</div><p class="portrait-credit">Illustrations: Niklas Elmehed &copy; Nobel Prize Outreach<br>Official portraits from NobelPrize.org</p></div></div>`;
}

function challengeSlide(category, index) {
  return `<div class="slide-inner challenge-layout"><div class="challenge-copy">${eyebrow(category, index, "The challenge")}<h2 class="display-title" id="${category.id}-challenge-title">${category.puzzle}</h2><p class="problem-text">${category.problem}</p><p class="big-question">${category.question}</p><div class="discussion-label">Pause here. What would you try?</div></div><aside class="clue-note" aria-label="Your opening clue"><div class="eyebrow">A curious little clue</div>${sketch(category)}<p class="clue-text">${category.clue}</p><p class="clue-footnote">${category.footnote}</p></aside></div>`;
}

function hintSlide(category, index) {
  return `<div class="slide-inner"><div class="hints-header"><div>${eyebrow(category, index, category.id === "peace" ? "Think it through" : "The trail")}<h2 class="hints-title" id="${category.id}-clues-title">${category.id === "peace" ? "Build a fairer system." : "One little clue at a time."}</h2></div><p class="hints-status"><span class="revealed-count">0</span> / ${category.hints.length} revealed</p></div><ol class="hint-grid" data-count="${category.hints.length}">${category.hints.map((hint, hintIndex) => `<li class="hint-card"><button class="hint-cover" type="button" data-hint="${hintIndex}" aria-label="Reveal clue ${hintIndex + 1}" ${hintIndex > 0 ? "disabled" : ""}><span class="hint-index">${category.id === "peace" ? "PROMPT" : "CLUE"} ${String(hintIndex + 1).padStart(2, "0")}</span><span class="question-mark" aria-hidden="true">?</span><span class="locked-caption">${hintIndex === 0 ? "Click here, or press next" : "A little patience..."}</span></button><div class="hint-content" hidden><span class="hint-index">${category.id === "peace" ? "PROMPT" : "CLUE"} ${String(hintIndex + 1).padStart(2, "0")}</span>${illustration(hint.icon)}<h3>${hint.title}</h3><p>${hint.text}</p><p class="hint-question">${hint.question}</p></div></li>`).join("")}</ol><div class="hint-footer"><span>${category.hintAside}</span><span><strong>Think out loud.</strong> Ordinary-language answers welcome.</span></div></div>`;
}

function discoverySlide(category, index) {
  return `<div class="slide-inner"><div class="discovery-heading"><div>${eyebrow(category, index, "The discovery")}<h2 class="discovery-title" id="${category.id}-discovery-title">${category.discovery}</h2></div><span class="aha-stamp" aria-hidden="true">aha!</span></div><div class="discovery-layout"><ol class="mechanism">${category.steps.map(([title, text]) => `<li><div><h3>${title}</h3><p>${text}</p></div></li>`).join("")}</ol><aside><div class="discovery-result"><span class="eyebrow">The big idea</span>${discoveryVisual(category)}<p class="takeaway">${category.takeaway}</p><p class="contributions">${category.contributions}</p></div><p class="reality-check"><strong>A little precision.</strong> ${category.limit}</p></aside></div><div class="source-row"><span>Go a little deeper</span>${category.sources.map(([label, url]) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} &nearr;</a>`).join("")}</div><p class="closing-note">${category.closing}</p></div>`;
}

function literatureSlide(category, index) {
  return `<div class="slide-inner literature-layout"><div class="literature-copy">${eyebrow(category, index, "A story, not a puzzle")}<div class="literature-author">${portrait(category.people[0], category)}</div><h2 class="display-title" id="literature-story-title">Let the monster<br><em>tell the story.</em></h2><p class="literature-book"><cite>Autobiography of Red</cite> <span>(1998)</span></p><p class="literature-description">A novel in verse: Geryon, a red, winged outsider, becomes a young photographer who falls in love with Heracles.</p><p class="literature-importance"><strong>Why it matters.</strong> Carson blends ancient myth, poetry, fiction and scholarship, moving the emotional spotlight from the celebrated hero to the supposed monster.</p><p class="literature-note">The prize honours her whole body of work, not just this book.</p><div class="source-row"><a href="https://www.nobelprize.org/prizes/literature/2026/bio-bibliography/" target="_blank" rel="noopener noreferrer">Read about Carson's work &nearr;</a></div></div><div class="literature-art"><p class="character-note">an old myth. a different pair of eyes.</p><svg class="character-sketch" viewBox="0 0 600 380" role="img" aria-labelledby="characters-title characters-description"><title id="characters-title">Geryon and Heracles</title><desc id="characters-description">Original playful interpretations of Carson's modern characters: a red, winged Geryon holding a camera and a human Heracles in a golden jacket. These are not depictions of the ancient three-bodied Geryon.</desc><ellipse fill="#eac9c1" opacity=".6" cx="176" cy="188" rx="122" ry="130"/><ellipse fill="#e7d9b4" opacity=".6" cx="430" cy="192" rx="104" ry="126"/><g stroke="#483b38" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path fill="#ba6765" d="M143 178C87 100 59 125 82 166c-35-9-26 27 9 44-27 4-5 33 49 23m69-55c56-78 84-53 61-12 35-9 26 27-9 44 27 4 5 33-49 23"/><path fill="none" stroke="#f4e3df" d="m138 208-48-56m47 70-41-34m117 19 48-55m-47 70 40-34"/><path fill="#747282" d="m143 250-4 74h27l12-48 12 48h27l-8-74z"/><path fill="#f8f5ed" d="m138 321-13 13q-4 10 11 10h31v-23m23 0v23h36q11-3 3-10l-13-13"/><path fill="#d58a80" d="M144 168q-14 17-11 38l4 55q36 10 79-1l-1-55q0-24-18-37z"/><path fill="#d58a80" d="M143 196c-16-2-29 17-23 35 5 15 24 11 33 0m55-37c19 0 29 18 23 34-4 13-21 12-29 3"/><path fill="#d58a80" d="M137 102c-12 12-10 48 5 61 19 18 58 11 67-10 9-22 8-46-10-58-19-13-45-8-62 7z"/><path fill="#483b38" d="M130 118q-5-49 36-49 50-8 52 47l-15-13-4 13-13-14-6 10-13-9-11 13-8-8z"/><path fill="none" d="m151 135 3 1m32-1 3-1m-28 16q10 8 21-1"/><path fill="#f8f5ed" d="M147 213h59v36h-59z"/><circle fill="#747282" cx="178" cy="231" r="13"/><circle fill="#e7d9b4" cx="178" cy="231" r="6"/><path fill="none" d="m153 173 4 40m40-40-3 40m-41 8h5"/><path fill="#667a76" d="m396 255-6 70h26l14-52 9 52h26l-7-70z"/><path fill="#f8f5ed" d="m389 322-12 12q-5 10 9 10h32v-22m21 0v22h37q12-3 3-10l-14-12"/><path fill="#c6a657" d="M397 169q-19 6-22 33l9 61q39 9 81-2l8-58q-3-31-24-35z"/><path fill="#ead0b6" d="M395 192c-14 7-25 34-18 46 7 11 19 6 22-5m57-37c15 7 23 30 18 42-5 11-21 8-25-3"/><path fill="#f8f5ed" d="m416 172 14 65 14-65"/><path fill="#ead0b6" d="M397 104q-13 33 4 53c15 18 48 17 61-5 11-21 10-45-5-58-22-20-50-8-60 10z"/><path fill="#66513d" d="M390 119q-10-21 2-30-2-17 16-18 10-15 26-4 19-9 25 7 22-1 18 19 12 18-6 30l-11-18-12 7-15-10-14 9-13-5z"/><path fill="none" d="m412 135 3 1m30-1 3-1m-29 16q12 7 22-2m-42 31 16 24m43-24-15 24"/><path fill="none" stroke="#b48b30" d="m300 138 5 14 15 2-14 7-1 16-9-13-15 4 9-13-8-12 15 3zm228-63 4 12 13 3-13 5-4 13-5-13-13-4 13-4z"/></g><path fill="none" stroke="#a34d4d" stroke-width="1.5" stroke-dasharray="3 7" d="M229 60q76-49 144 6"/><text x="171" y="376" text-anchor="middle">Geryon</text><text x="429" y="376" text-anchor="middle">Heracles</text></svg><p class="character-caption">Imagined modern characters, inspired by Carson's retelling.</p><div class="myth-invitation"><span aria-hidden="true">&#10035;</span><span>First, meet them.<br><strong>Now, let's tell the Greek myth.</strong></span></div></div></div>`;
}

const slideRenderers = [winnerSlide, challengeSlide, hintSlide, discoverySlide];
const slideDefinitions = categories.flatMap((category, categoryIndex) =>
  phases.map((phase, phaseIndex) => ({ category, categoryIndex, phase, phaseIndex }))
);
slideDefinitions.push({
  category: literature, categoryIndex: categories.length,
  phase: { id: "story", label: "Literature & myth" }, phaseIndex: 0
});
const slidesRoot = document.getElementById("slides");
slidesRoot.innerHTML = slideDefinitions.map(({ category, categoryIndex, phase, phaseIndex }) =>
  `<section class="slide slide-${phase.id}" id="${category.id}-${phase.id}" aria-labelledby="${category.id}-${phase.id}-title" data-category="${category.id}" data-phase="${phase.id}" style="--accent:${category.color};--tint:${category.tint};--bright:${category.bright}" hidden>${sideDoodles(category)}${category.id === "literature" ? literatureSlide(category, categoryIndex) : slideRenderers[phaseIndex](category, categoryIndex)}</section>`
).join("");

document.getElementById("category-nav").innerHTML = prizeCategories.map((category, index) =>
  `<button class="category-button" type="button" data-category-index="${index}" style="--category-color:${category.color};--category-tint:${category.tint}">${category.name}</button>`
).join("");

const slides = Array.from(slidesRoot.querySelectorAll(".slide"));
const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");
const nextLabel = document.getElementById("next-label");
const announcement = document.getElementById("announcement");
const helpDialog = document.getElementById("help-dialog");
const fullscreenButton = document.getElementById("fullscreen-button");
const presentation = document.getElementById("presentation");
const progress = document.getElementById("deck-progress");
const revealCounts = prizeCategories.map(() => 0);
let currentSlide = 0;
let toastTimer;

function notify(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 7000);
}

function syncHints(categoryIndex) {
  const slide = slides[categoryIndex * 4 + 2];
  const count = revealCounts[categoryIndex];
  slide.querySelector(".revealed-count").textContent = String(count);
  slide.querySelectorAll(".hint-card").forEach((card, index) => {
    const revealed = index < count;
    const cover = card.querySelector(".hint-cover");
    card.classList.toggle("is-revealed", revealed);
    cover.hidden = revealed;
    cover.disabled = index !== count;
    cover.querySelector(".locked-caption").textContent = index === count ? "Click here, or press next" : "A little patience...";
    card.querySelector(".hint-content").hidden = !revealed;
  });
}

function updateRoute() {
  const { category, categoryIndex, phase } = slideDefinitions[currentSlide];
  const suffix = phase.id === "clues" ? `/${revealCounts[categoryIndex]}` : "";
  history.replaceState(null, "", `#${category.id}/${phase.id}${suffix}`);
}

function render({ writeRoute = true, revealChanged = false } = {}) {
  const { category, categoryIndex, phase, phaseIndex } = slideDefinitions[currentSlide];
  const count = revealCounts[categoryIndex];
  slides.forEach((slide, index) => { slide.hidden = index !== currentSlide; });
  document.documentElement.style.setProperty("--accent", category.color);
  document.documentElement.style.setProperty("--tint", category.tint);
  document.documentElement.style.setProperty("--bright", category.bright);
  document.getElementById("slide-number").innerHTML = `${String(currentSlide + 1).padStart(2, "0")} <span>/ ${slides.length}</span>`;
  document.getElementById("location-phase").textContent = phase.id === "laureates" && category.people.length === 1 ? "The laureate" : phase.label;
  document.querySelectorAll(".category-button").forEach((button, index) => button.setAttribute("aria-current", String(index === categoryIndex)));
  const categoryPhases = category.id === "literature" ? [phase] : phases;
  document.getElementById("phase-progress").innerHTML = categoryPhases.map((item, index) => `<button type="button" class="phase-dot${index < phaseIndex ? " is-complete" : ""}" data-phase-index="${index}" aria-label="${item.label}"${index === phaseIndex ? ' aria-current="step"' : ""}></button>`).join("");
  previousButton.disabled = currentSlide === 0;
  previousButton.setAttribute("aria-label", phase.id === "clues" && count > 0 ? "Hide the last clue" : "Previous slide");
  nextButton.disabled = currentSlide === slides.length - 1;
  nextLabel.textContent = currentSlide === slides.length - 1 ? "Now, the myth!"
    : phase.id === "clues" && count < category.hints.length
    ? `Reveal ${category.id === "peace" ? "prompt" : "clue"} ${count + 1}`
    : phaseIndex === 0 ? "The challenge"
    : phaseIndex === 1 ? "Follow the clues"
    : phaseIndex === 2 ? "The discovery"
    : `Next: ${prizeCategories[categoryIndex + 1].name}`;
  progress.setAttribute("aria-valuemax", String(slides.length));
  progress.setAttribute("aria-valuenow", String(currentSlide + 1));
  progress.setAttribute("aria-valuetext", `Slide ${currentSlide + 1} of ${slides.length}: ${category.name}, ${phase.label}`);
  document.getElementById("deck-progress-fill").style.width = `${(currentSlide + 1) / slides.length * 100}%`;
  document.title = `${category.name} - ${phase.label} | A Little Nobel`;
  if (category.hints) syncHints(categoryIndex);
  if (revealChanged && count > 0) {
    const hint = category.hints[count - 1];
    announcement.textContent = `Clue ${count}: ${hint.title} ${hint.text} ${hint.question}`;
  } else {
    announcement.textContent = `${category.name}. ${phase.label}. Slide ${currentSlide + 1} of ${slides.length}.${phase.id === "clues" ? ` ${count} of ${category.hints.length} clues revealed.` : ""}`;
  }
  if (writeRoute) updateRoute();
}

function goTo(index) {
  const previous = currentSlide;
  currentSlide = Math.max(0, Math.min(slides.length - 1, index));
  render();
  if (previous !== currentSlide) {
    presentation.scrollTop = 0;
    if (slides[previous].contains(document.activeElement)) presentation.focus({ preventScroll: true });
  }
}

function next() {
  const { category, categoryIndex, phase } = slideDefinitions[currentSlide];
  if (phase.id === "clues" && revealCounts[categoryIndex] < category.hints.length) {
    const coverHadFocus = document.activeElement?.classList.contains("hint-cover");
    revealCounts[categoryIndex] += 1;
    render({ revealChanged: true });
    const card = slides[currentSlide].querySelectorAll(".hint-card")[revealCounts[categoryIndex] - 1];
    const rect = card.getBoundingClientRect();
    const viewport = presentation.getBoundingClientRect();
    if (rect.bottom > viewport.bottom || rect.top < viewport.top) card.scrollIntoView({ block: "nearest", behavior: "instant" });
    if (coverHadFocus) nextButton.focus({ preventScroll: true });
  } else {
    goTo(currentSlide + 1);
  }
}

function previous() {
  const { categoryIndex, phase } = slideDefinitions[currentSlide];
  if (phase.id === "clues" && revealCounts[categoryIndex] > 0) {
    revealCounts[categoryIndex] -= 1;
    render({ revealChanged: true });
    const focusedCard = document.activeElement?.closest(".hint-card");
    if (focusedCard && focusedCard.querySelector(".hint-content").hidden) previousButton.focus({ preventScroll: true });
  } else {
    goTo(currentSlide - 1);
  }
}

function readRoute() {
  const [categoryId, phaseId, countText, ...extra] = location.hash.slice(1).split("/");
  const categoryIndex = prizeCategories.findIndex(category => category.id === categoryId);
  const slideIndex = slideDefinitions.findIndex(item => item.category.id === categoryId && item.phase.id === phaseId);
  const count = countText === undefined ? 0 : Number(countText);
  const valid = slideIndex >= 0 && extra.length === 0 &&
    (phaseId === "clues" ? Number.isInteger(count) && count >= 0 && count <= prizeCategories[categoryIndex].hints.length : countText === undefined);
  if (!valid) {
    if (location.hash) notify("That slide link isn't recognised. Starting at the first slide.");
    currentSlide = 0;
  } else {
    currentSlide = slideIndex;
    if (phaseId === "clues") revealCounts[categoryIndex] = count;
  }
  render();
  presentation.scrollTop = 0;
}

async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
    else notify("Fullscreen isn't available here. Use your browser's presentation or fullscreen controls.");
  } catch (error) {
    console.error("Could not change fullscreen mode:", error);
    notify("Fullscreen was blocked. Try your browser's fullscreen controls instead.");
  }
}

nextButton.addEventListener("click", next);
previousButton.addEventListener("click", previous);
document.getElementById("category-nav").addEventListener("click", event => {
  const button = event.target.closest("[data-category-index]");
  if (button) goTo(slideDefinitions.findIndex(item => item.categoryIndex === Number(button.dataset.categoryIndex)));
});
document.getElementById("phase-progress").addEventListener("click", event => {
  const button = event.target.closest("[data-phase-index]");
  if (button) {
    const { categoryIndex } = slideDefinitions[currentSlide];
    goTo(slideDefinitions.findIndex(item => item.categoryIndex === categoryIndex && item.phaseIndex === Number(button.dataset.phaseIndex)));
  }
});
slidesRoot.addEventListener("click", event => {
  const hint = event.target.closest(".hint-cover");
  if (hint && !hint.disabled) next();
  const retry = event.target.closest(".retry-portrait");
  if (retry) {
    event.preventDefault();
    const figure = retry.closest(".portrait");
    const image = figure.querySelector("img");
    figure.querySelector(".portrait-error").hidden = true;
    image.hidden = false;
    image.src = image.src;
  }
});
slidesRoot.querySelectorAll(".portrait img").forEach(image => {
  const showError = () => {
    image.hidden = true;
    image.closest(".portrait").querySelector(".portrait-error").hidden = false;
    console.error("Official Nobel portrait failed to load:", image.src);
  };
  image.addEventListener("error", showError);
  if (image.complete && image.naturalWidth === 0) showError();
});
document.getElementById("help-button").addEventListener("click", () => helpDialog.showModal());
document.querySelector(".skip-link").addEventListener("click", event => {
  event.preventDefault();
  presentation.focus({ preventScroll: true });
});
document.getElementById("close-help").addEventListener("click", () => helpDialog.close());
helpDialog.addEventListener("click", event => {
  if (event.target !== helpDialog) return;
  const rect = helpDialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) helpDialog.close();
});
fullscreenButton.addEventListener("click", toggleFullscreen);
document.addEventListener("fullscreenchange", () => fullscreenButton.setAttribute("aria-label", document.fullscreenElement ? "Exit fullscreen" : "Enter fullscreen"));
window.addEventListener("hashchange", readRoute);
document.addEventListener("keydown", event => {
  if (helpDialog.open && event.key === "Escape") {
    event.preventDefault();
    helpDialog.close();
    return;
  }
  if (event.altKey || event.ctrlKey || event.metaKey || helpDialog.open || event.target.closest("input, textarea, select, [contenteditable]")) return;
  if (event.key === "?" ) {
    event.preventDefault();
    helpDialog.showModal();
  } else if (event.key.toLowerCase() === "f") {
    event.preventDefault();
    toggleFullscreen();
  } else if (event.key === "Home" || event.key === "End") {
    event.preventDefault();
    goTo(event.key === "Home" ? 0 : slides.length - 1);
  } else if (["ArrowRight", "PageDown", " "].includes(event.key)) {
    if (event.key === " " && event.target.closest("button, a")) return;
    event.preventDefault();
    next();
  } else if (["ArrowLeft", "PageUp"].includes(event.key)) {
    event.preventDefault();
    previous();
  }
});

readRoute();
