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
    result: '60%',
    measure: 'less debugging time',
    work: [
      'I built AI agents that trace missing holdings across 50+ banking services. They follow service dependencies and connect production logs to code changes and past Jira issues.',
      'Engineers use my React dashboard to compare accounts and verify each finding against production logs. In user tests, we refined which cases a fixed set of checks could handle and which needed an agent.',
      'I also built services that validate positions from DB2 and keep holdings for over 300,000 accounts in sync with LUSID. I deployed the agents and services on Azure Kubernetes Service.',
    ],
    tools: 'Java, Spring Boot, Kafka, TypeScript, React, Cosmos DB, Azure, GitHub Actions',
  },
  {
    id: 'archkey',
    company: 'ArchKey',
    role: 'Full Stack Engineer',
    location: 'St. Louis, MO',
    period: 'Jun 2025 to Feb 2026',
    result: '15+',
    measure: 'applications connected',
    work: [
      'I connected Python services to document management and reconciliation applications through APIs. The pipeline extracted, validated and reconciled thousands of invoices a day on Azure.',
      'Vendor rules in YAML handled familiar layouts. When an invoice didn’t match, a language model extracted the fields, reducing the number of invoices people had to review.',
    ],
    tools: 'Python, Azure, YAML, document extraction, APIs',
  },
  {
    id: 'jpmorgan',
    company: 'JPMorgan Chase',
    role: 'Data Engineer',
    location: 'San Francisco, CA',
    period: 'Jul 2023 to Feb 2025',
    result: '1,000+',
    measure: 'source tables migrated',
    work: [
      'I built the platform that profiled and moved data across 10+ banking domains. JPMorgan Chase recognized me as a lead contributor to the First Republic integration.',
      'We processed billions of records daily. I tuned Spark partitions and Snowflake loads, then wrote dbt checks for duplicates, schema changes and financial totals that didn’t match.',
      'Engineering and risk teams used my dashboards to see which issues still stood in the way of a migration.',
    ],
    tools: 'PySpark, Databricks, AWS EMR, Snowflake, dbt',
  },
  {
    id: 'first-republic',
    company: 'First Republic Bank',
    role: 'Software Engineer, Regulatory & Compliance Technology',
    location: 'San Francisco, CA',
    period: 'Feb 2022 to Jul 2023',
    result: '50%',
    measure: 'less processing time for suspicious activity monitoring',
    work: [
      'I led development of an AI investigation platform and launched a production pilot. Compliance analysts could review a customer’s profile, transactions and related cases together across banking systems.',
      'I built Python and Spark pipelines that standardized data for Actimize. Checkpoints and idempotent writes kept Kafka replays from creating duplicate records.',
    ],
    tools: 'Python, Spark, Kafka, Actimize',
  },
  {
    id: 'ces',
    company: 'CES Ltd',
    role: 'Data Engineer',
    location: 'Hyderabad, India',
    period: 'Jul 2017 to Sep 2019',
    result: '10+',
    measure: 'enterprise customers',
    work: [
      'I built a multi-tenant ERP platform on Google Cloud and the React dashboards customers used to track payments, settlements and supply chain activity.',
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
