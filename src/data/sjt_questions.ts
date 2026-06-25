import { Question } from '../types';

export const SJT_QUESTIONS: Question[] = [
  {
    id: 1201,
    subDomain: 'sjt_disputes',
    prompt: "A serious dispute has arisen in the #proj-core-delivery channel. Sarah Chen (Product Lead) appears to be taking sole credit for the launch, causing resentment and communication breakdown among the engineering team.",
    options: {
      A: "Sarah, we need to schedule a formal retrospective to attribute contributions correctly. The team feels the current delivery announcement misses several critical engineering achievements.",
      B: "Hi Sarah, appreciate the summary. Could we co-author a follow-up post highlighting the backend stability improvements and the specific devs who pulled all-nighters to ship this?",
      C: "Thanks for the update. It might be helpful to run all future stakeholder summaries by the lead devs first to ensure technical accuracy and fair representation of efforts.",
      D: "Great milestone Sarah! Let's schedule a 1-on-1 later this week to align on team visibility and how we communicate engineering milestones to executive leadership."
    },
    correctAnswer: 'B',
    explanation: "Option B is the most constructive response. It directly but professionally addresses the team's grievance by suggesting a collaborative follow-up post to highlight engineering contributions, rather than scheduling bureaucratic reviews (A), imposing blockades (C), or postponing resolution to a private 1-on-1 (D).",
    sjtThread: [
      {
        sender: "Sarah Chen",
        role: "Product Lead",
        avatarColor: "bg-indigo-600",
        text: "Hi team! Extremely excited to announce that the Core Delivery Portal is officially LIVE! 🚀 I've finalized the executive summary and sent it to leadership. It notes our successful product strategy, UI redesign, and on-time rollout. Thanks for following my roadmap!",
        timestamp: "09:14 AM"
      },
      {
        sender: "Alex Mercer",
        role: "Lead Systems Architect",
        avatarColor: "bg-emerald-650",
        text: "Hi Sarah. With respect, this announcement bypasses the entire database refactoring we had to complete in 48 hours to prevent high-load latency spikes. The engineering team is feeling quite sidelined here.",
        timestamp: "09:22 AM"
      },
      {
        sender: "Sarah Chen",
        role: "Product Lead",
        avatarColor: "bg-indigo-600",
        text: "We all worked hard, Alex. The executive summary needs to remain high-level for business stakeholders. Let's keep the focus on celebrating the launch! 🎉",
        timestamp: "09:30 AM"
      }
    ]
  },
  {
    id: 1202,
    subDomain: 'sjt_budget',
    prompt: "An urgent budget review in #finance-alerts reveals that cloud hosting and SaaS tooling costs are 40% over budget. Marcus Vance (VP Finance) has demanded immediate cuts, suggesting we freeze developer training or cancel crucial QA automated testing packages.",
    options: {
      A: "Marcus, cancelling automated testing poses a severe security risk. We should freeze the developer training budget instead as a temporary cost-mitigation measure.",
      B: "We can switch to manual QA cycles for the next two quarters and cancel the automation licenses, saving $15k monthly while we auditing cloud resources.",
      C: "VP Marcus, let's postpone any cuts. We should request a budget variance approval from the executive board to cover our essential operational tools.",
      D: "Let's run an immediate cloud infrastructure audit to optimize idle instances, which can save up to 25% of overhead without compromising automated testing or training."
    },
    correctAnswer: 'D',
    explanation: "Option D is the best analytical response. It proposes a technical solution (cloud optimization audit) to address the root cause of the budget overrun without sacrificing core quality-assurance automated testing or professional training budgets, both of which are high-risk or low-efficiency cuts.",
    sjtThread: [
      {
        sender: "Marcus Vance",
        role: "VP Finance",
        avatarColor: "bg-slate-900",
        text: "Attention Leads: Our Q2 operational expenditures are 40% over budget, primarily driven by AWS database instances and tooling costs. We must cut $20k from our monthly run-rate immediately. I propose we cancel our automated test suite licenses and put all external developer training courses on hold.",
        timestamp: "10:05 AM"
      },
      {
        sender: "Priya Sharma",
        role: "Director of QA",
        avatarColor: "bg-rose-600",
        text: "Marcus, canceling automated testing would grind our deployment pipeline to a halt and dramatically increase regression bugs. We cannot afford to deploy manually in this market.",
        timestamp: "10:12 AM"
      }
    ]
  },
  {
    id: 1203,
    subDomain: 'sjt_ethics',
    prompt: "In the #security-confidential channel, a minor data leakage issue has been identified in the legacy profile API. It leaks non-sensitive metadata only. Patchen immediately requires 4 hours of platform downtime, which will disrupt a marketing campaign.",
    options: {
      A: "Since it is a minor issue, let's queue the patch for the next scheduled monthly release window to avoid disrupting the current marketing campaign.",
      B: "We should implement a temporary client-side hotfix that masks the metadata leakage without requiring full database server downtime.",
      C: "We must proceed with the 4-hour emergency maintenance window tonight. Data privacy compliance takes absolute precedence over marketing schedules.",
      D: "Let's consult the legal and privacy compliance team first to verify if this leakage constitutes a GDPR/CCPA breach before scheduling any downtime."
    },
    correctAnswer: 'C',
    explanation: "Option C is the most ethical and compliant choice. Security and data integrity must take precedence over temporary operational or marketing disruptions. Postponing (A) or bypassing via client hotfixes (B) increases liability.",
    sjtThread: [
      {
        sender: "Priya Sharma",
        role: "QA Lead",
        avatarColor: "bg-rose-600",
        text: "CRITICAL: I've detected that the legacy `/v1/profile` API endpoint leaks non-sensitive metadata (last login timestamps and internal user IDs) of accounts when queried with high-frequency sequence IDs. We need a 4-hour database update window to patch this.",
        timestamp: "02:14 PM"
      },
      {
        sender: "Tom Reynolds",
        role: "Marketing Director",
        avatarColor: "bg-amber-600",
        text: "Wait! We have our Global summer Campaign kicking off tonight at midnight. Any downtime during the next 48 hours will cause severe drop-offs and waste our advertising budget.",
        timestamp: "02:21 PM"
      }
    ]
  },
  {
    id: 1204,
    subDomain: 'sjt_disputes',
    prompt: "A public design-vs-technical conflict is heating up in #design-system. David Rossi (Senior Backend Dev) has flatly rejected Alex Kim's (UI/UX Designer) proposed interactive animation, calling it 'bloated client-side junk' that harms performance.",
    options: {
      A: "David, please respect the design guidelines. We need to implement the design exactly as approved by the Product Manager to maintain brand consistency.",
      B: "Let's schedule a 30-minute sync to review the animation package. Can we look at lighter-weight alternatives like CSS-only keyframes or Lottie to achieve the same UX impact without the JS bundle bloat?",
      C: "Alex, could you redesign this page to use standard static components? David is right that we cannot compromise on initial page-load metrics.",
      D: "I will set up a meeting with the engineering and design directors to establish a clear policy on animation performance thresholds for future reference."
    },
    correctAnswer: 'B',
    explanation: "Option B is the best collaborative response. It respects the goals of both parties (UI/UX fidelity and technical performance) and proposes a constructive technical compromise (lightweight CSS keyframes or Lottie) through a direct sync.",
    sjtThread: [
      {
        sender: "Alex Kim",
        role: "Lead UI/UX Designer",
        avatarColor: "bg-sky-600",
        text: "Here is the Figma transition layout for the checkout page! It features an immersive 3D-perspective product card rotation upon cursor hover. I think it adds high-end brand value. David, let me know when this can be merged.",
        timestamp: "11:02 AM"
      },
      {
        sender: "David Rossi",
        role: "Senior Dev",
        avatarColor: "bg-purple-600",
        text: "Honestly Alex, this is bloated client-side junk. Loading a heavy 3D rendering library on the critical checkout path will ruin our Lighthouse performance score. I'm rejecting this PR.",
        timestamp: "11:15 AM"
      }
    ]
  },
  {
    id: 1205,
    subDomain: 'sjt_budget',
    prompt: "Elena Rostova (Director of Engineering) announces a 30% reduction in cloud server infrastructure budgets. She asks how we should handle the transition. The team must choose how to scale down.",
    options: {
      A: "We can disable our backup geo-redundant database servers. We still have daily automated backups, so the data recovery risk is manageable.",
      B: "Let's implement a strict auto-scaling policy to shut down staging, sandbox, and development environments completely outside of working hours (6 PM - 8 AM).",
      C: "We should reduce our production server resource limits by 30%. Although this might cause occasional high-latency spikes under load, it maintains full redundancy.",
      D: "Let's transition our static content hosting to a third-party basic tier CDN, cutting out premium caching SLAs to hit the cost target."
    },
    correctAnswer: 'B',
    explanation: "Option B is the optimal engineering decision. Shutting down non-production servers during idle hours minimizes waste and recaptures significant budget without sacrificing critical production redundancy (A) or causing performance issues for active customers (C).",
    sjtThread: [
      {
        sender: "Elena Rostova",
        role: "Director of Engineering",
        avatarColor: "bg-indigo-900",
        text: "Team, corporate has mandated a strict 30% reduction in our AWS/GCP run-rate starting next month. We need to find ways to reduce cost without taking down our primary production services. Please pitch your solutions here.",
        timestamp: "04:30 PM"
      }
    ]
  },
  {
    id: 1206,
    subDomain: 'sjt_ethics',
    prompt: "Frank Harrison (Compliance Officer) posts in #vendor-management that a key third-party API provider has failed their quarterly security and environmental audit, but migrating to a new vendor will take 3 months and cost $50,000.",
    options: {
      A: "Frank, let's keep using the current vendor but sign a liability waiver to shift any security or environmental compliance penalties onto them.",
      B: "We should begin a phased migration immediately. In the meantime, we must request the current vendor to provide an urgent, documented remediation roadmap within 15 days.",
      C: "Let's suspend our integration with this vendor immediately to protect our compliance record, even if it means disabling that feature for our clients for 3 months.",
      D: "Since the vendor failure was categorized as minor, we can review their status again next quarter and hope they resolve the audits independently."
    },
    correctAnswer: 'B',
    explanation: "Option B is the most professional and strategic risk-mitigation option. It protects compliance by initiating a migration and demanding remediation from the current vendor, while avoiding catastrophic service interruptions (C) or ignore-and-waiver strategies (A, D).",
    sjtThread: [
      {
        sender: "Frank Harrison",
        role: "Compliance Officer",
        avatarColor: "bg-teal-700",
        text: "Alert: Our core address-verification vendor has failed their compliance audit due to poor data retention policies and carbon offset misreporting. Our internal code of conduct requires all critical vendor dependencies to pass these audits.",
        timestamp: "11:45 AM"
      },
      {
        sender: "Sarah Chen",
        role: "Product Lead",
        avatarColor: "bg-indigo-600",
        text: "Oh no... switching address APIs will require refactoring 12 microservices. It will completely block our product roadmap for the entire quarter!",
        timestamp: "11:51 AM"
      }
    ]
  }
];
