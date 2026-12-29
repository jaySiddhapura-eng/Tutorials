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
        title: "Where validation belongs in a Spring API",
        description: "A short guide to deciding which checks belong in the request, service, and database layers.",
        tag: "Sample article · Spring",
        date: "2026-12-29",
        body: [
          {
            heading: "Start at the request boundary",
            text: "For a registration endpoint, check that the email is present and well formed on the request object. In a Spring MVC controller, validating the request with @Valid lets invalid input fail before the service tries to create an account.",
          },
          {
            heading: "Keep business rules in the service",
            text: "The service decides whether a registration is allowed. It can check for an existing account and return a clear error. A unique constraint on the database column still matters because two requests could pass the service check at the same time.",
            image: {
              src: "assets/portfolio/validation-layers.png",
              alt: "The request validates email format, the service checks registration rules, and the database prevents duplicate inserts.",
              caption: "Validation across the request, service, and database layers.",
            },
          },
          {
            heading: "Practice with three cases",
            text: "Send a malformed email, an email that already exists, and a valid new email. Check that each response is distinct and that only the valid request creates a record.",
            image: {
              src: "assets/portfolio/validation-demo.gif",
              alt: "Three example registration responses. A malformed email returns 400, an existing email returns 409, and a new valid email returns 201.",
              caption: "An animated example of the three registration responses.",
            },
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
        title: "A small evaluation for AI-generated answers",
        description: "A repeatable way to compare two prompts using a handful of examples.",
        tag: "Sample AI note · Evaluation",
        body: [
          {
            heading: "Build a small set of examples",
            text: "Give the model a short reference document and write five questions about it. Include a straightforward lookup, a question that combines two facts, and a question the document cannot answer. Write the expected answers before running either prompt.",
          },
          {
            heading: "Change one instruction",
            text: "Compare a plain prompt with one that asks the model to cite a supporting passage and say when the reference is insufficient. Use the same model and reference document for both runs.",
          },
          {
            heading: "Review the evidence",
            text: "For each output, record whether the answer is correct and whether the cited passage supports it. For the unanswerable question, check whether the model acknowledges the lack of evidence. Save examples where the prompts behave differently so you can test those cases again later.",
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
