// อนุญาตให้มีภาษาแค่ 2 ค่านี้เท่านั้น (ถ้าอยากเพิ่มภาษาอื่น ๆ ต้องแก้ไข type Locale ด้วย แต่ถ้าพิมพ์ผิดจะเกิด error ขึ้น)
export type Locale = "th" | "en";

// บังคับว่าข้อความ 2 ภาษาทุกก้อน ต้องมีทั้งช่อง th และ en 
export interface LocalizedText {
  th: string;
  en: string;
}
