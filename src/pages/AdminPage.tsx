import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { FolderPlus, Inbox, Lock, LogOut, Plus, Trash2 } from "lucide-react";
import { supabase } from "../lib/supabase";
import type { Project, ProjectStatus } from "../types/project";
import { fetchProjects } from "../services/contentService";
import {
  StatusDropdown,
  TagMultiSelect,
} from "../components/common/AdminSelects";

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
}

export function AdminPage() {
  // 1) สถานะล็อกอิน (ถ้ามี user แปลว่าล็อกอินผ่านแล้ว)
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  // 2) แท็บในหน้า Admin: ข้อความ หรือ จัดการผลงาน
  const [tab, setTab] = useState<"messages" | "projects">("messages");
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);

  // 3) State สำหรับฟอร์มเพิ่มผลงานใหม่
  const [slug, setSlug] = useState("");
  const [titleTh, setTitleTh] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [summaryTh, setSummaryTh] = useState("");
  const [summaryEn, setSummaryEn] = useState("");
  const [status, setStatus] = useState<ProjectStatus>("published");
  const [githubUrl, setGithubUrl] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([
    "React",
    "TypeScript",
  ]);

  // เช็กตอนเปิดหน้าว่าเคยล็อกอินค้างไว้ไหม
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setUserEmail(data.session?.user.email ?? null);
    });
  }, []);

  // พอล็อกอินผ่าน ให้ดึงรายการ messages และ projects มาแสดง
  const loadData = async () => {
    if (!supabase) return;
    const { data: msgData } = await supabase
      .from("messages")
      .select("*")
      .order("created_at", { ascending: false });
    if (msgData) setMessages(msgData as ContactMessage[]);

    const projData = await fetchProjects();
    setProjects(projData);
  };

  useEffect(() => {
    if (!userEmail || !supabase) return;
    let cancelled = false;

    async function initLoad() {
      if (!supabase) return;
      const { data: msgData } = await supabase
        .from("messages")
        .select("*")
        .order("created_at", { ascending: false });
      const projData = await fetchProjects();

      if (!cancelled) {
        if (msgData) setMessages(msgData as ContactMessage[]);
        setProjects(projData);
      }
    }

    initLoad();
    return () => {
      cancelled = true;
    };
  }, [userEmail]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthError("");
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      setAuthError(error.message);
      return;
    }
    setUserEmail(data.user.email ?? null);
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setUserEmail(null);
  };

  const handleDeleteMessage = async (id: string) => {
    if (!supabase) return;
    await supabase.from("messages").delete().eq("id", id);
    setMessages((prev) => prev.filter((m) => m.id !== id));
  };

  const handleAddProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;

    const { error } = await supabase.from("projects").insert([
      {
        slug,
        title_th: titleTh,
        title_en: titleEn || titleTh,
        summary_th: summaryTh,
        summary_en: summaryEn || summaryTh,
        role_th: "ออกแบบ & พัฒนา",
        role_en: "Design & Development",
        status,
        tags: selectedTags,
        year: String(new Date().getFullYear()),
        github_url: githubUrl || null,
      },
    ]);

    if (error) {
      alert("เพิ่มไม่สำเร็จ: " + error.message);
      return;
    }

    // ล้างฟอร์มแล้วโหลดรายการใหม่ทันที
    setSlug("");
    setTitleTh("");
    setTitleEn("");
    setSummaryTh("");
    setSummaryEn("");
    setGithubUrl("");
    loadData();
  };

  const handleDeleteProject = async (id: string) => {
    if (!supabase) return;
    await supabase.from("projects").delete().eq("id", id);
    loadData();
  };

  // --- หน้าจอล็อกอิน (ถ้ายังไม่ล็อกอิน) ---
  if (!userEmail) {
    return (
      <section className="mx-auto flex min-h-[75vh] max-w-md items-center px-6">
        <form
          onSubmit={handleLogin}
          className="w-full space-y-5 rounded-3xl border border-border bg-surface p-8"
        >
          <div className="space-y-1 text-center">
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <Lock size={20} />
            </div>
            <h1 className="text-xl font-bold text-text">Admin Login</h1>
            <p className="text-xs text-muted">
              เข้าสู่ระบบจัดการ Portfolio & ข้อความ
            </p>
          </div>

          {authError && (
            <p className="rounded-xl bg-rose-500/15 px-3 py-2 text-xs text-rose-400">
              {authError}
            </p>
          )}

          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Admin Email"
            className="w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-text outline-none focus:border-primary"
          />
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-text outline-none focus:border-primary"
          />
          <button
            type="submit"
            className="w-full rounded-xl bg-primary py-2.5 text-sm font-semibold text-white hover:bg-accent"
          >
            Sign In
          </button>
        </form>
      </section>
    );
  }

  // --- หน้า Dashboard หลังล็อกอิน ---
  return (
    <section className="mx-auto max-w-5xl px-6 py-12 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <h1 className="text-2xl font-bold text-text">Admin Dashboard</h1>
          <p className="text-xs text-muted">Signed in as {userEmail}</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 rounded-xl border border-border bg-surface px-4 py-2 text-xs font-medium text-text hover:border-primary"
        >
          <LogOut size={14} /> Sign Out
        </button>
      </div>

      {/* ปุ่มสลับแท็บ Messages / Projects */}
      <div className="flex gap-2">
        <button
          onClick={() => setTab("messages")}
          className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium ${
            tab === "messages"
              ? "bg-primary text-white"
              : "border border-border bg-surface text-muted"
          }`}
        >
          <Inbox size={16} /> Messages ({messages.length})
        </button>
        <button
          onClick={() => setTab("projects")}
          className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium ${
            tab === "projects"
              ? "bg-primary text-white"
              : "border border-border bg-surface text-muted"
          }`}
        >
          <FolderPlus size={16} /> Projects ({projects.length})
        </button>
      </div>

      {/* แท็บ 1: กล่องข้อความจากหน้า Contact */}
      {tab === "messages" ? (
        <div className="space-y-4">
          {messages.length === 0 ? (
            <p className="text-sm text-muted">ยังไม่มีข้อความเข้าค่ะ</p>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className="flex items-start justify-between gap-4 rounded-2xl border border-border bg-surface p-5"
              >
                <div className="space-y-1">
                  <p className="font-semibold text-text">
                    {msg.name}{" "}
                    <span className="text-xs font-normal text-primary">
                      ({msg.email})
                    </span>
                  </p>
                  <p className="text-sm text-muted">{msg.message}</p>
                  <p className="text-[11px] text-muted/70">
                    {new Date(msg.created_at).toLocaleString("th-TH")}
                  </p>
                </div>
                <button
                  onClick={() => handleDeleteMessage(msg.id)}
                  className="rounded-lg p-2 text-muted hover:bg-rose-500/10 hover:text-rose-400"
                  title="ลบข้อความ"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>
      ) : (
        /* แท็บ 2: เพิ่ม & ลบผลงาน */
        <div className="space-y-8">
          <form
            onSubmit={handleAddProject}
            className="grid grid-cols-1 gap-4 rounded-3xl border border-border bg-surface p-6 md:grid-cols-2"
          >
            <h2 className="md:col-span-2 text-base font-bold text-text">
              เพิ่มผลงานใหม่
            </h2>
            <input
              required
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="slug (เช่น my-cool-app)"
              className="rounded-xl border border-border bg-bg px-4 py-2 text-sm text-text outline-none focus:border-primary"
            />
            <StatusDropdown value={status} onChange={setStatus} />
            <input
              required
              value={titleTh}
              onChange={(e) => setTitleTh(e.target.value)}
              placeholder="ชื่อโปรเจกต์ (ไทย)"
              className="rounded-xl border border-border bg-bg px-4 py-2 text-sm text-text outline-none focus:border-primary"
            />
            <input
              value={titleEn}
              onChange={(e) => setTitleEn(e.target.value)}
              placeholder="Project Title (EN)"
              className="rounded-xl border border-border bg-bg px-4 py-2 text-sm text-text outline-none focus:border-primary"
            />
            <textarea
              required
              rows={2}
              value={summaryTh}
              onChange={(e) => setSummaryTh(e.target.value)}
              placeholder="คำอธิบายสั้นๆ (ไทย)"
              className="rounded-xl border border-border bg-bg px-4 py-2 text-sm text-text outline-none focus:border-primary"
            />
            <textarea
              rows={2}
              value={summaryEn}
              onChange={(e) => setSummaryEn(e.target.value)}
              placeholder="Short summary (EN)"
              className="rounded-xl border border-border bg-bg px-4 py-2 text-sm text-text outline-none focus:border-primary"
            />
            <TagMultiSelect
              selected={selectedTags}
              onChange={setSelectedTags}
            />
            <input
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              placeholder="GitHub URL (ไม่บังคับ)"
              className="rounded-xl border border-border bg-bg px-4 py-2 text-sm text-text outline-none focus:border-primary"
            />
            <button
              type="submit"
              className="md:col-span-2 flex items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-sm font-semibold text-white hover:bg-accent"
            >
              <Plus size={16} /> บันทึกผลงานลง Database
            </button>
          </form>

          {/* รายการผลงานที่มีอยู่ใน Database */}
          <div className="space-y-3">
            {projects.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between rounded-2xl border border-border bg-surface px-5 py-4"
              >
                <div>
                  <p className="font-semibold text-text">{p.title.th}</p>
                  <p className="text-xs text-muted">
                    /{p.slug} • {p.status}
                  </p>
                </div>
                <button
                  onClick={() => handleDeleteProject(p.id)}
                  className="rounded-lg p-2 text-muted hover:bg-rose-500/10 hover:text-rose-400"
                  title="ลบผลงาน"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
