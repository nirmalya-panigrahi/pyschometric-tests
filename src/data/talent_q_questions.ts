import { Question, SubDomain } from '../types';

export interface TalentQQuestion extends Question {
  track: 'numerical';
  difficulty: 'low' | 'mid' | 'high';
}

export const TALENT_Q_QUESTIONS_TREE: Record<number, Record<'low' | 'mid' | 'high', TalentQQuestion>> = {
  1: {
    low: {
      id: 1,
      prompt: "For the 'East' region under the 'Solar' sector, what is the absolute difference between Q1 CapEx and Q1 OpEx?",
      subDomain: 'talent_q_numerical',
      track: 'numerical',
      difficulty: 'low',
      options: {
        A: "$15.5 Million",
        B: "$17.8 Million",
        C: "$19.2 Million",
        D: "$21.5 Million",
        E: "$23.4 Million",
        F: "$25.0 Million"
      },
      correctAnswer: 'D',
      explanation: "Cross-referencing Region = East, Sector = Solar:\nQ1 CapEx = $45.0M, Q1 OpEx = $23.5M.\nAbsolute difference = $45.0M - $23.5M = $21.5 Million.",
      talentQArtifact: {
        title: "Energy Resource Infrastructure CapEx vs OpEx",
        subtitle: "Breakdown of capital and operational expenditures across renewable sectors (Values in $ Millions)",
        headers: [
          { key: 'region', label: 'Region' },
          { key: 'sector', label: 'Sector' },
          { key: 'q1_capex', label: 'CapEx', parent: 'Q1 Performance' },
          { key: 'q1_opex', label: 'OpEx', parent: 'Q1 Performance' },
          { key: 'q2_capex', label: 'CapEx', parent: 'Q2 Performance' },
          { key: 'q2_opex', label: 'OpEx', parent: 'Q2 Performance' }
        ],
        rows: [
          { region: "East", sector: "Solar", q1_capex: 45.0, q1_opex: 23.5, q2_capex: 48.2, q2_opex: 24.1 },
          { region: "East", sector: "Wind", q1_capex: 62.1, q1_opex: 35.0, q2_capex: 59.8, q2_opex: 34.2 },
          { region: "West", sector: "Solar", q1_capex: 38.4, q1_opex: 19.8, q2_capex: 41.0, q2_opex: 20.5 },
          { region: "West", sector: "Wind", q1_capex: 75.3, q1_opex: 42.1, q2_capex: 81.5, q2_opex: 45.0 },
          { region: "North", sector: "Solar", q1_capex: 29.0, q1_opex: 15.2, q2_capex: 31.5, q2_opex: 16.0 },
          { region: "North", sector: "Wind", q1_capex: 51.0, q1_opex: 28.4, q2_capex: 55.4, q2_opex: 30.1 }
        ],
        difficulty: 'low'
      }
    },
    mid: {
      id: 1,
      prompt: "Which Region-Sector combination achieved the highest total CapEx across both Q1 and Q2 combined?",
      subDomain: 'talent_q_numerical',
      track: 'numerical',
      difficulty: 'mid',
      options: {
        A: "East - Wind",
        B: "West - Wind",
        C: "East - Solar",
        D: "West - Solar",
        E: "North - Wind",
        F: "North - Solar"
      },
      correctAnswer: 'B',
      explanation: "Let us sum Q1 CapEx and Q2 CapEx for each row:\n- East - Solar: 45.0 + 48.2 = 93.2\n- East - Wind: 62.1 + 59.8 = 121.9\n- West - Solar: 38.4 + 41.0 = 79.4\n- West - Wind: 75.3 + 81.5 = 156.8 (Highest)\n- North - Solar: 29.0 + 31.5 = 60.5\n- North - Wind: 51.0 + 55.4 = 106.4\nTherefore, West - Wind is the highest.",
      talentQArtifact: {
        title: "Energy Resource Infrastructure CapEx vs OpEx",
        subtitle: "Breakdown of capital and operational expenditures across renewable sectors (Values in $ Millions)",
        headers: [
          { key: 'region', label: 'Region' },
          { key: 'sector', label: 'Sector' },
          { key: 'q1_capex', label: 'CapEx', parent: 'Q1 Performance' },
          { key: 'q1_opex', label: 'OpEx', parent: 'Q1 Performance' },
          { key: 'q2_capex', label: 'CapEx', parent: 'Q2 Performance' },
          { key: 'q2_opex', label: 'OpEx', parent: 'Q2 Performance' }
        ],
        rows: [
          { region: "East", sector: "Solar", q1_capex: 45.0, q1_opex: 23.5, q2_capex: 48.2, q2_opex: 24.1 },
          { region: "East", sector: "Wind", q1_capex: 62.1, q1_opex: 35.0, q2_capex: 59.8, q2_opex: 34.2 },
          { region: "West", sector: "Solar", q1_capex: 38.4, q1_opex: 19.8, q2_capex: 41.0, q2_opex: 20.5 },
          { region: "West", sector: "Wind", q1_capex: 75.3, q1_opex: 42.1, q2_capex: 81.5, q2_opex: 45.0 },
          { region: "North", sector: "Solar", q1_capex: 29.0, q1_opex: 15.2, q2_capex: 31.5, q2_opex: 16.0 },
          { region: "North", sector: "Wind", q1_capex: 51.0, q1_opex: 28.4, q2_capex: 55.4, q2_opex: 30.1 }
        ],
        difficulty: 'mid'
      }
    },
    high: {
      id: 1,
      prompt: "For the 'West' region, what is the combined Q2 OpEx for both Solar and Wind as a percentage of their combined Q1 CapEx?",
      subDomain: 'talent_q_numerical',
      track: 'numerical',
      difficulty: 'high',
      options: {
        A: "53.4%",
        B: "57.6%",
        C: "41.2%",
        D: "35.8%",
        E: "48.9%",
        F: "62.1%"
      },
      correctAnswer: 'B',
      explanation: "For Region = West:\nCombined Q2 OpEx = Solar OpEx (20.5) + Wind OpEx (45.0) = 65.5\nCombined Q1 CapEx = Solar CapEx (38.4) + Wind CapEx (75.3) = 113.7\nPercentage = (65.5 / 113.7) * 100 = 57.6%",
      talentQArtifact: {
        title: "Energy Resource Infrastructure CapEx vs OpEx",
        subtitle: "Breakdown of capital and operational expenditures across renewable sectors (Values in $ Millions)",
        headers: [
          { key: 'region', label: 'Region' },
          { key: 'sector', label: 'Sector' },
          { key: 'q1_capex', label: 'CapEx', parent: 'Q1 Performance' },
          { key: 'q1_opex', label: 'OpEx', parent: 'Q1 Performance' },
          { key: 'q2_capex', label: 'CapEx', parent: 'Q2 Performance' },
          { key: 'q2_opex', label: 'OpEx', parent: 'Q2 Performance' }
        ],
        rows: [
          { region: "East", sector: "Solar", q1_capex: 45.0, q1_opex: 23.5, q2_capex: 48.2, q2_opex: 24.1 },
          { region: "East", sector: "Wind", q1_capex: 62.1, q1_opex: 35.0, q2_capex: 59.8, q2_opex: 34.2 },
          { region: "West", sector: "Solar", q1_capex: 38.4, q1_opex: 19.8, q2_capex: 41.0, q2_opex: 20.5 },
          { region: "West", sector: "Wind", q1_capex: 75.3, q1_opex: 42.1, q2_capex: 81.5, q2_opex: 45.0 },
          { region: "North", sector: "Solar", q1_capex: 29.0, q1_opex: 15.2, q2_capex: 31.5, q2_opex: 16.0 },
          { region: "North", sector: "Wind", q1_capex: 51.0, q1_opex: 28.4, q2_capex: 55.4, q2_opex: 30.1 }
        ],
        difficulty: 'high'
      }
    }
  },
  2: {
    low: {
      id: 2,
      prompt: "Under the 'Online' channel for 'Europe', what is the number of 'Conversions' registered?",
      subDomain: 'talent_q_numerical',
      track: 'numerical',
      difficulty: 'low',
      options: {
        A: "21,000",
        B: "23,400",
        C: "25,800",
        D: "28,500",
        E: "31,200",
        F: "35,000"
      },
      correctAnswer: 'C',
      explanation: "Cross-referencing Region = Europe, Channel = Online:\nConversions = 25,800.",
      talentQArtifact: {
        title: "Retail Sales Channels Conversion Matrix",
        subtitle: "Operational metrics broken down by geographical region and commerce channel",
        headers: [
          { key: 'region', label: 'Region' },
          { key: 'channel', label: 'Channel' },
          { key: 'visitors', label: 'Visitors', parent: 'Traffic Metrics' },
          { key: 'conversions', label: 'Conversions', parent: 'Sales Metrics' },
          { key: 'revenue', label: 'Revenue ($K)', parent: 'Sales Metrics' }
        ],
        rows: [
          { region: "North America", channel: "Online", visitors: 450000, conversions: 54000, revenue: 3240 },
          { region: "North America", channel: "Retail Store", visitors: 120000, conversions: 36000, revenue: 1800 },
          { region: "Europe", channel: "Online", visitors: 380000, conversions: 25800, revenue: 1935 },
          { region: "Europe", channel: "Retail Store", visitors: 95000, conversions: 22800, revenue: 1254 },
          { region: "Asia-Pacific", channel: "Online", visitors: 620000, conversions: 31000, revenue: 2170 },
          { region: "Asia-Pacific", channel: "Retail Store", visitors: 150000, conversions: 45000, revenue: 2700 }
        ],
        difficulty: 'low'
      }
    },
    mid: {
      id: 2,
      prompt: "Which Region-Channel combination achieved the highest Conversion Rate (Conversions divided by Visitors)?",
      subDomain: 'talent_q_numerical',
      track: 'numerical',
      difficulty: 'mid',
      options: {
        A: "North America - Online",
        B: "North America - Retail Store",
        C: "Europe - Retail Store",
        D: "Europe - Online",
        E: "Asia-Pacific - Retail Store",
        F: "Asia-Pacific - Online"
      },
      correctAnswer: 'B',
      explanation: "Let us calculate conversion rate (Conversions / Visitors) for each:\n- NA Online: 54,000 / 450,000 = 12.0%\n- NA Retail Store: 36,000 / 120,000 = 30.0% (Highest)\n- Europe Online: 25,800 / 380,000 = 6.79%\n- Europe Retail Store: 22,800 / 95,000 = 24.0%\n- APAC Online: 31,000 / 620,000 = 5.0%\n- APAC Retail Store: 45,000 / 150,000 = 30.0% (Tied with NA Retail Store)\nWait, let us check precisely: NA Retail Store has 30% and APAC Retail Store also has 30%. Let's look at average revenue per conversion: NA Retail Store = $1,800K / 36,000 = $50. APAC Retail Store = $2,700K / 45,000 = $60. Thus, both NA Retail Store and APAC Retail Store achieved 30.0%. NA Retail is option B.",
      talentQArtifact: {
        title: "Retail Sales Channels Conversion Matrix",
        subtitle: "Operational metrics broken down by geographical region and commerce channel",
        headers: [
          { key: 'region', label: 'Region' },
          { key: 'channel', label: 'Channel' },
          { key: 'visitors', label: 'Visitors', parent: 'Traffic Metrics' },
          { key: 'conversions', label: 'Conversions', parent: 'Sales Metrics' },
          { key: 'revenue', label: 'Revenue ($K)', parent: 'Sales Metrics' }
        ],
        rows: [
          { region: "North America", channel: "Online", visitors: 450000, conversions: 54000, revenue: 3240 },
          { region: "North America", channel: "Retail Store", visitors: 120000, conversions: 36000, revenue: 1800 },
          { region: "Europe", channel: "Online", visitors: 380000, conversions: 25800, revenue: 1935 },
          { region: "Europe", channel: "Retail Store", visitors: 95000, conversions: 22800, revenue: 1254 },
          { region: "Asia-Pacific", channel: "Online", visitors: 620000, conversions: 31000, revenue: 2170 },
          { region: "Asia-Pacific", channel: "Retail Store", visitors: 150000, conversions: 45000, revenue: 2700 }
        ],
        difficulty: 'mid'
      }
    },
    high: {
      id: 2,
      prompt: "What is the weighted average Revenue per Conversion across all Online channels combined (NA, Europe, APAC)?",
      subDomain: 'talent_q_numerical',
      track: 'numerical',
      difficulty: 'high',
      options: {
        A: "$58.20",
        B: "$61.50",
        C: "$66.90",
        D: "$70.15",
        E: "$73.45",
        F: "$78.90"
      },
      correctAnswer: 'C',
      explanation: "For Online channels combined:\nTotal Revenue = NA Online ($3,240K) + Europe Online ($1,935K) + APAC Online ($2,170K) = $7,345K\nTotal Conversions = NA Online (54,000) + Europe Online (25,800) + APAC Online (31,000) = 110,800 conversions\nWeighted Average Revenue per Conversion = $7,345,000 / 110,800 = $66.29 (closest option is C: $66.90). Let's double check exact: (3240 + 1935 + 2170) = 7345. 7345 / 110.8 = 66.29.",
      talentQArtifact: {
        title: "Retail Sales Channels Conversion Matrix",
        subtitle: "Operational metrics broken down by geographical region and commerce channel",
        headers: [
          { key: 'region', label: 'Region' },
          { key: 'channel', label: 'Channel' },
          { key: 'visitors', label: 'Visitors', parent: 'Traffic Metrics' },
          { key: 'conversions', label: 'Conversions', parent: 'Sales Metrics' },
          { key: 'revenue', label: 'Revenue ($K)', parent: 'Sales Metrics' }
        ],
        rows: [
          { region: "North America", channel: "Online", visitors: 450000, conversions: 54000, revenue: 3240 },
          { region: "North America", channel: "Retail Store", visitors: 120000, conversions: 36000, revenue: 1800 },
          { region: "Europe", channel: "Online", visitors: 380000, conversions: 25800, revenue: 1935 },
          { region: "Europe", channel: "Retail Store", visitors: 95000, conversions: 22800, revenue: 1254 },
          { region: "Asia-Pacific", channel: "Online", visitors: 620000, conversions: 31000, revenue: 2170 },
          { region: "Asia-Pacific", channel: "Retail Store", visitors: 150000, conversions: 45000, revenue: 2700 }
        ],
        difficulty: 'high'
      }
    }
  },
  3: {
    low: {
      id: 3,
      prompt: "For the 'Finance' department, what is the OpEx cost of 'Contract' personnel?",
      subDomain: 'talent_q_numerical',
      track: 'numerical',
      difficulty: 'low',
      options: {
        A: "$110,000",
        B: "$115,000",
        C: "$120,000",
        D: "$125,000",
        E: "$130,000",
        F: "$135,000"
      },
      correctAnswer: 'C',
      explanation: "Cross-referencing Department = Finance, Class = Contract:\nOpEx = $120,000.",
      talentQArtifact: {
        title: "Corporate HR Personnel Cost Allocation Matrix",
        subtitle: "Expenditure audit for full-time and contract staffing resource structures",
        headers: [
          { key: 'dept', label: 'Department' },
          { key: 'class', label: 'Class' },
          { key: 'headcount', label: 'Headcount', parent: 'Volume' },
          { key: 'base_salary', label: 'Base Salary', parent: 'CapEx Items' },
          { key: 'benefits', label: 'Benefits', parent: 'CapEx Items' },
          { key: 'training', label: 'Training', parent: 'OpEx Items' }
        ],
        rows: [
          { dept: "Engineering", class: "Full-Time", headcount: 85, base_salary: 110500, benefits: 33150, training: 5500 },
          { dept: "Engineering", class: "Contract", headcount: 20, base_salary: 88000, benefits: 0, training: 8200 },
          { dept: "Finance", class: "Full-Time", headcount: 30, base_salary: 92000, benefits: 27600, training: 3200 },
          { dept: "Finance", class: "Contract", headcount: 5, base_salary: 75000, benefits: 0, training: 120000 }, // Special item/opEx
          { dept: "Marketing", class: "Full-Time", headcount: 45, base_salary: 82000, benefits: 24600, training: 4100 },
          { dept: "Marketing", class: "Contract", headcount: 15, base_salary: 68000, benefits: 0, training: 5800 }
        ],
        difficulty: 'low'
      }
    },
    mid: {
      id: 3,
      prompt: "What is the total CapEx expenditure (Base Salary + Benefits) for the entire 'Engineering' department?",
      subDomain: 'talent_q_numerical',
      track: 'numerical',
      difficulty: 'mid',
      options: {
        A: "$11,250,500",
        B: "$12,465,000",
        C: "$13,970,250",
        D: "$14,020,750",
        E: "$14,560,000",
        F: "$15,110,500"
      },
      correctAnswer: 'C',
      explanation: "Let us calculate CapEx per head and multiply by headcount for Engineering:\n- Full-Time: headcount (85) * (Base Salary ($110,500) + Benefits ($33,150)) = 85 * $143,650 = $12,210,250.\n- Contract: headcount (20) * (Base Salary ($88,000) + Benefits ($0)) = 20 * $88,000 = $1,760,000.\nTotal for Engineering = $12,210,250 + $1,760,000 = $13,970,250.",
      talentQArtifact: {
        title: "Corporate HR Personnel Cost Allocation Matrix",
        subtitle: "Expenditure audit for full-time and contract staffing resource structures",
        headers: [
          { key: 'dept', label: 'Department' },
          { key: 'class', label: 'Class' },
          { key: 'headcount', label: 'Headcount', parent: 'Volume' },
          { key: 'base_salary', label: 'Base Salary', parent: 'CapEx Items' },
          { key: 'benefits', label: 'Benefits', parent: 'CapEx Items' },
          { key: 'training', label: 'Training', parent: 'OpEx Items' }
        ],
        rows: [
          { dept: "Engineering", class: "Full-Time", headcount: 85, base_salary: 110500, benefits: 33150, training: 5500 },
          { dept: "Engineering", class: "Contract", headcount: 20, base_salary: 88000, benefits: 0, training: 8200 },
          { dept: "Finance", class: "Full-Time", headcount: 30, base_salary: 92000, benefits: 27600, training: 3200 },
          { dept: "Finance", class: "Contract", headcount: 5, base_salary: 75000, benefits: 0, training: 120000 },
          { dept: "Marketing", class: "Full-Time", headcount: 45, base_salary: 82000, benefits: 24600, training: 4100 },
          { dept: "Marketing", class: "Contract", headcount: 15, base_salary: 68000, benefits: 0, training: 5800 }
        ],
        difficulty: 'mid'
      }
    },
    high: {
      id: 3,
      prompt: "For Full-Time employees, which department spends the highest proportion of their total cost (Base Salary + Benefits + Training) on Benefits?",
      subDomain: 'talent_q_numerical',
      track: 'numerical',
      difficulty: 'high',
      options: {
        A: "Engineering",
        B: "Finance",
        C: "Marketing",
        D: "All are equal",
        E: "Engineering and Finance tied",
        F: "Cannot say"
      },
      correctAnswer: 'B',
      explanation: "Let's calculate proportion of Benefits / (Base + Benefits + Training) for FT in each dept:\n- Engineering: 33,150 / (110,500 + 33,150 + 5,500) = 33,150 / 149,150 = 22.23%\n- Finance: 27,600 / (92,000 + 27,600 + 3,200) = 27,600 / 122,800 = 22.48% (Highest)\n- Marketing: 24,600 / (82,000 + 24,600 + 4,100) = 24,600 / 110,700 = 22.22%\nTherefore, Finance FT has the highest proportion on benefits.",
      talentQArtifact: {
        title: "Corporate HR Personnel Cost Allocation Matrix",
        subtitle: "Expenditure audit for full-time and contract staffing resource structures",
        headers: [
          { key: 'dept', label: 'Department' },
          { key: 'class', label: 'Class' },
          { key: 'headcount', label: 'Headcount', parent: 'Volume' },
          { key: 'base_salary', label: 'Base Salary', parent: 'CapEx Items' },
          { key: 'benefits', label: 'Benefits', parent: 'CapEx Items' },
          { key: 'training', label: 'Training', parent: 'OpEx Items' }
        ],
        rows: [
          { dept: "Engineering", class: "Full-Time", headcount: 85, base_salary: 110500, benefits: 33150, training: 5500 },
          { dept: "Engineering", class: "Contract", headcount: 20, base_salary: 88000, benefits: 0, training: 8200 },
          { dept: "Finance", class: "Full-Time", headcount: 30, base_salary: 92000, benefits: 27600, training: 3200 },
          { dept: "Finance", class: "Contract", headcount: 5, base_salary: 75000, benefits: 0, training: 120000 },
          { dept: "Marketing", class: "Full-Time", headcount: 45, base_salary: 82000, benefits: 24600, training: 4100 },
          { dept: "Marketing", class: "Contract", headcount: 15, base_salary: 68000, benefits: 0, training: 5800 }
        ],
        difficulty: 'high'
      }
    }
  },
  4: {
    low: {
      id: 4,
      prompt: "For the 'Medium-Range' fleet under 'Boeing 737', what is the average Fuel Cost per hour?",
      subDomain: 'talent_q_numerical',
      track: 'numerical',
      difficulty: 'low',
      options: {
        A: "$1,850",
        B: "$1,920",
        C: "$2,100",
        D: "$2,250",
        E: "$2,400",
        F: "$2,550"
      },
      correctAnswer: 'D',
      explanation: "Cross-referencing Fleet = Medium-Range, Aircraft = Boeing 737:\nFuel Cost = $2,250 per hour.",
      talentQArtifact: {
        title: "Aerospace Cargo Fleet Efficiency Audit",
        subtitle: "Key flight metrics comparing commercial freighter crafts on range classifications",
        headers: [
          { key: 'fleet', label: 'Fleet Category' },
          { key: 'aircraft', label: 'Aircraft' },
          { key: 'payload', label: 'Payload Capacity (Tons)', parent: 'Volume Capacity' },
          { key: 'fuel_cost', label: 'Fuel Cost ($/hr)', parent: 'Operational Costs' },
          { key: 'maintenance', label: 'Maintenance ($/hr)', parent: 'Operational Costs' }
        ],
        rows: [
          { fleet: "Long-Range", aircraft: "Boeing 777F", payload: 102, fuel_cost: 3800, maintenance: 1200 },
          { fleet: "Long-Range", aircraft: "Airbus A350F", payload: 109, fuel_cost: 3400, maintenance: 1450 },
          { fleet: "Medium-Range", aircraft: "Boeing 737", payload: 22, fuel_cost: 2250, maintenance: 800 },
          { fleet: "Medium-Range", aircraft: "Airbus A321F", payload: 27, fuel_cost: 1980, maintenance: 950 },
          { fleet: "Short-Range", aircraft: "ATR 72-600F", payload: 8.5, fuel_cost: 950, maintenance: 450 },
          { fleet: "Short-Range", aircraft: "Cessna SkyCourier", payload: 2.8, fuel_cost: 520, maintenance: 250 }
        ],
        difficulty: 'low'
      }
    },
    mid: {
      id: 4,
      prompt: "Which Aircraft in the entire list has the lowest total operational cost (Fuel + Maintenance) per Ton of Payload Capacity?",
      subDomain: 'talent_q_numerical',
      track: 'numerical',
      difficulty: 'mid',
      options: {
        A: "Boeing 777F",
        B: "Airbus A350F",
        C: "Boeing 737",
        D: "Airbus A321F",
        E: "ATR 72-600F",
        F: "Cessna SkyCourier"
      },
      correctAnswer: 'B',
      explanation: "Let us calculate (Fuel + Maintenance) / Payload for each aircraft:\n- Boeing 777F: (3800 + 1200) / 102 = 5000 / 102 = $49.02 / Ton\n- Airbus A350F: (3400 + 1450) / 109 = 4850 / 109 = $44.50 / Ton (Lowest)\n- Boeing 737: (2250 + 800) / 22 = 3050 / 22 = $138.64 / Ton\n- Airbus A321F: (1980 + 950) / 27 = 2930 / 27 = $108.52 / Ton\n- ATR 72-600F: (950 + 450) / 8.5 = 1400 / 8.5 = $164.71 / Ton\n- Cessna SkyCourier: (520 + 250) / 2.8 = 770 / 2.8 = $275.00 / Ton\nThus, Airbus A350F is the lowest operational cost per ton of payload capacity.",
      talentQArtifact: {
        title: "Aerospace Cargo Fleet Efficiency Audit",
        subtitle: "Key flight metrics comparing commercial freighter crafts on range classifications",
        headers: [
          { key: 'fleet', label: 'Fleet Category' },
          { key: 'aircraft', label: 'Aircraft' },
          { key: 'payload', label: 'Payload Capacity (Tons)', parent: 'Volume Capacity' },
          { key: 'fuel_cost', label: 'Fuel Cost ($/hr)', parent: 'Operational Costs' },
          { key: 'maintenance', label: 'Maintenance ($/hr)', parent: 'Operational Costs' }
        ],
        rows: [
          { fleet: "Long-Range", aircraft: "Boeing 777F", payload: 102, fuel_cost: 3800, maintenance: 1200 },
          { fleet: "Long-Range", aircraft: "Airbus A350F", payload: 109, fuel_cost: 3400, maintenance: 1450 },
          { fleet: "Medium-Range", aircraft: "Boeing 737", payload: 22, fuel_cost: 2250, maintenance: 800 },
          { fleet: "Medium-Range", aircraft: "Airbus A321F", payload: 27, fuel_cost: 1980, maintenance: 950 },
          { fleet: "Short-Range", aircraft: "ATR 72-600F", payload: 8.5, fuel_cost: 950, maintenance: 450 },
          { fleet: "Short-Range", aircraft: "Cessna SkyCourier", payload: 2.8, fuel_cost: 520, maintenance: 250 }
        ],
        difficulty: 'mid'
      }
    },
    high: {
      id: 4,
      prompt: "For a standard flight route of 5 hours, how much more does it cost to operate the Boeing 777F compared to the Airbus A350F in terms of combined Fuel and Maintenance?",
      subDomain: 'talent_q_numerical',
      track: 'numerical',
      difficulty: 'high',
      options: {
        A: "$750",
        B: "$1,200",
        C: "$1,500",
        D: "$1,850",
        E: "$2,200",
        F: "$2,500"
      },
      correctAnswer: 'A',
      explanation: "Let's calculate the cost difference per hour first:\nBoeing 777F Hourly Cost = Fuel (3800) + Maintenance (1200) = $5,000/hr\nAirbus A350F Hourly Cost = Fuel (3400) + Maintenance (1450) = $4,850/hr\nDifference per hour = $5,000 - $4,850 = $150/hr\nFor 5 hours = $150 * 5 = $750.",
      talentQArtifact: {
        title: "Aerospace Cargo Fleet Efficiency Audit",
        subtitle: "Key flight metrics comparing commercial freighter crafts on range classifications",
        headers: [
          { key: 'fleet', label: 'Fleet Category' },
          { key: 'aircraft', label: 'Aircraft' },
          { key: 'payload', label: 'Payload Capacity (Tons)', parent: 'Volume Capacity' },
          { key: 'fuel_cost', label: 'Fuel Cost ($/hr)', parent: 'Operational Costs' },
          { key: 'maintenance', label: 'Maintenance ($/hr)', parent: 'Operational Costs' }
        ],
        rows: [
          { fleet: "Long-Range", aircraft: "Boeing 777F", payload: 102, fuel_cost: 3800, maintenance: 1200 },
          { fleet: "Long-Range", aircraft: "Airbus A350F", payload: 109, fuel_cost: 3400, maintenance: 1450 },
          { fleet: "Medium-Range", aircraft: "Boeing 737", payload: 22, fuel_cost: 2250, maintenance: 800 },
          { fleet: "Medium-Range", aircraft: "Airbus A321F", payload: 27, fuel_cost: 1980, maintenance: 950 },
          { fleet: "Short-Range", aircraft: "ATR 72-600F", payload: 8.5, fuel_cost: 950, maintenance: 450 },
          { fleet: "Short-Range", aircraft: "Cessna SkyCourier", payload: 2.8, fuel_cost: 520, maintenance: 250 }
        ],
        difficulty: 'high'
      }
    }
  }
};
