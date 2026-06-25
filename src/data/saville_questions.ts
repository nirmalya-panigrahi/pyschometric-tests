import { Question } from '../types';

export const SAVILLE_QUESTIONS: Question[] = [
  // GROUP 1: NUMERICAL DEDUCTION (Shares Table Artifact)
  {
    id: 1,
    prompt: "Which region has the highest total renewable energy generation (Solar + Wind + Hydro)?",
    subDomain: "saville_numerical",
    options: {
      A: "North America",
      B: "European Union",
      C: "Asia Pacific",
      D: "Latin America"
    },
    correctAnswer: "C",
    explanation: "Asia Pacific's total renewables sum to 810 TWh (Solar 260 + Wind 240 + Hydro 310), which is higher than the European Union (580 TWh), North America (475 TWh), and Latin America (350 TWh).",
    savilleArtifact: {
      type: "table",
      title: "Global Energy & Carbon Production Metrics (Q1-2026)",
      tableData: {
        headers: ["Region", "Solar (TWh)", "Wind (TWh)", "Hydro (TWh)", "Coal/Gas (TWh)", "Carbon (g/kWh)"],
        rows: [
          ["North America", "120", "210", "145", "480", "320"],
          ["European Union", "140", "280", "160", "290", "180"],
          ["Asia Pacific", "260", "240", "310", "950", "490"],
          ["Latin America", "45", "85", "220", "110", "115"]
        ]
      }
    }
  },
  {
    id: 2,
    prompt: "What is the ratio of Wind power to Solar power generation in the European Union?",
    subDomain: "saville_numerical",
    options: {
      A: "2.00 : 1",
      B: "1.50 : 1",
      C: "1.75 : 1",
      D: "2.25 : 1"
    },
    correctAnswer: "A",
    explanation: "Wind generation in the European Union is 280 TWh and Solar generation is 140 TWh. The ratio is 280 / 140 = 2.00.",
    savilleArtifact: {
      type: "table",
      title: "Global Energy & Carbon Production Metrics (Q1-2026)",
      tableData: {
        headers: ["Region", "Solar (TWh)", "Wind (TWh)", "Hydro (TWh)", "Coal/Gas (TWh)", "Carbon (g/kWh)"],
        rows: [
          ["North America", "120", "210", "145", "480", "320"],
          ["European Union", "140", "280", "160", "290", "180"],
          ["Asia Pacific", "260", "240", "310", "950", "490"],
          ["Latin America", "45", "85", "220", "110", "115"]
        ]
      }
    }
  },
  {
    id: 3,
    prompt: "If Coal/Gas generation in North America is reduced by 15% and replaced entirely by Wind power, what would be the new Wind power generation for North America?",
    subDomain: "saville_numerical",
    options: {
      A: "242.0 TWh",
      B: "282.0 TWh",
      C: "310.0 TWh",
      D: "354.0 TWh"
    },
    correctAnswer: "B",
    explanation: "15% of North America's Coal/Gas generation (480 TWh) equals 72 TWh. Replacing it with Wind power increases Wind power from 210 TWh to 210 + 72 = 282.0 TWh.",
    savilleArtifact: {
      type: "table",
      title: "Global Energy & Carbon Production Metrics (Q1-2026)",
      tableData: {
        headers: ["Region", "Solar (TWh)", "Wind (TWh)", "Hydro (TWh)", "Coal/Gas (TWh)", "Carbon (g/kWh)"],
        rows: [
          ["North America", "120", "210", "145", "480", "320"],
          ["European Union", "140", "280", "160", "290", "180"],
          ["Asia Pacific", "260", "240", "310", "950", "490"],
          ["Latin America", "45", "85", "220", "110", "115"]
        ]
      }
    }
  },
  {
    id: 4,
    prompt: "What is the percentage contribution of Latin America's Solar power to its total power generation (Renewables + Fossil)?",
    subDomain: "saville_numerical",
    options: {
      A: "12.0%",
      B: "9.8%",
      C: "15.4%",
      D: "18.2%"
    },
    correctAnswer: "B",
    explanation: "Total power generation for Latin America is 45 + 85 + 220 + 110 = 460 TWh. The percentage contribution of Solar is (45 / 460) * 100% = 9.78% (approx 9.8%).",
    savilleArtifact: {
      type: "table",
      title: "Global Energy & Carbon Production Metrics (Q1-2026)",
      tableData: {
        headers: ["Region", "Solar (TWh)", "Wind (TWh)", "Hydro (TWh)", "Coal/Gas (TWh)", "Carbon (g/kWh)"],
        rows: [
          ["North America", "120", "210", "145", "480", "320"],
          ["European Union", "140", "280", "160", "290", "180"],
          ["Asia Pacific", "260", "240", "310", "950", "490"],
          ["Latin America", "45", "85", "220", "110", "115"]
        ]
      }
    }
  },

  // GROUP 2: VERBAL DEDUCTION (Shares Text Artifact)
  {
    id: 5,
    prompt: "What is the maximum number of cumulative business days per calendar year that an employee is allowed to work remotely from approved foreign territories without primary tax domicile implications?",
    subDomain: "saville_verbal",
    options: {
      A: "10 business days",
      B: "15 business days",
      C: "30 business days",
      D: "45 business days"
    },
    correctAnswer: "C",
    explanation: "The directive explicitly states: 'Staff are permitted to work from approved foreign territories for up to 30 cumulative business days per calendar year without altering their primary tax domicile.'",
    savilleArtifact: {
      type: "text",
      title: "Corporate Remote Work and Cross-Border Compliance Directive",
      content: "To optimize employee flexibility while protecting proprietary assets, Apex Global enforces a clear Remote-Work Policy. Staff are permitted to work from approved foreign territories for up to 30 cumulative business days per calendar year without altering their primary tax domicile. However, any remote operations exceeding 10 consecutive working days from a non-treaty nation must receive prior clearance from the Cross-Border Compliance Division (CBCD). Operations involving client financial accounts (CFA) are strictly barred from public internet lines, regardless of location or duration, and require a dedicated company-provided Virtual Private Network (VPN) with double-factor hardware tokens. Failure to maintain VPN logs during CFA tasks is considered a Tier-1 security breach, subject to immediate suspension and compliance audit."
    }
  },
  {
    id: 6,
    prompt: "Under what specific condition must an employee obtain clearance from the Cross-Border Compliance Division (CBCD)?",
    subDomain: "saville_verbal",
    options: {
      A: "Working from any country for more than 5 days",
      B: "Working from a non-treaty nation for more than 10 consecutive working days",
      C: "Accessing client financial accounts from their home network",
      D: "Exceeding 30 cumulative remote days inside their primary tax domicile"
    },
    correctAnswer: "B",
    explanation: "The directive specifies: 'any remote operations exceeding 10 consecutive working days from a non-treaty nation must receive prior clearance from the Cross-Border Compliance Division (CBCD).'",
    savilleArtifact: {
      type: "text",
      title: "Corporate Remote Work and Cross-Border Compliance Directive",
      content: "To optimize employee flexibility while protecting proprietary assets, Apex Global enforces a clear Remote-Work Policy. Staff are permitted to work from approved foreign territories for up to 30 cumulative business days per calendar year without altering their primary tax domicile. However, any remote operations exceeding 10 consecutive working days from a non-treaty nation must receive prior clearance from the Cross-Border Compliance Division (CBCD). Operations involving client financial accounts (CFA) are strictly barred from public internet lines, regardless of location or duration, and require a dedicated company-provided Virtual Private Network (VPN) with double-factor hardware tokens. Failure to maintain VPN logs during CFA tasks is considered a Tier-1 security breach, subject to immediate suspension and compliance audit."
    }
  },
  {
    id: 7,
    prompt: "What security measure is strictly required for remote employees handling Client Financial Accounts (CFA)?",
    subDomain: "saville_verbal",
    options: {
      A: "A secure personal Wi-Fi password and software firewall",
      B: "Clearance from the regional manager and 2FA via mobile SMS",
      C: "A dedicated company-provided VPN with double-factor hardware tokens",
      D: "Logging into remote servers only during standard office hours"
    },
    correctAnswer: "C",
    explanation: "The directive explicitly demands remote operations involving CFAs 'require a dedicated company-provided Virtual Private Network (VPN) with double-factor hardware tokens.'",
    savilleArtifact: {
      type: "text",
      title: "Corporate Remote Work and Cross-Border Compliance Directive",
      content: "To optimize employee flexibility while protecting proprietary assets, Apex Global enforces a clear Remote-Work Policy. Staff are permitted to work from approved foreign territories for up to 30 cumulative business days per calendar year without altering their primary tax domicile. However, any remote operations exceeding 10 consecutive working days from a non-treaty nation must receive prior clearance from the Cross-Border Compliance Division (CBCD). Operations involving client financial accounts (CFA) are strictly barred from public internet lines, regardless of location or duration, and require a dedicated company-provided Virtual Private Network (VPN) with double-factor hardware tokens. Failure to maintain VPN logs during CFA tasks is considered a Tier-1 security breach, subject to immediate suspension and compliance audit."
    }
  },
  {
    id: 8,
    prompt: "How is a failure to maintain VPN logs during Client Financial Account (CFA) tasks categorized under this policy?",
    subDomain: "saville_verbal",
    options: {
      A: "A standard administrative oversight",
      B: "A Tier-3 security advisory",
      C: "A regional tax compliance discrepancy",
      D: "A Tier-1 security breach"
    },
    correctAnswer: "D",
    explanation: "The text states: 'Failure to maintain VPN logs during CFA tasks is considered a Tier-1 security breach, subject to immediate suspension and compliance audit.'",
    savilleArtifact: {
      type: "text",
      title: "Corporate Remote Work and Cross-Border Compliance Directive",
      content: "To optimize employee flexibility while protecting proprietary assets, Apex Global enforces a clear Remote-Work Policy. Staff are permitted to work from approved foreign territories for up to 30 cumulative business days per calendar year without altering their primary tax domicile. However, any remote operations exceeding 10 consecutive working days from a non-treaty nation must receive prior clearance from the Cross-Border Compliance Division (CBCD). Operations involving client financial accounts (CFA) are strictly barred from public internet lines, regardless of location or duration, and require a dedicated company-provided Virtual Private Network (VPN) with double-factor hardware tokens. Failure to maintain VPN logs during CFA tasks is considered a Tier-1 security breach, subject to immediate suspension and compliance audit."
    }
  }
];
