export const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  // { id: "projects", label: "Projects" },
];

export const socialLinks = [
  {
    label: "GitHub",
    url: "https://github.com/tittojose",
    icon: "github",
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/tittojosek/",
    icon: "linkedin",
  },
];

export const experience = [
  {
    dateRange: "2022 — Present",
    title: "Senior Software Engineer 2",
    company: "Careem",
    url: "https://www.careem.com",
    description:
      "Core engineer on the Careem Captain app (100K+ active drivers, 5M+ downloads). Led Shift & Zone, High-Density Location (HDL) delivery, and a real-time ride-bidding system across multiple markets — driving a 50%+ market share increase and a 2x increase in orders/hour. Architected reusable, modular systems adopted across product lines and authored RFCs that set technical direction for cross-functional Android and backend teams.",
    skills: ["Kotlin", "Jetpack Compose", "Coroutines", "Flow", "MVVM", "Real-time Systems"],
  },
  {
    dateRange: "2019 — 2022",
    title: "Senior Software Engineer (SDE-4)",
    company: "GoJek",
    url: "https://www.gojek.com",
    description:
      "Core engineer on the GoJek Driver app (1M+ active users, 10M+ downloads). Led RFCs for a Driver Tiering/Recognition system and an online Learning Management System. Drove CI pipeline failure rate from 32% to 1%, raised test coverage from 75% to 85%+, and owned technical onboarding for new engineers.",
    skills: ["Kotlin", "RxJava", "Coroutines", "MVVM", "ExoPlayer", "CI/CD"],
  },
  {
    dateRange: "2018 — 2019",
    title: "Senior Software Engineer",
    company: "Quikr",
    url: "https://www.quikr.com",
    description:
      "Designed and shipped Quikr Easy Plus features as standalone AAR libraries for seamless integration into the main app without tight coupling. Built the Quikr Easy Plus Vendor App using MVVM architecture and Jetpack components.",
    skills: ["Kotlin", "MVVM", "Jetpack", "AAR Libraries"],
  },
  {
    dateRange: "2015 — 2018",
    title: "Software Engineer",
    company: "Onmobile",
    url: "https://www.onmobile.com",
    description:
      "Led refactoring of the codebase to MVP architecture and built a baseline project architecture powering releases across 5+ telco operators (Vodafone India, BSNL, Vodafone Spain, TIM Italy, Du). Improved crash-free sessions from 89% to 95% and drove the Play Store rating for Vodafone Caller Tunes from 3.9 to 4.3 stars across 10M+ downloads.",
    skills: ["Java", "Kotlin", "MVP", "Android SDK"],
  },
  {
    dateRange: "2014 — 2015",
    title: "Software Engineer",
    company: "Cognizant",
    url: "https://www.cognizant.com",
    description:
      "Led ideation and built the mobile version of DART, an internal project-management tool. Hosted an Android onboarding session for the team. Awarded Innovator of the Quarter.",
    skills: ["Java", "Android SDK"],
  },
];

export const projects = [
  {
    title: "Android Time Range Picker",
    description:
      "Open-source plug-and-play UI components for selecting time ranges on Android. Published on GitHub and JCenter. 400+ GitHub stars.",
    url: "https://github.com/tittojose/timerangepicker-library",
    github: "https://github.com/tittojose/timerangepicker-library",
    tags: ["Android", "Kotlin", "Open Source"],
  },
];
