/* Add new entries to the relevant collection. Paths are relative to index.html. */
const github = "https://github.com/jaySiddhapura-eng";
const tutorialIndex = `${github}/Tutorials`;

const collections = [
  {
    id: "articles",
    title: "Articles",
    description: "Long-form write-ups and tutorials.",
    empty: "Articles will appear here as I publish them. In the meantime, you can browse my tutorial notes.",
    entries: [
      {
        title: "The Great Rewrite: Just Because We Can",
        description: "AI makes code translation cheaper. What still matters is knowing why the old system works and proving the rewrite still does.",
        tag: "Software architecture · Rust",
        date: "2026-12-29",
        readLabel: "Read article",
        body: [
          {
            text: "Every few years our industry finds a new religion. I've seen enough of them to be suspicious: objects everywhere, then microservices everywhere, then JavaScript everywhere. Now, apparently, everything must be rewritten in Rust.",
          },
          {
            text: "To be fair, this wave has substance. Ruff and uv made Python developers wonder why they had ever waited so long for their tools. Ubuntu has started replacing decades-old core utilities with Rust versions. Bun, itself a young project, moved from Zig to Rust with heavy help from AI.",
          },
          {
            text: "That last one should make every architect sit up. Rewrites used to be where roadmaps went to die. You promised six months, took two years, and rediscovered every bug the old system had quietly fixed. AI changes that arithmetic. Translating code is becoming cheap.",
          },
          {
            text: "Understanding it is not.",
          },
          {
            text: "That ugly condition on line 400? It might be the only thing standing between you and a billing error for one customer in one time zone. A rewrite can carry it across faithfully, drop it silently, or \"improve\" it into an outage. Rust's compiler will catch whole families of memory and concurrency mistakes. It will not tell you that your refund logic is wrong.",
          },
          {
            text: "So before approving a rewrite, I ask three questions.",
          },
          {
            heading: "What hurts today?",
            text: "If the answer is memory crashes, unpredictable latency or a runaway infrastructure bill, Rust deserves a serious look. If your service spends its life waiting on a slow database, you will simply wait in a safer language.",
          },
          {
            heading: "How will we know it works?",
            text: "Without strong tests and a way to run old and new side by side, you don't have a migration plan. You have a hope.",
          },
          {
            heading: "Who owns it at 3 a.m.?",
            text: "Code that AI wrote and nobody on the team understands is legacy code from its first day.",
          },
          {
            text: "Where does this leave us? I suspect rewrites will become routine, and languages will feel less like lifelong marriages and more like infrastructure choices. The scarce skill won't be typing Rust. It will be knowing what the system must do, proving that it still does it, and having the courage to say, \"This one is fine. Leave it alone.\"",
          },
          {
            text: "Rewrite the parts that hurt. Respect the parts that work.",
          },
        ],
      },
    ],
  },
  {
    id: "ai",
    title: "AI Learning",
    description: "Notes on AI tools, techniques, and experiments.",
    empty: "My AI learning notes will appear here as I publish them.",
    entries: [
      {
        title: "Exploring low-rank inference in GPT‑2",
        description: "An experiment using singular value decomposition to explore whether smaller weight matrices can make GPT‑2 inference cheaper.",
        tag: "AI experiment · Inference optimization",
        date: "2026-12-29",
        readLabel: "Read experiment",
        url: `${github}/low-rank-inference-optimization#readme`,
        linkLabel: "View the experiment on GitHub",
        body: [
          {
            heading: "The question",
            text: "Can GPT‑2 run inference with fewer operations by replacing selected dense weights with two smaller matrices? I explored this on the 124M-parameter model using truncated singular value decomposition (SVD).",
          },
          {
            heading: "How the approximation works",
            text: "SVD orders a matrix’s singular values by size. Keeping only the leading values and their vectors gives two smaller factors that approximate the original weights. The experiment explores how the chosen rank changes as more of the squared singular values are retained.",
            image: {
              src: "assets/portfolio/low-rank-inference-explained.webp",
              alt: "An 8 × 8 weight matrix with 64 weights compared with two rank-2 factors with 32 weights total.",
              caption: "In this example, two smaller matrix multiplies approximate one dense multiply.",
            },
          },
          {
            heading: "What the experiment shows so far",
            text: "The README reports rank 512 for the 90% retained-energy setting and lists a theoretical 2.9× speedup. Retaining 90% of the weight matrix energy measures the approximation of that matrix. It gives no direct measure of output quality or generation latency.",
          },
          {
            heading: "What I’d validate next",
            text: "Compare the original and decomposed models on the same held-out text for perplexity. Then measure prompt processing and token generation separately, with the same device, precision, and generation settings. That would show how much of the theoretical gain carries over to inference and what it costs in model quality.",
          },
        ],
      },
    ],
  },
  {
    id: "projects",
    title: "Projects",
    description: "Apps and examples I’ve built while learning.",
    entries: [
      {
        title: "Spring Pet Clinic",
        description: "A Spring learning project listed in the backend tutorials.",
        tag: "Java · Spring",
        url: `${tutorialIndex}#spring`,
        linkLabel: "Find Pet Clinic in the Spring index",
      },
      {
        title: "Angular Recipe Book",
        description: "A demo application from the Angular learning series.",
        tag: "TypeScript · Angular",
        url: `${tutorialIndex}#angular`,
        linkLabel: "Find Recipe Book in the Angular index",
      },
    ],
  },
];

const tutorialTopics = ["Database", "Backend", "Frontend", "Tools"];

const tutorials = [
  { title: "Database primers", topic: "Database", description: "Start with MySQL for relational data and MongoDB for document storage.", url: `${tutorialIndex}#database` },
  { title: "Java and Spring", topic: "Backend", description: "Review lists and exceptions in Java, then move into dependency injection and Spring MVC.", url: `${tutorialIndex}#backend` },
  { title: "Frontend foundations", topic: "Frontend", description: "Start with HTML and CSS examples, then practice with Bootstrap and JavaScript.", url: `${tutorialIndex}#frontend` },
  { title: "Angular tutorials", topic: "Frontend", description: "Work through bindings, forms, routing, HTTP, Firebase, and testing in the Angular series.", url: `${tutorialIndex}#angular` },
  { title: "MEAN stack introduction", topic: "Backend", description: "Get oriented with the MongoDB, Express, Angular, and Node.js stack.", url: `${github}/MEAN-stack-introduction#readme` },
  { title: "Node.js basics", topic: "Backend", description: "Start here for the introductory Node.js examples.", url: `${github}/NodeCode#readme` },
  { title: "Node.js deep dive", topic: "Backend", description: "Continue with the follow-up examples after the Node.js primer.", url: `${github}/Node-advance#readme` },
  { title: "Express.js", topic: "Backend", description: "See how an Express application is put together in the example repository.", url: `${github}/expressApp#readme` },
  { title: "Git, Docker, and Google Cloud", topic: "Tools", description: "Browse the notes on Git for version control and on Docker with Google Cloud for deployment.", url: `${tutorialIndex}#misc` },
];
