import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  Building2,
  CalendarCheck2,
  Check,
  ChevronDown,
  ClipboardList,
  CircleUserRound,
  Clock3,
  Headphones,
  HeartPulse,
  House,
  Mail,
  Image as ImageIcon,
  Layers3,
  MessageCircle,
  MessagesSquare,
  FileSignature,
  RefreshCw,
  Route,
  ShieldCheck,
  Sparkles,
  Store,
  UsersRound,
  Workflow,
  Zap,
} from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]
const WHATSAPP_URL = '#whatsapp-demo'

const reveal = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, ease },
}

function Logo() {
  return (
    <a className="v5-logo" href="#inicio" aria-label="Korax - início">
      <span className="v5-logo-mark">K</span>
      <span>KORAX</span>
    </a>
  )
}

function Header() {
  return (
    <header className="v5-header">
      <div className="v5-shell v5-header-inner">
        <Logo />
        <nav className="v5-nav" aria-label="Navegação principal">
          <a href="#como-funciona">Como funciona</a>
          <a href="#diferencial">Diferencial</a>
          <a href="#segmentos">Segmentos</a>
          <a href="#cases">Cases</a>
        </nav>
        <a className="v5-header-cta" href={WHATSAPP_URL}>
          Testar a Korax <ArrowRight size={16} />
        </a>
      </div>
    </header>
  )
}

function ImageSlot({ src, eyebrow, title, className = '', ratio = 'wide', children }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`v5-image-slot ${ratio} ${className}`}>
      {!failed ? (
        <img src={src} alt={title} onError={() => setFailed(true)} />
      ) : (
        <div className="v5-image-fallback">
          <span className="v5-image-icon"><ImageIcon size={24} /></span>
          <small>{eyebrow}</small>
          <strong>{title}</strong>
          {children}
        </div>
      )}
    </div>
  )
}

