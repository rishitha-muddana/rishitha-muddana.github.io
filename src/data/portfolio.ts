export const links = {
  email: 'rishithamuddanaa@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rish-muddanaa/',
  github: 'https://github.com/rishitha-muddana',
  resume: '/assets/Rishitha_Muddana_Resume.pdf',
}

export const experience = [
  {
    id: 'northern-trust',
    company: 'Northern Trust',
    role: 'Software Engineer',
    location: 'Chicago, IL',
    period: 'Feb 2026 to present',
    work: [
      'One missing holding could send an engineer through dozens of services. I built AI agents that trace the problem across 50+ services using logs, commits and Jira history. That cut debugging time by 60%.',
      'My Java services consume Kafka events and keep holdings in sync for over 300,000 accounts.',
    ],
    tools: 'Java, Spring Boot, Kafka, TypeScript, React, Azure Kubernetes Service',
  },
  {
    id: 'archkey',
    company: 'ArchKey',
    role: 'Full Stack Engineer',
    location: 'St. Louis, MO',
    period: 'Jun 2025 to Feb 2026',
    work: [
      'A vendor changing its invoice layout used to mean more manual review. I paired vendor rules with a language model to handle unfamiliar layouts. The pipeline reconciled thousands of invoices a day across 15+ applications.',
    ],
    tools: 'Python, Azure, YAML, APIs',
  },
  {
    id: 'jpmorgan',
    company: 'JPMorgan Chase',
    role: 'Data Engineer',
    location: 'San Francisco, CA',
    period: 'Jul 2023 to Feb 2025',
    work: [
      'I built the migration platform that moved 1,000+ source tables into JPMorgan Chase during the First Republic integration. I tuned Spark to process billions of records a day and wrote checks for duplicates and mismatched financial totals.',
      'Engineering and risk teams used my dashboards to decide when the data was ready to move. JPMorgan Chase recognized me as a lead contributor to the integration.',
    ],
    tools: 'PySpark, Databricks, AWS EMR, Snowflake, dbt',
  },
  {
    id: 'first-republic',
    company: 'First Republic Bank',
    role: 'Software Engineer, Regulatory & Compliance Technology',
    location: 'San Francisco, CA',
    period: 'Feb 2022 to Jul 2023',
    work: [
      'I led development of an AI investigation tool that let compliance analysts review profiles, transactions and related cases together. My Spark pipelines halved processing time for suspicious activity monitoring. Checkpoints and idempotent writes prevented duplicates during Kafka replays.',
    ],
    tools: 'Python, Spark, Kafka, Actimize',
  },
  {
    id: 'ces',
    company: 'CES Ltd',
    role: 'Data Engineer',
    location: 'Hyderabad, India',
    period: 'Jul 2017 to Sep 2019',
    work: [
      'I built an ERP platform on Google Cloud for 10+ enterprise customers. I also built the React dashboards they used to track payments, settlements and supply chain activity.',
    ],
    tools: 'Spark, Airflow, BigQuery, Google Cloud, React',
  },
]

export const skills = [
  ['Languages & frameworks', 'Python, Java, SQL, Go, TypeScript, JavaScript, Spring Boot, FastAPI, Flask, React'],
  ['AI systems', 'LangGraph, tool calling, MCP, retrieval-augmented generation, vector search, Graph RAG'],
  ['Data & streaming', 'Kafka, Spark, Airflow, Databricks, dbt, Snowflake, BigQuery, PostgreSQL, Cosmos DB, Redis'],
  ['Infrastructure', 'Azure, AWS, Google Cloud, Docker, Kubernetes, GitHub Actions, Jenkins, Application Insights, Linux'],
]

// Each project has its own repository and its own GitHub Pages site.
export const projects = [
  {
    name: 'Junk Monster',
    repo: 'junkmonster',
    image: 'junk-monster',
    alt: 'Junk Monster home page with a treasure chest monster drawn in letters',
    title: 'Your old files are dinner.',
    copy: 'A free terminal game that finds duplicate files, big forgotten files and slow programs. You pick what the monsters eat. It asks before every bite, and files only go to the trash.',
    tools: 'Node.js, GitHub Actions, Windows, macOS, Linux',
  },
  {
    name: 'Try First',
    repo: 'tryfirst',
    image: 'try-first',
    alt: 'Try First testing a move: the van is loaded and an armchair is left outside',
    title: 'The van has room. The armchair still won’t fit.',
    copy: 'AI models answer fast, but they never try the plan. Try First builds a small pretend version and tests it. Out of 100 first answers from an AI model, it caught 8 that didn’t hold up.',
    tools: 'TypeScript, React, MCP, Vite, Playwright',
  },
  {
    name: 'Funded',
    repo: 'Funded',
    image: 'funded',
    alt: 'Funded home page with a real job ad for an Accounting Lead',
    title: 'A job ad is a problem with a budget.',
    copy: 'Funded read 3,565 job ads to find problems companies already pay people to solve. It shows who shares each problem and who already sells a fix, then tests how much of the work AI can do.',
    tools: 'Next.js, React, TypeScript, Python',
  },
  {
    name: 'Exposure',
    repo: 'Exposure',
    image: 'exposure',
    alt: 'Exposure dashboard with a San Francisco budget and a sample portfolio',
    title: 'Gas went up more. Rent cost more.',
    copy: 'Percentages in the news are hard to apply to your own money. Exposure takes a budget and a portfolio, turns headlines and local prices into dollars, and shows the math behind each number.',
    tools: 'Next.js, React, TypeScript, PostgreSQL',
  },
  {
    name: 'Agenda',
    repo: 'agenda-order-agent',
    image: 'agenda',
    alt: 'Agenda comparing four ways to take an order for 60 cupcakes',
    title: 'Sixty cupcakes by Saturday?',
    copy: 'An order agent for a small bakery, with a made-up shop to try it in. It checks the oven, the ingredients and the bank before saying yes. Then it follows the order until it’s paid.',
    tools: 'Next.js, React, TypeScript, PostgreSQL',
  },
]
