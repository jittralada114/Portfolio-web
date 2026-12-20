import {createContext, useContext, useState, useEffect} from 'react'
import type { ReactNode } from 'react'
import type { Locale, LocalizedText } from '../types/i18n'

// 1) กำหนดหน้าตาของข้อมูลที่จะเอาไปแปะบน "กระดานส่วนกลาง"
interface LanguageContextValue {
    lang: Locale // ค่าปัจจุบันของภาษา
    toggleLang: () => void // ฟังก์ชันสำหรับสลับภาษา
    t: (text: LocalizedText) => string
}

// 2) สร้าง "กระดานส่วนกลาง" สำหรับเก็บข้อมูลภาษา (ค่าเริ่มต้นคือ null)
const LanguageContext = createContext<LanguageContextValue | null>(null)

// 3) ตัวครอบทั้งเว็บ (เอาไปหุ้ม <App /> ใน main.tsx)
export function LanguageProvider({ children }: { children: ReactNode }) {
    // 3.1) ตัวจำค่าภาษาปัจจุบัน: ตอนเปิดเว็บครั้งแรก ให้ไปเช็ค localStorage ว่ามีค่าเก็บไว้หรือไม่ ถ้าไม่มีให้ใช้ค่า default เป็น th
    const [lang, setLang] = useState<Locale>(() => {
        const saved = localStorage.getItem('portfolio-lang')
        return saved === 'en' ? 'en' : 'th' // ถ้ายังไม่เคยเลือกภาษาเลย ให้ใช้ค่า default เป็น th
    })

    // 3.2) เฝ้าดูตัวแปร [lang] - เมื่อ lang เปลี่ยน ให้ไปอัปเดตค่า lang ของ <html> และเก็บค่าใหม่ลง localStorage
    useEffect(() => {
        document.documentElement.lang = lang // แปะ lang ลงบน <html> เพื่อให้ Google รู้ว่าตอนนี้เป็นภาษาอะไร (th หรือ en)
        localStorage.setItem('portfolio-lang', lang) // เก็บค่าภาษาปัจจุบันลง localStorage เพื่อให้จำค่าเดิมไว้เวลาเปิดเว็บครั้งต่อไป
    }, [lang])

    // 3.3) ฟังก์ชันสำหรับสลับภาษา
    const toggleLang = () => {
        setLang((prevLang) => (prevLang === 'th' ? 'en' : 'th'))
    }

    // 3.4) ฟังก์ชันสำหรับแปลงข้อความ 2 ภาษา ให้เป็นข้อความของภาษาปัจจุบัน
    const t = (text: LocalizedText) => text[lang]

    // 3.5) ส่ง lang, toggleLang และ t แปะขึ้นกระดานส่วนกลาง (LanguageContext) ให้ทุกหน้าที่อยู่ข้างใน ({children}) เรียกใช้งานได้
    return (
        <LanguageContext.Provider value={{ lang, toggleLang, t }}>
            {children}
        </LanguageContext.Provider>
    )
}

// 4) ทางลัดสำหรับหน้าอื่นเรียกใช้ (เช่น const { lang, toggleLang, t } = useLanguage())
export function useLanguage() {
    const ctx = useContext(LanguageContext) // เอา context ของ LanguageContext มาใช้
    if (!ctx) throw new Error('useLanguage must be used inside a LanguageProvider')
    return ctx
}   
