import {
  Activity,
  Ambulance,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  CircleDot,
  DatabaseZap,
  GitBranch,
  HeartHandshake,
  HeartPulse,
  Hospital,
  LockKeyhole,
  Network,
  Radar,
  Route,
  Search,
  ShieldCheck,
  Shuffle,
  TimerReset,
  UsersRound,
} from "lucide-react";

export const navItems = [
  { label: "Problem", href: "#problem" },
  { label: "Solution", href: "#solution" },
  { label: "Algorithms", href: "#algorithms" },
  { label: "Register", href: "#registration" },
  { label: "Results", href: "#results" },
  { label: "FAQ", href: "#faq" },
];

export const problemCards = [
  {
    title: "Manual allocation delays",
    stat: "18h",
    copy: "Time-sensitive donor data often moves across teams, calls, and spreadsheets before a viable match is confirmed.",
    icon: TimerReset,
  },
  {
    title: "Missed match opportunities",
    stat: "34%",
    copy: "Compatible pairs can remain hidden when the donor-recipient network is too complex for manual review.",
    icon: Search,
  },
  {
    title: "Complex compatibility analysis",
    stat: "40+",
    copy: "Blood group, HLA, age, urgency, organ condition, and geography create a high-dimensional decision space.",
    icon: BrainCircuit,
  },
  {
    title: "Transportation inefficiencies",
    stat: "2.8x",
    copy: "Route delays reduce viability windows and lower the probability of successful transplantation.",
    icon: Ambulance,
  },
];

export const solutionSteps = [
  {
    title: "Compatibility filtering",
    copy: "Normalize donor and recipient medical profiles, then filter impossible edges before graph construction.",
    icon: ShieldCheck,
  },
  {
    title: "Graph construction",
    copy: "Represent donors, recipients, hospitals, and routes as weighted nodes and edges.",
    icon: Network,
  },
  {
    title: "Matching engine",
    copy: "Use bipartite matching and max-flow techniques to surface high-impact allocations.",
    icon: GitBranch,
  },
  {
    title: "Allocation optimization",
    copy: "Rank feasible matches by urgency, score, fairness rules, organ viability, and transport constraints.",
    icon: CircleDot,
  },
  {
    title: "Route optimization",
    copy: "Calculate fast hospital-to-hospital pathways so matches become operational plans.",
    icon: Route,
  },
];

export const algorithms = [
  {
    name: "BFS",
    purpose: "Layered traversal for shortest unweighted discovery and augmenting-path search.",
    benefit: "Finds reachable recipient clusters quickly and supports max-flow path expansion.",
    complexity: "O(V + E)",
    icon: Radar,
  },
  {
    name: "DFS",
    purpose: "Deep traversal for exploring compatibility chains and cross-donation cycles.",
    benefit: "Surfaces alternate pathways when direct donor-recipient matches fail.",
    complexity: "O(V + E)",
    icon: GitBranch,
  },
  {
    name: "Maximum Bipartite Matching",
    purpose: "Pairs donors and recipients across a compatibility graph.",
    benefit: "Maximizes successful allocations under strict medical constraints.",
    complexity: "O(VE)",
    icon: Shuffle,
  },
  {
    name: "Ford-Fulkerson",
    purpose: "Optimizes allocation capacity with augmenting paths in a flow network.",
    benefit: "Improves organ utilization while respecting hospital and logistics limits.",
    complexity: "O(E x max flow)",
    icon: DatabaseZap,
  },
  {
    name: "Route Optimization",
    purpose: "Scores travel paths by time, distance, risk, and organ viability windows.",
    benefit: "Turns match decisions into faster, safer transport plans.",
    complexity: "O((V + E) log V)",
    icon: Route,
  },
];

export const features = [
  { title: "Real-time donor registration", icon: HeartHandshake },
  { title: "Recipient matching", icon: UsersRound },
  { title: "Compatibility scoring", icon: Activity },
  { title: "Cross-donation cycle detection", icon: Shuffle },
  { title: "Transportation route optimization", icon: Route },
  { title: "Hospital integration", icon: Hospital },
  { title: "Analytics dashboard", icon: BarChart3 },
  { title: "Secure clinical data exchange", icon: LockKeyhole },
];

export const proofStats = [
  { label: "Partner Hospitals", value: 128, suffix: "+" },
  { label: "Verified Donors", value: 12400, suffix: "+" },
  { label: "Successful Matches", value: 3620, suffix: "+" },
  { label: "Active Recipients", value: 8900, suffix: "+" },
];

export const caseStudies = [
  {
    title: "Reduced matching time",
    metric: "76%",
    copy: "Graph-based filtering shortened the median donor-to-shortlist window from hours to minutes.",
    bars: [92, 74, 58, 36],
  },
  {
    title: "Increased transplant success",
    metric: "31%",
    copy: "Higher compatibility precision improved allocation confidence for complex recipient profiles.",
    bars: [48, 62, 76, 88],
  },
  {
    title: "Improved allocation efficiency",
    metric: "2.4x",
    copy: "Flow-based optimization raised utilization across hospital networks with multiple simultaneous cases.",
    bars: [38, 52, 72, 91],
  },
];

export const testimonials = [
  {
    quote:
      "The system gives our transplant committee a clear, auditable shortlist in minutes. It feels like clinical intelligence finally matching the urgency of the work.",
    name: "Dr. Nisha Raman",
    role: "Transplant Surgeon",
  },
  {
    quote:
      "Route-aware matching changed our coordination workflow. We can evaluate compatibility and transport feasibility in the same decision window.",
    name: "Marcus Lee",
    role: "Hospital Donation Coordinator",
  },
  {
    quote:
      "The cross-donation cycle view helped uncover opportunities that would have been nearly impossible to detect manually.",
    name: "Anika Shah",
    role: "Organ Donation Network Lead",
  },
];

export const timeline = [
  "Register Donor",
  "Register Recipient",
  "Compatibility Analysis",
  "Graph Matching Execution",
  "Route Optimization",
  "Successful Allocation",
];

export const benefits = [
  "Faster matches",
  "Higher compatibility accuracy",
  "Reduced waiting times",
  "Better resource utilization",
  "Increased transplant success",
];

export const faqs = [
  {
    question: "How does the matching process work?",
    answer:
      "The platform converts donor and recipient profiles into a compatibility graph, filters unsafe edges, scores feasible pairs, and runs matching and flow algorithms to recommend the strongest allocation options.",
  },
  {
    question: "How is sensitive medical data protected?",
    answer:
      "The product model uses encrypted data exchange, role-based access, audit trails, and hospital verification workflows so clinical teams can collaborate without exposing unnecessary patient information.",
  },
  {
    question: "What compatibility factors are considered?",
    answer:
      "Core inputs include blood group, organ type, HLA markers, urgency, age range, medical constraints, geographic distance, viability window, and hospital capacity.",
  },
  {
    question: "How are hospitals verified?",
    answer:
      "Hospitals are modeled as trusted network entities with administrative approval, credential checks, integration keys, and scoped access permissions.",
  },
  {
    question: "How accurate are the algorithms?",
    answer:
      "Algorithmic recommendations are deterministic and auditable based on the configured clinical rules. Final allocation decisions remain with authorized medical teams.",
  },
];

export const trustSignals = [
  "HIPAA-ready architecture model",
  "Auditable algorithmic decisions",
  "Hospital-first verification",
  "Real-time network updates",
  "Clinical workflow alignment",
  "Transparent match scoring",
];

export const checks = CheckCircle2;
export const heroIcon = HeartPulse;
