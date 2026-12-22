import { Suspense, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Columns2, Sparkles, Code2, Eye } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { getLabBySlug } from "../services/contentService";
import { labCodeRegistry, labComponentRegistry } from "../labs/registry";
import { CodeViewer } from "../components/common/CodeViewer";

export function LabDetailPage() {
  const { t } = useLanguage();

  // 1) ดึงค่า :slug จาก URL (เช่น /lab/glass-login -> slug จะได้ "glass-login")
  const { slug } = useParams<{ slug: string }>();
  const lab = slug ? getLabBySlug(slug) : undefined;

  // 2) ไปหยิบ Component จริงจากสมุดทะเบียน registry.ts
  const DemoComponent = slug ? labComponentRegistry[slug] : undefined;
  const codeFiles = slug ? (labCodeRegistry[slug] ?? []) : [];

  const [activeTab, setActiveTab] = useState<"split" | "preview" | "code">(
    "split",
  );
  if (!lab || !DemoComponent) {
    return (
      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <p className="text-muted">
          {t({ th: "ไม่พบลูกเล่นนี้", en: "Experiment not found" })}
        </p>
        <Link
          to="/lab"
          className="mt-4 inline-block text-sm text-primary hover:underline"
        >
          ← {t({ th: "กลับไปห้อง Lab", en: "Back to Lab" })}
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-12 space-y-8">
      {/* ปุ่มย้อนกลับ */}
      <Link
        to="/lab"
        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-primary"
      >
        <ArrowLeft size={16} />
        {t({ th: "กลับไปห้อง Lab", en: "Back to Lab" })}
      </Link>

      {/* ชื่อและคำอธิบาย */}
      <div className="space-y-2">
        <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-3 py-0.5 text-xs font-medium text-primary">
          {lab.category}
        </span>
        <h1 className="text-2xl font-bold sm:text-4xl">{t(lab.title)}</h1>
        <p className="text-muted">{t(lab.description)}</p>
      </div>

      {/* กรอบเดียวจบ: สลับดู Split / Preview / Code */}
      <div className="overflow-hidden rounded-3xl border border-border bg-surface">
        {/* แถบหัวด้านบน: 3 ปุ่มเรียงสวยอยู่ในบาร์เดียวกัน */}
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex gap-1 rounded-xl bg-bg p-1">
            <button
              onClick={() => setActiveTab("split")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                activeTab === "split"
                  ? "bg-primary text-white"
                  : "text-muted hover:text-text"
              }`}
            >
              <Columns2 size={14} /> Split
            </button>
            <button
              onClick={() => setActiveTab("preview")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                activeTab === "preview"
                  ? "bg-primary text-white"
                  : "text-muted hover:text-text"
              }`}
            >
              <Eye size={14} /> Preview
            </button>
            <button
              onClick={() => setActiveTab("code")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                activeTab === "code"
                  ? "bg-primary text-white"
                  : "text-muted hover:text-text"
              }`}
            >
              <Code2 size={14} /> Code
            </button>
          </div>
        </div>

        {/* เนื้อหาข้างใน: แบ่งซ้าย-ขวาเท่ากันในกรอบเดียว */}
        <div
          className={
            activeTab === "split"
              ? "grid grid-cols-1 divide-y divide-border lg:grid-cols-2 lg:divide-x lg:divide-y-0"
              : ""
          }
        >
          {(activeTab === "split" || activeTab === "preview") && (
            <div className="flex items-center justify-center p-6">
              <Suspense
                fallback={
                  <div className="flex h-64 items-center justify-center text-sm text-muted">
                    Loading demo...
                  </div>
                }
              >
                <DemoComponent />
              </Suspense>
            </div>
          )}

          {(activeTab === "split" || activeTab === "code") && (
            <CodeViewer files={codeFiles} />
          )}
        </div>
      </div>

      {/* กล่องโน้ตสรุปเทคนิค (เก็บไว้ให้ตัวเองกลับมาอ่านทวน!) */}
      <div className="rounded-2xl border border-border bg-surface/70 p-6 space-y-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary">
          <Sparkles size={16} />
          <span>
            {t({ th: "โน้ตเทคนิคที่ใช้", en: "Implementation Notes" })}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-muted">{t(lab.notes)}</p>
      </div>
    </section>
  );
}
