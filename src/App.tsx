import { ArrowUpRight } from "lucide-react";
import {
  motion,
  MotionValue,
  useScroll,
  useTransform
} from "framer-motion";
import { MouseEvent, ReactNode, useEffect, useMemo, useRef, useState } from "react";

const portrait = "./mascot.png";
const mediaBase = "../";

const copy = {
  es: {
    nav: ["Sobre mi", "Proyectos", "Contacto"],
    hero: "Hola, soy Santi",
    role: "creo webs con personalidad, movimiento y sistemas que ayudan a vender mas",
    contact: "Contactar",
    liveProject: "Ver proyecto",
    aboutTitle: "Sobre mi",
    about:
      "Soy Santi, creador de SantiPulse. Construyo webs reales para negocios, experiencias 3D y automatizaciones con IA que convierten una pagina normal en algo que se recuerda. Cada proyecto esta pensado para que el cliente vea valor rapido, confie y de el siguiente paso.",
    projectTitle: "Proyectos",
    finalTitle: "Creamos tu web",
    projects: [
      {
        category: "Web 3D",
        name: "BMW E30 M3",
        url: "../../demo-media/bmw-e30.mp4"
      },
      {
        category: "Alquiler de lujo",
        name: "Mirador Miami Estate",
        url: "../../demo-media/rental-miami/"
      },
      {
        category: "Webs reales",
        name: "Clientes locales",
        url: "../../demos/"
      }
    ]
  },
  en: {
    nav: ["About", "Projects", "Contact"],
    hero: "Hi, i'm Santi",
    role: "i create websites with personality, motion and systems that help businesses sell",
    contact: "Contact me",
    liveProject: "Live project",
    aboutTitle: "About me",
    about:
      "I'm Santi, the creator behind SantiPulse. I build real websites for businesses, 3D web experiences and AI automations that turn a normal page into something people remember. Every project is shaped so a visitor sees value fast, trusts the brand and takes the next step.",
    projectTitle: "Projects",
    finalTitle: "Let's build",
    projects: [
      {
        category: "3D Web",
        name: "BMW E30 M3",
        url: "../../demo-media/bmw-e30.mp4"
      },
      {
        category: "Luxury rental",
        name: "Mirador Miami Estate",
        url: "../../demo-media/rental-miami/"
      },
      {
        category: "Real websites",
        name: "Local clients",
        url: "../../en/demos/"
      }
    ]
  },
  fr: {
    nav: ["A propos", "Projets", "Contact"],
    hero: "Salut, je suis Santi",
    role: "je cree des sites avec du caractere, du mouvement et des systemes qui vendent",
    contact: "Me contacter",
    liveProject: "Voir le projet",
    aboutTitle: "A propos",
    about:
      "Je suis Santi, le createur de SantiPulse. Je construis des sites reels pour les entreprises, des experiences web 3D et des automatisations IA qui transforment une page normale en experience memorable.",
    projectTitle: "Projets",
    finalTitle: "Creons votre site",
    projects: [
      { category: "Web 3D", name: "BMW E30 M3", url: "../../demo-media/bmw-e30.mp4" },
      { category: "Location luxe", name: "Mirador Miami Estate", url: "../../demo-media/rental-miami/" },
      { category: "Sites reels", name: "Clients locaux", url: "../../fr/demos/" }
    ]
  },
  de: {
    nav: ["Uber mich", "Projekte", "Kontakt"],
    hero: "Hi, ich bin Santi",
    role: "ich baue Websites mit Charakter, Bewegung und Systemen, die verkaufen helfen",
    contact: "Kontakt",
    liveProject: "Projekt ansehen",
    aboutTitle: "Uber mich",
    about:
      "Ich bin Santi, der Creator hinter SantiPulse. Ich baue echte Websites fur Unternehmen, 3D-Web-Erlebnisse und KI-Automationen, die aus einer normalen Seite etwas machen, das man im Kopf behalt.",
    projectTitle: "Projekte",
    finalTitle: "Lass uns bauen",
    projects: [
      { category: "3D Web", name: "BMW E30 M3", url: "../../demo-media/bmw-e30.mp4" },
      { category: "Luxus-Miete", name: "Mirador Miami Estate", url: "../../demo-media/rental-miami/" },
      { category: "Echte Websites", name: "Lokale Kunden", url: "../../de/demos/" }
    ]
  },
  it: {
    nav: ["Chi sono", "Progetti", "Contatto"],
    hero: "Ciao, sono Santi",
    role: "creo siti con personalita, movimento e sistemi che aiutano a vendere",
    contact: "Contattami",
    liveProject: "Vedi progetto",
    aboutTitle: "Chi sono",
    about:
      "Sono Santi, il creator dietro SantiPulse. Costruisco siti reali per aziende, esperienze web 3D e automazioni IA che trasformano una pagina normale in qualcosa che resta impresso.",
    projectTitle: "Progetti",
    finalTitle: "Costruiamo",
    projects: [
      { category: "Web 3D", name: "BMW E30 M3", url: "../../demo-media/bmw-e30.mp4" },
      { category: "Affitto luxury", name: "Mirador Miami Estate", url: "../../demo-media/rental-miami/" },
      { category: "Siti reali", name: "Clienti locali", url: "../../it/demos/" }
    ]
  }
} as const;

