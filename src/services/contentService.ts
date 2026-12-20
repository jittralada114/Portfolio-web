import { projectsData } from "../data/projects";
import type { Project } from "../types/project";

// ฟังก์ชันดึงผลงานทั้งหมด
export function getProjects(): Project[] {
  return projectsData;
}

// ฟังก์ชันหาผลงาน 1 ชิ้นจาก slug (ไว้ใช้ตอนกดเข้าไปอ่านหน้าเจาะลึก)
export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find((project) => project.slug === slug);
}
