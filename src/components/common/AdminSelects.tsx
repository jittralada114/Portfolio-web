import { useState } from 'react'
import { Check, ChevronDown, Plus, X } from 'lucide-react'
import type { ProjectStatus } from '../../types/project'

// รายการสถานะพร้อมสีจุดสวยๆ
const STATUS_OPTIONS: { value: ProjectStatus; label: string; dot: string }[] = [
  { value: 'published', label: 'Live (เผยแพร่แล้ว)', dot: 'bg-emerald-500' },
  { value: 'in-progress', label: 'กำลังพัฒนา', dot: 'bg-amber-400' },
  { value: 'coming-soon', label: 'รอใส่ผลงาน', dot: 'bg-zinc-400' },
]

// 1) Custom Dropdown สำหรับเลือก Status (แทน <select> เดิมที่เชย)
export function StatusDropdown({
  value,
  onChange,
}: {
  value: ProjectStatus
  onChange: (val: ProjectStatus) => void
}) {
  const [open, setOpen] = useState(false)
  const current = STATUS_OPTIONS.find((o) => o.value === value) ?? STATUS_OPTIONS[0]

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-text transition-colors hover:border-primary"
      >
        <span className="flex items-center gap-2.5">
          <span className={`h-2.5 w-2.5 rounded-full ${current.dot}`} />
          {current.label}
        </span>
        <ChevronDown
          size={16}
          className={`text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="absolute z-30 mt-2 w-full overflow-hidden rounded-2xl border border-border bg-surface p-1.5 shadow-2xl">
          {STATUS_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                onChange(opt.value)
                setOpen(false)
              }}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors ${
                opt.value === value
                  ? 'bg-primary/15 text-primary font-medium'
                  : 'text-text hover:bg-bg'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span className={`h-2.5 w-2.5 rounded-full ${opt.dot}`} />
                {opt.label}
              </span>
              {opt.value === value && <Check size={14} />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// รายการ Tags ยอดนิยมให้กดติ๊กได้เลย
const PRESET_TAGS = [
  'React',
  'TypeScript',
  'Tailwind',
  'UI/UX',
  'Figma',
  'Three.js',
  'Supabase',
  'HTML/CSS',
  'Node.js',
]

// 2) Multi-Select Dropdown สำหรับ Tags (กดติ๊กเลือกได้ + พิมพ์เพิ่ม Tag ใหม่เองได้!)
export function TagMultiSelect({
  selected,
  onChange,
}: {
  selected: string[]
  onChange: (tags: string[]) => void
}) {
  const [open, setOpen] = useState(false)
  const [customTag, setCustomTag] = useState('')

  const toggleTag = (tag: string) => {
    if (selected.includes(tag)) {
      onChange(selected.filter((t) => t !== tag))
    } else {
      onChange([...selected, tag])
    }
  }

  const addCustomTag = () => {
    const clean = customTag.trim()
    if (!clean || selected.includes(clean)) return
    onChange([...selected, clean])
    setCustomTag('')
  }

  return (
    <div className="relative">
      {/* กล่องแสดง Tag ที่เลือกไว้เป็นเม็ดสีฟ้า */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex min-h-[42px] w-full items-center justify-between gap-2 rounded-xl border border-border bg-bg px-3 py-1.5 text-left text-sm transition-colors hover:border-primary"
      >
        <div className="flex flex-wrap gap-1.5">
          {selected.length === 0 ? (
            <span className="text-muted">เลือก Tags...</span>
          ) : (
            selected.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 rounded-lg bg-primary/15 px-2 py-0.5 text-xs font-medium text-primary"
              >
                {tag}
                <span
                  onClick={(e) => {
                    e.stopPropagation() // ไม่ให้เปิด/ปิด Dropdown ตอนกดลบ
                    toggleTag(tag)
                  }}
                  className="cursor-pointer hover:text-text"
                >
                  <X size={12} />
                </span>
              </span>
            ))
          )}
        </div>
        <ChevronDown
          size={16}
          className={`shrink-0 text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {/* เมนู Dropdown เลือก Tag + ช่องพิมพ์เพิ่มเอง */}
      {open && (
        <div className="absolute z-30 mt-2 w-full space-y-2 rounded-2xl border border-border bg-surface p-2.5 shadow-2xl">
          <div className="grid grid-cols-2 gap-1">
            {PRESET_TAGS.map((tag) => {
              const active = selected.includes(tag)
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`flex items-center justify-between rounded-xl px-3 py-1.5 text-xs transition-colors ${
                    active
                      ? 'bg-primary/15 font-medium text-primary'
                      : 'text-text hover:bg-bg'
                  }`}
                >
                  <span>{tag}</span>
                  {active && <Check size={13} />}
                </button>
              )
            })}
          </div>

          {/* ช่องพิมพ์เพิ่ม Tag ใหม่นอกรายการ */}
          <div className="flex gap-1.5 border-t border-border pt-2">
            <input
              type="text"
              value={customTag}
              onChange={(e) => setCustomTag(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  addCustomTag()
                }
              }}
              placeholder="พิมพ์ Tag ใหม่..."
              className="w-full rounded-lg border border-border bg-bg px-2.5 py-1.5 text-xs text-text outline-none focus:border-primary"
            />
            <button
              type="button"
              onClick={addCustomTag}
              className="rounded-lg bg-primary px-2.5 py-1.5 text-white hover:bg-accent"
              title="เพิ่ม Tag"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}