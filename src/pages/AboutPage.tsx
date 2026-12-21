import { Code2, GraduationCap, MapPin, Palette, Sparkles, Wrench } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { profileData } from '../data/profile'

export function AboutPage() {
  const { t } = useLanguage()

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 space-y-10">
      {/* หัวข้อหน้า */}
      <div className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
          {t({ th: 'เกี่ยวกับฉัน', en: 'About Me' })}
        </h1>
        <p className="max-w-2xl text-muted">
          {t({
            th: 'ทำความรู้จักตัวตน ทักษะ และสิ่งที่กำลังเรียนรู้ในตอนนี้ค่ะ',
            en: 'Get to know my background, skills, and what I am currently exploring.',
          })}
        </p>
      </div>

      {/* Bento Grid: แบ่งกล่องแนะนำตัว + จุดเด่น + ทักษะ 3 หมวด */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* กล่องใหญ่ (2 ช่อง): แนะนำตัว */}
        <div className="flex flex-col justify-between rounded-3xl border border-border bg-surface p-7 md:col-span-2">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <MapPin size={13} />
              <span>{t(profileData.location)}</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-text">{t(profileData.name)}</h2>
              <p className="mt-1 text-sm font-medium text-primary">{t(profileData.role)}</p>
            </div>
            <p className="leading-relaxed text-muted">{t(profileData.bio)}</p>
          </div>
        </div>

        {/* กล่องขวา (1 ช่อง): สิ่งที่กำลังโฟกัสตอนนี้ */}
        <div className="flex flex-col justify-between rounded-3xl border border-primary/30 bg-primary/10 p-7">
          <div className="space-y-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white">
              <Sparkles size={18} />
            </div>
            <h3 className="text-lg font-bold text-text">
              {t({ th: 'สิ่งที่กำลังโฟกัสตอนนี้', en: 'Current Focus' })}
            </h3>
            <p className="text-sm leading-relaxed text-muted">
              {t(profileData.currentFocus)}
            </p>
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs font-medium text-primary">
            <GraduationCap size={15} />
            <span>{t({ th: 'เรียนรู้ผ่านการลงมือสร้างจริง', en: 'Learning by Building' })}</span>
          </div>
        </div>

        {/* แถวล่าง 3 กล่อง: ทักษะแบ่ง 3 สาย (Dev / Design / Tools) */}
        <div className="rounded-3xl border border-border bg-surface p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-text">
            <Code2 size={17} className="text-primary" />
            <span>Development</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {profileData.skills.dev.map((skill) => (
              <span key={skill} className="rounded-lg border border-border bg-bg px-2.5 py-1 text-xs text-muted">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-surface p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-text">
            <Palette size={17} className="text-primary" />
            <span>UI / UX Design</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {profileData.skills.design.map((skill) => (
              <span key={skill} className="rounded-lg border border-border bg-bg px-2.5 py-1 text-xs text-muted">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-surface p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-text">
            <Wrench size={17} className="text-primary" />
            <span>Tools & Exploring</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {profileData.skills.tools.map((skill) => (
              <span key={skill} className="rounded-lg border border-border bg-bg px-2.5 py-1 text-xs text-muted">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}