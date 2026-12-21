import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { ArrowUpRight, Code2, ExternalLink, Plus } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { fetchProjects, getProjects } from "../services/contentService";
import type { Project } from "../types/project";

function BentoProjectCard({
  project,
  isFeatured,
}: {
  project: Project;
  isFeatured: boolean;
}) {
  const { t } = useLanguage();

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const isComingSoon = project.status === "coming-soon";

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)} // ระยะจากขอบซ้ายการ์ด
      onMouseLeave={() => setIsHovered(false)} // ระยะจากขอบบนการ์ด
      // group = เอาไว้สั่งให้ลูกข้างในขยับ/เฟดเมื่อเอาเมาส์ชี้ที่การ์ดแม่
      className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-7 transition-all duration-300 ${
        isFeatured ? "md:col-span-2 min-h-[320px]" : "min-h-[340px]"
      } ${
        isComingSoon
          ? "border-dashed border-border bg-surface/40"
          : "border-border bg-surface hover:border-primary/60"
      }`}
    >
      {/* 1) แสง Spotlight สีฟ้าวิ่งตามเมาส์ (pointer-events-none = ไม่บังการคลิก) */}
      {!isComingSoon && (
        <div
          className="pointer-events-none absolute -inset-px transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(450px circle at ${mousePos.x}px ${mousePos.y}px, rgba(65, 132, 180, 0.18), transparent 65%)`,
          }}
        />
      )}

      {/* 2) Hover Reveal Preview: ภาพตัวอย่างหน้าเว็บที่จะค่อยๆ โผล่ขึ้นมาตอน Hover */}
      {!isComingSoon && (
        <div className="pointer-events-none absolute right-6 bottom-6 z-20 hidden w-56 translate-y-4 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 sm:block">
          {project.previewImage ? (
            <img
              src={project.previewImage}
              alt={t(project.title)}
              className="aspect-video w-full rounded-xl border border-primary/40 object-cover shadow-2xl"
            />
          ) : (
            // ถ้ายังไม่ได้ใส่รูปจริง โชว์กรอบหน้าต่างเว็บจำลองสวยๆ แทนไปก่อน
            <div className="aspect-video w-full overflow-hidden rounded-xl border border-primary/30 bg-bg/95 p-3 shadow-2xl backdrop-blur">
              <div className="mb-2 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
              </div>
              <div className="space-y-1.5">
                <div className="h-2 w-2/3 rounded bg-primary/40" />
                <div className="h-1.5 w-full rounded bg-border" />
                <div className="h-1.5 w-4/5 rounded bg-border" />
                <div className="mt-2 grid grid-cols-2 gap-1.5 pt-1">
                  <div className="h-8 rounded-md bg-primary/20 border border-primary/20" />
                  <div className="h-8 rounded-md bg-surface border border-border" />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3) เนื้อหาด้านบนของการ์ด */}
      <div className="relative z-10 space-y-4">
        <div className="flex items-center justify-between gap-2">
          {/* สถานะ: งานเสร็จแล้วใช้ "จุดสีเขียวกะพริบ" จุดเดียวแบบคลีนๆ */}
          <div className="flex items-center gap-2.5">
            {project.status === "published" && (
              <span className="relative flex h-2.5 w-2.5" title="Live">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
            )}
            {project.status === "in-progress" && (
              <span className="rounded-full border border-amber-500/30 bg-amber-500/15 px-2.5 py-0.5 text-xs font-medium text-amber-400">
                {t({ th: "กำลังพัฒนา", en: "In Progress" })}
              </span>
            )}
            {project.status === "coming-soon" && (
              <span className="rounded-full border border-border bg-bg px-2.5 py-0.5 text-xs font-medium text-muted">
                {t({ th: "รอใส่ผลงาน", en: "Coming Soon" })}
              </span>
            )}
            <span className="text-xs text-muted">{project.year}</span>
          </div>
          {/* ลูกศรมุมขวาบน ขยับเฉียงขึ้นเมื่อ Hover */}
          {!isComingSoon && (
            <ArrowUpRight
              size={18}
              className="text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
            />
          )}
        </div>

        {/* ชื่อ + บทบาท + คำอธิบาย (เว้นฝั่งขวาไว้ให้ Preview ตอนการ์ดใหญ่) */}
        <div className={isFeatured ? "max-w-lg" : ""}>
          <h2 className="text-xl font-bold text-text transition-colors group-hover:text-primary sm:text-2xl">
            {t(project.title)}
          </h2>
          <p className="mt-1 text-xs font-medium text-primary/90">
            {t(project.role)}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {t(project.summary)}
          </p>
        </div>
      </div>

      {/* 4) ส่วนล่างของการ์ด: แท็ก + ลิงก์ */}
      <div className="relative z-10 mt-8 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-border/80 bg-bg/80 px-2.5 py-1 text-xs text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        {isComingSoon ? (
          <div className="flex items-center gap-1.5 text-xs text-muted">
            <Plus size={14} />
            <span>
              {t({
                th: "พร้อมเพิ่มผ่าน Database ในอนาคต",
                en: "Ready for future additions",
              })}
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-4 text-xs font-medium">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-muted transition-colors hover:text-primary"
              >
                <Code2 size={14} /> GitHub
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-muted transition-colors hover:text-primary"
              >
                <ExternalLink size={14} /> Live Demo
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function ProjectsPage() {
  const { t } = useLanguage();

  const [projects, setProjects] = useState<Project[]>(() => getProjects());

  useEffect(() => {
    fetchProjects().then(setProjects);
  }, []);

  const [selectedTag, setSelectedTag] = useState("All");

  const allTags = ["All", ...new Set(projects.flatMap((p) => p.tags))];

  const filteredProjects =
    selectedTag === "All"
      ? projects
      : projects.filter((p) => p.tags.includes(selectedTag));

  return (
    // ขยายความกว้างจาก max-w-5xl เป็น max-w-7xl (เต็มตาขึ้นบนจอใหญ่ และหดพอดีบนมือถือ!)
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-10 space-y-3">
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
          {t({ th: "ผลงานทั้งหมด", en: "Selected Projects" })}
        </h1>
        <p className="max-w-2xl text-muted">
          {t({
            th: "รวมโปรเจกต์ที่ออกแบบและพัฒนาเอง ลองเอาเมาส์ชี้ที่การ์ดเพื่อดูตัวอย่าง",
            en: "Projects I designed and built. Hover over a card to preview.",
          })}
        </p>
      </div>

      {/* แถบปุ่มกรอง */}
      <div className="mb-8 flex flex-wrap gap-2">
        {allTags.map((tag) => {
          const isActive = selectedTag === tag;
          return (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={
                isActive
                  ? "rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-white"
                  : "rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-muted transition-colors hover:border-primary hover:text-text"
              }
            >
              {tag}
            </button>
          );
        })}
      </div>

      {/* Bento Grid: จอใหญ่ 2 คอลัมน์ (ใบแรกขยายเต็ม 2 ช่อง ใบที่ 2-3 แบ่งคนละครึ่ง) */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <BentoProjectCard
            key={project.id}
            project={project}
            isFeatured={index === 0 && selectedTag === "All"}
          />
        ))}
      </div>
    </section>
  );
}
