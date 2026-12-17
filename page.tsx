import {
  ArrowRight,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock3,
  Instagram,
  Menu,
  MessageCircle,
  Scissors,
  ShieldCheck,
  Smartphone,
  Users,
  X,
  Zap,
} from "lucide-react";

const benefits = [
  {
    icon: CalendarCheck,
    title: "Agenda sempre organizada",
    description:
      "Veja os horários do dia e saiba quem está marcado, sem depender de anotações.",
  },
  {
    icon: Smartphone,
    title: "Seus clientes agendam online",
    description:
      "Compartilhe seu link e deixe o cliente escolher um horário disponível pelo celular.",
  },
  {
    icon: MessageCircle,
    title: "Confirmação pelo WhatsApp",
    description:
      "Receba os pedidos de horário diretamente no WhatsApp e confirme pelo seu painel.",
  },
];

const steps = [
  ["01", "Crie sua página", "Configure sua barbearia, seus serviços e horários de atendimento."],
  ["02", "Compartilhe seu link", "Envie o link exclusivo para seus clientes pelo WhatsApp ou Instagram."],
  ["03", "Confirme os horários", "Confira as solicitações e confirme os agendamentos pelo painel."],
];

function Brand() {
  return (
    <a href="#" className="brand" aria-label="BarberFlow início">
      <span className="brand-mark"><Scissors size={19} strokeWidth={2.2} /></span>
      <span>barber<span className="brand-light">flow</span></span>
    </a>
  );
}