type Lang = keyof typeof copy;
type Copy = (typeof copy)[Lang];
type Visual = { type: "image" | "video"; src: string };
type Project = Copy["projects"][number] & { number: string; visuals: [Visual, Visual, Visual] };

const projectVisuals: [Visual, Visual, Visual][] = [
  [
    { type: "video", src: `${mediaBase}bmw-e30.mp4` },
    { type: "video", src: `${mediaBase}lara-collection.mp4` },
    { type: "video", src: `${mediaBase}elevate-barber.mp4` }
  ],
  [
    { type: "video", src: `${mediaBase}rental-miami/rental place hero.mp4` },
    { type: "image", src: `${mediaBase}rental-miami/1db53c4f-a4fb-41bc-a25d-02142f175e4c.jpg` },
    { type: "image", src: `${mediaBase}rental-miami/image_55b805.jpg` }
  ],
  [
    { type: "video", src: `${mediaBase}megasur.mp4` },
    { type: "video", src: `${mediaBase}tenerife-tours.mp4` },
    { type: "video", src: `${mediaBase}sakana.mp4` }
  ]
];

const marqueeVisuals: Visual[] = [
  { type: "video", src: `${mediaBase}bmw-e30.mp4` },
  { type: "video", src: `${mediaBase}lara-collection.mp4` },
  { type: "video", src: `${mediaBase}rental-miami/rental place hero.mp4` },
  { type: "video", src: `${mediaBase}elevate-barber.mp4` },
  { type: "video", src: `${mediaBase}megasur.mp4` },
  { type: "video", src: `${mediaBase}tenerife-tours.mp4` },
  { type: "video", src: `${mediaBase}sakana.mp4` },
  { type: "video", src: `${mediaBase}burgur.mp4` },
  { type: "video", src: `${mediaBase}onfleek.mp4` },
  { type: "video", src: `${mediaBase}suehtam.mp4` }
];

const decoImages = {
  one: "./icon-1.png",
  two: "./icon-2.png",
  three: "./icon-3.png",
  four: "./icon-4.png"
};

function getLanguage(): Lang {
  const queryLang = new URLSearchParams(window.location.search).get("lang")?.slice(0, 2).toLowerCase();
  const documentLang = document.documentElement.lang?.slice(0, 2).toLowerCase();
  const browserLang = navigator.language?.slice(0, 2).toLowerCase();
  const candidate = queryLang || documentLang || browserLang || "es";
  return candidate in copy ? (candidate as Lang) : "es";
}

function contactHref(lang: Lang) {
  return lang === "es" ? "../../contratar/" : `../../${lang}/contratar/`;
}

function withProjects(t: Copy): Project[] {
  return t.projects.map((project, index) => ({
    ...project,
    number: String(index + 1).padStart(2, "0"),
    visuals: projectVisuals[index]
  }));
}

function VisualTile({ visual, className }: { visual: Visual; className: string }) {
  if (visual.type === "video") {
    return (
      <video
        src={visual.src}
        muted
        loop
        autoPlay
        playsInline
        preload="metadata"
        className={className}
      />
    );
  }
  return <img src={visual.src} alt="" loading="lazy" className={className} />;
}

function ContactButton({ t, lang }: { t: Copy; lang: Lang }) {
  return (
    <motion.a
      href={contactHref(lang)}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="rounded-full px-8 py-3 text-xs font-medium uppercase tracking-[0.22em] text-white outline outline-2 outline-offset-[-3px] outline-white shadow-[inset_4px_4px_12px_#7721B1,0_4px_4px_rgba(181,1,167,0.25)] sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base"
      style={{
        background: "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)"
      }}
    >
      {t.contact}
    </motion.a>
  );
}

