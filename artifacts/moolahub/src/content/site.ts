import { brand } from "./brand"

export const navLinks = [
  { label: "Product", href: "#features" },
  { label: "Susu Box", href: "#susu" },
  { label: "How it works", href: "#how" },
  { label: "Trust", href: "#trust" },
] as const

export { brand }

export const hero = {
  headline: brand.tagline,
  description:
    "MoolaHub is a social savings platform that empowers individuals and communities to achieve their financial goals together. Whether you're saving for personal milestones or participating in trusted savings circles, MoolaHub makes wealth-building simple, transparent, and rewarding.",
  primaryCta: "Start saving free",
  secondaryCta: "See how it works",
}

export const valueProp = {
  headline: brand.valueProposition,
  description:
    "MoolaHub combines the discipline of personal savings with the strength of collective saving, creating a financial ecosystem where individuals, families, friends, coworkers, and communities can build wealth together.",
}

export const whySection = {
  eyebrow: "What you get",
  title: "Everything a modern saver needs,",
  titleAccent: "nothing they don't.",
  intro:
    "Most financial apps focus on individuals. Most Susu systems rely on manual trust. MoolaHub bridges both worlds — personal discipline and community-driven wealth creation in one platform.",
}

export const features = [
  {
    tag: "Save",
    title: "Personal savings",
    body: "Set savings goals and automatically build funds for emergency reserves, education, business capital, travel, home ownership, and major purchases. Track progress with intuitive dashboards and milestone celebrations.",
  },
  {
    tag: "Together",
    title: "Susu Box",
    body: "Create private savings groups, join trusted circles, define contribution schedules, and monitor contributions transparently. Receive payouts according to group rules — digitizing traditional Susu with more trust and accountability.",
  },
  {
    tag: "Trust",
    title: "Trust & transparency",
    body: "Every contribution is tracked in real time. View contribution history, receive payment reminders, track payout schedules, and access transaction records — reducing disputes and building confidence within savings groups.",
  },
  {
    tag: "Goals",
    title: "Goal-based saving",
    body: "Create multiple savings targets at once — a New Car Fund, Business Launch Fund, School Fees Fund, or Wedding Fund. Each goal receives dedicated tracking and progress insights.",
  },
  {
    tag: "Grow",
    title: "Financial empowerment",
    body: "Beyond saving money, develop healthy financial habits through savings challenges, progress milestones, educational content, and community accountability.",
  },
] as const

export const susuSection = {
  eyebrow: "Susu Box",
  title: "The savings circle,",
  titleAccent: "re-engineered.",
  intro:
    "MoolaHub digitizes traditional Susu while increasing trust, accountability, and convenience. Create or join a group, set contribution schedules, and monitor every contribution transparently — with smart rules that keep payouts fair.",
  types: [
    {
      name: "Rotating (ROSCA)",
      body: "Everyone contributes each cycle; the whole pot goes to one member in turn. Payouts follow the schedule you agreed on — clear, automatic, and nothing left to dispute.",
    },
    {
      name: "Accumulating",
      body: "Save together toward a shared target. Members stay in control of early withdrawals through group rules designed to protect everyone's contributions.",
    },
  ] as const,
}

export const differentiation = {
  eyebrow: "Why MoolaHub",
  title: "What makes MoolaHub",
  titleAccent: "different?",
  intro:
    "MoolaHub bridges both worlds — personal financial discipline and community-driven wealth creation — in a single platform designed for modern savers.",
  pillars: [
    {
      title: "Personal financial discipline",
      description: "Set goals, track milestones, and build habits that last.",
    },
    {
      title: "Community-driven wealth creation",
      description: "Save with family, friends, coworkers, and trusted circles.",
    },
    {
      title: "Digital transparency",
      description: "Every contribution and payout visible to the people who matter.",
    },
    {
      title: "Mobile convenience",
      description: "Save, contribute, and track progress from anywhere.",
    },
    {
      title: "Save in USD",
      description:
        "Protect savings from local inflation and geopolitical uncertainty with dollar-stable balances — blockchain-backed USD so your money holds its value while you build toward your goals.",
    },
  ] as const,
}

export const howSection = {
  eyebrow: "How it works",
  title: "From sign-up to first goal in",
  titleAccent: "under a minute.",
  steps: [
    {
      number: "01",
      title: "Create your account",
      description:
        "Sign up with email and set up your profile in seconds. No complicated setup — just you and your savings goals.",
    },
    {
      number: "02",
      title: "Set a goal or join a circle",
      description:
        "Start a personal savings target or join a Susu Box with people you trust. Pick what fits your life.",
    },
    {
      number: "03",
      title: "Save and track progress",
      description:
        "Contribute on your schedule and watch your progress in real time. Milestones and reminders keep you on track.",
    },
    {
      number: "04",
      title: "Reach your goal together",
      description:
        "Celebrate milestones, complete your target, or receive your circle payout — whenever you're ready.",
    },
  ] as const,
}

export const trustSection = {
  eyebrow: "Trust & transparency",
  quote:
    "Every contribution is tracked in real time — so members can save together with confidence, not guesswork.",
  items: [
    {
      title: "Contribution history",
      description:
        "View a complete record of every deposit and withdrawal across your goals and savings circles.",
    },
    {
      title: "Payment reminders",
      description:
        "Stay on schedule with timely nudges so no member misses a contribution.",
    },
    {
      title: "Payout schedules",
      description:
        "Know exactly when payouts happen and who receives them — no surprises.",
    },
    {
      title: "Transaction records",
      description:
        "Access clear transaction records that reduce disputes and build confidence within your group.",
    },
  ] as const,
}

export const techSection = {
  eyebrow: "Built on trusted rails",
  title: "Secure infrastructure",
  titleAccent: "you can verify.",
  description:
    "Behind the community experience, MoolaHub runs on modern financial infrastructure — dollar-stable balances, non-custodial wallets, and audited smart contracts — so your savings stay secure and transparent.",
  partners: [
    { name: "Stellar", logo: "/partners/stellar.svg" },
    { name: "Yellow Card", logo: "/partners/yellowcard.svg" },
    { name: "Privy", logo: "/partners/privy.svg" },
  ] as const,
}

export const premiumNarrative =
  "MoolaHub isn't just a savings app. It's a financial community — a place where personal ambitions meet collective strength. Whether you're building your emergency fund, saving for your first home, or participating in a trusted savings circle, MoolaHub provides the tools, transparency, and community support to help you move forward with confidence."

export const cta = {
  title: "Start saving on your terms.",
  description: premiumNarrative,
  primary: "Start saving free",
  secondary: "Explore the product",
}

export const waitlist = {
  eyebrow: "Waitlist",
  title: "Be first to save with MoolaHub.",
  description:
    "Join the waitlist for early access to community savings — plus product updates and savings tips along the way.",
  placeholder: "you@example.com",
  button: "Join waitlist",
  success: "You're on the waitlist. We'll be in touch soon.",
  error: "Please enter a valid email address.",
  privacy: "No spam — just a heads-up when early access is ready.",
}

export const footer = {
  tagline: brand.tagline,
  mission: brand.mission,
  vision: brand.vision,
  columns: [
    {
      heading: "Product",
      items: ["Personal savings", "Susu Box", "Goal tracking", "Yield"],
    },
    {
      heading: "Company",
      items: ["About", "Careers", "Blog", "X"],
    },
    {
      heading: "Resources",
      items: ["Docs", "Contact"],
    },
  ] as const,
  itemHrefs: {
    Contact: "mailto:team@moolahub.io",
    X: "https://x.com/moolahub",
  },
  legal: "© 2026 MoolaHub. All rights reserved.",
}
