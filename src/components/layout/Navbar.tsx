import { Link, useLocation } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext.tsx";
import { useLanguage } from "../../contexts/LanguageContext.tsx";

export function Navbar() {
  // ดึงค่าจาก context ของ theme และ language จากส่วนกลางที่สร้างไว้
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang, t } = useLanguage();

  // เอาไว้เช็คว่าหน้าปัจจุบันคือหน้าไหน จะได้ไฮไลต์เมนูที่ตรงกับหน้าปัจจุบัน
  const { pathname } = useLocation();

  const navItems = [
    { path: "/", label: t({ th: "หน้าแรก", en: "Home" }) },
    { path: "/projects", label: t({ th: "ผลงาน", en: "Projects" }) },
    { path: "/lab", label: t({ th: "ห้อง Lab", en: "Lab" }) },
    { path: "/about", label: t({ th: "เกี่ยวกับเรา", en: "About" }) },
    { path: "/contact", label: t({ th: "ติดต่อเรา", en: "Contact" }) },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Left: Logo  */}
        <Link to="/" className="text-lg font-bold tracking-tight text-text">
          Portfolio<span className="text-primary">.</span>
        </Link>

        {/* center: Navigation Links   */}
        <nav className="flex items-center gap-6 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={
                  isActive
                    ? "text-primary"
                    : "text-muted transition-colors hover:text-text"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* right: Language Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-text transition-colors hover:border-primary"
          >
            {lang === "th" ? "TH" : "EN"}
          </button>

          <button
            onClick={toggleTheme}
            className="rounded-lg border border-border bg-surface px-2 py-1.5 text-xs font-semibold text-text transition-colors hover:border-primary"
          >
            {/* Theme Toggle if is dark show Sun , if is light show Moon */}
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
}
