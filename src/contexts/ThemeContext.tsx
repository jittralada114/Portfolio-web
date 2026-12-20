import { createContext, useContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'

type Theme = 'dark' | 'light'

// 1) กำหนดหน้าตาของข้อมูลที่จะเอาไปแปะบน "กระดานส่วนกลาง"
interface ThemeContextValue {
  theme: Theme // ค่าปัจจุบันของธีม (dark หรือ light)
  toggleTheme: () => void // ฟังก์ชันสำหรับสลับธีม
}

// 2) สร้าง "กระดานส่วนกลาง" สำหรับเก็บข้อมูลธีม (ค่าเริ่มต้นคือ null)
const ThemeContext = createContext<ThemeContextValue | null>(null)

// 3) ตัวครอบทั้งเว็บ (เอาไปหุ้ม <App /> ใน main.tsx)
export function ThemeProvider({ children }: { children: ReactNode }) {
    // 3.1) ตัวจำค่าธีมปัจจุบัน: ตอนเปิดเว็บครั้งแรก ให้ไปเช็ค localStorage ว่ามีค่าเก็บไว้หรือไม่ ถ้าไม่มีให้ใช้ค่า default เป็น dark
    const [theme, setTheme] = useState<Theme>(() => {
        const saved = localStorage.getItem('portfolio-theme')
        return saved === 'light' ? 'light' : 'dark' // ถ้ายังไม่เคยเลือกธีมเลย ให้ใช้ค่า default เป็น dark
    })

    // 3.2) เฝ้าดูตัวแปร [theme] - เมื่อ theme เปลี่ยน ให้ไปอัปเดตค่า data-theme ของ <html> และเก็บค่าใหม่ลง localStorage 
    useEffect(() => {
        // แปะ theme ลงบน <html> เพื่อให้ Tailwind รู้ว่าตอนนี้เป็น dark mode หรือ light mode
        // -> ไปเชื่อมกับ :root[data-theme="light"] และ :root[data-theme="dark"] ใน index.css สีจะเปลี่ยนตามที่กำหนดไว้ในไฟล์นั้น
        document.documentElement.setAttribute('data-theme', theme);

        // เก็บค่าธีมปัจจุบันลง localStorage เพื่อให้จำค่าเดิมไว้เวลาเปิดเว็บครั้งต่อไป
        localStorage.setItem('portfolio-theme', theme);
    }, [theme]);

    // 3.3) ฟังก์ชันสำหรับสลับธีม
    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
    }

    // 3.4) ส่ง theme และ toggleTheme แปะขึ้นกระดานส่วนกลาง (ThemeContext) ให้ทุกหน้าที่อยู่ข้างใน ({children}) เรียกใช้งานได้
    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

// 4) ทางลัดสำหรับหน้าอื่นเรียกใช้ (เช่น const { theme, toggleTheme } = useTheme())
export function useTheme() {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error('useTheme must be used inside a ThemeProvider')
    return ctx
}