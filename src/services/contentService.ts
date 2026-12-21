import { projectsData } from "../data/projects";
import { labsData } from "../data/labs";
import type { LabItem } from "../types/lab";
import type { Project } from "../types/project";
import { supabase } from "../lib/supabase";
import type { ProjectStatus } from "../types/project";

// ฟังก์ชันดึงผลงานทั้งหมด
export function getProjects(): Project[] {
  return projectsData;
}

// ฟังก์ชันหาผลงาน 1 ชิ้นจาก slug (ไว้ใช้ตอนกดเข้าไปอ่านหน้าเจาะลึก)
export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find((project) => project.slug === slug);
}

export function getLabs(): LabItem[] {
  return labsData;
}

export function getLabBySlug(slug: string): LabItem | undefined {
  return labsData.find((item) => item.slug === slug);
}

// 1) ดึงผลงานทั้งหมดจากตาราง projects ใน Supabase (ถ้าต่อไม่ได้ ให้ใช้ projectsData สำรองแทน)
export async function fetchProjects(): Promise<Project[]> {
  if (!supabase) return projectsData;

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) {
    console.warn("Fallback to local projectsData:", error?.message);
    return projectsData;
  }

  // แปลงชื่อคอลัมน์ใน Database (snake_case) -> ให้ตรงกับ Type Project ของฝั่งหน้าบ้าน
  return data.map((row) => ({
    id: row.id as string,
    slug: row.slug as string,
    title: { th: row.title_th as string, en: row.title_en as string },
    summary: { th: row.summary_th as string, en: row.summary_en as string },
    role: { th: row.role_th as string, en: row.role_en as string },
    status: row.status as ProjectStatus,
    tags: (row.tags as string[]) ?? [],
    year: Number(row.year),
    githubUrl: (row.github_url as string | null) ?? undefined,
    liveUrl: (row.live_url as string | null) ?? undefined,
    previewImage: (row.preview_image as string | null) ?? undefined,
  }));
}

// 2) ส่งข้อความจากหน้า Contact ไปบันทึกลงตาราง messages ใน Supabase จริง!
export async function sendContactMessage(payload: {
  name: string;
  email: string;
  message: string;
}) {
  if (!supabase) throw new Error("Supabase is not configured");

  const { error } = await supabase.from("messages").insert([payload]);
  if (error) throw error;
}
