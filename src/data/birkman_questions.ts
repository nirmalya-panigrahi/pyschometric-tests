export interface BirkmanRound {
  id: number;
  title: string;
  scenario: string;
  rawJson: string;
  faultDescription: string;
  targetMetric: 'conversion' | 'churn' | 'overhead';
  correctExplanation: string;
  charts: {
    churnData: { label: string; value: number; isAnomalous?: boolean }[];
    conversionData: { label: string; value: number; isAnomalous?: boolean }[];
    overheadData: { label: string; value: number; isAnomalous?: boolean }[];
  };
}

export const BIRKMAN_ROUNDS: BirkmanRound[] = [
  {
    id: 1,
    title: "Global Sales Conversion Funnel & Revenue",
    scenario: "Analyze the global sales funnel and conversion analytics. High incoming user traffic must flow proportionally through the signup, checkout, and transaction phases. Operating cost remains stable.",
    rawJson: JSON.stringify({
      metadata: {
        department: "Global E-Commerce Operations",
        region: "EMEA & AMER Regional Hub",
        timestamp: "2026-06-25T14:30:00Z"
      },
      traffic: {
        total_visitors: 25000,
        registered_users: 18200,
        active_carts: 12100
      },
      key_metrics: {
        customer_churn_ratio: 0.024,
        visitor_to_customer_conversion_rate: 1.085,
        average_order_value_usd: 85.0
      },
      finance: {
        operational_overhead_usd: 12000,
        marketing_expenditure_usd: 4500,
        projected_gross_margin: 0.72
      }
    }, null, 2),
    faultDescription: "The customer conversion rate is listed as 108.5% (value: 1.085). Mathematically, a ratio conversion rate cannot exceed 100% of the visitor pool. A conversion rate > 100% is a critical logical data pipeline fault.",
    targetMetric: "conversion",
    correctExplanation: "Excellent! You isolated the mathematical contradiction: visitor_to_customer_conversion_rate is 108.5% (1.085), meaning more people bought products than actually visited the store. A standard conversion funnel cannot yield a ratio exceeding 100%.",
    charts: {
      churnData: [
        { label: "Q1", value: 2.1 },
        { label: "Q2", value: 2.3 },
        { label: "Q3", value: 2.4, isAnomalous: false },
        { label: "Q4", value: 2.2 }
      ],
      conversionData: [
        { label: "Q1", value: 45 },
        { label: "Q2", value: 52 },
        { label: "Q3", value: 108.5, isAnomalous: true },
        { label: "Q4", value: 48 }
      ],
      overheadData: [
        { label: "Q1", value: 11000 },
        { label: "Q2", value: 11500 },
        { label: "Q3", value: 12000, isAnomalous: false },
        { label: "Q4", value: 12500 }
      ]
    }
  },
  {
    id: 2,
    title: "Subscriber Retention & User Churn",
    scenario: "Review the subscriber lifespans, active subscriptions, and user churn indices. Attrition calculations evaluate active cancellations versus expansion signups in a rolling 30-day window.",
    rawJson: JSON.stringify({
      metadata: {
        department: "Customer Success & Growth",
        channel: "SaaS Enterprise Tier",
        reporting_cycle: "Monthly Rolling Audit"
      },
      subscribers: {
        total_active_subscribers: 150000,
        reactivated_accounts: 3400,
        new_organic_signups: 14200
      },
      rates: {
        customer_churn_ratio: -0.048,
        retention_coefficient: 0.952,
        expansion_rate: 0.082
      },
      financial_overhead_k_usd: {
        staff_retaining_costs: 35.0,
        server_provision_overhead: 19.0,
        total_overhead_expenditure: 54.0
      }
    }, null, 2),
    faultDescription: "The customer churn ratio is listed as -4.8% (value: -0.048). Customer churn represents the rate of user attrition, which must be a positive fraction or zero. Negative attrition must be recorded as customer expansion, not negative churn.",
    targetMetric: "churn",
    correctExplanation: "Correct! Churn rate cannot be a negative value (-4.8%). User attrition ratios must be non-negative. Gaining active users must be categorized in 'new signups' or 'expansion rates', not as a negative churn value.",
    charts: {
      churnData: [
        { label: "Jan", value: 3.2 },
        { label: "Feb", value: 2.9 },
        { label: "Mar", value: -4.8, isAnomalous: true },
        { label: "Apr", value: 3.5 }
      ],
      conversionData: [
        { label: "Jan", value: 8.5 },
        { label: "Feb", value: 8.9 },
        { label: "Mar", value: 9.1, isAnomalous: false },
        { label: "Apr", value: 8.7 }
      ],
      overheadData: [
        { label: "Jan", value: 51000 },
        { label: "Feb", value: 52000 },
        { label: "Mar", value: 54000, isAnomalous: false },
        { label: "Apr", value: 55000 }
      ]
    }
  },
  {
    id: 3,
    title: "Financial Operating Overhead & Margin Allocation",
    scenario: "Verify operating costs relative to quarterly gross revenue. Profit margins and overhead are locked in a strict algebraic relationship: Revenue minus Overhead yields net earnings.",
    rawJson: JSON.stringify({
      metadata: {
        department: "Finance & Treasury Control",
        audit_tier: "Executive Board Summary",
        currency: "USD"
      },
      income_statement: {
        gross_revenue: 1200000,
        cost_of_goods_sold: 400000,
        operating_overhead: 1500000
      },
      profitability_metrics: {
        gross_margin_percentage: 0.66,
        net_profit_margin_percentage: 0.25,
        ebitda_usd: 300000
      },
      funnel: {
        site_visit_to_lead_conversion_rate: 0.045,
        lead_to_opportunity_conversion_rate: 0.12
      }
    }, null, 2),
    faultDescription: "Operating overhead ($1,500,000) exceeds gross revenue ($1,200,000) by $300,000, which means the company is running at a heavy net loss. However, the profitability metrics display a positive Net Profit Margin of +25.0% (value: 0.25). This is an algebraic logic contradiction.",
    targetMetric: "overhead",
    correctExplanation: "Brilliant! You identified the structural accounting failure. If Operating Overhead ($1.5M) exceeds Gross Revenue ($1.2M), the net profit margin is mathematically negative (-25%), yet it is erroneously reported as positive +25.0%.",
    charts: {
      churnData: [
        { label: "Q1", value: 4.1 },
        { label: "Q2", value: 3.9 },
        { label: "Q3", value: 4.2, isAnomalous: false },
        { label: "Q4", value: 4.0 }
      ],
      conversionData: [
        { label: "Q1", value: 4.2 },
        { label: "Q2", value: 4.4 },
        { label: "Q3", value: 4.5, isAnomalous: false },
        { label: "Q4", value: 4.6 }
      ],
      overheadData: [
        { label: "Q1", value: 1100000 },
        { label: "Q2", value: 1300000 },
        { label: "Q3", value: 1500000, isAnomalous: true },
        { label: "Q4", value: 1200000 }
      ]
    }
  },
  {
    id: 4,
    title: "Server Infrastructure & Cost Attribution",
    scenario: "Inspect core server capacity and operational cost factors. Running active cloud computing nodes drives direct hosting costs and scales dynamically with consumer activity.",
    rawJson: JSON.stringify({
      metadata: {
        department: "Site Reliability & Cloud Infrastructure",
        provider: "Multi-Cloud Provision",
        environment: "Production Cluster Alpha"
      },
      nodes: {
        total_active_server_nodes: 0,
        suspended_backup_nodes: 12
      },
      performance: {
        page_views_served: 450000,
        average_latency_ms: 18,
        server_error_ratio: 0.002
      },
      hosting_overhead: {
        total_hosting_overhead_usd: 18500,
        cost_per_active_node_usd: 150
      },
      conversions: {
        organic_lead_conversion_rate: 0.038,
        active_user_churn_rate: 0.018
      }
    }, null, 2),
    faultDescription: "Total active server nodes is set to 0, yet the performance stream reports serving 450,000 page views and the hosting cost is $18,500. It is a logical causality violation to serve traffic on zero active servers.",
    targetMetric: "overhead",
    correctExplanation: "Excellent! You spotted the zero-divisor causality paradox: total_active_server_nodes is 0, yet the infrastructure supposedly served 450,000 page views and ran up $18,500 in hosting overhead. It is impossible to handle traffic on 0 servers.",
    charts: {
      churnData: [
        { label: "Wk1", value: 1.7 },
        { label: "Wk2", value: 1.9 },
        { label: "Wk3", value: 1.8, isAnomalous: false },
        { label: "Wk4", value: 2.0 }
      ],
      conversionData: [
        { label: "Wk1", value: 3.5 },
        { label: "Wk2", value: 3.7 },
        { label: "Wk3", value: 3.8, isAnomalous: false },
        { label: "Wk4", value: 3.6 }
      ],
      overheadData: [
        { label: "Wk1", value: 17500 },
        { label: "Wk2", value: 18000 },
        { label: "Wk3", value: 0, isAnomalous: true }, // Representing 0 active server nodes overhead anomaly
        { label: "Wk4", value: 19000 }
      ]
    }
  },
  {
    id: 5,
    title: "Corporate Productivity & Human Resources",
    scenario: "Review staff metrics and payroll records. Total monthly payroll costs should reflect the headcount multiplied by average wage brackets.",
    rawJson: JSON.stringify({
      metadata: {
        department: "Human Capital & Talent Strategy",
        scope: "Global Headcount Accounting",
        cycle: "Q2 Financial Audit"
      },
      headcount: {
        full_time_employees: 120,
        contractors: 25
      },
      payroll_overhead_usd: {
        total_monthly_payroll: 0.0,
        contractor_fees: 18500.0,
        average_salary_usd: 8500.0
      },
      productivity: {
        monthly_total_revenue_usd: 4500000.0,
        visitor_to_deal_conversion_rate: 0.082,
        client_churn_rate: 0.031
      }
    }, null, 2),
    faultDescription: "Total monthly payroll is listed as $0.00 for a headcount of 120 full-time employees. Unless all employees are working entirely without compensation, this represents a major billing/compliance logic failure.",
    targetMetric: "overhead",
    correctExplanation: "Perfect! You isolated the payroll anomaly: a workforce of 120 full-time employees cannot have a total monthly payroll of exactly $0.00. This is a severe compliance data stream breach or reporting error.",
    charts: {
      churnData: [
        { label: "M1", value: 3.0 },
        { label: "M2", value: 3.1, isAnomalous: false },
        { label: "M3", value: 2.9 }
      ],
      conversionData: [
        { label: "M1", value: 8.0 },
        { label: "M2", value: 8.2, isAnomalous: false },
        { label: "M3", value: 8.1 }
      ],
      overheadData: [
        { label: "M1", value: 950000 },
        { label: "M2", value: 0, isAnomalous: true }, // representing $0 payroll overhead
        { label: "M3", value: 980000 }
      ]
    }
  },
  {
    id: 6,
    title: "Retail Store Footfall & Transactions",
    scenario: "Evaluate local brick-and-mortar storefront logs. Completed purchase transactions should never exceed physical customer footfall.",
    rawJson: JSON.stringify({
      metadata: {
        department: "Retail Analytics & Store Operations",
        location: "Flagship Manhattan Store",
        timestamp: "2026-06-25T18:00:00Z"
      },
      footfall: {
        total_in_store_visitors: 1200,
        average_dwell_time_minutes: 24
      },
      sales_performance: {
        completed_purchase_transactions: 1450,
        total_items_sold: 2900,
        customer_conversion_rate: 1.2083
      },
      operational_overhead_usd: {
        store_rent_overhead: 6000,
        staff_shifts_overhead: 2000,
        total_fixed_overhead: 8000
      }
    }, null, 2),
    faultDescription: "Completed purchase transactions (1,450) exceed the total physical customer footfall of the store (1,200), resulting in an impossible conversion rate of 120.83%. Individual customers cannot make multiple transactions that count as separate converted visitors under this metric model.",
    targetMetric: "conversion",
    correctExplanation: "Incredible find! You isolated the retail transaction paradox: completed purchase transactions (1,450) exceeds the total customer footfall of 1,200. Physical conversions can never exceed 100% of physical entrants.",
    charts: {
      churnData: [
        { label: "W1", value: 1.2 },
        { label: "W2", value: 1.5 },
        { label: "W3", value: 1.4, isAnomalous: false }
      ],
      conversionData: [
        { label: "W1", value: 75.2 },
        { label: "W2", value: 120.83, isAnomalous: true },
        { label: "W3", value: 81.4 }
      ],
      overheadData: [
        { label: "W1", value: 8000 },
        { label: "W2", value: 8000, isAnomalous: false },
        { label: "W3", value: 8000 }
      ]
    }
  }
];

