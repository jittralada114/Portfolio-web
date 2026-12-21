import { useState } from "react";
import type { FormEvent } from "react";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";

export default function GlassLoginDemo() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ตัวจำว่าตอนนี้ให้โชว์หรือซ่อนรหัสผ่าน
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault(); // กันไม่ให้หน้ารีเฟรชตอนกดปุ่ม Submit
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
  };

  return (
    <div className="relative flex min-h-[420px] w-full items-center justify-center overflow-hidden rounded-2xl bg-bg p-6">
      {/* วงกลมแสงสีฟ้าฟุ้งๆ ด้านหลัง เพื่อให้เอฟเฟกต์กระจกเบลอเห็นชัดขึ้น */}
      <div className="pointer-events-none absolute -top-16 -left-16 h-56 w-56 rounded-full bg-primary/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 -bottom-16 h-56 w-56 rounded-full bg-accent/25 blur-3xl" />

      {/* การ์ดกระจกเบลอ (Glassmorphism) */}
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-sm space-y-5 rounded-3xl border border-white/15 bg-surface/60 p-7 shadow-2xl backdrop-blur-xl"
      >
        <div className="space-y-1 text-center">
          <h3 className="text-xl font-bold text-text">Welcome Back</h3>
          <p className="text-xs text-muted">
            ทดลองพิมพ์และกดปุ่มรูปลูกตาดูได้จริง
          </p>
        </div>

        {/* ช่อง Email */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted">Email</label>
          <div className="relative">
            <Mail
              size={15}
              className="absolute top-1/2 left-3.5 -translate-y-1/2 text-muted"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-border bg-bg/70 py-2.5 pr-4 pl-10 text-sm text-text outline-none transition-colors focus:border-primary"
            />
          </div>
        </div>

        {/* ช่อง Password + ปุ่มเปิด/ปิดตา */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted">Password</label>
          <div className="relative">
            <Lock
              size={15}
              className="absolute top-1/2 left-3.5 -translate-y-1/2 text-muted"
            />
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-border bg-bg/70 py-2.5 pr-10 pl-10 text-sm text-text outline-none transition-colors focus:border-primary"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-muted hover:text-text"
            >
              {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </div>

        {/* ปุ่มกด */}
        <button
          type="submit"
          className="w-full rounded-xl bg-primary py-2.5 text-sm font-semibold text-white transition-all hover:bg-accent active:scale-[0.98]"
        >
          {submitted ? "✓ Sign in Demo Success!" : "Sign In"}
        </button>
      </form>
    </div>
  );
}
