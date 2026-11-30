import { useEffect, useState } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router";
import {
  CalendarDays,
  House,
  Images,
  Menu,
  Scissors,
  UserRound,
  X,
} from "lucide-react";
import { Contact, Hero, Services, Sobre, Stories } from "./components/Sections";
import "./App.css";

const navigation = [
  { label: "Sobre", hash: "#sobre" },
  { label: "Serviços", hash: "#servicos" },
  { label: "Experiências", hash: "#experiencias" },
  { label: "Contato", hash: "#contato" },
];

const sectionNavigation = [
  { id: "inicio", label: "Início", shortLabel: "Início", icon: House },
  { id: "sobre", label: "Sobre", shortLabel: "Sobre", icon: UserRound },
  {
    id: "servicos",
    label: "Serviços e preços",
    shortLabel: "Serviços",
    icon: Scissors,
  },
  {
    id: "experiencias",
    label: "Depoimentos e galeria",
    shortLabel: "Galeria",
    icon: Images,
  },
  {
    id: "contato",
    label: "Contato e agendamento",
    shortLabel: "Contato",
    icon: CalendarDays,
  },
];

function ScrollToHash() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (!hash) return;
    document
      .querySelector(hash)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [hash, pathname]);

  return null;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner container">
        <Link
          className="brand"
          to="/#inicio"
          aria-label="Navalha de Ouro — início"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark" aria-hidden="true">
            N<span>✦</span>O
          </span>
          <span className="brand-name">
            NAVALHA <b>DE OURO</b>
          </span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav
          className={menuOpen ? "main-nav is-open" : "main-nav"}
          aria-label="Navegação principal"
        >
          {navigation.map((item) => (
            <Link
              key={item.hash}
              to={`/${item.hash}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            className="nav-booking"
            to="/#contato"
            onClick={() => setMenuOpen(false)}
          >
            Agendar horário <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

function SectionSidebar() {
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleSections[0]) setActiveSection(visibleSections[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.1, 0.25, 0.5] },
    );

    sectionNavigation.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <aside className="section-sidebar" aria-label="Navegação rápida">
      <nav aria-label="Ir para uma seção">
        {sectionNavigation.map(({ id, label, shortLabel, icon: Icon }) => (
          <Link
            key={id}
            className={
              activeSection === id ? "sidebar-link is-active" : "sidebar-link"
            }
            to={`/#${id}`}
            aria-label={label}
            aria-current={activeSection === id ? "location" : undefined}
            onClick={() => setActiveSection(id)}
          >
            <Icon size={16} strokeWidth={1.7} aria-hidden="true" />
            <span className="sidebar-label" aria-hidden="true">
              {shortLabel}
            </span>
            <span className="sidebar-tooltip">{label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <Sobre />
      <Services />
      <Stories />
      <Contact />
    </>
  );
}

function AppRoutes() {
  return (
    <>
      <ScrollToHash />
      <Header />
      <SectionSidebar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
