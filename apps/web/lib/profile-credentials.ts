export interface ProfileCredential {
  category: string;
  issuer: string;
  items?: string[];
  relatedHref?: string;
  summary: string;
  title: string;
  year: string;
}

const credentials: ProfileCredential[] = [
  {
    category: "Agentic AI",
    issuer: "MIT Sloan School of Management and MIT Schwarzman College of Computing",
    summary: "Executive program on implementing agentic AI and building an organizational playbook.",
    title: "Implementing Agentic AI: Building Your Organizational Playbook Program",
    year: "2026",
  },
  {
    category: "Generative AI",
    issuer: "Amazon Web Services",
    summary: "Generative AI essentials for partner-led solution delivery.",
    title: "AWS Partner: Generative AI Essentials",
    year: "2024",
  },
  {
    category: "MIT Executive Education",
    issuer: "MIT Professional Education",
    relatedHref: "/education/mit-coo-program",
    summary: "Executive operations leadership at MIT Professional Education.",
    title: "Chief Operating Officer Program",
    year: "2023",
  },
  {
    category: "Applied AI",
    issuer: "MIT Professional Education",
    summary: "No-code AI and machine learning for building data science solutions.",
    title: "No Code AI and Machine Learning: Building Data Science Solutions",
    year: "2023",
  },
  {
    category: "Applied AI",
    issuer: "MIT Professional Education",
    summary: "Designing and building AI products and services.",
    title: "Designing and Building AI Products and Services",
    year: "2023",
  },
  {
    category: "IoT",
    issuer: "MIT Professional Education",
    summary: "Internet of Things design and application.",
    title: "Internet of Things (IoT) Design and Application",
    year: "2023",
  },
  {
    category: "Blockchain",
    issuer: "Blockchain Training Alliance",
    summary: "Certified blockchain solution architecture.",
    title: "BTA Certified Blockchain Solution Architect",
    year: "2019",
  },
  {
    category: "Data Science",
    issuer: "EMC",
    summary: "Foundational data science associate credential.",
    title: "Data Science Associate",
    year: "2013",
  },
];

export function getProfileCredentials(locale: string) {
  const isJa = locale === "ja";

  return {
    copy: {
      badge: isJa ? "資格" : "Credentials",
      title: isJa ? "資格・認定" : "Credentials and Certifications",
      summary: isJa
        ? "エグゼクティブリーダーシップ、AI、IoT、ブロックチェーン、データサイエンスにまたがる認定資格。"
        : "Certifications spanning executive leadership, AI, IoT, blockchain, and data science.",
      backLabel: isJa ? "ホームへ戻る" : "Back to Home",
      relatedLabel: isJa ? "関連ページ" : "Related page",
      yearLabel: isJa ? "年" : "Year",
      issuerLabel: isJa ? "発行機関" : "Issuer",
      categoryLabel: isJa ? "領域" : "Area",
    },
    credentials,
  };
}
