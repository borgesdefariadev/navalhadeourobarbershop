import { useState, type FormEvent } from "react";
import { type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  Clock3,
  Crown,
  LockKeyhole,
  MapPin,
  Quote,
  Scissors,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";

const whatsappPhone = "5521983149424";

const services = [
  {
    name: "Corte clássico",
    detail: "Tesoura ou máquina, acabamento na navalha.",
    price: "R$ 45",
    duration: "40 min",
    icon: Scissors,
  },
  {
    name: "Barba premium",
    detail: "Toalha quente, desenho e hidratação.",
    price: "R$ 35",
    duration: "30 min",
    icon: Sparkles,
  },
  {
    name: "Corte + barba",
    detail: "O ritual completo para renovar o visual.",
    price: "R$ 70",
    duration: "1h 10",
    icon: Crown,
    featured: true,
  },
  {
    name: "Acabamento",
    detail: "Contornos precisos e manutenção do corte.",
    price: "R$ 25",
    duration: "20 min",
    icon: ShieldCheck,
  },
];

const testimonials = [
  {
    quote:
      "O corte ficou alinhado com o que eu queria, e o acabamento na navalha fez toda a diferença.",
    name: "Lucas",
    service: "Corte clássico",
    avatar: "testimonial-avatar--gold",
  },
  {
    quote:
      "Atendimento tranquilo, barba bem desenhada e toalha quente no ponto. Saí renovado.",
    name: "Caio",
    service: "Barba premium",
    avatar: "testimonial-avatar--burgundy",
  },
  {
    quote:
      "Fiz o combo de corte e barba. Curti o cuidado em cada etapa e o resultado final.",
    name: "Rafael",
    service: "Corte + barba",
    avatar: "testimonial-avatar--olive",
  },
];

const galleryCards = [
  {
    number: "01",
    title: "Precisão em cada corte",
    kind: "gallery-art gallery-art--one",
    caption: "O clássico nunca sai de moda",
    image: "/images/barber-haircut.jpg",
    alt: "Barbeiro finalizando o corte de cabelo de um cliente",
  },
  {
    number: "02",
    title: "O ritual da barba",
    kind: "gallery-art gallery-art--two",
    caption: "Cuidado que se sente",
    image: "/images/barber-beard.jpg",
    alt: "Barbeiro aparando a barba de um cliente com tesoura",
  },
  {
    number: "03",
    title: "Seu estilo, sua assinatura",
    kind: "gallery-art gallery-art--three",
    caption: "Feito para você",
    image: "/images/barber-tools.jpg",
    alt: "Máquinas, tesouras e produtos de barbearia organizados",
  },
];

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="eyebrow">
      <span />
      {children}
    </p>
  );
}

function SectionTitle({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: ReactNode;
  copy?: string;
}) {
  return (
    <div className="section-title">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero-section" id="inicio">
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-inner container">
        <div className="hero-copy">
          <Eyebrow>BARBEARIA • ESTILO • TRADIÇÃO</Eyebrow>
          <h1>
            Seu estilo.
            <br />
            <span>Sua marca.</span>
          </h1>
          <p className="hero-description">
            Mais que um corte, um momento só seu. Tradição de barbearia com o
            cuidado que o seu estilo merece.
          </p>
          <div className="hero-actions">
            <a className="button button-gold" href="#contato">
              Agende seu horário <ArrowRight size={17} />
            </a>
            <a className="text-link" href="#servicos">
              Conheça nossos serviços <ArrowDown size={15} />
            </a>
          </div>
          <div className="hero-social-proof">
            <div className="proof-mark" aria-hidden="true">
              <Crown size={15} />
            </div>
            <div>
              <b>O seu estilo em primeiro lugar</b>
              <small>Atendimento com atenção a cada detalhe</small>
            </div>
          </div>
        </div>
        <div
          className="hero-visual"
          aria-label="Imagem ilustrativa de atendimento em uma barbearia"
        >
          <div className="visual-frame">
            <img
              className="visual-photo"
              src="/images/barber-haircut.jpg"
              alt="Barbeiro trabalhando no corte de cabelo de um cliente"
              fetchPriority="high"
            />
            <div className="visual-topline">
              <span>NAVALHA DE OURO</span>
              <span>BARBEARIA</span>
            </div>
            <div className="hero-emblem">
              <span className="emblem-ring">
                <Scissors size={44} strokeWidth={1.2} />
                <i>✦</i>
              </span>
              <span className="emblem-caption">NAVALHA DE OURO</span>
              <span className="emblem-subcaption">
                BARBEARIA • ESTILO • TRADIÇÃO
              </span>
            </div>
            <div className="visual-bottomline">
              <span>PRECISÃO</span>
              <span className="visual-diamond">◆</span>
              <span>PERSONALIDADE</span>
            </div>
          </div>
          <div className="hero-stamp">
            <span>
              O SEU
              <br />
              MELHOR
              <br />
              ESTILO
            </span>
            <Crown size={18} />
          </div>
          <div className="hero-side-note">
            MAIS QUE UM CORTE <span>—</span> UMA EXPERIÊNCIA
          </div>
        </div>
      </div>
      <a
        href="#sobre"
        className="scroll-hint"
        aria-label="Role para conhecer a barbearia"
      >
        <span />
        ROLE PARA DESCOBRIR
      </a>
    </section>
  );
}

