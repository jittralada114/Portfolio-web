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
];
