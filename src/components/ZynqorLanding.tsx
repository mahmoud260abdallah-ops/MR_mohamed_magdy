import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Smartphone,
  Store,
  LayoutDashboard,
  Camera,
  Eye,
  Brain,
  Database,
  Zap,
  ShoppingCart,
  CheckCircle2,
  Server,
  ShieldCheck,
  Cpu,
  HardDrive,
  ArrowLeft,
} from "lucide-react";
import { Navbar } from "./Navbar";

/* Eastern Arabic digits */
const ar = (n: string | number) =>
  String(n).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);

const SECTION_IDS = [
  "cover",
  "understanding",
  "solution",
  "ai",
  "architecture",
  "journeys",
  "business",
  "cost",
  "roadmap",
  "why",
  "next",
] as const;

type SectionId = (typeof SECTION_IDS)[number];

/* --------------------------------- shared --------------------------------- */

function SectionShell({
  id,
  index,
  label,
  children,
  className = "",
}: {
  id: SectionId;
  index?: string;
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`snap relative w-full px-5 py-24 lg:px-8 noise ${className}`}
    >
      <div className="mx-auto w-full max-w-7xl">
        {index && (
          <div className="giant-num pointer-events-none absolute -top-6 left-4 text-[18rem] sm:left-10 sm:text-[22rem] md:text-[26rem]">
            {ar(index)}
          </div>
        )}
        <div className="relative">
          <div className="label-mono mb-4">{label}</div>
          {children}
        </div>
      </div>
    </section>
  );
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

/* --------------------------------- sections --------------------------------- */

function Cover() {
  return (
    <section
      id="cover"
      className="snap relative flex min-h-screen w-full items-center overflow-hidden px-5 py-20 lg:px-8 noise"
    >
      <div className="perspective-grid" />
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <motion.div {...fadeUp} className="label-mono mb-6">
          ZYNQOR / عرض تقني رسمي / {ar(2025)}
        </motion.div>

        <motion.h1
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-display text-5xl font-bold leading-[1.05] text-ink sm:text-6xl md:text-7xl lg:text-[88px]"
        >
          نبني لك
          <br />
          <span className="text-gradient">المستقبل الرقمي</span>
          <br />
          لسوق التشطيب
        </motion.h1>

        <motion.p
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 max-w-2xl text-lg text-ink-dim md:text-xl"
        >
          عرض تقني مفصّل لتطبيق الذكاء الاصطناعي
          <br className="hidden sm:inline" />
          لتشطيب وتأثيث الشقق في مصر.
        </motion.p>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-14 flex flex-col-reverse items-start justify-between gap-6 border-t border-white/10 pt-6 sm:flex-row"
        >
          <div className="font-mono text-xs text-ink-dim">
            <div>مُعدّ بواسطة: فريق Zynqor التقني</div>
            <div className="mt-1 text-primary">www.zynqor.org</div>
          </div>
          <div className="font-mono text-xs text-ink-dim sm:text-end">
            <div>مُقدَّم إلى: <span className="text-ink">[اسم العميل]</span></div>
            <div className="mt-1">يونيو {ar(2025)}</div>
          </div>
        </motion.div>

        <div className="mt-12 flex items-center gap-3 text-xs text-ink-dim">
          <div className="relative h-10 w-px bg-white/15">
            <span className="scroll-dot absolute -left-[3px] top-0 h-1.5 w-1.5 rounded-full bg-primary shadow-glow" />
          </div>
          اسحب للاستكشاف ↓
        </div>
      </div>
    </section>
  );
}

