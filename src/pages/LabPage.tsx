import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, FlaskConical, Plus } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { getLabs } from '../services/contentService'

export function LabPage() {
  const { t } = useLanguage()
  const labs = getLabs()

  // กรองตามหมวดหมู่ (เช่น All, Auth UI, Animation, 3D)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const categories = ['All', ...new Set(labs.map((item) => item.category))]

  const filteredLabs =
    selectedCategory === 'All'
      ? labs
      : labs.filter((item) => item.category === selectedCategory)

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      {/* หัวข้อหน้า */}
      <div className="mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-primary">
          <FlaskConical size={14} />
          <span>Playground</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
          {t({ th: 'ห้องทดลอง (Lab)', en: 'UI & Code Lab' })}
        </h1>
        <p className="max-w-2xl text-muted">
          {t({
            th: 'พื้นที่เก็บลูกเล่น UI, ฟอร์มสวยๆ และเทคนิคโค้ดใหม่ๆ ที่ได้ลองฝึกเขียน กดเข้าไปลองเล่นจริงได้ทุกชิ้น',
            en: 'A personal vault of UI experiments, components, and code techniques. Click any card to try it live.',
          })}
        </p>
      </div>

      {/* ปุ่มกรองหมวดหมู่ */}
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={
              selectedCategory === cat
                ? 'rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-white'
                : 'rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-muted transition-colors hover:border-primary hover:text-text'
            }
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ตารางการ์ดลูกเล่น */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredLabs.map((item) => (
          // กดที่การ์ดทั้งใบเพื่อวิ่งไปหน้าลองเล่นจริง /lab/:slug
          <Link
            key={item.id}
            to={`/lab/${item.slug}`}
            className="group flex flex-col justify-between rounded-3xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                  {item.category}
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                />
              </div>

              <h2 className="text-lg font-bold text-text transition-colors group-hover:text-primary">
                {t(item.title)}
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                {t(item.description)}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border/60 pt-4">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-bg px-2 py-0.5 text-xs text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}

        {/* การ์ดช่องว่าง รอเก็บลูกเล่นใหม่ๆ ที่จะได้ลองทำในอนาคต */}
        <div className="flex min-h-[220px] flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-surface/30 p-6 text-center">
          <Plus size={24} className="mb-2 text-muted" />
          <p className="text-sm font-medium text-text">
            {t({ th: 'พื้นที่เก็บลูกเล่นถัดไป', en: 'Next Experiment Slot' })}
          </p>
          <p className="mt-1 text-xs text-muted">
            {t({
              th: 'เพิ่มไฟล์ใหม่ใน src/labs/ แล้วลงทะเบียนใน registry.ts',
              en: 'Add a component in src/labs/ and register it',
            })}
          </p>
        </div>
      </div>
    </section>
  )
}