export function Sobre() {
  return (
    <section className="about-section section-pad" id="sobre">
      <div className="container about-grid">
        <div className="about-visual">
          <img
            className="about-photo"
            src="/images/barber-beard.jpg"
            alt="Barbeiro cuidando da barba de um cliente"
            loading="lazy"
            decoding="async"
          />
          <div className="about-label">
            <span>NAVALHA DE OURO</span>
            <strong>Seu estilo</strong>
            <small>CUIDADO EM CADA DETALHE</small>
          </div>
        </div>
        <div className="about-copy">
          <SectionTitle
            eyebrow="NOSSA ESSÊNCIA"
            title={
              <>
                Tradição que se sente.
                <br />
                <em>Estilo que fica.</em>
              </>
            }
          />
          <p>
            A Navalha de Ouro nasceu para resgatar o prazer de cuidar de si. Um
            espaço onde a conversa é boa, o café é passado na hora e cada
            detalhe do seu visual recebe atenção de verdade.
          </p>
          <p>
            Unimos técnicas clássicas a um olhar atual para criar uma
            experiência feita sob medida — porque seu estilo merece mais do que
            o comum.
          </p>
          <div className="about-values">
            <div>
              <span>01</span>
              <b>
                Atendimento
                <br />
                com hora marcada
              </b>
            </div>
            <div>
              <span>02</span>
              <b>
                Profissionais
                <br />
                especializados
              </b>
            </div>
            <div>
              <span>03</span>
              <b>
                Seu estilo em
                <br />
                primeiro lugar
              </b>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="services-section section-pad" id="servicos">
      <div className="container">
        <div className="services-heading">
          <SectionTitle
            eyebrow="MENU DE SERVIÇOS"
            title={
              <>
                Seu momento.
                <br />
                <em>Seu ritual.</em>
              </>
            }
            copy="Escolha seu cuidado. A experiência fica por nossa conta."
          />
          <span className="service-note">
            <Sparkles size={16} /> Produtos premium, sempre.
          </span>
        </div>
        <div className="service-grid">
          {services.map(
            ({ name, detail, price, duration, icon: Icon, featured }) => (
              <article
                className={featured ? "service-card featured" : "service-card"}
                key={name}
              >
                {featured && <span className="popular-tag">MAIS PEDIDO</span>}
                <div className="service-icon">
                  <Icon size={22} strokeWidth={1.5} />
                </div>
                <div className="service-meta">
                  <span>{duration}</span>
                  <Clock3 size={13} />
                </div>
                <h3>{name}</h3>
                <p>{detail}</p>
                <div className="service-bottom">
                  <strong>{price}</strong>
                  <a href="#contato" aria-label={`Agendar ${name}`}>
                    <ArrowRight size={18} />
                  </a>
                </div>
              </article>
            ),
          )}
        </div>
        <p className="pricing-note">
          Valores sujeitos a confirmação. Consulte condições especiais para
          combos e planos mensais.
        </p>
      </div>
    </section>
  );
}