function ButtonLink({
  children,
  href,
  variant = "primary",
}: {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "secondary";
}) {
  return (
    <a className={`button button-${variant}`} href={href}>
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="container nav-wrap">
          <Brand />
          <nav className="desktop-nav" aria-label="Navegação principal">
            <a href="#como-funciona">Como funciona</a>
            <a href="#beneficios">Benefícios</a>
            <a href="#preco">Preço</a>
          </nav>
          <div className="nav-actions">
            <a className="login-link" href="/login">Entrar</a>
            <ButtonLink href="/cadastro">Começar agora <ArrowRight size={16} /></ButtonLink>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> A agenda da sua barbearia, mais simples</div>
            <h1>Mais tempo para o corte. <span>Menos tempo organizando horários.</span></h1>
            <p className="hero-description">
              Organize seus agendamentos em um só lugar e deixe seus clientes escolherem
              os horários disponíveis. Simples para você. Fácil para eles.
            </p>
            <div className="hero-actions">
              <ButtonLink href="/cadastro">Criar minha conta <ArrowRight size={17} /></ButtonLink>
              <a className="text-link" href="#como-funciona">Conhecer a plataforma <ArrowRight size={16} /></a>
            </div>
            <div className="hero-note">
              <ShieldCheck size={16} /> Sem complicação. Sem taxa por agendamento.
            </div>
          </div>

          <div className="preview-area" aria-label="Prévia ilustrativa do painel BarberFlow">
            <div className="preview-glow" />
            <div className="dashboard-card">
              <div className="dash-top">
                <div>
                  <span className="dash-overline">VISÃO GERAL</span>
                  <h3>Bom dia, João</h3>
                  <p>Veja como está sua barbearia hoje.</p>
                </div>
                <div className="avatar">J</div>
              </div>
              <div className="dash-stats">
                <div className="stat-box">
                  <span>Agendamentos hoje</span>
                  <strong>08</strong>
                  <small><span className="positive">+2</span> em relação a ontem</small>
                </div>
                <div className="stat-box">
                  <span>Solicitações</span>
                  <strong>03</strong>
                  <small>Aguardando confirmação</small>
                </div>
              </div>
              <div className="schedule-head">
                <div><strong>Próximos horários</strong><span>Quinta-feira, 18 de dezembro</span></div>
                <span className="today-pill">Hoje</span>
              </div>
              <div className="appointment">
                <div className="time">09:00</div>
                <div className="appointment-line" />
                <div className="appointment-info"><strong>Lucas Almeida</strong><span>Corte tradicional</span></div>
                <span className="status status-confirmed">Confirmado</span>
              </div>
              <div className="appointment">
                <div className="time">09:30</div>
                <div className="appointment-line pending" />
                <div className="appointment-info"><strong>Pedro Santos</strong><span>Corte + barba</span></div>
                <span className="status status-pending">Pendente</span>
              </div>
              <div className="appointment">
                <div className="time">10:30</div>
                <div className="appointment-line" />
                <div className="appointment-info"><strong>Rafael Costa</strong><span>Degradê</span></div>
                <span className="status status-confirmed">Confirmado</span>
              </div>
              <div className="dash-footer"><span><span className="live-dot" /> Prévia ilustrativa</span><span>BarberFlow <Scissors size={12} /></span></div>
            </div>
            <div className="floating-card">
              <span className="floating-icon"><CheckCircle2 size={18} /></span>
              <span><strong>Horário confirmado</strong><small>Seu dia mais organizado.</small></span>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-inner">
          <span><Check size={16} /> Fácil de configurar</span>
          <span><Check size={16} /> Feito para celular</span>
          <span><Check size={16} /> Link exclusivo da barbearia</span>
          <span><Check size={16} /> Preço acessível</span>
        </div>
      </section>

      <section className="section benefits-section" id="beneficios">
        <div className="container">
          <div className="section-heading">
            <span className="section-kicker">MENOS CORRERIA, MAIS ORGANIZAÇÃO</span>
            <h2>O essencial para cuidar da sua agenda.</h2>
            <p>Uma ferramenta direta ao ponto para a rotina de quem vive de atender bem.</p>
          </div>
          <div className="benefit-grid">
            {benefits.map(({ icon: Icon, title, description }) => (
              <article className="benefit-card" key={title}>
                <span className="icon-tile"><Icon size={21} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section how-section" id="como-funciona">
        <div className="container how-grid">
          <div className="how-intro">
            <span className="section-kicker">COMECE EM POUCOS PASSOS</span>
            <h2>Sua agenda online, sem complicação.</h2>
            <p>Você configura uma vez. Depois, é só compartilhar seu link com os clientes.</p>
            <ButtonLink href="/cadastro">Quero experimentar <ArrowRight size={17} /></ButtonLink>
          </div>
          <div className="steps-list">
            {steps.map(([number, title, description]) => (
              <div className="step" key={number}>
                <span className="step-number">{number}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pricing-section section" id="preco">
        <div className="container pricing-wrap">
          <div className="pricing-copy">
            <span className="section-kicker">PREÇO JUSTO, SEM SURPRESAS</span>
            <h2>Organize sua barbearia por menos de R$ 1 por dia.</h2>
            <p>Tudo o que você precisa para começar a organizar seus agendamentos, em um plano simples.</p>
          </div>
          <div className="price-card">
            <div className="price-label">PLANO BARBERFLOW</div>
            <div className="price"><strong>R$ 19,90</strong><span>/ mês</span></div>
            <p className="price-caption">Uma assinatura. Sua agenda organizada.</p>
            <div className="price-divider" />
            <ul>
              <li><CheckCircle2 size={17} /> Página exclusiva da barbearia</li>
              <li><CheckCircle2 size={17} /> Link para compartilhar com clientes</li>
              <li><CheckCircle2 size={17} /> Gestão de solicitações</li>
              <li><CheckCircle2 size={17} /> Agenda e cadastro de serviços</li>
              <li><CheckCircle2 size={17} /> Acesso pelo celular</li>
            </ul>
            <ButtonLink href="/cadastro">Começar agora <ArrowRight size={17} /></ButtonLink>
            <small>Sem taxa por agendamento. Cancele quando quiser.</small>
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container faq-grid">
          <div><span className="section-kicker">DÚVIDAS FREQUENTES</span><h2>Ficou com alguma dúvida?</h2><p>Veja algumas respostas rápidas sobre o BarberFlow.</p></div>
          <div className="faq-list">
            <details><summary>Meus clientes precisam criar uma conta?</summary><p>Não. O cliente acessa o link da sua barbearia, escolhe um horário e informa os dados solicitados.</p></details>
            <details><summary>Como recebo os pedidos de agendamento?</summary><p>O cliente é direcionado ao seu WhatsApp com os detalhes do pedido. Você acompanha a solicitação e confirma pelo painel.</p></details>
            <details><summary>Posso acessar pelo celular?</summary><p>Sim. O BarberFlow será desenvolvido para funcionar em celulares, tablets e computadores.</p></details>
            <details><summary>Existe cobrança por agendamento?</summary><p>Não. A proposta do plano é uma mensalidade fixa, sem cobrança por cada horário solicitado.</p></details>
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="container final-cta-inner">
          <div><span className="section-kicker">SUA BARBEARIA NO SEU RITMO</span><h2>Deixe a agenda mais leve.</h2><p>Organize seus horários e facilite a vida dos seus clientes.</p></div>
          <ButtonLink href="/cadastro" variant="secondary">Criar minha conta <ArrowRight size={17} /></ButtonLink>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-top">
          <div><Brand /><p>Agendamentos mais simples para barbearias.</p></div>
          <div className="footer-links"><a href="#como-funciona">Como funciona</a><a href="#beneficios">Benefícios</a><a href="#preco">Preço</a><a href="mailto:contato@barberflow.com.br">Contato</a></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} BarberFlow. Todos os direitos reservados.</span><span>Feito para facilitar sua rotina.</span></div>
      </footer>
    </main>
  );
}
