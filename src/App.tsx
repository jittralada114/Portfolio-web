import { Link, Route, Routes } from "react-router-dom";
import { Navbar } from "./components/layout/Navbar.tsx";
import { useLanguage } from "./contexts/LanguageContext.tsx";
import { ProjectsPage } from "./pages/ProjectsPage.tsx";
import { LabPage } from "./pages/LabPage.tsx";
import { LabDetailPage } from "./pages/LabDetailPage.tsx";
import { AboutPage } from "./pages/AboutPage.tsx";
import { ContactPage } from "./pages/ContactPage.tsx";
import { AdminPage } from "./pages/AdminPage";
import { lazy, Suspense } from "react";
const HeroScene = lazy(() => import("./components/three/HeroScene.tsx"));
// หน้าแรก (Hero Section) — เดี๋ยวค่อยย้ายแยกไฟล์ทีหลังเมื่อเนื้อหาเยอะขึ้น
function HomePage() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2">
      {/* Left: Introduction */}
      <div className="space-y-6">
        <span className="inline-block rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-primary">
          Developer & Ux/UI
        </span>

        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl ">
          {t({
            th: "สวัสดีค่ะ, ฉันกำลังสร้างพื้นที่เก็บผลงานและลูกเล่นโค้ด",
            en: "Hi, I build clean interfaces and code experiments.",
          })}
        </h1>

        <p className="text-base leading-relaxed text-muted">
          {t({
            th: "เว็บ Portfolio ที่ออกแบบและเขียนโค้ดเอง เพื่อรวบรวมโปรเจกต์ งานดีไซน์ และคลังลูกเล่น UI ที่ได้ลองเรียนรู้ใหม่ๆ",
            en: "A personal portfolio built from scratch to showcase projects, UI craft, and interactive experiments.",
          })}
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            to="/projects"
            className="rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent"
          >
            {t({ th: "ดูผลงาน", en: "View Projects" })}
          </Link>
          <Link
            to="/lab"
            className="rounded-xl border border-border bg-surface px-5 py-2.5 text-sm font-medium text-text transition-colors hover:border-primary"
          >
            {t({ th: "เข้าห้อง Lab", en: "Explore Lab" })}
          </Link>
        </div>
      </div>

      {/* Right: 3D Canvas Area */}
      <div className="relative aspect-square overflow-hidden rounded-3xl border border-border bg-surface/40">
        <Suspense
          fallback={
            <div className="flex h-full items-center justify-center text-xs text-muted">
              Loading 3D...
            </div>
          }
        >
          <HeroScene />
        </Suspense>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <Navbar />
      {/* เปลี่ยนเนื้อหาตรงกลางตาม URL ที่ผู้ใช้เลือก */}
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/projects" element={<ProjectsPage />} />
          {/* <Route
            path="/lab"
            element={
              <div className="mx-auto max-w-7xl px-6 py-16">
                <h1 className="text-3xl font-bold">
                  {t({ th: "ห้องทดลอง (Lab)", en: "UI & Code Lab" })}
                </h1>
              </div>
            }
          /> */}
          <Route path="/lab" element={<LabPage />} />
          <Route path="/lab/:slug" element={<LabDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />
          {/* Add other routes here */}
        </Routes>
      </main>
    </div>
  );
}
