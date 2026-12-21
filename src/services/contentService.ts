import { projectsData } from "../data/projects";
import { labsData } from '../data/labs'
import type { LabItem } from '../types/lab'
import type { Project } from "../types/project";

// ฟังก์ชันดึงผลงานทั้งหมด
export function getProjects(): Project[] {
  return projectsData;
}

// ฟังก์ชันหาผลงาน 1 ชิ้นจาก slug (ไว้ใช้ตอนกดเข้าไปอ่านหน้าเจาะลึก)
export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find((project) => project.slug === slug);
}

export function getLabs(): LabItem[] {
  return labsData
}

export function getLabBySlug(slug: string): LabItem | undefined {
  return labsData.find((item) => item.slug === slug)
}