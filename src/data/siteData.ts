/**
 * ADMIN-READY CONTENT STORE
 * -------------------------
 * Edit this file to update programs, events, opportunities, stats, partners,
 * and community stories across the entire InteractUp website.
 *
 * NOTE: All metrics, dates, partner names, and member profiles marked with
 * [PLACEHOLDER] should be replaced with verified InteractUp data before launch.
 */

export interface ProgramItem {
  id: string;
  slug: string;
  title: string;
  category: "Competitions" | "Entrepreneurship" | "Leadership" | "Summits";
  tagline: string;
  description: string;
  audience: string;
  duration: string;
  highlights: string[];
  accentColor: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string; // ISO YYYY-MM-DD
  displayDate: string;
  location: string;
  mode: "In-Person" | "Hybrid" | "Virtual";
  category: "Summit" | "Competition" | "Workshop" | "Networking";
  status: "Upcoming" | "Past";
  summary: string;
  spotsLeft?: number;
}

export interface OpportunityItem {
  id: string;
  title: string;
  type: "Competition" | "Internship" | "Fellowship" | "Program";
  deadline: string;
  location: string;
  stipendOrPrize: string;
  eligibility: string;
  description: string;
}

export interface IndiaHub {
  id: string;
  city: string;
  state: string;
  x: number; // SVG coordinate (0-400)
  y: number; // SVG coordinate (0-440)
  chapters: number; // [PLACEHOLDER]
  members: string; // [PLACEHOLDER]
  highlight: string;
}

export interface StoryItem {
  id: string;
  name: string;
  role: string;
  city: string;
  program: string;
  quote: string;
  year: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  tier: "Title" | "Strategic" | "Ecosystem" | "Campus";
  sector: string;
}

export interface CommunityMember {
  id: string;
  name: string;
  role: string;
  collegeOrOrg: string;
  city: string;
  skills: string[];
  track: "Builder" | "Leader" | "Mentor" | "Founder";
}

export const IMPACT_STATS = [
  { label: "Students Reached", value: 45000, suffix: "+", note: "[PLACEHOLDER]" },
  { label: "Colleges Engaged", value: 180, suffix: "+", note: "[PLACEHOLDER]" },
  { label: "Events & Summits Hosted", value: 120, suffix: "+", note: "[PLACEHOLDER]" },
  { label: "States & UTs Active", value: 22, suffix: "+", note: "[PLACEHOLDER]" },
];

export const NEXT_FLAGSHIP_EVENT = {
  title: "InteractUp National Youth Innovation Summit 2027",
  targetDate: "2027-02-14T09:30:00+05:30",
  location: "New Delhi & Hybrid",
};

export const PROGRAMS: ProgramItem[] = [
  {
    id: "prog-1",
    slug: "national-competitions",
    title: "National Competitions",
    category: "Competitions",
    tagline: "Solve real-world civic, business, and tech challenges.",
    description:
      "Pan-India case challenges, policy hackathons, and pitch battles where student teams compete for grants, mentorship, and national recognition.",
    audience: "UG/PG Students & Young Professionals",
    duration: "4–8 Weeks per Season",
    highlights: [
      "National Case & Policy Challenge",
      "Social Impact Hackathon",
      "Jury from Industry & Academia",
    ],
    accentColor: "from-orange-500 to-amber-500",
  },
  {
    id: "prog-2",
    slug: "entrepreneurship-launchpad",
    title: "Entrepreneurship Launchpad",
    category: "Entrepreneurship",
    tagline: "From campus idea to validated venture.",
    description:
      "A structured pre-incubation and founder-readiness track offering zero-equity mentorship, investor office hours, and demo days.",
    audience: "Aspiring Founders & Early-Stage Builders",
    duration: "12 Weeks Cohort",
    highlights: [
      "1-on-1 Founder Mentorship",
      "MVP & Go-To-Market Sprints",
      "National Demo Day",
    ],
    accentColor: "from-indigo-500 to-violet-500",
  },
  {
    id: "prog-3",
    slug: "youth-leadership-fellowship",
    title: "Youth Leadership Fellowship",
    category: "Leadership",
    tagline: "Lead chapters, mobilize peers, and drive local impact.",
    description:
      "An intensive leadership development program equipping campus ambassadors and city leads with project management, public speaking, and community-building skills.",
    audience: "Campus Leaders & Change-makers",
    duration: "6 Months",
    highlights: [
      "Campus Chapter Ownership",
      "Executive Masterclasses",
      "Verified Leadership Credential",
    ],
    accentColor: "from-emerald-500 to-teal-500",
  },
  {
    id: "prog-4",
    slug: "international-youth-summits",
    title: "International Youth Summits",
    category: "Summits",
    tagline: "Cross-border dialogue, diplomacy, and collaboration.",
    description:
      "Flagship annual convenings bringing together young delegates, policymakers, and global speakers for panels, roundtables, and cultural exchange.",
    audience: "Delegates, Researchers & Youth Voices",
    duration: "3-Day Flagship",
    highlights: [
      "Global Youth Roundtables",
      "Policy & SDG Working Groups",
      "Cross-Border Networking",
    ],
    accentColor: "from-rose-500 to-orange-500",
  },
];

