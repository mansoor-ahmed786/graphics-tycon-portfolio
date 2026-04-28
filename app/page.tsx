import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Brush,
  Layers3,
  Mail,
  MonitorSmartphone,
  Palette,
  PenTool,
  Sparkles,
  Star,
  Target
} from "lucide-react";

const portfolio = [
  {
    title: "Velocity Labs",
    category: "Brand Identity",
    palette: "from-[#101820] via-[#f2aa4c] to-[#f8f4e3]",
    detail: "A complete identity system for a technology studio, built around sharp geometry and confident color."
  },
  {
    title: "Mira Studio",
    category: "Packaging Design",
    palette: "from-[#245953] via-[#d8a47f] to-[#f7ede2]",
    detail: "Retail packaging, label hierarchy, and print-ready artwork for a premium beauty line."
  },
  {
    title: "Urban Plate",
    category: "Campaign Design",
    palette: "from-[#0b3954] via-[#ff5a5f] to-[#bfd7ea]",
    detail: "Social, outdoor, and menu campaign visuals for a modern restaurant launch."
  }
];

const services = [
  { icon: <Palette size={20} />, title: "Logo & Brand Systems", text: "Memorable marks, color systems, typography, and brand rules that stay usable." },
  { icon: <PenTool size={20} />, title: "Print & Packaging", text: "Brochures, posters, packaging, stationery, and production-ready layout files." },
  { icon: <MonitorSmartphone size={20} />, title: "Digital Creative", text: "Social media kits, banners, presentation decks, and web-ready visual assets." }
];

