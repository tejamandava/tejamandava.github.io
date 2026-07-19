export const profile = {
  name: "Teja Mandava",
  shortName: "Teja",
  initials: "TM",
  title: "Senior DevOps, SRE & Cloud Platform Engineer",
  location: "Lewisville, Texas",
  email: "tejasinfo5@gmail.com",
  githubUrl: "https://github.com/tejamandava",
  linkedinUrl: "https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME/",
  resumePath: "resume/Teja-Mandava-Resume.pdf",
  summary:
    "I design, automate and operate secure cloud platforms using AWS, Azure, Kubernetes, Terraform, CI/CD and modern observability practices.",
};

export const skillGroups = [
  {
    title: "Cloud",
    skills: ["AWS", "Azure", "GCP", "IAM", "Networking", "Cloud Security"],
  },
  {
    title: "Platform Engineering",
    skills: ["Kubernetes", "EKS", "AKS", "GKE", "OpenShift", "Docker", "Helm"],
  },
  {
    title: "Infrastructure as Code",
    skills: ["Terraform", "CloudFormation", "Bicep / ARM", "Reusable Modules"],
  },
  {
    title: "CI/CD & GitOps",
    skills: ["GitHub Actions", "Jenkins", "GitLab CI", "Azure DevOps", "Argo CD"],
  },
  {
    title: "Observability & SRE",
    skills: ["Datadog", "Splunk", "CloudWatch", "OpenTelemetry", "Prometheus", "Grafana"],
  },
  {
    title: "Programming & AI",
    skills: ["Python", "Bash", "Java", "SQL", "AWS Bedrock", "LangChain", "LangGraph"],
  },
];

export const projects = [
  {
    number: "01",
    title: "AWS Terraform Platform",
    summary:
      "Planned hands-on portfolio lab demonstrating reusable Terraform modules, AWS networking, IAM, compute resources and automated deployment.",
    technologies: ["AWS", "Terraform", "GitHub Actions"],
    status: "Coming soon",
  },
  {
    number: "02",
    title: "Kubernetes Deployment Lab",
    summary:
      "Planned project demonstrating containerization, Kubernetes manifests, Helm deployments and CI/CD automation.",
    technologies: ["Docker", "Kubernetes", "Helm", "GitHub Actions"],
    status: "Coming soon",
  },
  {
    number: "03",
    title: "Cloud Observability Lab",
    summary:
      "Planned observability project covering application metrics, logs, traces, dashboards and alerting.",
    technologies: ["OpenTelemetry", "Prometheus", "Grafana"],
    status: "Coming soon",
  },
];

export const experience = [
  {
    period: "2024 – Present",
    role: "Senior Cloud DevOps Engineer / SRE",
    organization: "Enterprise Cloud Platforms",
    description:
      "Supporting cloud infrastructure, Kubernetes workloads, CI/CD automation, observability, incident management and production reliability.",
    highlights: [
      "Automated infrastructure and deployment workflows",
      "Supported L2/L3 incidents, war rooms and root-cause analysis",
      "Improved monitoring, alerting and operational documentation",
    ],
  },
  {
    period: "2022 – 2024",
    role: "Cloud Platform Engineer",
    organization: "Cloud & Data Engineering Programs",
    description:
      "Engineered cloud platform services using infrastructure automation, CI/CD and production support practices.",
    highlights: [
      "Built repeatable cloud deployment processes",
      "Supported secure data-platform operations",
      "Improved release quality and environment consistency",
    ],
  },
  {
    period: "2019 – 2021",
    role: "AWS Engineer",
    organization: "E-commerce Technology",
    description:
      "Developed and operated AWS services with automation, monitoring and production support.",
    highlights: [
      "Implemented AWS services and deployment automation",
      "Supported production monitoring and troubleshooting",
      "Collaborated with development, QA and operations teams",
    ],
  },
];