import { Question } from '../types';

export const BIRKMAN_QUESTIONS: Question[] = [
  {
    id: 101,
    prompt: "Isolate customer conversion funnel logic anomalies",
    options: { A: "Isolate Anomaly", B: "Bypass Anomaly" },
    correctAnswer: "A",
    subDomain: "birkman_anomaly",
    explanation: "Isolate the logical data contradiction or value overflow within the live telemetry streams."
  },
  {
    id: 102,
    prompt: "Isolate customer churn retention anomalies",
    options: { A: "Isolate Anomaly", B: "Bypass Anomaly" },
    correctAnswer: "A",
    subDomain: "birkman_anomaly",
    explanation: "Isolate the logical data contradiction or value overflow within the live telemetry streams."
  },
  {
    id: 103,
    prompt: "Isolate operating overhead payroll anomalies",
    options: { A: "Isolate Anomaly", B: "Bypass Anomaly" },
    correctAnswer: "A",
    subDomain: "birkman_anomaly",
    explanation: "Isolate the logical data contradiction or value overflow within the live telemetry streams."
  },
  {
    id: 104,
    prompt: "Isolate product conversion funnel ratio anomalies",
    options: { A: "Isolate Anomaly", B: "Bypass Anomaly" },
    correctAnswer: "A",
    subDomain: "birkman_anomaly",
    explanation: "Isolate the logical data contradiction or value overflow within the live telemetry streams."
  },
  {
    id: 105,
    prompt: "Isolate empty operating payroll anomalies",
    options: { A: "Isolate Anomaly", B: "Bypass Anomaly" },
    correctAnswer: "A",
    subDomain: "birkman_anomaly",
    explanation: "Isolate the logical data contradiction or value overflow within the live telemetry streams."
  },
  {
    id: 106,
    prompt: "Isolate retail storefront visitor transactions paradox",
    options: { A: "Isolate Anomaly", B: "Bypass Anomaly" },
    correctAnswer: "A",
    subDomain: "birkman_anomaly",
    explanation: "Isolate the logical data contradiction or value overflow within the live telemetry streams."
  }
];