const stats = [
  ["15+", "Years Experience"],
  ["850+", "Projects Delivered"],
  ["120+", "Brands Shaped"]
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f3ea] text-[#171717]">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="#" className="flex items-center gap-3" aria-label="Graphics Tycon home">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[#171717] text-sm font-black text-white">
            GT
          </span>
          <span className="text-base font-black tracking-wide">Graphics Tycon</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm font-bold text-[#4f4a43] md:flex">
          <a href="#work" className="transition hover:text-[#171717]">Work</a>
          <a href="#services" className="transition hover:text-[#171717]">Services</a>
          <a href="#contact" className="transition hover:text-[#171717]">Contact</a>
        </nav>
        <a
          href="mailto:hello@graphicstycon.com"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-[#171717] px-4 text-sm font-black text-white transition hover:bg-[#2c2c2c]"
        >
          <Mail size={17} />
          Hire
        </a>
      </header>

      <section className="mx-auto grid min-h-[calc(100vh-5.25rem)] max-w-7xl items-center gap-10 px-5 pb-12 pt-6 sm:px-8 lg:grid-cols-[1.02fr_0.98fr]">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-white/60 px-4 py-2 text-sm font-black text-[#6d3f1f]">
            <Sparkles size={17} />
            Senior graphic designer with 15 years of experience
          </div>
          <h1 className="text-5xl font-black leading-[0.95] tracking-tight text-[#171717] sm:text-7xl lg:text-8xl">
            Graphics Tycon
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5b554d] sm:text-xl">
            A seasoned visual identity designer creating brand systems, print campaigns, packaging,
            and digital graphics that look refined, work clearly, and sell with confidence.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#work"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#d94f30] px-7 py-4 text-sm font-black text-white shadow-[0_18px_50px_rgba(217,79,48,0.28)] transition hover:bg-[#bd3e22]"
            >
              View Portfolio
              <ArrowUpRight size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex h-13 items-center justify-center rounded-full border border-[#171717]/20 bg-white/60 px-7 py-4 text-sm font-black text-[#171717] transition hover:bg-white"
            >
              Start a Project
            </a>
          </div>
          <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
            {stats.map(([value, label]) => (
              <div key={label} className="border-l border-[#171717]/20 pl-4">
                <p className="text-2xl font-black text-[#171717] sm:text-3xl">{value}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-[#716a60]">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative min-h-[35rem]">
          <div className="absolute left-1/2 top-1/2 h-[31rem] w-[31rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#171717]" />
          <div className="absolute left-4 top-10 h-44 w-44 rotate-[-10deg] rounded-[2rem] bg-[#d94f30] p-5 shadow-2xl">
            <Brush className="text-white" size={34} />
            <p className="mt-12 text-2xl font-black leading-none text-white">Branding</p>
          </div>
          <div className="absolute right-0 top-0 w-64 rounded-[2rem] bg-white p-5 shadow-2xl">
            <div className="mb-5 flex items-center gap-2 text-[#d94f30]">
              {[1, 2, 3, 4, 5].map((item) => (
                <Star key={item} size={17} fill="currentColor" />
              ))}
            </div>
            <p className="text-xl font-black">Premium visual direction for ambitious brands.</p>
          </div>
          <div className="absolute bottom-8 left-0 right-0 mx-auto w-[88%] rounded-[2.25rem] border border-white/25 bg-white/90 p-4 shadow-2xl backdrop-blur">
            <div className="grid grid-cols-3 gap-3">
              <div className="h-36 rounded-[1.4rem] bg-[#f2aa4c]" />
              <div className="h-36 rounded-[1.4rem] bg-[#245953]" />
              <div className="h-36 rounded-[1.4rem] bg-[#0b3954]" />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="font-black">Creative Direction</p>
                <p className="text-sm font-semibold text-[#716a60]">Identity, print, packaging</p>
              </div>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[#171717] text-white">
                <Layers3 size={20} />
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="bg-[#171717] px-5 py-20 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-sm font-black uppercase tracking-[0.22em] text-[#f2aa4c]">Selected Work</p>
              <h2 className="max-w-2xl text-4xl font-black tracking-tight sm:text-5xl">Design that gives brands a sharper voice.</h2>
            </div>
            <p className="max-w-md text-base leading-7 text-white/65">
              A portfolio sample across identity, campaign design, packaging, and digital launch assets.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {portfolio.map((item) => (
              <article key={item.title} className="group overflow-hidden rounded-[1.75rem] bg-white text-[#171717]">
                <div className={`h-64 bg-gradient-to-br ${item.palette} p-5`}>
                  <div className="flex h-full flex-col justify-between rounded-[1.25rem] border border-white/45 bg-white/15 p-4 backdrop-blur-sm">
                    <BadgeCheck className="text-white" size={30} />
                    <p className="text-5xl font-black leading-none text-white">{item.title.split(" ")[0]}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm font-black uppercase tracking-[0.18em] text-[#d94f30]">{item.category}</p>
                  <h3 className="mt-2 text-2xl font-black">{item.title}</h3>
                  <p className="mt-3 leading-7 text-[#5b554d]">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="mb-3 text-sm font-black uppercase tracking-[0.22em] text-[#d94f30]">Capabilities</p>
            <h2 className="text-4xl font-black tracking-tight sm:text-5xl">A senior eye from concept to final file.</h2>
            <p className="mt-5 text-lg leading-8 text-[#5b554d]">
              With 15 years in graphics, Graphics Tycon brings strategy, craft, and production sense
              together so the design stays beautiful after it leaves the screen.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {services.map((service) => (
              <article key={service.title} className="rounded-[1.5rem] border border-[#171717]/10 bg-white p-6 shadow-[0_18px_70px_rgba(23,23,23,0.08)]">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-full bg-[#f2aa4c] text-[#171717]">
                  {service.icon}
                </div>
                <h3 className="text-xl font-black">{service.title}</h3>
                <p className="mt-3 leading-7 text-[#5b554d]">{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
          <div className="rounded-[1.75rem] bg-[#245953] p-7 text-white">
            <Award size={30} />
            <h3 className="mt-8 text-2xl font-black">15 years of client trust</h3>
            <p className="mt-3 leading-7 text-white/75">Deep experience across local businesses, startups, retail brands, and service companies.</p>
          </div>
          <div className="rounded-[1.75rem] bg-[#f2aa4c] p-7 text-[#171717]">
            <Target size={30} />
            <h3 className="mt-8 text-2xl font-black">Clear visual strategy</h3>
            <p className="mt-3 leading-7 text-[#3d342b]">Every composition is shaped for recognition, readability, and real-world brand use.</p>
          </div>
          <div className="rounded-[1.75rem] bg-[#d94f30] p-7 text-white">
            <Sparkles size={30} />
            <h3 className="mt-8 text-2xl font-black">Polished final delivery</h3>
            <p className="mt-3 leading-7 text-white/75">Organized source files, print-ready exports, and digital formats prepared for launch.</p>
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-white px-5 py-12 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-[#d94f30]">Available for design work</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Let Graphics Tycon shape your next brand moment.</h2>
          </div>
          <a
            href="mailto:hello@graphicstycon.com"
            className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#171717] px-7 text-sm font-black text-white transition hover:bg-[#2c2c2c]"
          >
            hello@graphicstycon.com
            <ArrowUpRight size={18} />
          </a>
        </div>
      </footer>
    </main>
  );
}
