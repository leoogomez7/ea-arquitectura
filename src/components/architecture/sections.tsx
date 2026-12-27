import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Menu,
  X,
  MapPin,
  Instagram,
  Globe,
  AtSign,
  Facebook,
  Share2,
  X as XSocial,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/optimized/logo.webp";
import {
  images,
  services,
  stages,
  socialLinks,
  type SocialLinkName,
} from "@/lib/architecture-data";
import { ContactForm } from "./contact-form";

const navigation = [
  ["inicio", "INICIO"],
  ["estudio", "ESTUDIO"],
  ["proyectos", "PROYECTOS"],
  ["servicios", "SERVICIOS"],
  ["contacto", "CONTACTO"],
] as const;
const socialIcons = {
  Instagram,
  Facebook,
  X: XSocial,
  Threads: AtSign,
} satisfies Omit<Record<SocialLinkName, typeof Instagram>, "WhatsApp">;

function WhatsAppIcon({ size, strokeWidth }: { size: number; strokeWidth: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.1 11.5a8.1 8.1 0 0 1-11.9 7.1L4 20l1.4-4.1a8.1 8.1 0 1 1 14.7-4.4Z" />
      <path d="M8.7 8.4c.2-.3.7-.4 1-.1l1.1 1.7c.2.3.2.7-.1.9l-.6.6a7 7 0 0 0 2.8 2.8l.6-.6c.3-.3.6-.3.9-.1l1.7 1.1c.3.2.3.7 0 1l-.6.6c-.4.4-1 .6-1.5.4a10.3 10.3 0 0 1-6.2-6.2c-.2-.5 0-1.1.4-1.5l.5-.6Z" />
    </svg>
  );
}

function SocialLinks({ className, iconOnly = false }: { className: string; iconOnly?: boolean }) {
  return socialLinks.map(({ name, href }) => {
    const Icon = name === "WhatsApp" ? WhatsAppIcon : socialIcons[name];
    return (
      <a
        key={name}
        className={className}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={name}
        title={name}
      >
        <Icon size={18} strokeWidth={1.7} />
        {!iconOnly && <span>{name}</span>}
      </a>
    );
  });
}

function SocialBand() {
  return (
    <section className="social-band" aria-label="Estudio y redes sociales">
      <div className="container-ma social-band-inner">
        <div className="studio-location">
          <span className="social-band-title">Nuestro estudio</span>
          <a
            className="location-link"
            href="https://www.google.com/maps/search/?api=1&query=Merlo%2C%20Buenos%20Aires"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin size={18} strokeWidth={1.7} aria-hidden="true" />
            <span>Merlo, Buenos Aires</span>
          </a>
        </div>
        <div className="social-group">
          <p className="social-band-title">Redes sociales</p>
          <nav className="social-links" aria-label="Enlaces a redes sociales">
            <SocialLinks className="social-link" />
          </nav>
        </div>
      </div>
    </section>
  );
}