function Understanding() {
  const cards = [
    {
      title: "المشكلة الحقيقية",
      body:
        "العميل المصري اللي بيشطّب شقته محتاج مرشد تقني موثوق — مش بس كتالوج منتجات. بيضيع بين الصنايعية والتجار ومعندوش مرجع.",
    },
    {
      title: "الفرصة",
      body:
        "السوق المصري لتشطيب الشقق بيعتمد على العلاقات الشخصية والثقة. من يرقمن هذه الثقة أولاً — يربح السوق كله.",
    },
    {
      title: "التحدي التقني",
      body:
        "ربط تجار كبار وصغار في منصة واحدة، مع ذكاء اصطناعي يحلّل الصور ويبني عربة شراء. ده مش تطبيق عادي — ده نظام بيئي كامل.",
    },
  ];

  return (
    <SectionShell id="understanding" index="01" label="// فهمنا للمشروع">
      <motion.h2
        {...fadeUp}
        className="font-display text-4xl font-bold leading-tight text-ink sm:text-5xl md:text-[52px]"
      >
        نفهم المشكلة
        <br />
        قبل ما نكتب <span className="text-gradient">سطر كود</span>
      </motion.h2>

      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <motion.p {...fadeUp} className="text-lg leading-relaxed text-ink-dim">
            قبل ما Zynqor تبدأ أي مشروع، بنقضي وقت في فهم المشكلة الحقيقية —
            مش بس المتطلبات. ده اللي بيفرّق بين تطبيق بيشتغل وتطبيق بيتذكره السوق.
          </motion.p>
          <div className="space-y-3">
            {cards.map((c, i) => (
              <motion.div
                key={c.title}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card-surface card-glow border-r-2 border-primary/60 p-5 transition"
                style={{ borderInlineStartWidth: 2, borderInlineEndWidth: 1 }}
              >
                <div className="font-display text-lg font-bold text-ink">{c.title}</div>
                <p className="mt-2 text-sm leading-relaxed text-ink-dim">{c.body}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div {...fadeUp} className="lg:col-span-5">
          <div className="card-surface p-6 font-mono text-xs leading-loose text-ink-dim">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-primary">// CLIENT_BRIEF.md</span>
              <span className="flex gap-1">
                <i className="block h-2 w-2 rounded-full bg-warm" />
                <i className="block h-2 w-2 rounded-full bg-primary" />
              </span>
            </div>
            <div><span className="text-primary">PROJECT_ID:</span> ZYN-{ar(2025)}-INT-001</div>
            <div><span className="text-primary">CLIENT:</span> محمد مجدي</div>
            <div><span className="text-primary">TYPE:</span> AI-Powered E-Commerce Ecosystem</div>
            <div><span className="text-primary">MARKET:</span> Egyptian Interior Finishing</div>
            <div><span className="text-primary">COMPLEXITY:</span> <span className="text-warm">████████░░</span> Enterprise</div>
            <div><span className="text-primary">TIMELINE:</span> شهر واحد</div>
            <div className="mt-4 border-t border-white/10 pt-3 text-ink-dim/80">
              <span className="caret">status: analyzing</span>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionShell>
  );
}

function Solution() {
  const cards = [
    {
      tag: "[FLUTTER]",
      icon: Smartphone,
      color: "primary",
      title: "تطبيق الذكاء الاصطناعي للعميل النهائي",
      tech: "Flutter · iOS & Android",
      features: [
        "رفع صورة الغرفة أو مخطط AutoCAD",
        "تحليل ذكاء اصطناعي: إنارة، كهرباء، ديكور",
        "توصيات منتجات مع مقارنة أسعار فورية",
        "محاكاة الإضاءة (دافئة / بيضاء) على الغرفة",
        "عربة شراء موحّدة من تجار متعددين",
        "طلب + شحن + تتبع",
      ],
    },
    {
      tag: "[PWA]",
      icon: Store,
      color: "warm",
      title: "SaaS لوحة تحكم التاجر (كبير وصغير)",
      tech: "PWA · React · Laravel",
      features: [
        "نقطة بيع (POS) لإدارة المحل الفعلي",
        "يعمل بدون إنترنت — Offline-First",
        "مزامنة المخزون لحظياً مع المنصة",
        "تسعير مزدوج: للمشتري المباشر وللموقع",
        "تقارير مبيعات يومية وشهرية",
        "إشعارات الطلبات الواردة من الموقع",
      ],
    },
    {
      tag: "[WEB]",
      icon: LayoutDashboard,
      color: "gradient",
      title: "Admin Portal — التحكم الكامل بالمنصة",
      tech: "React Admin · Laravel API",
      features: [
        "إدارة التجار الكبار والصغار",
        "مراجعة ومراقبة الذكاء الاصطناعي",
        "إحصائيات real-time للمنصة",
        "إدارة برنامج ضمان الجودة",
        "إعدادات العمولات والاشتراكات",
        "تدريب وضبط نماذج الـ AI",
      ],
    },
  ];

  return (
    <SectionShell id="solution" index="02" label="// الحل">
      <motion.h2 {...fadeUp} className="font-display text-4xl font-bold leading-tight text-ink sm:text-5xl md:text-[52px]">
        ثلاثة أنظمة.
        <br />
        <span className="text-gradient">منصة واحدة.</span>
      </motion.h2>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {cards.map((c, i) => {
          const Icon = c.icon;
          const topBorder =
            c.color === "primary"
              ? "before:bg-primary"
              : c.color === "warm"
                ? "before:bg-warm"
                : "before:bg-gradient-accent";
          return (
            <motion.div
              key={c.title}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`card-surface card-glow relative overflow-hidden p-6 transition before:absolute before:inset-x-0 before:top-0 before:h-[3px] ${topBorder}`}
            >
              <div className="flex items-start justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="font-mono text-[10px] tracking-widest text-ink-dim">{c.tag}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-ink">{c.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-ink-dim">
                {c.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-primary">←</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-white/5 pt-3 font-mono text-[11px] text-primary">
                {c.tech}
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionShell>
  );
}

function AIWorkflow() {
  const nodes = [
    { icon: Camera, title: "رفع الصورة", desc: "صورة الغرفة الحالية أو المخطط" },
    { icon: Eye, title: "Computer Vision API", desc: "تحليل المساحة، الإنارة الطبيعية، نقاط الضعف الهندسية" },
    { icon: Brain, title: "LLM — Arabic NLP", desc: "ترجمة التحليل لخطة تقنية مقروءة بالعربي" },
    { icon: Database, title: "Vector DB — pgvector", desc: "بحث دلالي: نجفة ذهبية = ستايل فاخر، تطابق ٩٤٪" },
    { icon: Zap, title: "Recommendation Engine", desc: "توافق المنتجات + أفضل سعر + توفر المخزون" },
    { icon: ShoppingCart, title: "Smart Cart Builder", desc: "عربة موحّدة من أفضل التجار" },
    { icon: CheckCircle2, title: "العميل يستلم التوصية", desc: "خطة كاملة، قابلة للطلب بضغطة زر" },
  ];

  return (
    <SectionShell id="ai" index="03" label="// محرّك الذكاء الاصطناعي">
      <motion.h2 {...fadeUp} className="font-display text-4xl font-bold leading-tight text-ink sm:text-5xl md:text-[52px]">
        الذكاء الاصطناعي
        <br />
        لا يخمّن — <span className="text-gradient">يحسب</span>
      </motion.h2>

      <div className="relative mt-14">
        <span className="absolute -top-2 right-0 hidden font-mono text-[11px] text-primary/60 md:block" style={{ transform: "rotate(-4deg)" }}>// latency &lt; 3s</span>
        <span className="absolute top-1/2 left-0 hidden font-mono text-[11px] text-primary/60 lg:block" style={{ transform: "rotate(3deg)" }}>// Arabic-optimized</span>
        <span className="absolute bottom-4 right-1/3 hidden font-mono text-[11px] text-primary/60 lg:block" style={{ transform: "rotate(-2deg)" }}>// real-time inventory check</span>

        <div className="grid gap-3">
          {nodes.map((n, i) => {
            const Icon = n.icon;
            return (
              <div key={n.title}>
                <motion.div
                  {...fadeUp}
                  transition={{ duration: 0.45, delay: i * 0.05 }}
                  className="card-surface card-glow flex items-center gap-4 border-r-[3px] border-primary p-4 transition"
                  style={{ borderInlineStartWidth: 3, borderInlineEndWidth: 1 }}
                >
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-display text-base font-bold text-ink">{n.title}</div>
                    <div className="text-xs text-ink-dim">{n.desc}</div>
                  </div>
                  <div className="font-mono text-[10px] text-ink-dim">{ar(String(i + 1).padStart(2, "0"))}</div>
                </motion.div>
                {i < nodes.length - 1 && (
                  <div className="my-1 flex justify-center">
                    <svg width="2" height="22" viewBox="0 0 2 22">
                      <line className="pipeline-line" x1="1" y1="0" x2="1" y2="22" />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <motion.div {...fadeUp} className="mt-10 card-surface p-6">
          <div className="label-mono mb-2">⚡ لماذا هذا النهج؟</div>
          <p className="leading-relaxed text-ink-dim">
            لا نبني نموذج AI من الصفر — نستخدم أفضل APIs المتاحة ونوجّهها بـ Prompt
            Engineering متخصص لسوق التشطيب المصري. النتيجة: ذكاء اصطناعي يفهم
            "نجفة كلاسيك" و"ستايل مودرن إسلامي" بدقة مهندس مصري متخصص.
          </p>
        </motion.div>
      </div>
    </SectionShell>
  );
}

function Architecture() {
  const layers = [
    { name: "LAYER 1 — CLIENT LAYER", icon: Smartphone, items: ["Flutter App", "Merchant PWA", "Admin Web"] },
    { name: "LAYER 2 — API GATEWAY", icon: ShieldCheck, items: ["Security", "Rate Limiting", "Role-Based Routing", "Sanctum + JWT"] },
    { name: "LAYER 3 — CORE SERVICES (Laravel)", icon: Server, items: ["Commerce", "Inventory Sync", "AI Orchestrator"] },
    { name: "LAYER 4 — DATA & AI LAYER", icon: HardDrive, items: ["PostgreSQL", "pgvector", "Redis Cache", "DO Spaces"] },
  ];
  const stack = [
    ["PHP Laravel", "الباك-إند", "الأكثر انتشاراً في مصر، مجتمع ضخم، مثالي للـ APIs"],
    ["Flutter", "التطبيق المحمول", "كود واحد لـ iOS وAndroid، RTL ممتاز"],
    ["PostgreSQL", "قاعدة البيانات", "مفتوح المصدر، يتحمّل العلاقات المعقدة"],
    ["pgvector", "الـ Vector DB", "مدمج في Postgres، بديل Pinecone مجاناً"],
    ["Google Gemini", "الـ AI", "الأرخص بين نماذج الـ frontier، دعم عربي قوي"],
    ["Redis", "الـ Cache", "سرعة قراءة المخزون اللحظي، يمنع انهيار السيرفر"],
    ["MeiliSearch", "البحث", "مفتوح المصدر، يدعم العربية والتسامح مع الأخطاء"],
    ["DigitalOcean", "الاستضافة", "أرخص ٦٠٪ من AWS للـ MVP، datacenter قريب"],
  ];

  return (
    <SectionShell id="architecture" index="04" label="// البنية التقنية">
      <motion.h2 {...fadeUp} className="font-display text-4xl font-bold leading-tight text-ink sm:text-5xl md:text-[52px]">
        بنية تتحمّل النمو
        <br />
        <span className="text-gradient">من اليوم الأول</span>
      </motion.h2>

      <div className="mt-12 space-y-3">
        {layers.map((l, i) => {
          const Icon = l.icon;
          return (
            <motion.div
              key={l.name}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-surface flex flex-col gap-3 border-r-[3px] border-primary p-5 sm:flex-row sm:items-center sm:gap-6"
              style={{ borderInlineStartWidth: 3, borderInlineEndWidth: 1 }}
            >
              <div className="flex items-center gap-3 sm:w-72">
                <div className="grid h-10 w-10 place-items-center rounded-md bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs tracking-wider text-ink">{l.name}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {l.items.map((it) => (
                  <span
                    key={it}
                    className="rounded-full border border-[var(--border-active)] bg-primary/5 px-3 py-1 font-mono text-xs text-primary"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stack.map(([name, role, why], i) => (
          <motion.div
            key={name}
            {...fadeUp}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            className="card-surface card-glow p-5 transition"
          >
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 text-primary" />
              <span className="font-mono text-sm text-ink">{name}</span>
            </div>
            <div className="mt-1 text-xs text-warm">{role}</div>
            <p className="mt-3 text-sm leading-relaxed text-ink-dim">{why}</p>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}

function Journeys() {
  const tabs = [
    {
      key: "client",
      title: "رحلة العميل النهائي",
      steps: [
        { t: "رفع الصورة", d: "صورة الغرفة الحالية (نص بناء / فراغ / تشطيب جزئي) أو مخطط AutoCAD/PDF، مع نوع الغرفة + الستايل + الميزانية." },
        { t: "اختيار الستايل والميزانية", d: "كلاسيك / مودرن / مودرن إسلامي + رينج سعري واضح." },
        { t: "تحليل AI", d: "توزيع الإنارة (٦ سبوت + نجفة لـ ٢٥م²)، أماكن المقابس، توافق الديمر + البصيلة + المفتاح." },
        { t: "مراجعة التوصيات", d: "مقارنة منتجات بأسعار من تجار متعددين مع شرح اختيار كل منتج." },
        { t: "الطلب والتوصيل", d: "عربة موحّدة، دفع، تتبع، استلام في موقع التشطيب." },
      ],
      callout: null,
    },
    {
      key: "small",
      title: "رحلة التاجر الصغير",
      steps: [
        { t: "تسجيل في النظام", d: "حساب مجاني، إعداد المحل في دقائق." },
        { t: "رفع المخزون", d: "إدخال يدوي أو استيراد Excel — مع صور وأسعار جملة وقطاعي." },
        { t: "البيع في المحل (POS)", d: "نقطة بيع تشتغل offline على تابلت رخيص." },
        { t: "استقبال طلبات الموقع", d: "إشعارات لحظية، يقبل أو يرفض، يجهّز الطلب." },
        { t: "الدفع والتسوية", d: "تسويات أسبوعية للحساب البنكي مع تقارير شفافة." },
      ],
      callout:
        "النقطة الجوهرية: التاجر يستخدم النظام لمحله الفعلي (Offline POS). هذا يخلق Vendor Lock-in طبيعي — بياناته عندنا.",
    },
    {
      key: "anchor",
      title: "رحلة التاجر الكبير",
      steps: [
        { t: "تكامل ERP", d: "ربط مع SAP / Odoo / أنظمة داخلية." },
        { t: "Webhook / API", d: "تحديث ثنائي الاتجاه للمنتجات والمخزون." },
        { t: "تحديث المخزون تلقائي", d: "بدون تدخل بشري — لا تعارض في الكميات." },
        { t: "ظهور على المنصة", d: "منتجاتهم في توصيات الـ AI مباشرة." },
        { t: "عمولة على كل معاملة", d: "بدون رسوم اشتراك — قناة مبيعات نقية." },
      ],
      callout: null,
    },
  ];
  const [active, setActive] = useState(0);
  const [step, setStep] = useState(0);
  const t = tabs[active];

  return (
    <SectionShell id="journeys" index="05" label="// رحلات المستخدمين">
      <motion.h2 {...fadeUp} className="font-display text-4xl font-bold leading-tight text-ink sm:text-5xl md:text-[52px]">
        ثلاث رحلات.
        <br />
        كل رحلة <span className="text-gradient">محسوبة.</span>
      </motion.h2>

      <div className="mt-10 flex flex-wrap gap-2">
        {tabs.map((tab, i) => (
          <button
            key={tab.key}
            onClick={() => { setActive(i); setStep(0); }}
            className={`rounded-md border px-4 py-2 text-sm font-semibold transition ${
              active === i
                ? "border-[var(--border-active)] bg-primary/15 text-primary"
                : "border-white/10 text-ink-dim hover:text-ink"
            }`}
          >
            {tab.title}
          </button>
        ))}
      </div>

      <div className="mt-8 card-surface p-6">
        <div className="flex flex-wrap items-center gap-2">
          {t.steps.map((s, i) => (
            <div key={s.t} className="flex items-center gap-2">
              <button
                onClick={() => setStep(i)}
                className={`flex items-center gap-2 rounded-md border px-3 py-2 text-xs transition ${
                  step === i
                    ? "border-[var(--border-active)] bg-primary/15 text-primary"
                    : "border-white/10 text-ink-dim hover:text-ink"
                }`}
              >
                <span className="font-mono">{ar(i + 1)}</span>
                <span>{s.t}</span>
              </button>
              {i < t.steps.length - 1 && <span className="text-ink-dim/60">←</span>}
            </div>
          ))}
        </div>
        <motion.div
          key={`${t.key}-${step}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-6 rounded-md border border-white/5 bg-black/20 p-5"
        >
          <div className="font-display text-lg font-bold text-ink">
            {ar(step + 1)} — {t.steps[step].t}
          </div>
          <p className="mt-2 leading-relaxed text-ink-dim">{t.steps[step].d}</p>
        </motion.div>

        {t.callout && (
          <div className="mt-5 rounded-md border-r-[3px] border-warm bg-warm/5 p-4 text-sm text-ink" style={{ borderInlineStartWidth: 3 }}>
            {t.callout}
          </div>
        )}
      </div>
    </SectionShell>
  );
}

function Business() {
  return (
    <SectionShell id="business" index="06" label="// نموذج الإيرادات">
      <motion.h2 {...fadeUp} className="font-display text-4xl font-bold leading-tight text-ink sm:text-5xl md:text-[52px]">
        لا تبيع منتجات فقط —
        <br />
        تملك <span className="text-gradient-warm">البنية التحتية</span>
      </motion.h2>

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <motion.div {...fadeUp} className="card-surface p-6 relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-[3px] bg-warm" />
          <div className="label-mono">ANCHOR MERCHANTS</div>
          <h3 className="mt-2 font-display text-2xl font-bold text-ink">التجار الكبار</h3>
          <p className="mt-1 text-sm text-ink-dim">السويدي، Fines، كبار المستوردين</p>
          <div className="mt-5 space-y-2 text-sm">
            <div><span className="text-warm">النموذج:</span> عمولة على كل معاملة</div>
            <div><span className="text-warm">المنطق:</span> قناة مبيعات جديدة بدون تسويق</div>
            <div><span className="text-warm">العلاقة:</span> Integration Partners</div>
          </div>
        </motion.div>

        <motion.div {...fadeUp} className="card-surface p-6 relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-[3px] bg-primary" />
          <div className="label-mono">LONG TAIL MERCHANTS</div>
          <h3 className="mt-2 font-display text-2xl font-bold text-ink">التجار الصغار</h3>
          <p className="mt-1 text-sm text-ink-dim">محلات العتبة، الموسكي، الأحياء</p>
          <div className="mt-5 space-y-2 text-sm">
            <div><span className="text-primary">النموذج:</span> اشتراك شهري (SaaS) + عمولة مخفّضة</div>
            <div><span className="text-primary">المنطق:</span> الـ POS يصبح نظام تشغيلهم اليومي</div>
            <div><span className="text-primary">العلاقة:</span> SaaS Users → Locked In</div>
          </div>
        </motion.div>
      </div>

      <motion.div {...fadeUp} className="mt-8 grid gap-5 lg:grid-cols-3">
        <div className="card-surface lg:col-span-2 p-6 font-mono text-sm">
          <div className="mb-3 text-primary">$ revenue_calculator --segment=small_traders</div>
          <pre className="leading-relaxed text-ink-dim whitespace-pre-wrap">
{`┌─────────────────────────────────────────┐
│  تاجر واحد صغير — سيناريو شهري         │
│                                         │
│  اشتراك النظام:        ${ar(500)}  جنيه     │
│  عمولة ١٠٪ على ${ar("5,000")} جنيه: ${ar(500)}  جنيه │
│  ─────────────────────────────────────  │
│  إيراد / تاجر / شهر:  ${ar("1,000")} جنيه    │
│                                         │
│  × ${ar("1,000")} تاجر =                       │
│  ${ar("1,000,000")} جنيه / شهر 🚀             │
└─────────────────────────────────────────┘`}
          </pre>
        </div>
        <div className="card-surface p-6">
          <div className="label-mono">[المرحلة القادمة]</div>
          <h4 className="mt-2 font-display text-lg font-bold text-ink">إحالة المقاولين والكهربائيين</h4>
          <p className="mt-3 text-sm leading-relaxed text-ink-dim">
            رسوم إحالة لكل وظيفة مكتملة. مصدر إيراد ثالث يتغذّى على نفس قاعدة المستخدمين.
          </p>
        </div>
      </motion.div>
    </SectionShell>
  );
}

function Cost() {
  const rows = [
    ["الاستضافة (App + DB)", "DigitalOcean", `~${ar("1,200")} جنيه`, false],
    ["تحليل الصور (AI Vision)", "Gemini API", `~${ar("3,000")} جنيه`, false],
    ["تخزين الصور والملفات", "DO Spaces", `~${ar(400)} جنيه`, false],
    ["محرك البحث", "MeiliSearch*", "مجاناً ✓", true],
    ["قاعدة البيانات المتجهة", "pgvector*", "مجاناً ✓", true],
    ["التخزين المؤقت", "Redis*", "مجاناً ✓", true],
    ["SSL + CDN + Emails", "Mixed", `~${ar(300)} جنيه`, false],
  ];

  return (
    <SectionShell id="cost" index="07" label="// التقدير التقني">
      <motion.h2 {...fadeUp} className="font-display text-4xl font-bold leading-tight text-ink sm:text-5xl md:text-[52px]">
        بنية تقنية ذكية =
        <br />
        تكلفة تشغيل <span className="text-gradient">منخفضة</span>
      </motion.h2>

      <motion.div
        {...fadeUp}
        className="mt-10 card-surface p-5 text-sm leading-relaxed text-ink-dim"
        style={{ borderInlineStartWidth: 3, borderInlineEndWidth: 1, borderColor: "color-mix(in oklab, var(--warm) 60%, transparent)" }}
      >
        <span className="text-warm font-bold">⚠ ملاحظة مهمة — </span>
        هذا القسم يعرض التكاليف التشغيلية التقنية الشهرية للبنية التحتية فقط (استضافة، APIs، قواعد بيانات).
        لا يتضمن هذا أي تسعير لتطوير المشروع. هذه أرقام تقديرية لأغراض التخطيط.
      </motion.div>

      <motion.div {...fadeUp} className="mt-8 card-surface overflow-hidden">
        <div className="border-b border-white/10 bg-black/30 px-5 py-3 font-mono text-xs text-primary">
          MONTHLY INFRASTRUCTURE COSTS — MVP PHASE (&lt; {ar("5,000")} users)
        </div>
        <div className="divide-y divide-white/5">
          {rows.map(([item, tech, price, free]) => (
            <div key={item as string} className="grid grid-cols-12 items-center gap-3 px-5 py-3 text-sm">
              <div className="col-span-6 text-ink">{item}</div>
              <div className="col-span-3 font-mono text-xs text-ink-dim">{tech}</div>
              <div className={`col-span-3 text-end font-mono ${free ? "text-primary" : "text-ink"}`}>{price}</div>
            </div>
          ))}
          <div className="grid grid-cols-12 items-center gap-3 bg-primary/5 px-5 py-4 text-sm">
            <div className="col-span-6 font-bold text-ink">الإجمالي التقديري</div>
            <div className="col-span-3" />
            <div className="col-span-3 text-end font-mono font-bold text-primary">~{ar("4,900")} جنيه</div>
          </div>
        </div>
        <div className="border-t border-white/10 px-5 py-2 font-mono text-[11px] text-ink-dim">
          * Self-hosted على نفس السيرفر — بدون تكلفة إضافية
        </div>
      </motion.div>

      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {[
          ["pgvector بدل Pinecone", `توفير ~${ar("2,800")} جنيه/شهر`],
          ["MeiliSearch بدل Algolia", `توفير ~${ar("1,500")} جنيه/شهر`],
          ["Gemini بدل GPT-4o", "توفير ~٤٠٪ في تكاليف AI"],
        ].map(([t, s], i) => (
          <motion.div
            key={t}
            {...fadeUp}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="card-surface p-4 text-sm"
          >
            <div className="font-display font-bold text-ink">💡 {t}</div>
            <div className="mt-1 text-primary">{s}</div>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}

function Roadmap() {
  const phases = [
    {
      tag: "MVP",
      title: "الأساس",
      months: "الشهر ١-٣",
      items: [
        "قاعدة بيانات المنتجات (Multi-vendor schema)",
        "نظام POS الأساسي للتاجر الصغير",
        "تكامل Gemini API لتحليل الصور",
        "تطبيق Flutter (iOS + Android) — شاشات أساسية",
        "لوحة Admin أساسية",
        "Paymob / Fawry integration",
      ],
    },
    {
      tag: "LAUNCH",
      title: "الإطلاق",
      months: "الشهر ٤-٦",
      items: [
        "نظام التوصيات الذكي (pgvector semantic search)",
        "العربة الموحّدة Multi-vendor cart",
        "Offline-First للـ POS",
        "WebSocket لمزامنة المخزون اللحظي",
        "Beta مع ٥٠ تاجر في القاهرة",
      ],
    },
    {
      tag: "SCALE",
      title: "النمو",
      months: "الشهر ٧-١٢",
      items: [
        "محاكاة الإضاءة 2D/3D",
        "Budget Slider التفاعلي",
        "تكامل ERP للتجار الكبار (API Webhooks)",
        "فئات جديدة: دهانات، أرضيات، سباكة",
        "٥٠٠+ تاجر، ٣ محافظات",
        "تكامل المقاولين (Lead Generation)",
      ],
    },
    {
      tag: "REGIONAL",
      title: "التوسع الإقليمي",
      months: "السنة الثانية",
      items: [
        "توسع لدول الخليج العربي",
        "نموذج B2B للمطورين العقاريين",
        "AR visualization (Augmented Reality)",
        "Series A readiness",
      ],
    },
  ];
  const [open, setOpen] = useState(0);

  return (
    <SectionShell id="roadmap" index="08" label="// خارطة الطريق">
      <motion.h2 {...fadeUp} className="font-display text-4xl font-bold leading-tight text-ink sm:text-5xl md:text-[52px]">
        من الفكرة للتطبيق
        <br />
        في <span className="text-gradient">١ شهراً</span>
      </motion.h2>

      <div className="mt-12 space-y-3">
        {phases.map((p, i) => (
          <motion.div
            key={p.tag}
            {...fadeUp}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            className={`card-surface overflow-hidden transition ${open === i ? "card-glow border-[var(--border-active)] shadow-glow" : ""}`}
          >
            <button
              onClick={() => setOpen(open === i ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 p-5 text-start"
            >
              <div className="flex items-center gap-4">
                <span className="font-display text-3xl font-bold text-primary/80">
                  {ar(`0${i + 1}`.slice(-2))}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded border border-[var(--border-active)] bg-primary/10 px-2 py-0.5 font-mono text-[10px] tracking-widest text-primary">
                      {p.tag}
                    </span>
                    <span className="font-mono text-[11px] text-ink-dim">{p.months}</span>
                  </div>
                  <h3 className="mt-1 font-display text-xl font-bold text-ink">{p.title}</h3>
                </div>
              </div>
              <ArrowLeft className={`h-4 w-4 text-primary transition ${open === i ? "rotate-90" : ""}`} />
            </button>
            {open === i && (
              <ul className="space-y-2 border-t border-white/5 px-5 py-5 text-sm text-ink-dim">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-2">
                    <span className="text-primary">{i < 2 ? "✓" : "→"}</span>
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}

function Why() {
  const pillars = [
    {
      t: "الخبرة التقنية",
      d: "بنينا أنظمة Multi-vendor من قبل. نعرف أين تكمن مشاكل مزامنة المخزون ونعرف كيف نحلّها قبل أن تظهر.",
    },
    {
      t: "فهم السوق المحلي",
      d: "نعرف إن التاجر الصغير في الموسكي محتاج نظام يشتغل offline وعلى تابلت رخيص. مش enterprise software مصممة لـ Silicon Valley.",
    },
    {
      t: "الشراكة لا المشروع",
      d: "لا ننتهي عند التسليم. نبقى شركاء تقنيين في النمو — من الـ MVP لحد الـ Series A وما بعدها.",
    },
  ];

  return (
    <SectionShell id="why" index="09" label="// لماذا Zynqor">
      <motion.h2 {...fadeUp} className="font-display text-4xl font-bold leading-tight text-ink sm:text-5xl md:text-[52px]">
        نحن لا نكتب كوداً فقط —
        <br />
        نفهم <span className="text-gradient">السوق</span> الذي ستدخله
      </motion.h2>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {pillars.map((p, i) => (
          <motion.div
            key={p.t}
            {...fadeUp}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`card-surface card-glow p-6 transition ${i === 1 ? "md:translate-y-6" : ""}`}
          >
            <div className="font-display text-3xl font-bold text-primary/70">
              {ar(`0${i + 1}`.slice(-2))}
            </div>
            <h3 className="mt-3 font-display text-xl font-bold text-ink">{p.t}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-dim">{p.d}</p>
          </motion.div>
        ))}
      </div>

      <motion.blockquote
        {...fadeUp}
        className="mt-10 card-surface p-8 text-ink-dim"
      >
        <div className="text-5xl text-primary/40 leading-none">"</div>
        <p className="-mt-2 text-lg leading-relaxed text-ink">شهادة عميل مرجعي — قريباً.</p>
        <div className="mt-4 font-mono text-xs text-ink-dim">
          [از محمد مجدي] — [المسمى الوظيفي] — [اسم الشركة]
        </div>
      </motion.blockquote>
    </SectionShell>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black/30 px-5 py-8 text-center text-xs text-ink-dim">
      <div>Zynqor © {ar(2025)} — هذا العرض سري ومُعدّ خصيصاً لـ [محمد مجدي]</div>
      <div className="mt-1 font-mono text-[10px] text-ink-dim/70">
        تم إنشاء هذا العرض بواسطة فريق Zynqor التقني
      </div>
    </footer>
  );
}

/* --------------------------- presentation controls --------------------------- */

function PresentControls({
  current,
  total,
  onPrev,
  onNext,
}: {
  current: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <>
      <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2">
        <button
          onClick={onPrev}
          className="grid h-11 w-11 place-items-center rounded-full border border-[var(--border-active)] bg-black/60 text-primary backdrop-blur transition hover:bg-primary/20"
          aria-label="السابق"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
        <button
          onClick={onNext}
          className="grid h-11 w-11 place-items-center rounded-full border border-[var(--border-active)] bg-black/60 text-primary backdrop-blur transition hover:bg-primary/20"
          aria-label="التالي"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      </div>
      <div className="fixed bottom-7 left-6 z-50 font-mono text-xs text-primary">
        {ar(String(current + 1).padStart(2, "0"))} / {ar(String(total).padStart(2, "0"))}
      </div>
    </>
  );
}

/* ---------------------------------- main ---------------------------------- */

export default function ZynqorLanding() {
  const [presenting, setPresenting] = useState(false);
  const [active, setActive] = useState<SectionId>("cover");
  const mainRef = useRef<HTMLElement>(null);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const root = presenting ? mainRef.current : null;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id as SectionId);
      },
      { root, threshold: [0.3, 0.5, 0.7] }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [presenting]);

  const togglePresent = async () => {
    if (!presenting) {
      try {
        await document.documentElement.requestFullscreen();
      } catch { /* ignore */ }
      document.body.classList.add("presentation-mode");
      setPresenting(true);
    } else {
      if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
      document.body.classList.remove("presentation-mode");
      setPresenting(false);
    }
  };

  // ESC + arrow navigation in presentation mode
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!presenting) return;
      if (e.key === "Escape") {
        document.body.classList.remove("presentation-mode");
        setPresenting(false);
        return;
      }
      if (e.key === "ArrowDown" || e.key === "ArrowLeft" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        gotoOffset(1);
      } else if (e.key === "ArrowUp" || e.key === "ArrowRight" || e.key === "PageUp") {
        e.preventDefault();
        gotoOffset(-1);
      }
    };
    const onFs = () => {
      if (!document.fullscreenElement && presenting) {
        document.body.classList.remove("presentation-mode");
        setPresenting(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFs);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFs);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [presenting, active]);

  const currentIdx = useMemo(() => SECTION_IDS.indexOf(active), [active]);

  const gotoOffset = (delta: number) => {
    const next = Math.max(0, Math.min(SECTION_IDS.length - 1, currentIdx + delta));
    const el = document.getElementById(SECTION_IDS[next]);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar presenting={presenting} onTogglePresent={togglePresent} active={active} />
      <main ref={mainRef}>
        <Cover />
        <div className="stripe-divider nav-hide" />
        <Understanding />
        <Solution />
        <AIWorkflow />
        <Architecture />
        <Journeys />
        <Business />
        <Cost />
        <Roadmap />
        <Why />
        <Footer />
      </main>
      {presenting && (
        <PresentControls
          current={currentIdx < 0 ? 0 : currentIdx}
          total={SECTION_IDS.length}
          onPrev={() => gotoOffset(-1)}
          onNext={() => gotoOffset(1)}
        />
      )}
    </div>
  );
}