export const EVENTS: EventItem[] = [
  {
    id: "evt-1",
    title: "InteractUp National Youth Innovation Summit 2027",
    date: "2027-02-14",
    displayDate: "Feb 14–16, 2027",
    location: "New Delhi (Vigyan Bhawan / Hybrid)",
    mode: "Hybrid",
    category: "Summit",
    status: "Upcoming",
    summary:
      "Flagship 3-day summit featuring 40+ speakers, startup showcase, and national finals.",
    spotsLeft: 120,
  },
  {
    id: "evt-2",
    title: "Bharat CivicTech & Policy Hackathon",
    date: "2027-01-20",
    displayDate: "Jan 20–22, 2027",
    location: "Bengaluru & Online",
    mode: "Hybrid",
    category: "Competition",
    status: "Upcoming",
    summary:
      "48-hour build sprint tackling urban mobility, climate resilience, and digital literacy.",
    spotsLeft: 45,
  },
  {
    id: "evt-3",
    title: "Campus Chapter Founders Meetup — West Zone",
    date: "2027-01-09",
    displayDate: "Jan 9, 2027",
    location: "Mumbai",
    mode: "In-Person",
    category: "Networking",
    status: "Upcoming",
    summary:
      "Closed-door roundtable for college coordinators, student founders, and ecosystem partners.",
    spotsLeft: 30,
  },
  {
    id: "evt-4",
    title: "International Youth Diplomacy Conclave 2026",
    date: "2026-09-18",
    displayDate: "Sep 18–20, 2026",
    location: "Virtual / Global",
    mode: "Virtual",
    category: "Summit",
    status: "Past",
    summary:
      "Hosted 1,200+ delegates from 14 countries on youth-led sustainable development.",
  },
  {
    id: "evt-5",
    title: "National Case Study Championship 2026",
    date: "2026-07-12",
    displayDate: "Jul 12, 2026",
    location: "Hyderabad",
    mode: "In-Person",
    category: "Competition",
    status: "Past",
    summary:
      "Over 320 college teams competed across 3 rounds of real-world social enterprise cases.",
  },
];

export const OPPORTUNITIES: OpportunityItem[] = [
  {
    id: "opp-1",
    title: "InteractUp Campus Ambassador Fellowship (Spring '27)",
    type: "Fellowship",
    deadline: "Jan 15, 2027",
    location: "Pan-India (Campus)",
    stipendOrPrize: "Certificate + Summit Pass + Grants",
    eligibility: "Undergraduate / Postgraduate Students",
    description:
      "Represent InteractUp at your college, host workshops, and lead a local student community.",
  },
  {
    id: "opp-2",
    title: "National Social Venture Pitch Challenge",
    type: "Competition",
    deadline: "Jan 30, 2027",
    location: "Hybrid (Finals in Delhi)",
    stipendOrPrize: "₹2,50,000 Equity-Free Grant [PLACEHOLDER]",
    eligibility: "Teams of 1–4 (Age 18–26)",
    description:
      "Pitch your early-stage social impact or tech venture to angel investors and NGO leaders.",
  },
  {
    id: "opp-3",
    title: "Program Operations & Partnerships Intern",
    type: "Internship",
    deadline: "Rolling",
    location: "Remote / New Delhi",
    stipendOrPrize: "₹10,000/month [PLACEHOLDER]",
    eligibility: "Final-year students & fresh graduates",
    description:
      "Work directly with the national core team on event logistics, sponsor outreach, and chapter ops.",
  },
  {
    id: "opp-4",
    title: "Zero-to-One Founder Cohort (Batch 05)",
    type: "Program",
    deadline: "Feb 5, 2027",
    location: "Virtual",
    stipendOrPrize: "100% Scholarship",
    eligibility: "Aspiring student entrepreneurs",
    description:
      "12-week guided program to validate your startup idea and ship your first working MVP.",
  },
];