function LiveOperation() {
  const steps = [
    ['Mensagem recebida', 'agora', MessageCircle],
    ['Necessidade entendida', 'contexto preservado', Sparkles],
    ['Lead qualificado', 'CRM atualizado', Workflow],
    ['Horário sugerido', 'agenda consultada', CalendarCheck2],
  ]

  return (
    <div className="v5-live-operation">
      <div className="v5-live-top">
        <span><i /> FUNCIONÁRIO DIGITAL EM OPERAÇÃO</span>
        <em>24/7</em>
      </div>
      <div className="v5-live-client">
        <div className="v5-avatar">M</div>
        <div><small>NOVA CONVERSA</small><strong>Mariana · WhatsApp</strong></div>
        <span>agora</span>
      </div>
      <div className="v5-live-message">“Oi! Queria entender melhor o procedimento e saber se vocês atendem sábado.”</div>
      <div className="v5-live-answer">
        <span className="v5-k-avatar">K</span>
        <p>Atendemos, sim. Posso te explicar o procedimento primeiro e, se fizer sentido para você, já verifico os horários disponíveis.</p>
      </div>
      <div className="v5-live-steps">
        {steps.map(([title, meta, Icon], index) => (
          <motion.div
            key={title}
            className="v5-live-step"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + index * 0.22, duration: 0.45, ease }}
          >
            <span><Icon size={15} /></span>
            <div><strong>{title}</strong><small>{meta}</small></div>
            <Check size={14} />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="v5-hero" id="inicio">
      <div className="v5-hero-grid-bg" />
      <div className="v5-hero-glow one" />
      <div className="v5-hero-glow two" />
      <div className="v5-shell v5-hero-grid">
        <motion.div className="v5-hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
          <div className="v5-kicker"><span /> FUNCIONÁRIO DIGITAL PARA O SEU WHATSAPP</div>
          <h1>
            Seu cliente chamou no WhatsApp.
            <em>Quanto tempo ele espera até alguém responder?</em>
          </h1>
          <p className="v5-hero-lead">
            Coloque a Korax na linha de frente do seu comercial. Ela atende na hora, entende a necessidade, tira dúvidas, qualifica, agenda, confirma, faz follow-up e organiza o CRM — enquanto sua equipe entra somente quando realmente precisa.
          </p>
          <div className="v5-actions">
            <a className="v5-btn primary" href={WHATSAPP_URL}><MessageCircle size={18} /> Ver a Korax atendendo agora <ArrowRight size={18} /></a>
            <a className="v5-btn secondary" href="#como-funciona">Ver como funciona <ChevronDown size={17} /></a>
          </div>
          <div className="v5-proof-row">
            <span><Zap size={14} /> atendimento 24h</span>
            <span><ShieldCheck size={14} /> treinada para sua operação</span>
            <span><Workflow size={14} /> CRM + agenda + follow-up</span>
          </div>
          <div className="v5-hero-note">
            <strong>Você não precisa de mais alguém olhando para a tela.</strong>
            <span>Precisa de uma operação que continue mesmo quando sua equipe está ocupada.</span>
          </div>
        </motion.div>
        <motion.div className="v5-hero-visual" initial={{ opacity: 0, scale: 0.96, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.18, ease }}>
          <LiveOperation />
          <div className="v5-floating-chip crm"><Workflow size={15} /><span><small>CRM</small>Lead qualificado</span></div>
          <div className="v5-floating-chip agenda"><CalendarCheck2 size={15} /><span><small>AGENDA</small>15:30 disponível</span></div>
          <div className="v5-floating-chip team"><UsersRound size={15} /><span><small>EQUIPE</small>Humano quando precisa</span></div>
        </motion.div>
      </div>
    </section>
  )
}

function Marquee() {
  const items = ['WHATSAPPS', 'ATENDIMENTO', 'EQUIPE', 'SETORES', 'CRM', 'FUNIL COMERCIAL', 'AGENDA', 'FOLLOW-UP', 'AUTOMAÇÕES']
  return (
    <div className="v5-marquee-wrap" aria-hidden="true">
      <div className="v5-marquee">{[...items, ...items].map((item, i) => <span key={`${item}-${i}`}>{item}<i /></span>)}</div>
    </div>
  )
}

const delayedMessages = [
  ['client', 'Olá! Gostaria de saber o valor e a disponibilidade do serviço.', '09:12'],
  ['client', 'Oi, tudo bem? Conseguem me responder?', '09:18'],
  ['agent', 'Olá! Desculpe a demora. Claro, posso verificar para você.', '10:15'],
  ['client', 'Obrigado, mas já fechei com outra empresa.', '10:17'],
]

function DelayedChatDemo() {
  const demoRef = useRef(null)
  const [started, setStarted] = useState(false)
  const [run, setRun] = useState(0)
  const [step, setStep] = useState(0)
  useEffect(() => {
    const start = () => setStarted(true)
    if (typeof IntersectionObserver === 'undefined') { start(); return }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { start(); observer.disconnect() }
    }, { threshold: 0.12 })
    if (demoRef.current) observer.observe(demoRef.current)
    // Fallback for in-app mobile browsers.
    const check = () => {
      const rect = demoRef.current?.getBoundingClientRect()
      if (rect && rect.top < window.innerHeight && rect.bottom > 0) start()
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => { observer.disconnect(); window.removeEventListener('scroll', check) }
  }, [])
  useEffect(() => {
    if (!started) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setStep(5); return }
    setStep(1)
    const timeline = [[850, 2], [1650, 3], [3000, 4], [4400, 5]]
    const timers = timeline.map(([delay, value]) => window.setTimeout(() => setStep(value), delay))
    return () => timers.forEach(timer => window.clearTimeout(timer))
  }, [started, run])
  return (
    <div className="korax-delay-demo-wrap" ref={demoRef}>
      <div className="karina-demo korax-delay-demo">
        <div className="karina-demo-top">
          <span className="delay-demo-avatar" aria-hidden="true"><Building2 size={23} /></span>
          <div className="karina-demo-identity"><strong>Atendimento comercial</strong><span>WhatsApp da empresa</span></div>
          <span className="karina-demo-tag">SIMULAÇÃO</span>
        </div>
        <div className="karina-demo-conversation" role="log" aria-live="polite" aria-label="Exemplo de conversa com resposta tardia">
          <div className="karina-demo-date">Hoje · 09:12</div>
          {delayedMessages.map(([who, message, time], i) => {
            const shown = step >= (i < 2 ? i + 1 : i + 2)
            const waiting = step === 3 && i === 2
            return <div className="delay-demo-turn" key={i}>
              {i === 2 && <div className={'delay-demo-gap'+(step >= 3 ? ' is-visible' : '')} aria-hidden={step < 3}><Clock3 size={13} aria-hidden="true" /> 1h03 sem resposta</div>}
              <div className={'karina-demo-row '+who+(shown ? ' is-visible' : '')+(waiting ? ' is-typing' : '')} aria-hidden={!shown && !waiting}>
                <div className="karina-demo-bubble">
                  <span className="karina-demo-text">{message}<small>{time}{who === 'client' && <Check size={12} aria-hidden="true" />}</small></span>
                  {waiting && <span className="karina-typing" aria-label="Atendente digitando"><i /><i /><i /><span>Digitando</span></span>}
                </div>
              </div>
            </div>
          })}
        </div>
        <div className="karina-demo-bottom">
          <div className={'delay-demo-result'+(step === 5 ? ' is-lost' : '')} role="status">
            <span aria-hidden="true">{step === 5 ? <span>!</span> : <Clock3 size={15} />}</span>
            <div><strong>{step === 5 ? 'Oportunidade perdida' : step >= 4 ? 'Resposta tardia' : 'Aguardando resposta'}</strong><small>{step === 5 ? 'O cliente fechou com outra empresa.' : step >= 4 ? 'O cliente esperou mais de uma hora.' : 'O cliente ainda aguarda atendimento.'}</small></div>
          </div>
          <button type="button" className="karina-demo-replay" onClick={() => { setStarted(true); setRun(value => value + 1) }} aria-label="Repetir simulação de espera"><RefreshCw size={15} aria-hidden="true" /><span>Repetir</span></button>
        </div>
      </div>
      <p className="delay-demo-note">Simulação ilustrativa de uma oportunidade perdida pela demora no atendimento.</p>
    </div>
  )
}

