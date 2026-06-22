import {
  FaBalanceScale,
  FaFileInvoiceDollar,
  FaChartLine,
  FaSearchDollar,
  FaBuilding,
  FaUserTie,
} from "react-icons/fa";

export const SERVICES_HERO = {
  title: "Our Professional Services",
  subtitle: `LD Aliyu & Co. provides comprehensive accounting, auditing, taxation,
  and advisory services tailored to businesses, organizations, and individuals.`,
};

export const SERVICES = [
  {
    icon: FaFileInvoiceDollar,
    title: "Taxation Services",
    description: `We provide comprehensive tax solutions to ensure compliance
    with statutory regulations while minimizing tax exposure.`,
    features: [
      "Tax filing & statutory returns",
      "Corporate & personal tax planning",
      "FIRS compliance support",
      "VAT & withholding tax management",
    ],
  },
  {
    icon: FaBalanceScale,
    title: "Audit & Assurance",
    description: `Independent and objective audits designed to improve
    transparency, accountability, and stakeholder confidence.`,
    features: [
      "Statutory audits",
      "Internal audits",
      "Financial statement reviews",
      "Risk & compliance assessments",
    ],
  },
  {
    icon: FaSearchDollar,
    title: "Accounting & Bookkeeping",
    description: `Accurate financial records that support informed decision-making
    and long-term business growth.`,
    features: [
      "Monthly bookkeeping",
      "Financial reporting",
      "Payroll management",
      "Cash flow monitoring",
    ],
  },
  {
    icon: FaChartLine,
    title: "Financial Advisory",
    description: `Strategic financial guidance to help businesses optimize
    performance and achieve sustainability.`,
    features: [
      "Business performance analysis",
      "Budgeting & forecasting",
      "Financial restructuring",
      "Investment advisory",
    ],
  },
  {
    icon: FaBuilding,
    title: "Corporate & Regulatory Services",
    description: `Support for regulatory compliance and corporate governance
    obligations.`,
    features: [
      "CAC registration & filings",
      "Corporate governance advisory",
      "Regulatory compliance support",
      "Business structuring",
    ],
  },
  {
    icon: FaUserTie,
    title: "Consulting & Advisory",
    description: `Tailored consulting solutions designed to address
    complex financial and operational challenges.`,
    features: [
      "Business setup advisory",
      "Process improvement",
      "Risk management",
      "Strategic planning",
    ],
  },
];

export const SERVICES_CTA = {
  title: "Need Professional Financial Support?",
  description: `Our experts are ready to help you navigate accounting,
  taxation, auditing, and financial challenges with confidence.`,
  buttonText: "Contact Our Team",
};