export const INDIA_HUBS: IndiaHub[] = [
  {
    id: "delhi",
    city: "New Delhi",
    state: "Delhi NCR",
    x: 168,
    y: 118,
    chapters: 34,
    members: "9,200+",
    highlight: "National HQ & Policy Summit Hub",
  },
  {
    id: "jaipur",
    city: "Jaipur",
    state: "Rajasthan",
    x: 138,
    y: 152,
    chapters: 16,
    members: "3,400+",
    highlight: "Campus Entrepreneurship Cluster",
  },
  {
    id: "mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    x: 112,
    y: 245,
    chapters: 28,
    members: "7,800+",
    highlight: "West Zone Corporate & Startup Hub",
  },
  {
    id: "bengaluru",
    city: "Bengaluru",
    state: "Karnataka",
    x: 160,
    y: 332,
    chapters: 31,
    members: "8,500+",
    highlight: "CivicTech & Hackathon Capital",
  },
  {
    id: "hyderabad",
    city: "Hyderabad",
    state: "Telangana",
    x: 185,
    y: 278,
    chapters: 22,
    members: "5,100+",
    highlight: "Student Innovation & Case Hub",
  },
  {
    id: "kolkata",
    city: "Kolkata",
    state: "West Bengal",
    x: 278,
    y: 215,
    chapters: 19,
    members: "4,600+",
    highlight: "East Zone Youth Leadership Hub",
  },
  {
    id: "guwahati",
    city: "Guwahati",
    state: "Assam",
    x: 334,
    y: 158,
    chapters: 11,
    members: "2,100+",
    highlight: "North-East Youth Network",
  },
];

export const STORIES: StoryItem[] = [
  {
    id: "st-1",
    name: "Aarav Kulkarni",
    role: "Co-Founder, AgroPulse [PLACEHOLDER]",
    city: "Pune",
    program: "Entrepreneurship Launchpad",
    quote:
      "InteractUp gave our campus team our first real pitch stage, mentor feedback, and the confidence to pilot with 40 farmers.",
    year: "2026",
  },
  {
    id: "st-2",
    name: "Ananya Verma",
    role: "Campus Chapter Lead",
    city: "Lucknow",
    program: "Youth Leadership Fellowship",
    quote:
      "Leading an InteractUp chapter taught me how to mobilize 300+ students, partner with local startups, and run national-level events.",
    year: "2026",
  },
  {
    id: "st-3",
    name: "Rohan Das",
    role: "Youth Delegate",
    city: "Kolkata",
    program: "International Youth Summit",
    quote:
      "Sitting at a policy roundtable with peers from 14 countries completely changed how I view youth-led civic action.",
    year: "2025",
  },
];

export const PARTNERS: PartnerItem[] = [
  { id: "p-1", name: "TechBharat Foundation [PLACEHOLDER]", tier: "Title", sector: "Technology" },
  { id: "p-2", name: "NayaVentures Capital [PLACEHOLDER]", tier: "Strategic", sector: "Venture" },
  { id: "p-3", name: "GreenGrid India [PLACEHOLDER]", tier: "Ecosystem", sector: "Sustainability" },
  { id: "p-4", name: "EduSpark Labs [PLACEHOLDER]", tier: "Ecosystem", sector: "EdTech" },
  { id: "p-5", name: "National Innovation Forum [PLACEHOLDER]", tier: "Strategic", sector: "Policy" },
  { id: "p-6", name: "CampusConnect Network [PLACEHOLDER]", tier: "Campus", sector: "Higher Ed" },
];

export const COMMUNITY_MEMBERS: CommunityMember[] = [
  {
    id: "cm-1",
    name: "Meera Nair",
    role: "Product & CivicTech Builder",
    collegeOrOrg: "NIT Calicut [PLACEHOLDER]",
    city: "Kochi",
    skills: ["UI/UX", "CivicTech", "Hackathons"],
    track: "Builder",
  },
  {
    id: "cm-2",
    name: "Kabir Singhania",
    role: "Campus Chapter President",
    collegeOrOrg: "Delhi University [PLACEHOLDER]",
    city: "New Delhi",
    skills: ["Community", "Partnerships", "Public Speaking"],
    track: "Leader",
  },
  {
    id: "cm-3",
    name: "Sneha Reddy",
    role: "Social Impact Founder",
    collegeOrOrg: "IIIT Hyderabad [PLACEHOLDER]",
    city: "Hyderabad",
    skills: ["CleanTech", "Fundraising", "Strategy"],
    track: "Founder",
  },
  {
    id: "cm-4",
    name: "Vikramaditya Rao",
    role: "Alumni Mentor",
    collegeOrOrg: "FinEdge India [PLACEHOLDER]",
    city: "Bengaluru",
    skills: ["Product Strategy", "Venture", "Mentorship"],
    track: "Mentor",
  },
];
