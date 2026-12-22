export default function GlassIconsDemo() {
  return (
    <div className="flex min-h-[380px] w-full flex-col items-center justify-center gap-10 rounded-2xl bg-white p-10 text-zinc-900 sm:flex-row sm:gap-16">
      {/* 1) Star Icon (สีส้มพีช) */}
      <div className="group flex cursor-pointer flex-col items-center gap-4">
        <div className="relative h-24 w-28">
          {/* ดาวหลัง: สีส้มพีชสด */}
          <svg
            viewBox="0 0 100 100"
            className="absolute bottom-1 left-0 h-16 w-16 -rotate-12 drop-shadow-md transition-transform duration-300 group-hover:-translate-x-1 group-hover:-rotate-18"
          >
            <defs>
              <linearGradient id="starBack" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff9a76" />
                <stop offset="100%" stopColor="#ff5e3a" />
              </linearGradient>
            </defs>
            <path
              d="M50 8 L61 34 L89 37 L68 56 L74 84 L50 70 L26 84 L32 56 L11 37 L39 34 Z"
              fill="url(#starBack)"
              stroke="url(#starBack)"
              strokeWidth="10"
              strokeLinejoin="round"
            />
          </svg>

          {/* ดาวหน้า: กระจกฝ้าสีพีชอ่อนโปร่งแสง + เบลอทับดาวหลัง */}
          <div className="absolute top-0 right-1 h-20 w-20 rotate-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
            <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-lg">
              <defs>
                <linearGradient id="starGlass" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fff5f2" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#ffd5c8" stopOpacity="0.62" />
                </linearGradient>
              </defs>
              <path
                d="M50 8 L61 34 L89 37 L68 56 L74 84 L50 70 L26 84 L32 56 L11 37 L39 34 Z"
                fill="url(#starGlass)"
                stroke="#ffffff"
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
        <span className="text-sm font-medium tracking-wide text-zinc-800">Star</span>
      </div>

      {/* 2) Game Icon (สีชมพู + จอยเกมกระจกฝ้า) */}
      <div className="group flex cursor-pointer flex-col items-center gap-4">
        <div className="relative h-24 w-28">
          {/* สายจอยเกมโค้งๆ ด้านบน */}
          <svg
            viewBox="0 0 40 24"
            className="absolute -top-2 left-6 h-6 w-8 text-pink-500 transition-transform duration-300 group-hover:-translate-y-1"
            fill="none"
          >
            <path
              d="M14 22 C14 10, 26 12, 24 2"
              stroke="currentColor"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </svg>

          {/* ชั้นหลัง: กล่องสีชมพูสด */}
          <div className="absolute top-2 left-2 h-16 w-20 rounded-[22px] bg-gradient-to-br from-pink-400 to-rose-600 shadow-md transition-transform duration-300 group-hover:-translate-x-1 group-hover:-rotate-6" />

          {/* ชั้นหน้า: กระจกฝ้าเบลอ + ปุ่ม + และจุด 2 จุด */}
          <div className="absolute right-1 bottom-0 flex h-16 w-20 items-center justify-between rounded-[22px] border border-white/70 bg-white/35 px-3.5 shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
            {/* ปุ่มเครื่องหมาย + */}
            <div className="relative h-5 w-5">
              <span className="absolute top-1/2 left-0 h-1.5 w-5 -translate-y-1/2 rounded-full bg-white shadow-sm" />
              <span className="absolute top-0 left-1/2 h-5 w-1.5 -translate-x-1/2 rounded-full bg-white shadow-sm" />
            </div>
            {/* ปุ่ม 2 จุดด้านขวา */}
            <div className="relative h-5 w-5">
              <span className="absolute top-0 left-0.5 h-2 w-2 rounded-full bg-white/90" />
              <span className="absolute right-0 bottom-0 h-2 w-2 rounded-full bg-white" />
            </div>
          </div>
        </div>
        <span className="text-sm font-medium tracking-wide text-zinc-800">Game</span>
      </div>

      {/* 3) Menu Icon (สีม่วง + จุด 3 จุด) */}
      <div className="group flex cursor-pointer flex-col items-center gap-4">
        <div className="relative h-24 w-24">
          {/* ชั้นหลัง: สี่เหลี่ยมมนสีม่วงสด เอียงขวา */}
          <div className="absolute top-1 right-1 h-16 w-16 rotate-12 rounded-[20px] bg-gradient-to-br from-purple-400 to-violet-600 shadow-md transition-transform duration-300 group-hover:translate-x-1 group-hover:rotate-18" />

          {/* ชั้นหน้า: กระจกฝ้าเบลอ + จุด 3 จุด */}
          <div className="absolute bottom-1 left-1 flex h-16 w-16 items-center justify-center gap-1.5 rounded-[20px] border border-white/70 bg-white/35 shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1">
            <span className="h-2 w-2 rounded-full bg-white/80" />
            <span className="h-2 w-2 rounded-full bg-white/90" />
            <span className="h-2 w-2 rounded-full bg-white" />
          </div>
        </div>
        <span className="text-sm font-medium tracking-wide text-zinc-800">Menu</span>
      </div>
    </div>
  )
}