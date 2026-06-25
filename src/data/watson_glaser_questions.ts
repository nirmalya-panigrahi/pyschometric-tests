import { Question } from '../types';

export const WATSON_GLASER_QUESTIONS: Question[] = [
  // ==========================================================
  // TEXT BLOCK 1: Corporate Merger & Fiduciary Duties (Legal/Corporate)
  // ==========================================================
  {
    id: 1,
    prompt: "The Board of Directors of Apex Conglomerate wishes to minimize the risk of being sued by shareholders.",
    subDomain: "watson_glaser_assumption",
    options: {
      A: "Assumption Made",
      B: "Assumption Not Made"
    },
    correctAnswer: "A",
    explanation: "The memorandum advises seeking a shareholder vote 'to avoid any potential shareholder derivative lawsuit', which directly assumes that the Board wishes to minimize or avoid such legal actions.",
    savilleArtifact: {
      type: "text",
      title: "Passage 1: Corporate Restructuring and Fiduciary Liability",
      content: "The Board of Directors of Apex Conglomerate recently approved a hostile takeover bid for Zenith Tech. Under the current corporate bylaws, any transaction exceeding $50 million requires either a simple majority of shareholder votes or a unanimous board decision. The legal counsel of Apex Conglomerate issued a memorandum stating that while the Zenith purchase would technically be valued at $48 million in cash, the ancillary intellectual property agreements would require an additional $4 million in deferred consulting fees. The memorandum concluded that to avoid any potential shareholder derivative lawsuit alleging breach of fiduciary duty, the board should proactively seek a shareholder vote rather than relying solely on a board resolution."
    }
  },
  {
    id: 2,
    prompt: "The total transaction value for the takeover of Zenith Tech exceeds the $50 million threshold specified in the bylaws.",
    subDomain: "watson_glaser_inference",
    options: {
      A: "Assumption Made",
      B: "Assumption Not Made"
    },
    correctAnswer: "A",
    explanation: "The transaction is valued at $48 million cash plus an additional $4 million in deferred fees, totaling $52 million. This is mathematically greater than the $50 million threshold, making this inference completely justified and solid.",
    savilleArtifact: {
      type: "text",
      title: "Passage 1: Corporate Restructuring and Fiduciary Liability",
      content: "The Board of Directors of Apex Conglomerate recently approved a hostile takeover bid for Zenith Tech. Under the current corporate bylaws, any transaction exceeding $50 million requires either a simple majority of shareholder votes or a unanimous board decision. The legal counsel of Apex Conglomerate issued a memorandum stating that while the Zenith purchase would technically be valued at $48 million in cash, the ancillary intellectual property agreements would require an additional $4 million in deferred consulting fees. The memorandum concluded that to avoid any potential shareholder derivative lawsuit alleging breach of fiduciary duty, the board should proactively seek a shareholder vote rather than relying solely on a board resolution."
    }
  },
  {
    id: 3,
    prompt: "Relying solely on a simple majority board resolution for the acquisition of Zenith Tech would violate Apex Conglomerate's current corporate bylaws.",
    subDomain: "watson_glaser_deduction",
    options: {
      A: "Assumption Made",
      B: "Assumption Not Made"
    },
    correctAnswer: "A",
    explanation: "Because the total transaction value is $52 million (exceeding $50 million), the bylaws state it requires 'either a simple majority of shareholder votes or a unanimous board decision'. Relying solely on a simple board resolution (non-unanimous) would directly violate the bylaws.",
    savilleArtifact: {
      type: "text",
      title: "Passage 1: Corporate Restructuring and Fiduciary Liability",
      content: "The Board of Directors of Apex Conglomerate recently approved a hostile takeover bid for Zenith Tech. Under the current corporate bylaws, any transaction exceeding $50 million requires either a simple majority of shareholder votes or a unanimous board decision. The legal counsel of Apex Conglomerate issued a memorandum stating that while the Zenith purchase would technically be valued at $48 million in cash, the ancillary intellectual property agreements would require an additional $4 million in deferred consulting fees. The memorandum concluded that to avoid any potential shareholder derivative lawsuit alleging breach of fiduciary duty, the board should proactively seek a shareholder vote rather than relying solely on a board resolution."
    }
  },
  {
    id: 4,
    prompt: "Apex Conglomerate's shareholders are highly likely to file a lawsuit if the board does not obtain a shareholder vote.",
    subDomain: "watson_glaser_interpretation",
    options: {
      A: "Assumption Made",
      B: "Assumption Not Made"
    },
    correctAnswer: "B",
    explanation: "The memorandum recommends a shareholder vote as a proactive measure to avoid 'any potential' lawsuit, but the passage never states or proves that a lawsuit is highly likely or guaranteed to happen without it.",
    savilleArtifact: {
      type: "text",
      title: "Passage 1: Corporate Restructuring and Fiduciary Liability",
      content: "The Board of Directors of Apex Conglomerate recently approved a hostile takeover bid for Zenith Tech. Under the current corporate bylaws, any transaction exceeding $50 million requires either a simple majority of shareholder votes or a unanimous board decision. The legal counsel of Apex Conglomerate issued a memorandum stating that while the Zenith purchase would technically be valued at $48 million in cash, the ancillary intellectual property agreements would require an additional $4 million in deferred consulting fees. The memorandum concluded that to avoid any potential shareholder derivative lawsuit alleging breach of fiduciary duty, the board should proactively seek a shareholder vote rather than relying solely on a board resolution."
    }
  },
  {
    id: 5,
    prompt: "The ancillary intellectual property agreements are an essential and inseparable part of the takeover transaction value.",
    subDomain: "watson_glaser_assumption",
    options: {
      A: "Assumption Made",
      B: "Assumption Not Made"
    },
    correctAnswer: "A",
    explanation: "The memorandum's logic that the threshold is crossed assumes that the $4 million in ancillary fees must be integrated with the $48 million cash purchase price when calculating the $50 million bylaw limit.",
    savilleArtifact: {
      type: "text",
      title: "Passage 1: Corporate Restructuring and Fiduciary Liability",
      content: "The Board of Directors of Apex Conglomerate recently approved a hostile takeover bid for Zenith Tech. Under the current corporate bylaws, any transaction exceeding $50 million requires either a simple majority of shareholder votes or a unanimous board decision. The legal counsel of Apex Conglomerate issued a memorandum stating that while the Zenith purchase would technically be valued at $48 million in cash, the ancillary intellectual property agreements would require an additional $4 million in deferred consulting fees. The memorandum concluded that to avoid any potential shareholder derivative lawsuit alleging breach of fiduciary duty, the board should proactively seek a shareholder vote rather than relying solely on a board resolution."
    }
  },

  // ==========================================================
  // TEXT BLOCK 2: Financial Markets and Regulatory Compliance (Financial/Regulatory)
  // ==========================================================
  {
    id: 6,
    prompt: "The Securities Regulatory Authority intends for Rule 409 to curb excessive high-frequency trading volatility.",
    subDomain: "watson_glaser_assumption",
    options: {
      A: "Assumption Made",
      B: "Assumption Not Made"
    },
    correctAnswer: "A",
    explanation: "Rule 409 was implemented 'following' a sudden spike in trading volatility, which directly assumes the regulator designed and deployed it in reaction to, and to curb, that volatility.",
    savilleArtifact: {
      type: "text",
      title: "Passage 2: Capital Reserve Thresholds and Compliance Mandates",
      content: "Following a sudden spike in high-frequency trading volatility, the Securities Regulatory Authority (SRA) implemented Rule 409, which mandates that all brokerage firms maintain a minimum capital reserve ratio of 12% of total assets. Prior to this, the baseline reserve requirement was 8%. A quarterly financial audit of Vanguard Capital revealed that they maintained a 10% reserve ratio throughout March, citing a delayed liquidity transfer from their European subsidiary. The audit report noted that while Vanguard's domestic portfolios performed exceptionally well, the failure to meet the 12% reserve ratio constituted a technical non-compliance event, which could lead to suspension of their primary trading license unless a capital remediation plan is filed within 30 days."
    }
  },
  {
    id: 7,
    prompt: "Vanguard Capital was fully compliant with all applicable financial regulations during the previous fiscal year.",
    subDomain: "watson_glaser_inference",
    options: {
      A: "Assumption Made",
      B: "Assumption Not Made"
    },
    correctAnswer: "B",
    explanation: "The passage focus entirely on the current quarter and Vanguard's technical non-compliance in March. There is zero historical evidence or details about Vanguard's regulatory compliance during the previous fiscal year.",
    savilleArtifact: {
      type: "text",
      title: "Passage 2: Capital Reserve Thresholds and Compliance Mandates",
      content: "Following a sudden spike in high-frequency trading volatility, the Securities Regulatory Authority (SRA) implemented Rule 409, which mandates that all brokerage firms maintain a minimum capital reserve ratio of 12% of total assets. Prior to this, the baseline reserve requirement was 8%. A quarterly financial audit of Vanguard Capital revealed that they maintained a 10% reserve ratio throughout March, citing a delayed liquidity transfer from their European subsidiary. The audit report noted that while Vanguard's domestic portfolios performed exceptionally well, the failure to meet the 12% reserve ratio constituted a technical non-compliance event, which could lead to suspension of their primary trading license unless a capital remediation plan is filed within 30 days."
    }
  },
  {
    id: 8,
    prompt: "Vanguard Capital failed to meet the regulatory minimum reserve requirement during the month of March.",
    subDomain: "watson_glaser_deduction",
    options: {
      A: "Assumption Made",
      B: "Assumption Not Made"
    },
    correctAnswer: "A",
    explanation: "The new minimum reserve is 12%. Vanguard Capital maintained only a 10% reserve ratio in March, which is factually below 12% and is explicitly designated a technical non-compliance event.",
    savilleArtifact: {
      type: "text",
      title: "Passage 2: Capital Reserve Thresholds and Compliance Mandates",
      content: "Following a sudden spike in high-frequency trading volatility, the Securities Regulatory Authority (SRA) implemented Rule 409, which mandates that all brokerage firms maintain a minimum capital reserve ratio of 12% of total assets. Prior to this, the baseline reserve requirement was 8%. A quarterly financial audit of Vanguard Capital revealed that they maintained a 10% reserve ratio throughout March, citing a delayed liquidity transfer from their European subsidiary. The audit report noted that while Vanguard's domestic portfolios performed exceptionally well, the failure to meet the 12% reserve ratio constituted a technical non-compliance event, which could lead to suspension of their primary trading license unless a capital remediation plan is filed within 30 days."
    }
  },
  {
    id: 9,
    prompt: "Vanguard's delayed liquidity transfer from their European subsidiary was the sole reason they failed to maintain a 12% reserve ratio.",
    subDomain: "watson_glaser_interpretation",
    options: {
      A: "Assumption Made",
      B: "Assumption Not Made"
    },
    correctAnswer: "B",
    explanation: "Although Vanguard cited the delayed European subsidiary transfer as their reason, the auditor does not confirm or prove it was the sole cause, nor is there any detail analyzing other aspects of Vanguard's domestic asset allocations.",
    savilleArtifact: {
      type: "text",
      title: "Passage 2: Capital Reserve Thresholds and Compliance Mandates",
      content: "Following a sudden spike in high-frequency trading volatility, the Securities Regulatory Authority (SRA) implemented Rule 409, which mandates that all brokerage firms maintain a minimum capital reserve ratio of 12% of total assets. Prior to this, the baseline reserve requirement was 8%. A quarterly financial audit of Vanguard Capital revealed that they maintained a 10% reserve ratio throughout March, citing a delayed liquidity transfer from their European subsidiary. The audit report noted that while Vanguard's domestic portfolios performed exceptionally well, the failure to meet the 12% reserve ratio constituted a technical non-compliance event, which could lead to suspension of their primary trading license unless a capital remediation plan is filed within 30 days."
    }
  },
  {
    id: 10,
    prompt: "Vanguard Capital desires to avoid the suspension of its primary trading license.",
    subDomain: "watson_glaser_assumption",
    options: {
      A: "Assumption Made",
      B: "Assumption Not Made"
    },
    correctAnswer: "A",
    explanation: "The audit states that technical non-compliance could lead to suspension of their primary trading license unless a remediation plan is filed, assuming Vanguard wishes to preserve its trading operations.",
    savilleArtifact: {
      type: "text",
      title: "Passage 2: Capital Reserve Thresholds and Compliance Mandates",
      content: "Following a sudden spike in high-frequency trading volatility, the Securities Regulatory Authority (SRA) implemented Rule 409, which mandates that all brokerage firms maintain a minimum capital reserve ratio of 12% of total assets. Prior to this, the baseline reserve requirement was 8%. A quarterly financial audit of Vanguard Capital revealed that they maintained a 10% reserve ratio throughout March, citing a delayed liquidity transfer from their European subsidiary. The audit report noted that while Vanguard's domestic portfolios performed exceptionally well, the failure to meet the 12% reserve ratio constituted a technical non-compliance event, which could lead to suspension of their primary trading license unless a capital remediation plan is filed within 30 days."
    }
  }
];
