import type { Project } from "../types/project";

//  เพิ่มผลงานที่นี้
export const projectsData: Project[] = [
  {
    id: "1",
    slug: "portfolio-web",
    title: {
      th: "Personal Portfolio & UI Lab",
      en: "Personal Portfolio & UI Lab",
    },
    summary: {
      th: "เว็บ Portfolio ที่ออกแบบและเขียนโค้ดเอง รองรับ Dark/Light Mode, 2 ภาษา และมีห้อง Lab เก็บลูกเล่น UI",
      en: "A self-built portfolio featuring Dark/Light themes, TH/EN switcher, and a dedicated UI Lab.",
    },
    role: {
      th: "ออกแบบ & พัฒนา Frontend",
      en: "UI/UX Design & Frontend",
    },
    status: "published",
    tags: ["React", "TypeScript", "Tailwind", "UI/UX"],
    year: 2026,
    githubUrl: "https://github.com/jittralada114/Portfolio-web",
  },
  {
    id: "2",
    slug: "next-project",
    title: {
      th: "โปรเจกต์ถัดไป (กำลังวางแผน)",
      en: "Next Project (In Progress)",
    },
    summary: {
      th: "กำลังออกแบบและทดลองพัฒนาฟีเจอร์ใหม่ เร็วๆ นี้จะอัปเดต Case Study เต็มรูปแบบที่นี่",
      en: "Currently designing and building the next project. Full case study coming soon.",
    },
    role: {
      th: "กำลังพัฒนา",
      en: "In Development",
    },
    status: "in-progress",
    tags: ["React", "UI/UX"],
    year: 2026,
  },
  {
    id: "3",
    slug: "coming-soon",
    title: {
      th: "พื้นที่รอผลงานชิ้นใหม่",
      en: "Open Slot for Future Work",
    },
    summary: {
      th: "ช่องว่างที่เตรียมไว้สำหรับโปรเจกต์ใหม่ๆ ที่กำลังจะสร้างในอนาคต",
      en: "Reserved space waiting for upcoming projects and experiments.",
    },
    role: {
      th: "เร็วๆ นี้",
      en: "Coming Soon",
    },
    status: "coming-soon",
    tags: ["Coming Soon"],
    year: 2026,
  },
];