export function Stories() {
  return (
    <section className="stories-section section-pad" id="experiencias">
      <div className="container">
        <SectionTitle
          eyebrow="DEPOIMENTOS FICTÍCIOS • DEMONSTRAÇÃO"
          title={
            <>
              Uma experiência que
              <br />
              <em>fala por si.</em>
            </>
          }
          copy="Relatos e personagens ilustrativos, criados apenas para apresentar o projeto."
        />
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <article className="testimonial-card" key={item.name}>
              <Quote className="quote-icon" size={24} />
              <p>“{item.quote}”</p>
              <div className="testimonial-person">
                <span
                  className={`testimonial-avatar ${item.avatar}`}
                  role="img"
                  aria-label="Avatar ilustrativo de personagem bloqueado"
                >
                  <UserRound size={29} strokeWidth={1.5} aria-hidden="true" />
                  <span className="testimonial-lock" aria-hidden="true">
                    <LockKeyhole size={12} />
                  </span>
                </span>
                <span className="testimonial-profile">
                  <b>{item.name}</b>
                  <small>{item.service}</small>
                </span>
                <span className="testimonial-status">
                  <LockKeyhole size={10} aria-hidden="true" />
                  BLOQUEADO
                </span>
              </div>
            </article>
          ))}
        </div>
        <div className="gallery-heading">
          <div>
            <Eyebrow>UM POUCO DO NOSSO UNIVERSO</Eyebrow>
            <h3>
              Feito com <em>intenção.</em>
            </h3>
          </div>
          <span>01 — 03</span>
        </div>
        <div className="gallery-grid">
          {galleryCards.map((card) => (
            <article className={card.kind} key={card.number}>
              <div className="gallery-art-inner">
                <img
                  className="gallery-photo"
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
                  decoding="async"
                />
                <span className="gallery-number">
                  {card.number} / NAVALHA DE OURO
                </span>
                <span className="gallery-caption">{card.caption}</span>
              </div>
              <h4>
                {card.title}
                <ArrowRight size={15} />
              </h4>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const service = String(formData.get("service") ?? "");
    const date = String(formData.get("date") ?? "");
    const time = String(formData.get("time") ?? "");
    const message = `Olá! Meu nome é ${name} e gostaria de agendar ${service} para ${date}, às ${time}.`;
    window.open(
      `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSubmitted(true);
  }

  return (
    <section className="contact-section section-pad" id="contato">
      <div className="container contact-grid">
        <div className="contact-copy">
          <Eyebrow>VAMOS MARCAR?</Eyebrow>
          <h2>
            Seu próximo
            <br />
            <em>bom corte</em>
            <br />
            começa aqui.
          </h2>
          <p>Escolha o melhor horário para você. A gente cuida do resto.</p>
          <div className="contact-details">
            <div>
              <span className="detail-icon">
                <MapPin size={17} />
              </span>
              <span>
                <b>Onde estamos</b>
                <small>Endereço a definir • atualize este dado</small>
              </span>
            </div>
            <div>
              <span className="detail-icon">
                <Clock3 size={17} />
              </span>
              <span>
                <b>Horários</b>
                <small>Consulte disponibilidade pelo WhatsApp</small>
              </span>
            </div>
            <div>
              <span className="detail-icon">
                <CalendarDays size={17} />
              </span>
              <span>
                <b>Atendimento</b>
                <small>Com hora marcada, sem pressa</small>
              </span>
            </div>
          </div>
        </div>
        <form className="booking-form" onSubmit={handleBooking}>
          <div className="form-heading">
            <span>01 / AGENDAMENTO</span>
            <h3>Reserve sua cadeira.</h3>
            <p>Preencha os dados e continue pelo WhatsApp.</p>
          </div>
          <label>
            Seu nome
            <input
              name="name"
              type="text"
              placeholder="Como podemos te chamar?"
              autoComplete="name"
              required
            />
          </label>
          <label>
            O que vamos fazer?
            <select name="service" defaultValue="" required>
              <option value="" disabled>
                Selecione um serviço
              </option>
              {services.map((service) => (
                <option value={service.name} key={service.name}>
                  {service.name} — {service.price}
                </option>
              ))}
            </select>
          </label>
          <div className="form-row">
            <label>
              Data
              <input name="date" type="date" required />
            </label>
            <label>
              Horário
              <input name="time" type="time" required />
            </label>
          </div>
          <button className="button button-gold form-submit" type="submit">
            {submitted ? "Abrir novo agendamento" : "Continuar no WhatsApp"}{" "}
            <ArrowRight size={17} />
          </button>
          <p className="form-privacy">
            <ShieldCheck size={14} /> Seus dados são usados apenas para este
            agendamento.
          </p>
        </form>
      </div>
      <div className="container contact-bottom">
        <span>
          NAVALHA DE OURO <b>•</b> SEU ESTILO, SUA MARCA
        </span>
        <a href="#inicio">Voltar ao topo ↑</a>
      </div>
    </section>
  );
}