function Pain() {
  const pains = [
    ['Cliente chama', 'Sua equipe está atendendo, em reunião ou resolvendo outra coisa.'],
    ['Resposta demora', 'Enquanto isso, o mesmo cliente pode estar falando com outras empresas.'],
    ['Follow-up depende da memória', 'Leads quentes ficam parados porque ninguém lembrou de retornar.'],
    ['Você perde visibilidade', 'Fica difícil saber quem respondeu, em que etapa está e qual é o próximo passo.'],
  ]
  return (
    <section className="v5-section v5-pain" id="como-funciona">
      <div className="v5-shell">
        <motion.div className="v5-section-head" {...reveal}>
          <span className="v5-label">O GARGALO QUE TODO MUNDO NORMALIZA</span>
          <h2>Se alguém precisa parar o que está fazendo para responder o WhatsApp, <em>seu atendimento depende de disponibilidade.</em></h2>
          <p>O problema não é receber mensagens. É depender de alguém para transformar cada conversa em próximo passo.</p>
        </motion.div>
        <div className="v5-pain-grid">
          <div className="v5-pain-list">
            {pains.map(([title, text], i) => (
              <motion.article key={title} className="v5-pain-item" {...reveal} transition={{ ...reveal.transition, delay: i * 0.05 }}>
                <span>0{i + 1}</span><div><strong>{title}</strong><p>{text}</p></div>
              </motion.article>
            ))}
          </div>
          <DelayedChatDemo />
        </div>
      </div>
    </section>
  )
}

function DigitalEmployee() {
  const capabilities = [
    ['Múltiplos WhatsApps', 'Reúna diferentes números em uma única plataforma.', MessagesSquare],
    ['Equipe, setores e responsáveis', 'Distribua e transfira atendimentos com contexto.', UsersRound],
    ['CRM e funil comercial', 'Acompanhe cada oportunidade.', Workflow],
    ['Visibilidade da operação', 'Conheça a etapa, origem e responsável.', Layers3],
    ['Agenda e follow-up', 'Organize retornos e agendamentos.', CalendarCheck2],
    ['E-mails conectados', 'Acompanhe a comunicação da equipe.', Mail],
    ['Formulários digitais', 'Padronize a coleta de informações.', ClipboardList],
    ['Documentos e assinaturas', 'Envie documentos e acompanhe assinaturas.', FileSignature],
    ['Karina · IA integrada', 'Acrescente inteligência à jornada comercial.', Sparkles],
  ]
  return (
    <section className="v5-section v5-employee">
      <div className="v5-shell">
        <motion.div className="v5-section-head centered" {...reveal}>
          <span className="v5-label">UM FUNCIONÁRIO DIGITAL NA LINHA DE FRENTE</span>
          <h2>Imagine ter alguém no WhatsApp da sua empresa <em>24 horas por dia.</em></h2>
          <p>Alguém que conhece seus serviços, sabe o que perguntar, entende quando conduzir, quando agendar e quando chamar sua equipe.</p>
        </motion.div>
        <div className="v5-capability-grid">
          {capabilities.map(([title, text, Icon], i) => (
            <motion.article className="v5-capability" key={title} {...reveal} transition={{ ...reveal.transition, delay: (i % 3) * 0.05 }}>
              <span><Icon size={20} /></span><strong>{title}</strong><p>{text}</p>
            </motion.article>
          ))}
        </div>
        <motion.div className="v5-employee-quote" {...reveal}>
          <div className="korax-bridge-copy"><small>GESTÃO COMERCIAL NA PRÁTICA</small><strong>Cada atendimento tem um próximo passo.</strong><p>Da primeira conversa ao retorno comercial, todo mundo sabe o que fazer e quem é responsável.</p></div>
          <div className="korax-operation-flow" aria-label="Fluxo comercial conectado">
            <span><MessagesSquare size={18} aria-hidden="true" /> Atendimento</span>
            <ArrowRight size={15} aria-hidden="true" />
            <span><UsersRound size={18} aria-hidden="true" /> Responsável</span>
            <ArrowRight size={15} aria-hidden="true" />
            <span><CalendarCheck2 size={18} aria-hidden="true" /> Próximo passo</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

const karinaMessages = [
  ['client', 'Olá! Quero conhecer a Korax. Temos uma equipe de 8 atendentes.', '09:41'],
  ['agent', 'Olá! Sou a Karina. Quantos números de WhatsApp vocês utilizam? Posso agendar uma demonstração.', '09:41'],
  ['client', 'Usamos 3 números. Terça às 10h funciona?', '09:42'],
  ['agent', 'Perfeito! Esse horário está disponível. Demonstração agendada para terça, às 10h. Vou encaminhar o contexto ao consultor responsável.', '09:42'],
]

function KarinaChatDemo() {
  const demoRef = useRef(null)
  const [started, setStarted] = useState(false)
  const [run, setRun] = useState(0)
  const [step, setStep] = useState(0)
  const [typing, setTyping] = useState(false)
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') { setStarted(true); return }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setStarted(true); observer.disconnect() }
    }, { threshold: 0.12 })
    if (demoRef.current) observer.observe(demoRef.current)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!started) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setStep(4); setTyping(false); return
    }
    setStep(1); setTyping(true)
    const events = [
      [1150, () => { setStep(2); setTyping(false) }],
      [2500, () => { setStep(3); setTyping(true) }],
      [4250, () => { setStep(4); setTyping(false) }],
    ]
    const timers = events.map(([delay, event]) => window.setTimeout(event, delay))
    return () => timers.forEach(timer => window.clearTimeout(timer))
  }, [started, run])
  return (
    <div className="karina-demo" ref={demoRef}>
      <div className="karina-demo-top">
        <img src="/media/insurance/karina.webp" width="46" height="46" alt="Representação visual da Karina" loading="lazy" decoding="async" />
        <div className="karina-demo-identity"><strong>Karina</strong><span>SDR virtual · IA</span></div>
        <span className="karina-demo-tag">SIMULAÇÃO</span>
      </div>
      <div className="karina-demo-conversation" role="log" aria-live="polite" aria-label="Exemplo de conversa com Karina">
        <div className="karina-demo-date">Exemplo de atendimento</div>
        {karinaMessages.map(([who, message, time], i) => {
          const shown = step > i
          const waiting = typing && step === i && who === 'agent'
          return <div key={i} className={'karina-demo-row '+who+(shown ? ' is-visible' : '')+(waiting ? ' is-typing' : '')} aria-hidden={!shown && !waiting}>
            <div className="karina-demo-bubble">
              <span className="karina-demo-text">{message}<small>{time}{who === 'client' && <Check size={12} aria-hidden="true" />}</small></span>
              {waiting && <span className="karina-typing" aria-label="Karina digitando"><i /><i /><i /><span>Digitando</span></span>}
            </div>
          </div>
        })}
      </div>
      <div className="karina-demo-bottom">
        <div className={'karina-demo-result'+(step === 4 ? ' is-visible' : '')} aria-hidden={step !== 4}><span><Check size={15} aria-hidden="true" /></span><div><strong>Lead qualificado · reunião agendada</strong><small>Encaminhado ao consultor responsável</small></div></div>
        <button type="button" className="karina-demo-replay" onClick={() => { setStarted(true); setRun(value => value + 1) }} aria-label="Repetir demonstração de atendimento"><RefreshCw size={15} aria-hidden="true" /><span>Repetir</span></button>
      </div>
    </div>
  )
}