function LiveProjectButton({ label, href }: { label: string; href: string }) {
  return (
    <motion.a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener" : undefined}
      whileHover={{ y: -2 }}
      className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-[0.2em] text-[#D7E2EA] transition hover:bg-[#D7E2EA]/10 sm:px-10 sm:py-3.5 sm:text-base"
    >
      {label} <ArrowUpRight size={18} strokeWidth={2.4} />
    </motion.a>
  );
}

function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className = ""
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Magnet({
  children,
  padding = 150,
  strength = 3
}: {
  children: ReactNode;
  padding?: number;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0, active: false });

  function onMove(event: MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const within =
      event.clientX >= rect.left - padding &&
      event.clientX <= rect.right + padding &&
      event.clientY >= rect.top - padding &&
      event.clientY <= rect.bottom + padding;

    if (!within) {
      setPosition({ x: 0, y: 0, active: false });
      return;
    }

    setPosition({
      x: (event.clientX - centerX) / strength,
      y: (event.clientY - centerY) / strength,
      active: true
    });
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setPosition({ x: 0, y: 0, active: false })}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        transition: position.active ? "transform 0.3s ease-out" : "transform 0.6s ease-in-out",
        willChange: "transform"
      }}
    >
      {children}
    </div>
  );
}

function AnimatedChar({
  char,
  index,
  total,
  progress
}: {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = Math.min(1, start + 0.18);
  const opacity = useTransform(progress, [start, end], [0.2, 1]);
  const output = char === " " ? "\u00A0" : char;

  return (
    <span className="relative inline-block">
      <span className="opacity-0">{output}</span>
      <motion.span style={{ opacity }} className="absolute inset-0">
        {output}
      </motion.span>
    </span>
  );
}

function AnimatedText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"]
  });
  const chars = Array.from(text);

  return (
    <p
      ref={ref}
      className="max-w-[620px] text-center text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed text-[#D7E2EA]"
    >
      {chars.map((char, index) => (
        <AnimatedChar key={`${char}-${index}`} char={char} index={index} total={chars.length} progress={scrollYProgress} />
      ))}
    </p>
  );
}

function HeroSection({ t, lang }: { t: Copy; lang: Lang }) {
  return (
    <section className="relative flex h-screen flex-col overflow-x-clip bg-[#0C0C0C]">
      <FadeIn delay={0} y={-20} className="relative z-20">
        <nav className="flex items-center justify-between px-6 pt-6 text-sm font-medium uppercase tracking-wider text-[#D7E2EA] md:px-10 md:pt-8 md:text-lg lg:text-[1.4rem]">
          {t.nav.map((item, index) => {
            const hrefs = ["#about", "#projects", "#contact"];
            return (
              <a key={item} href={hrefs[index]} className="transition duration-200 hover:opacity-70">
                {item}
              </a>
            );
          })}
        </nav>
      </FadeIn>

      <FadeIn delay={0.15} y={40} className="relative z-0 mt-6 overflow-hidden sm:mt-4 md:-mt-5">
        <h1 className="hero-heading w-full whitespace-nowrap text-[14vw] font-black uppercase leading-none tracking-tight sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]">
          {t.hero}
        </h1>
      </FadeIn>

      <FadeIn delay={0.6} y={30} className="absolute left-1/2 top-1/2 z-10 w-[250px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[330px] sm:translate-y-0 md:w-[410px] lg:w-[470px]">
        <Magnet>
          <img src={portrait} alt="SantiPulse mascot portrait" className="drop-shadow-[0_40px_90px_rgba(0,0,0,0.7)]" />
        </Magnet>
      </FadeIn>

      <div className="relative z-20 mt-auto flex items-end justify-between gap-6 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p className="max-w-[170px] text-[clamp(0.75rem,1.4vw,1.5rem)] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[240px] md:max-w-[300px]">
            {t.role}
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton t={t} lang={lang} />
        </FadeIn>
      </div>
    </section>
  );
}

