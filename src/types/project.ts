import type { LocalizedText } from "./i18n.ts";


export type ProjectStatus = 'published' | 'in-progress' | 'coming-soon'

export interface Project {
    id: string
    slug: string    //ชื่อที่ใช้ใน URL ของแต่ละโปรเจค เช่น /projects/portfolio-web
    title: LocalizedText    //ชื่อโปรเจค 2 ภาษา
    summary: LocalizedText  //คำอธิบายสั้น ๆ ของโปรเจค 2 ภาษา
    role: LocalizedText     //บทบาทของผู้ทำโปรเจค เช่น "ออกแบบและพัฒนาเว็บไซต์" 2 ภาษา
    status: ProjectStatus   
    tags: string[]          //แท็กเทคโนโลยี หรือโปรแกรมที่ใช้
    year: number            
    githubUrl?: string      // เครื่องหมาย ? แปลว่ามีหรือไม่มีก็ได้
    liveUrl?: string
    previewImage?: string
}

    