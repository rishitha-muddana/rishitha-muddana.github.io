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
