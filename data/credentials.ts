import type { EducationItem, CertificationItem } from "@/types/portfolio";

export const education: EducationItem[] = [
  {
    degree: "Master of Computer Science (MCS)",
    institution: "The Islamia University of Bahawalpur",
    location: "Bahawalpur, Pakistan",
    period: "2021 – 2023",
    details: "Focused on software engineering, database systems, algorithms, and full-stack web application architecture.",
  },
  {
    degree: "Associate Degree in Information Technology",
    institution: "University of Central Punjab (UCP)",
    location: "Punjab, Pakistan",
    period: "2018 – 2020",
    details: "Core foundations in programming, networking, web fundamentals, and information systems.",
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "MERN Stack Development",
    issuer: "PNY Training Center, Arfa Tower, Lahore",
    badge: "Full-Stack",
  },
  {
    title: "HCIA-AI Course",
    issuer: "Huawei",
    badge: "AI",
  },
  {
    title: "Prompt Engineering: Shaping Better AI Responses",
    issuer: "IBM SkillsBuild",
    badge: "AI",
  },
  {
    title: "Agile Project Management",
    issuer: "HP Foundation",
    badge: "Delivery",
  },
  {
    title: "EF SET English Certificate — 66/100 (C1 Advanced)",
    issuer: "EF Standard English Test",
    badge: "C1",
  },
];
