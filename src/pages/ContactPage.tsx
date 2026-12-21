import { useState } from "react";
import type { FormEvent } from "react";
import { Check, Code2, Copy, Mail, Send } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { profileData } from "../data/profile";
import { sendContactMessage } from "../services/contentService";

export function ContactPage() {
  const { t } = useLanguage();

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(profileData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await sendContactMessage({ name, email, message });
      setSent(true);
      setName("");
      setEmail("");
      setMessage("");
      setTimeout(() => setSent(false), 3000);
    } catch (err) {
      console.error(err);
      alert("ส่งข้อความไม่สำเร็จ ลองเช็กการตั้งค่า Supabase อีกครั้งนะคะ");
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        {/* ฝั่งซ้าย: ช่องทางติดต่อ */}
        <div className="space-y-6">
          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
              {t({ th: "ติดต่อฉัน", en: "Get in Touch" })}
            </h1>
            <p className="text-muted">
              {t({
                th: "มีข้อเสนอแนะ อยากคุยเรื่องโปรเจกต์ หรือชวนร่วมงาน สามารถทักมาได้เลยนะคะ",
                en: "Have a question, feedback, or project idea? Feel free to reach out.",
              })}
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {/* กล่อง Email + ปุ่มกดก๊อปปี้ */}
            <div className="flex items-center justify-between rounded-2xl border border-border bg-surface p-4">
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-primary" />
                <span className="text-sm font-medium text-text">
                  {profileData.email}
                </span>
              </div>
              <button
                onClick={handleCopyEmail}
                className="flex items-center gap-1.5 rounded-lg border border-border bg-bg px-3 py-1.5 text-xs font-medium text-text transition-colors hover:border-primary"
              >
                {copied ? (
                  <Check size={14} className="text-emerald-400" />
                ) : (
                  <Copy size={14} />
                )}
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>

            {/* ลิงก์ GitHub */}
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-primary"
            >
              <div className="flex items-center gap-3">
                <Code2 size={18} className="text-primary" />
                <span className="text-sm font-medium text-text">GitHub</span>
              </div>
              <span className="text-xs text-muted">@jittralada114 ↗</span>
            </a>
          </div>
        </div>

        {/* ฝั่งขวา: ฟอร์มส่งข้อความ */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-3xl border border-border bg-surface p-7"
        >
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted">
              {t({ th: "ชื่อของคุณ", en: "Your Name" })}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t({ th: "กรอกชื่อของคุณ", en: "Enter your name" })}
              className="w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-text outline-none transition-colors focus:border-primary"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted">
              {t({ th: "อีเมล", en: "Email" })}
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-text outline-none transition-colors focus:border-primary"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted">
              {t({ th: "ข้อความ", en: "Message" })}
            </label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t({
                th: "พิมพ์ข้อความที่อยากฝากไว้...",
                en: "Write your message here...",
              })}
              className="w-full resize-none rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-text outline-none transition-colors focus:border-primary"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-white transition-all hover:bg-accent active:scale-[0.99]"
          >
            <Send size={15} />
            {sent
              ? t({ th: "✓ ส่งข้อความเรียบร้อยแล้ว!", en: "✓ Message Sent!" })
              : t({ th: "ส่งข้อความ", en: "Send Message" })}
          </button>
        </form>
      </div>
    </section>
  );
}