export function Brand() {
  return (
    <a className="brand-logo" href="#inicio" aria-label="EA Arquitectura — inicio">
      <img src={logo} alt="" width={54} height={54} />
    </a>
  );
}
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("inicio");
  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 50);
      for (const [id] of [...navigation].reverse()) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top < 160) {
          setActive(id);
          break;
        }
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", escape);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <>
      <header className={`header-ma ${scrolled || open ? "scrolled" : ""}`}>
        <div className="container-ma header-inner">
          <div className="header-brand">
            <Brand />
            <a
              className="developer-credit-header"
              href="https://lrg-web-developer.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Web diseñada por: lrg-web-developer.vercel.app
            </a>
          </div>
          <nav className="desktop-nav" aria-label="Navegación principal">
            {navigation.map(([id, label]) => (
              <a key={id} className={active === id ? "active" : ""} href={`#${id}`}>
                {label}
              </a>
            ))}
            <Button asChild variant="architectural" className="nav-project-button">
              <a href="#contacto">
                INICIAR PROYECTO <ArrowUpRight />
              </a>
            </Button>
          </nav>
          <Button
            variant="editorial"
            className="mobile-toggle"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>
      </header>
      {open && (
        <nav className="mobile-menu" aria-label="Menú móvil">
          {navigation.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <Button asChild variant="architectural" className="nav-project-button">
            <a href="#contacto" onClick={() => setOpen(false)}>
              INICIAR PROYECTO <ArrowUpRight />
            </a>
          </Button>
        </nav>
      )}
    </>
  );
}
export function Hero() {
  return (
    <section id="inicio" className="hero-ma">
      <img
        className="hero-image"
        src={images.hero.src}
        srcSet={images.hero.srcSet}
        sizes="(max-width: 760px) 300vw, 100vw"
        alt="Residencia contemporánea de hormigón y piedra junto a un espejo de agua — imagen conceptual"
        fetchPriority="high"
        width={images.hero.width}
        height={images.hero.height}
      />
      <div className="container-ma hero-content">
        <div className="reveal">
          <div className="eyebrow">ESTUDIO DE ARQUITECTURA & DISEÑO</div>
          <h1 className="hero-title">
            Arquitectura que
            <br />
            transforma la manera
            <br />
            de <em>habitar.</em>
          </h1>
          <p className="hero-subtitle">
            Diseñamos espacios con identidad, equilibrio y propósito.
            <br />
            Cada proyecto, una nueva forma de vivir la arquitectura.
          </p>
          <div className="hero-actions">
            <Button asChild variant="architectural">
              <a href="#proyectos">
                EXPLORAR PROYECTOS <ArrowUpRight />
              </a>
            </Button>
            <Button asChild variant="architecturalOutline">
              <a href="#contacto">
                CONTACTAR AL ESTUDIO <ArrowUpRight />
              </a>
            </Button>
          </div>
        </div>
        <div className="hero-bottom">
          <div>
            EA ARQUITECTURA<span>DISEÑO · PROYECTO · DIRECCIÓN DE OBRA</span>
          </div>
          <a className="scroll-cue" href="#vision">
            DESCUBRÍ NUESTRA MIRADA <ArrowDown size={18} strokeWidth={1} />
          </a>
          <div className="hero-counter">
            <span>01</span> / 06
          </div>
        </div>
      </div>
    </section>
  );
}
export function Vision() {
  return (
    <section id="vision" className="section-space">
      <div className="container-ma vision-grid">
        <div>
          <div className="eyebrow">01 / NUESTRA VISIÓN</div>
          <h2>
            Pensamos espacios.
            <br />
            <span>Diseñamos experiencias.</span>
          </h2>
        </div>
        <div className="vision-aside">
          <p className="body-copy">
            Entendemos la arquitectura como una forma de interpretar necesidades, construir
            identidad y generar experiencias. Cada proyecto nace de una mirada integral que combina
            sensibilidad estética, funcionalidad y precisión técnica.
          </p>
          <div className="signature">LA IDENTIDAD DE UN ESPACIO COMIENZA CON UNA IDEA.</div>
        </div>
      </div>
    </section>
  );
}
export function Studio() {
  return (
    <section id="estudio" className="section-space">
      <div className="container-ma">
        <div className="studio-grid">
          <img
            src={images.stair.src}
            srcSet={images.stair.srcSet}
            sizes="(max-width: 760px) calc(100vw - 40px), 50vw"
            alt="Luz natural sobre una escalera y materiales nobles — imagen conceptual"
            className="studio-image"
            loading="lazy"
            width={images.stair.width}
            height={images.stair.height}
          />
          <div className="studio-copy">
            <div className="eyebrow">03 / EL ESTUDIO</div>
            <h2 className="section-title">
              Una mirada integral
              <br />
              sobre la arquitectura.
            </h2>
            <p className="body-copy">
              En EA Arquitectura concebimos cada proyecto desde una perspectiva integral. Combinamos
              creatividad, conocimiento técnico y planificación para desarrollar espacios que
              respondan a las necesidades de cada cliente y mantengan una identidad propia.
            </p>
            <p className="body-copy">
              Creemos en una arquitectura donde cada decisión tiene un propósito: la distribución,
              la luz, la materialidad y la relación con el entorno forman parte de un mismo
              concepto.
            </p>
            <a href="#contacto" className="text-link">
              CONOZCAMOS TU IDEA <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="stats">
          {["PROYECTOS REALIZADOS", "m² CONSTRUIDOS", "AÑOS DE TRAYECTORIA"].map((label) => (
            <div className="stat" key={label}>
              <strong>—</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <p className="concept-note">Cifras pendientes de confirmación por el estudio.</p>
      </div>
    </section>
  );
}
export function Services() {
  return (
    <section id="servicios" className="section-space light-section">
      <div className="container-ma">
        <div className="section-heading">
          <div>
            <div className="eyebrow">04 / LO QUE HACEMOS</div>
            <h2 className="section-title">
              De la primera idea
              <br />
              al último detalle.
            </h2>
          </div>
          <p className="body-copy">
            Soluciones integrales para cada proyecto.
            <br />
            Te acompañamos en cada etapa.
          </p>
        </div>
        <div>
          {services.map(([title, description], index) => (
            <div className="service-row" key={title}>
              <span className="service-number">0{index + 1}</span>
              <h3>{title}</h3>
              <p className="body-copy">{description}</p>
              <a href="#contacto" aria-label={`Consultar por ${title}`}>
                <ArrowUpRight size={22} strokeWidth={1} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Methodology() {
  return (
    <section id="metodologia" className="section-space light-section methodology">
      <div className="container-ma">
        <div className="section-heading">
          <div>
            <div className="eyebrow">05 / NUESTRO PROCESO</div>
            <h2 className="section-title">
              De la idea a<br />
              la materialización.
            </h2>
          </div>
          <p className="body-copy">
            Un recorrido claro. Una mirada compartida.
            <br />
            Un proyecto pensado de principio a fin.
          </p>
        </div>
        <div className="method-grid">
          {stages.map(([title, description], index) => (
            <div className="stage" key={title}>
              <span className="stage-number">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Impact() {
  return (
    <section className="impact">
      <div className="container-ma impact-inner">
        <h2 className="section-title">
          Arquitectura con visión.
          <br />
          Diseño con compromiso.
        </h2>
        <p className="body-copy">
          Cada decisión cuenta. Nos involucramos en cada etapa para crear espacios que aporten
          valor, hoy y a lo largo del tiempo.
        </p>
      </div>
    </section>
  );
}
export function Philosophy() {
  return (
    <section className="philosophy">
      <img
        src={images.terrace.src}
        srcSet={images.terrace.srcSet}
        sizes="(max-width: 760px) 230vw, 100vw"
        alt="Arquitectura integrada en un paisaje natural — imagen conceptual"
        loading="lazy"
        width={images.terrace.width}
        height={images.terrace.height}
      />
      <div className="container-ma philosophy-content">
        <div className="eyebrow">07 / NUESTRA FILOSOFÍA</div>
        <h2 className="section-title">
          Diseñar para el presente.
          <br />
          Pensar en el futuro.
        </h2>
        <p className="body-copy">
          Una buena arquitectura responde a las personas y al entorno. Integramos soluciones
          funcionales, materiales duraderos y decisiones conscientes que aportan valor a cada
          espacio.
        </p>
        <div className="philosophy-values">
          {[
            [
              "DISEÑO CONSCIENTE",
              "Soluciones pensadas desde las necesidades reales de quienes habitan cada espacio.",
            ],
            [
              "MATERIALIDAD",
              "Materiales que aportan identidad, durabilidad y coherencia al proyecto.",
            ],
            [
              "INTEGRACIÓN CON EL ENTORNO",
              "Arquitectura, luz natural y paisaje como partes de un mismo concepto.",
            ],
          ].map(([title, text]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p className="body-copy">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Contact() {
  return (
    <section id="contacto" className="section-space">
      <div className="container-ma contact-grid">
        <div className="contact-copy">
          <div className="eyebrow">08 / CONSTRUYAMOS ALGO JUNTOS</div>
          <h2>
            Tu próximo proyecto
            <br />
            comienza con una
            <br />
            <span className="text-primary">conversación.</span>
          </h2>
          <p className="body-copy">
            Contanos qué tenés en mente. Queremos conocer tus ideas y acompañarte en el proceso de
            transformarlas en arquitectura.
          </p>
          <div className="contact-detail">
            <small>
              Los datos oficiales de contacto del estudio
              <br />
              se incorporarán próximamente.
            </small>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <>
      <SocialBand />
      <details className="social-bubble">
        <summary aria-label="Abrir redes sociales" title="Redes sociales">
          <Share2 size={21} strokeWidth={1.8} aria-hidden="true" />
        </summary>
        <nav className="social-bubble-panel" aria-label="Redes sociales">
          <SocialLinks className="social-link" iconOnly />
        </nav>
      </details>
      <footer className="footer-ma">
        <div className="footer-copy">
          <p>© 2026 EA Arquitectura. Todos los derechos reservados.</p>
          <p className="footer-credit">
            <span>Si deseás realizar una página web, seguinos en Instagram y conocé:</span>
            <a
              href="https://www.instagram.com/lrg.web.developer"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={14} strokeWidth={1.7} />
              Instagram
            </a>
            <a
              href="https://lrg-web-developer.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Globe size={14} strokeWidth={1.7} />
              LRG Web Developer
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
