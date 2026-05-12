import { useEffect, useState } from "react";
import { Maximize2, Minimize2, Download } from "lucide-react";

const sections = [
  { id: "cover", label: "الغلاف" },
  { id: "understanding", label: "فهمنا" },
  { id: "solution", label: "الحل" },
  { id: "ai", label: "الذكاء" },
  { id: "architecture", label: "البنية" },
  { id: "journeys", label: "الرحلات" },
  { id: "business", label: "النموذج" },
  { id: "cost", label: "التكلفة" },
  { id: "roadmap", label: "الخارطة" },
  { id: "why", label: "لماذا" },
  { id: "next", label: "التالي" },
];

export function Navbar({
  presenting,
  onTogglePresent,
  active,
}: {
  presenting: boolean;
  onTogglePresent: () => void;
  active: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 nav-hide ${
        scrolled || presenting ? "glass-nav" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
        {/* Right (RTL start): logo */}
        <a href="#cover" className="flex items-center gap-2">
          <span className="font-mono text-base text-primary">{"<Zynqor />"}</span>
          <span className="hidden text-[11px] text-ink-dim sm:inline">شركة تطوير البرمجيات</span>
        </a>

        {/* Center: section dots */}
        <ul className="hidden items-center gap-2 md:flex">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                title={s.label}
                aria-label={s.label}
                className={`block h-2 w-2 rounded-full transition-all ${
                  active === s.id
                    ? "bg-primary w-6 shadow-glow"
                    : "bg-white/20 hover:bg-white/40"
                }`}
              />
            </li>
          ))}
        </ul>

        {/* Left: actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onTogglePresent}
            className="inline-flex items-center gap-2 rounded-md border border-[var(--border-active)] bg-primary/10 px-3 py-2 text-xs font-semibold text-primary transition hover:bg-primary/20"
          >
            {presenting ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{presenting ? "خروج" : "عرض تقديمي"}</span>
          </button>
          <button className="hidden items-center gap-2 rounded-md border border-white/10 px-3 py-2 text-xs text-ink-dim transition hover:text-ink sm:inline-flex">
            <Download className="h-3.5 w-3.5" />
            تحميل PDF
          </button>
        </div>
      </nav>
    </header>
  );
}