function Frustration() {
  return (
    <section className="v5-section v5-frustration korax-karina-section" id="diferencial">
      <div className="v5-shell">
        <div className="v5-frustration-grid">
          <motion.div className="v5-frustration-copy" {...reveal}>
            <div className="karina-profile">
              <img src="/media/insurance/karina.webp" width="88" height="100" alt="Karina, representação visual da agente digital" loading="lazy" decoding="async" />
              <div><span className="v5-label light">KARINA · SDR INTELIGENTE</span><strong>Inteligência comercial da Korax.</strong><small>Configurada para sua operação</small></div>
            </div>
            <h2>Conheça a Karina. <em>Sua SDR inteligente.</em></h2>
            <p>Na pré-venda, a Karina recebe os leads que chegam, entende suas necessidades, esclarece dúvidas, qualifica oportunidades, agenda reuniões e encaminha cada cliente ao atendente certo, de acordo com as regras da empresa.</p>
            <ul className="karina-benefits">
              <li><MessageCircle size={19} aria-hidden="true" /><span><strong>Atendimento com contexto</strong><small>Entende a necessidade e esclarece dúvidas.</small></span></li>
              <li><ClipboardList size={19} aria-hidden="true" /><span><strong>Qualificação de leads</strong><small>Identifica o perfil, a demanda e a oportunidade comercial.</small></span></li>
              <li><CalendarCheck2 size={19} aria-hidden="true" /><span><strong>Agendamento inteligente</strong><small>Consulta horários e organiza reuniões conforme a agenda configurada.</small></span></li>
              <li><UsersRound size={19} aria-hidden="true" /><span><strong>Direcionamento ao atendente certo</strong><small>Entrega o lead qualificado, com histórico e contexto.</small></span></li>
            </ul>
            <a className="v5-inline-link" href="#agendar-demonstracao">Agendar uma demonstração <ArrowRight size={16} /></a>
          </motion.div>
          <div className="karina-demo-wrap">
            <KarinaChatDemo />
            <p className="korax-ai-example-note">Simulação ilustrativa. Qualificação, agenda e encaminhamento dependem da configuração e homologação da IA.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Training() {
  const journey = [
    ['01', 'Entendemos sua operação', 'Serviços, dúvidas, equipe, regras, agenda, objeções e processo comercial.'],
    ['02', 'Desenhamos a jornada', 'O que perguntar, como qualificar, quais objetivos e quais próximos passos.'],
    ['03', 'Treinamos comportamento e conhecimento', 'Linguagem, contexto, limites, critérios e como agir fora do roteiro.'],
    ['04', 'Testamos cenários reais', 'Mudança de assunto, objeções, dúvidas inesperadas, negociação e transferência.'],
    ['05', 'Conectamos a operação', 'CRM, agenda, setores, responsáveis, confirmações e automações.'],
    ['06', 'Colocamos no ar e refinamos', 'Ajustes usando situações reais para deixar a operação cada vez mais alinhada.'],
  ]
  return (
    <section className="v5-section v5-training">
      <div className="v5-shell">
        <div className="v5-training-grid">
          <motion.div className="v5-training-copy" {...reveal}>
            <span className="v5-label">NOSSO MODELO DE TREINAMENTO</span>
            <h2>Não treinamos apenas respostas. <em>Treinamos uma jornada comercial.</em></h2>
            <p>A Korax não aprende só o que sua empresa sabe. Ela aprende como sua empresa conduz um cliente — da primeira mensagem até o próximo passo.</p>
            <ImageSlot src="./media/training/implantacao-korax.webp" eyebrow="IMAGEM DE IMPLANTAÇÃO" title="Treinamento e implantação da operação Korax" ratio="landscape" />
          </motion.div>
          <div className="v5-journey-list">
            {journey.map(([num, title, text], i) => (
              <motion.article key={title} className="v5-journey-item" {...reveal} transition={{ ...reveal.transition, delay: (i % 3) * 0.04 }}>
                <span>{num}</span><div><strong>{title}</strong><p>{text}</p></div>
              </motion.article>
            ))}
          </div>
        </div>
        <motion.div className="v5-training-manifesto" {...reveal}>
          <span className="korax-bridge-icon" aria-hidden="true"><Sparkles size={22} /></span>
          <div className="korax-bridge-copy"><small>IA COMO DIFERENCIAL</small><strong>A tecnologia se adapta à sua operação.</strong><p>Você define o processo, os limites e as responsabilidades. A Karina apoia sua equipe de acordo com essa estrutura.</p></div>
        </motion.div>
      </div>
    </section>
  )
}

function Product() {
  const modules = [
    ['Conversas', 'IA e equipe trabalham no mesmo histórico, sem perder contexto.', './media/product/conversas.webp', MessagesSquare],
    ['CRM e oportunidades', 'Cada conversa vira oportunidade, estágio, responsável e próximo passo.', './media/product/crm.webp', Workflow],
    ['Agenda', 'Disponibilidade, agendamento, confirmação e contexto conectados.', './media/product/agenda.webp', CalendarCheck2],
    ['Follow-up', 'A conversa não morre porque alguém esqueceu de voltar.', './media/product/follow-up.webp', RefreshCw],
  ]
  return (
    <section className="v5-section v5-product">
      <div className="v5-shell">
        <motion.div className="v5-section-head centered" {...reveal}>
          <span className="v5-label">POR TRÁS DA CONVERSA</span>
          <h2>O cliente vê WhatsApp. <em>Você vê a operação inteira.</em></h2>
          <p>Atendimento, histórico, oportunidade, agenda, automações e equipe trabalham conectados para você ter controle do que está acontecendo.</p>
        </motion.div>
        <div className="v5-product-grid">
          {modules.map(([title, text, src, Icon], i) => (
            <motion.article className="v5-product-card" key={title} {...reveal} transition={{ ...reveal.transition, delay: (i % 2) * 0.05 }}>
              <div className="v5-product-copy"><span><Icon size={18} /></span><strong>{title}</strong><p>{text}</p></div>
              <ImageSlot src={src} eyebrow="TELA REAL DA KORAX" title={title} ratio="product" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

const segmentData = {
  seguros: {
    label: 'Corretoras de seguros', icon: ShieldCheck,
    headline: 'Da primeira mensagem ao contrato assinado, a corretora inteira opera no mesmo ambiente.',
    flow: ['Lead chegou', 'Distribuição', 'IA e triagem', 'CRM', 'Agenda', 'Follow-up', 'E-mail', 'Korax Sign'],
    example: 'Na Pensou Seguros, a Korax conecta atendimento, equipe e processo comercial para que cada lead avance com responsável, histórico e próximo passo claros.',
    features: [
      ['WhatsApps centralizados', 'Reúna diferentes números em um único ambiente e preserve o histórico da empresa.', MessagesSquare],
      ['Equipe e setores organizados', 'Distribua conversas entre corretores, responsáveis e setores sem perder contexto.', UsersRound],
      ['IA no atendimento inicial', 'A IA pode entender a necessidade, coletar informações e entregar o lead preparado ao corretor.', Sparkles],
      ['Agenda e follow-up', 'Agende reuniões e programe retornos no dia e horário combinados com o cliente.', CalendarCheck2],
      ['E-mails dentro da Korax', 'Acompanhe a comunicação por e-mail junto da mesma operação comercial.', Mail],
      ['Documentos e Korax Sign', 'Envie documentos, acompanhe abertura e visualização, colete a assinatura e gere a cópia para o cliente.', FileSignature],
    ],
  },
  clinicas: {
    label: 'Clínicas e estética', icon: HeartPulse,
    headline: 'Do primeiro “quanto custa?” até a avaliação confirmada.',
    flow: ['Dúvida sobre procedimento', 'Entendimento da necessidade', 'Qualificação', 'Agenda', 'Confirmação', 'CRM'],
    example: 'Cliente pergunta às 22h sobre um procedimento. A Korax explica dentro do que foi treinado, entende a necessidade, conduz para avaliação, agenda e confirma.'
  },
  imobiliaria: {
    label: 'Imobiliárias', icon: House,
    headline: 'Mais contexto antes do corretor entrar na conversa.',
    flow: ['Imóvel', 'Região', 'Faixa de valor', 'Perfil', 'Agendamento', 'Corretor'],
    example: 'A Korax entende o que o lead procura, organiza perfil e intenção, agenda atendimento e transfere ao corretor com histórico e contexto.'
  },
  servicos: {
    label: 'Serviços', icon: Store,
    headline: 'Menos pergunta repetitiva. Mais oportunidade organizada.',
    flow: ['Demanda', 'Detalhes', 'Dúvidas', 'Orçamento', 'Próximo passo', 'Follow-up'],
    example: 'Cliente pede orçamento. A Korax entende a demanda, coleta o necessário, responde dúvidas e conduz para o próximo passo sem deixar o lead parado.'
  },
  concessionarias: {
    label: 'Concessionárias', icon: Building2,
    headline: 'Do “tem esse carro?” até o test-drive com vendedor e contexto prontos.',
    flow: ['Modelo de interesse', 'Faixa de entrada', 'Troca / usado', 'Qualificação', 'Test-drive', 'Vendedor'],
    example: 'O lead chama perguntando por um veículo específico. A Korax identifica modelo, versão, intenção de compra, possibilidade de troca e faixa de entrada, responde dúvidas iniciais, sugere horários para test-drive e entrega a oportunidade ao vendedor com todo o histórico organizado.'
  },
  ecommerce: {
    label: 'Lojas e e-commerce', icon: Store,
    headline: 'Da dúvida sobre o produto até a compra sem abandonar o cliente no meio.',
    flow: ['Produto', 'Dúvidas', 'Disponibilidade', 'Recomendação', 'Compra', 'Pós-venda'],
    example: 'O cliente pergunta tamanho, variação, disponibilidade ou prazo. A Korax responde usando as informações da operação, ajuda a escolher, conduz para a compra e continua disponível no pós-venda para dúvidas, status e novas oportunidades.'
  },
  escritorios: {
    label: 'Escritórios e consultorias', icon: Layers3,
    headline: 'Mais triagem e contexto antes do especialista assumir o atendimento.',
    flow: ['Necessidade', 'Triagem', 'Dados essenciais', 'Qualificação', 'Reunião', 'Especialista'],
    example: 'Um potencial cliente chega sem saber exatamente qual serviço precisa. A Korax entende o cenário, coleta as informações essenciais, identifica o tipo de demanda, agenda uma conversa quando fizer sentido e entrega ao especialista um resumo claro do caso.'
  },
  logistica: {
    label: 'Transportadoras e logística', icon: Route,
    headline: 'Da primeira solicitação de frete até uma demanda pronta para cotação e acompanhamento.',
    flow: ['Origem e destino', 'Carga', 'Prazo', 'Dados da operação', 'Cotação', 'Follow-up'],
    example: 'O cliente pede um frete. A Korax coleta origem, destino, tipo de carga, volume, prazo e informações necessárias, organiza a solicitação para o comercial, registra a oportunidade e faz o acompanhamento caso o cliente pare de responder.'
  },
}

function Segments() {
  const [active, setActive] = useState('seguros')
  const data = segmentData[active]
  const ActiveIcon = data.icon
  const isInsurance = active === 'seguros'

  return (
    <section className="v5-section v5-segments" id="segmentos">
      <div className="v5-shell">
        <motion.div className="v5-section-head" {...reveal}>
          <span className="v5-label">CASOS DE USO</span>
          <h2>A lógica é a mesma. <em>A jornada muda conforme o seu negócio.</em></h2>
          <p>A implantação adapta perguntas, critérios, próximos passos, agenda, setores e automações à realidade de cada empresa.</p>
        </motion.div>

        <div className="v5-segment-tabs">
          {Object.entries(segmentData).map(([key, item]) => {
            const Icon = item.icon
            return (
              <button key={key} className={active === key ? 'active' : ''} onClick={() => setActive(key)}>
                <Icon size={16} /> {item.label}
              </button>
            )
          })}
        </div>

        {isInsurance ? (
          <motion.div
            className="v5-insurance-case"
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease }}
          >
            <div className="v5-insurance-case-head">
              <div className="v5-insurance-case-copy">
                <span className="v5-insurance-real"><i /> OPERAÇÃO REAL · PENSOU SEGUROS</span>
                <span className="v5-segment-icon"><ActiveIcon size={22} /></span>
                <h3>{data.headline}</h3>
                <p>{data.example}</p>
                <div className="v5-insurance-flow">
                  {data.flow.map((item, i) => (
                    <span key={item}>{item}{i < data.flow.length - 1 && <ArrowRight size={13} />}</span>
                  ))}
                </div>
              </div>

              <div className="v5-insurance-visual">
                <ImageSlot
                  src="./media/segments/seguros.webp"
                  eyebrow="OPERAÇÃO DE SEGUROS"
                  title="Korax aplicada à operação de uma corretora de seguros"
                  ratio="segment"
                />
                <div className="v5-insurance-visual-note">
                  <small>DO PRIMEIRO CONTATO AO FECHAMENTO</small>
                  <strong>Uma única operação para acompanhar cada oportunidade até a assinatura.</strong>
                </div>
              </div>
            </div>

            <div className="v5-insurance-features">
              {data.features.map(([title, text, Icon], index) => (
                <motion.article
                  className="v5-insurance-feature"
                  key={title}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: (index % 3) * 0.04 }}
                >
                  <span><Icon size={19} /></span>
                  <div>
                    <strong>{title}</strong>
                    <p>{text}</p>
                  </div>
                </motion.article>
              ))}
            </div>

            <div className="v5-insurance-close">
              <div>
                <small>O CLIENTE VÊ UMA CONVERSA</small>
                <strong>A corretora acompanha toda a operação até o contrato assinado.</strong>
              </div>
              <a href="#whatsapp-demo">Ver a Korax para minha corretora <ArrowRight size={17} /></a>
            </div>
          </motion.div>
        ) : (
          <motion.div className="v5-segment-panel" key={active} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }}>
            <div className="v5-segment-copy">
              <span className="v5-segment-icon"><ActiveIcon size={22} /></span>
              <h3>{data.headline}</h3>
              <p>{data.example}</p>
              <div className="v5-segment-flow">{data.flow.map((item, i) => <span key={item}>{item}{i < data.flow.length - 1 && <ArrowRight size={13} />}</span>)}</div>
            </div>
            <ImageSlot src={`./media/segments/${active}.webp`} eyebrow="IMAGEM DO SEGMENTO" title={data.label} ratio="segment" />
          </motion.div>
        )}
      </div>
    </section>
  )
}

function Cases() {
  const cases = [
    {
      tag: 'CASE 01 · SEGUROS',
      name: 'Pensou Seguros',
      problem: 'Estruturar atendimento, coleta inicial, oportunidades e acompanhamento dentro de uma operação comercial conectada.',
      work: ['Jornada de atendimento', 'Qualificação', 'CRM e oportunidades', 'Follow-up', 'Transferência com contexto'],
      image: './media/cases/pensou-seguros.webp',
      status: 'material real será inserido aqui'
    },
    {
      tag: 'CASE 02 · EM PREPARAÇÃO',
      name: 'Próxima operação',
      problem: 'Espaço reservado para documentar problema, implantação, telas reais e mudança na rotina do cliente.',
      work: ['Antes', 'Implantação', 'Depois', 'Evidências reais'],
      image: './media/cases/case-02.webp',
      status: 'case real sem números inventados'
    },
  ]
  return (
    <section className="v5-section v5-cases" id="cases">
      <div className="v5-shell">
        <motion.div className="v5-section-head centered" {...reveal}>
          <span className="v5-label light">OPERAÇÕES REAIS</span>
          <h2>Case bom não é frase bonita. <em>É mostrar o que foi implantado.</em></h2>
          <p>Vamos usar prints, jornadas, depoimentos e evidências reais. Sem números inventados e sem prova genérica.</p>
        </motion.div>
        <div className="v5-case-grid">
          {cases.map((item, i) => (
            <motion.article className="v5-case-card" key={item.name} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }}>
              <ImageSlot src={item.image} eyebrow="EVIDÊNCIA DO CASE" title={item.name} ratio="case" />
              <div className="v5-case-copy">
                <small>{item.tag}</small>
                <h3>{item.name}</h3>
                <p>{item.problem}</p>
                <div className="v5-case-tags">{item.work.map(t => <span key={t}><Check size={12} /> {t}</span>)}</div>
                <em>{item.status}</em>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function CommercialContinuity() {
  return (
    <section className="v5-section korax-continuity" id="continuidade" aria-labelledby="continuity-title">
      <div className="v5-shell">
        <div className="korax-continuity-head">
          <span className="v5-label">PATRIMÔNIO COMERCIAL DA EMPRESA</span>
          <h2 id="continuity-title">O seu negócio não pode depender <em>de uma pessoa ou de um número.</em></h2>
          <p>Cada relacionamento construído é um ativo da empresa. Centralize o que foi registrado nos canais integrados e mantenha a gestão da carteira, mesmo quando sua operação precisar mudar.</p>
        </div>
        <div className="korax-continuity-grid">
          <article className="korax-continuity-card">
            <div className="korax-continuity-icon"><UsersRound size={27} aria-hidden="true" /></div>
            <span className="korax-continuity-kicker">01 · TROCA DE EQUIPE</span>
            <h3>Se um consultor sair, sua carteira vai junto?</h3>
            <p>Quando os contatos e as negociações ficam apenas com quem atende, a empresa pode perder contexto, propostas em andamento e oportunidades de retorno.</p>
            <div className="korax-continuity-result"><ShieldCheck size={23} aria-hidden="true" /><div><strong>O cliente continua sendo da operação.</strong><p>Na Korax, contatos, conversas e oportunidades registradas podem ficar sob gestão da empresa. Ajuste o acesso e redistribua os atendimentos para que o novo responsável possa continuar com o contexto disponível.</p></div></div>
          </article>
          <article className="korax-continuity-card">
            <div className="korax-continuity-icon"><MessagesSquare size={27} aria-hidden="true" /></div>
            <span className="korax-continuity-kicker">02 · INDISPONIBILIDADE DO CANAL</span>
            <h3>Se o WhatsApp for bloqueado, você perde todo o histórico?</h3>
            <p>Quando a única fonte de informação é um aplicativo ou aparelho, um bloqueio ou uma troca de número pode interromper o acesso às conversas e dificultar a retomada dos atendimentos.</p>
            <div className="korax-continuity-result"><ShieldCheck size={23} aria-hidden="true" /><div><strong>Canal e histórico são coisas diferentes.</strong><p>As conversas que foram sincronizadas e os contatos e oportunidades registrados na Korax podem continuar acessíveis aos responsáveis autorizados, conforme a retenção e a configuração. Assim, sua equipe tem referência para reorganizar a operação.</p></div></div>
          </article>
        </div>
        <div className="korax-continuity-foot"><p>Centralização não impede bloqueios do WhatsApp, não recupera mensagens nunca sincronizadas e não garante a continuidade de envio pelo número bloqueado. A disponibilidade dos dados depende de configuração, permissões e políticas de retenção.</p><a href="#whatsapp-demo" className="korax-continuity-link">Conheça a estrutura por dentro <ArrowRight size={18} aria-hidden="true" /></a></div>
      </div>
    </section>
  )
}

function TestSection() {
  return (
    <section className="v5-section v5-test" id="whatsapp-demo">
      <div className="v5-shell v5-test-grid">
        <motion.div className="v5-test-copy" {...reveal}>
          <span className="v5-label light">NÃO PRECISA ACREDITAR NA COPY</span>
          <h2>Faça perguntas. Mude de assunto. <em>Tente tirar a Korax do roteiro.</em></h2>
          <p>Se você já teve uma experiência ruim com chatbot ou IA engessada, a melhor forma de entender a diferença é conversar com a própria Korax.</p>
          <div className="v5-test-prompts"><span>“Vocês atendem sábado?”</span><span>“Esquece isso, queria perguntar outra coisa.”</span><span>“Volta para o que eu tinha perguntado antes.”</span></div>
          <a className="v5-btn white" href="#">Abrir conversa no WhatsApp <ArrowRight size={18} /></a>
          <small>O link oficial do agente será conectado aqui.</small>
        </motion.div>
        <motion.div className="v5-test-phone" {...reveal}>
          <div className="v5-test-k">K</div>
          <span>Você está falando com a própria Korax.</span>
          <strong>Em vez de explicar tudo o que faço, posso demonstrar conversando com você.</strong>
          <div className="v5-test-input">Qual tipo de empresa você tem? <MessageCircle size={17} /></div>
        </motion.div>
      </div>
    </section>
  )
}

function Implementation() {
  const stages = ['Diagnóstico da operação', 'Desenho da jornada', 'Treinamento', 'Testes reais', 'Conexão e implantação', 'Acompanhamento e refinamento']
  return (
    <section className="v5-section v5-implementation">
      <div className="v5-shell">
        <motion.div className="v5-section-head centered" {...reveal}>
          <span className="v5-label">IMPLANTAÇÃO ACOMPANHADA</span>
          <h2>Não liberamos um software e deixamos você descobrir como usar.</h2>
          <p>Implantamos a Korax junto com sua operação, estruturando o que ela precisa saber, perguntar, registrar e fazer.</p>
        </motion.div>
        <div className="v5-implementation-line">
          {stages.map((stage, i) => <motion.div key={stage} className="v5-implementation-step" {...reveal} transition={{ ...reveal.transition, delay: i * 0.04 }}><span>{String(i + 1).padStart(2, '0')}</span><strong>{stage}</strong></motion.div>)}
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const [open, setOpen] = useState(0)
  const questions = [
    ['A Korax substitui minha equipe?', 'Não. Ela assume grande parte do atendimento operacional e repetitivo e chama a equipe quando negociação, exceção ou relacionamento humano realmente fazem diferença.'],
    ['Ela funciona como chatbot de menu?', 'Não é essa a proposta. A Korax conversa em linguagem natural, preserva contexto e é treinada para conduzir o processo comercial da empresa.'],
    ['Dá para adaptar ao meu processo?', 'Sim. A implantação existe justamente para mapear serviços, critérios, perguntas, agenda, responsáveis, etapas e automações da sua operação.'],
    ['Ela agenda e confirma?', 'A jornada pode incluir consulta de disponibilidade, agendamento, confirmação, remarcação e acompanhamento, conforme a configuração e integrações da operação.'],
    ['E quando precisa de uma pessoa?', 'A conversa pode ser direcionada para a pessoa ou setor correto, levando junto o histórico e o contexto coletado até aquele momento.'],
  ]
  return (
    <section className="v5-section v5-faq">
      <div className="v5-shell v5-faq-grid">
        <motion.div className="v5-faq-title" {...reveal}><span className="v5-label">DÚVIDAS IMPORTANTES</span><h2>Antes de colocar um funcionário digital na linha de frente.</h2></motion.div>
        <div className="v5-faq-list">{questions.map(([q, a], i) => <button key={q} className={open === i ? 'open' : ''} onClick={() => setOpen(open === i ? -1 : i)}><span><strong>{q}</strong><ChevronDown size={18} /></span>{open === i && <p>{a}</p>}</button>)}</div>
      </div>
    </section>
  )
}

function FinalCTA() {
  return (
    <section className="v5-final">
      <div className="v5-final-glow" />
      <div className="v5-shell v5-final-inner">
        <motion.div {...reveal}>
          <span className="v5-label light">SEU PRÓXIMO CLIENTE PODE CHAMAR AGORA</span>
          <h2>Quem vai atender?</h2>
          <p>Veja a Korax funcionando primeiro. Se fizer sentido, mostramos como ela pode aprender e operar dentro da sua empresa.</p>
          <div className="v5-actions centered-actions"><a className="v5-btn primary" href={WHATSAPP_URL}><MessageCircle size={18} /> Colocar a Korax à prova <ArrowRight size={18} /></a><a className="v5-btn dark-outline" href="#treinamento">Entender a implantação</a></div>
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  return <footer className="v5-footer"><div className="v5-shell v5-footer-inner"><Logo /><p>Funcionário digital e operação comercial para WhatsApp.</p><span>contato@usekorax.com</span></div></footer>
}

export default function KoraxLandingV5() {
  return (
    <main className="v5-page">
      <Header />
      <Hero />
      <Marquee />
      <Pain />
      <DigitalEmployee />
      <CommercialContinuity />
      <Product />
      <Frustration />
      <div id="treinamento"><Training /></div>
      <Segments />
      <Cases />
      <TestSection />
      <Implementation />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  )
}