function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);
  const row1 = Array(3).fill(marqueeVisuals.slice(0, 5)).flat();
  const row2 = Array(3).fill(marqueeVisuals.slice(5)).flat();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      if (!sectionRef.current) return;
      const top = sectionRef.current.offsetTop;
      setOffset((window.scrollY - top + window.innerHeight) * 0.3);
    };
    const onScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const tileClass = "h-[270px] w-[420px] shrink-0 overflow-hidden rounded-2xl bg-[#171717]";
  const mediaClass = "h-full w-full object-cover";

  return (
    <section ref={sectionRef} className="overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40">
      <div className="flex flex-col gap-3">
        <div className="flex gap-3" style={{ transform: `translateX(${offset - 200}px)`, willChange: "transform" }}>
          {row1.map((visual, index) => (
            <div className={tileClass} key={`row1-${index}`}>
              <VisualTile visual={visual} className={mediaClass} />
            </div>
          ))}
        </div>
        <div className="flex gap-3" style={{ transform: `translateX(${-(offset - 200)}px)`, willChange: "transform" }}>
          {row2.map((visual, index) => (
            <div className={tileClass} key={`row2-${index}`}>
              <VisualTile visual={visual} className={mediaClass} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection({ t, lang }: { t: Copy; lang: Lang }) {
  return (
    <section id="about" className="relative grid min-h-screen place-items-center overflow-hidden bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10">
      <FadeIn delay={0.1} x={-80} y={0} duration={0.9} className="absolute left-[1%] top-[4%] w-[120px] sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]">
        <img src={decoImages.one} alt="" />
      </FadeIn>
      <FadeIn delay={0.25} x={-80} y={0} duration={0.9} className="absolute bottom-[8%] left-[3%] w-[100px] sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]">
        <img src={decoImages.two} alt="" />
      </FadeIn>
      <FadeIn delay={0.15} x={80} y={0} duration={0.9} className="absolute right-[1%] top-[4%] w-[120px] sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]">
        <img src={decoImages.three} alt="" />
      </FadeIn>
      <FadeIn delay={0.3} x={80} y={0} duration={0.9} className="absolute bottom-[8%] right-[3%] w-[130px] sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]">
        <img src={decoImages.four} alt="" />
      </FadeIn>

      <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight">
            {t.aboutTitle}
          </h2>
        </FadeIn>
        <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
          <AnimatedText text={t.about} />
          <ContactButton t={t} lang={lang} />
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  total,
  label
}: {
  project: Project;
  index: number;
  total: number;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div ref={ref} className="h-[85vh]">
      <motion.article
        style={{ scale, top: `calc(6rem + ${index * 28}px)` }}
        className="sticky mx-auto max-w-6xl rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:top-32 md:rounded-[60px] md:p-8"
      >
        <div className="mb-6 grid gap-5 md:grid-cols-[0.45fr_1fr_auto] md:items-end">
          <span className="hero-heading text-[clamp(3rem,10vw,140px)] font-black leading-none tracking-tight">{project.number}</span>
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.26em] text-[#D7E2EA]/60">{project.category}</p>
            <h3 className="hero-heading text-[clamp(2rem,5vw,5.4rem)] font-black uppercase leading-none tracking-tight">{project.name}</h3>
          </div>
          <LiveProjectButton label={label} href={project.url} />
        </div>
        <div className="grid gap-4 md:grid-cols-[0.4fr_0.6fr]">
          <div className="grid gap-4">
            <VisualTile visual={project.visuals[0]} className="h-[clamp(130px,16vw,230px)] w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]" />
            <VisualTile visual={project.visuals[1]} className="h-[clamp(160px,22vw,340px)] w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]" />
          </div>
          <VisualTile visual={project.visuals[2]} className="h-full min-h-[340px] w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]" />
        </div>
      </motion.article>
    </div>
  );
}

function ProjectsSection({ t }: { t: Copy }) {
  const projects = useMemo(() => withProjects(t), [t]);
  return (
    <section id="projects" className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 py-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10">
      <FadeIn>
        <h2 className="hero-heading mb-14 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight">
          {t.projectTitle}
        </h2>
      </FadeIn>
      <div className="space-y-4">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} total={projects.length} label={t.liveProject} />
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const lang = getLanguage();
  const t = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = "Santi -- Web Creator";
  }, [lang]);

  return (
    <main className="min-h-screen overflow-x-clip bg-[#0C0C0C] font-kanit">
      <HeroSection t={t} lang={lang} />
      <MarqueeSection />
      <AboutSection t={t} lang={lang} />
      <ProjectsSection t={t} />
      <section id="contact" className="grid min-h-[55vh] place-items-center bg-[#0C0C0C] px-6 py-24 text-center">
        <div className="flex flex-col items-center gap-8">
          <h2 className="hero-heading text-[clamp(3rem,10vw,130px)] font-black uppercase leading-none tracking-tight">{t.finalTitle}</h2>
          <ContactButton t={t} lang={lang} />
        </div>
      </section>
    </main>
  );
}
