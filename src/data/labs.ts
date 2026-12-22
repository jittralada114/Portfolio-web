import type { LabItem } from "../types/lab";

export const labsData: LabItem[] = [
  {
    id: "1",
    slug: "glass-login",
    title: {
      th: "หน้า Login แบบกระจกเบลอ (Glassmorphism)",
      en: "Glassmorphism Login Card",
    },
    description: {
      th: "ฟอร์มเข้าสู่ระบบสไตล์กระจกใสเบลอพื้นหลัง พร้อมปุ่มเปิด/ปิดรหัสผ่านและแสงฟุ้งสีฟ้า",
      en: "A frosted-glass login form with ambient blue glow and password visibility toggle.",
    },
    category: "Auth UI",
    tags: ["Glassmorphism", "Form UX", "Tailwind"],
    notes: {
      th: "ใช้ backdrop-blur-xl คู่กับพื้นหลังโปร่งแสง (bg-surface/60) และวางวงกลมสีฟ้าเบลอ (blur-3xl) ไว้ด้านหลังเพื่อให้เกิดมิติกระจก",
      en: "Combines backdrop-blur-xl with semi-transparent surfaces and blurred ambient orbs behind the card.",
    },
  },
  {
    id: "2",
    slug: "glass-icons",
    title: {
      th: "ไอคอนกระจกฝ้า 2 ชั้น (Glassmorphism Icons)",
      en: "Frosted Glass 2-Layer Icons",
    },
    description: {
      th: "ชุดไอคอน Star, Game และ Menu สไตล์กระจกฝ้า 2 ชั้น พร้อม Hover Animation ขยับแยกชั้นได้",
      en: "A set of Star, Game, and Menu frosted-glass icons with layered hover animations.",
    },
    category: "Micro-interaction",
    tags: ["Glassmorphism", "SVG", "Tailwind", "Hover"],
    notes: {
      th: "วางรูปทรงสีสดไล่เฉด (Gradient) ไว้ด้านหลัง แล้ววางชั้นกระจกสีขาวโปร่งแสง (bg-white/35 + backdrop-blur-md + ขอบขาว) ทับเหลื่อมกัน ใช้ group-hover เพื่อให้ 2 ชั้นขยับแยกกันเมื่อเอาเมาส์ชี้",
      en: "Layers a vibrant gradient shape behind a frosted glass div (bg-white/35 + backdrop-blur-md + white border) with group-hover transforms.",
    },
  },
];
