import { useLayoutEffect } from 'react'

const normalizeHTML = (html) => {
  const template = document.createElement('template')
  template.innerHTML = html.trim()
  return template.innerHTML
}

const replaceTextNode = (element, text) => {
  if (!element) return
  const node = [...element.childNodes].find(
    item => item.nodeType === Node.TEXT_NODE && item.textContent.trim(),
  )
  const next = ` ${text} `
  if (node) {
    if (node.textContent !== next) node.textContent = next
  } else {
    element.append(document.createTextNode(next))
  }
}

const setText = (selector, text, root = document) => {
  const element = root.querySelector(selector)
  if (element && element.textContent.trim() !== text) element.textContent = text
}

const setHTML = (selector, html, root = document) => {
  const element = root.querySelector(selector)
  if (!element) return
  const normalized = normalizeHTML(html)
  if (element.innerHTML !== normalized) element.innerHTML = normalized
}

const setCards = (selector, copies) => {
  const cards = [...document.querySelectorAll(selector)]
  cards.forEach((card, index) => {
    const copy = copies[index]
    if (!copy) return
    const title = card.querySelector('strong')
    const body = card.querySelector('p')
    if (title && title.textContent.trim() !== copy[0]) title.textContent = copy[0]
    if (body && body.textContent.trim() !== copy[1]) body.textContent = copy[1]
  })
}

const ensurePainBridge = () => {
  const visual = document.querySelector('.v5-pain-visual')
  if (!visual || visual.querySelector('.korax-pain-bridge')) return

  const bridge = document.createElement('div')
  bridge.className = 'korax-pain-bridge'
  bridge.innerHTML = '<small>NA PRÁTICA</small><strong>O cliente chama, espera e fecha com quem respondeu primeiro.</strong>'
  visual.prepend(bridge)
}

const removeLongDashes = () => {
  if (!document.body) return
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  let node = walker.nextNode()

  while (node) {
    const parent = node.parentElement
    if (parent && !['SCRIPT', 'STYLE', 'CODE'].includes(parent.tagName)) {
      const next = node.textContent
        .replace(/\s+[—–]\s+/g, '. ')
        .replace(/\s*[—–]\s*/g, ', ')
      if (next !== node.textContent) node.textContent = next
    }
    node = walker.nextNode()
  }
}

function applyFinalCopy() {
  document.body.classList.add('korax-copy-stable')

  // HERO
  setHTML('.v6-kicker', '<span></span> PLATAFORMA DE ESTRUTURAÇÃO COMERCIAL')
  setHTML(
    '.v6-hero h1',
    '<span>Transforme seu WhatsApp</span> <em>em uma operação comercial.</em>',
  )
  setText(
    '.v6-hero-copy > p',
    'A Korax transforma conversas em processos comerciais. Centralize seus números de WhatsApp, distribua atendimentos entre equipes e setores, preserve o histórico da empresa e acompanhe as oportunidades no CRM, com agenda, follow-up e automações. Tudo conectado, do primeiro contato ao fechamento.',
  )

  const heroButtons = [...document.querySelectorAll('.v6-actions .v6-btn')]
  replaceTextNode(heroButtons[0], 'Agendar uma demonstração')
  replaceTextNode(heroButtons[1], 'Falar com a equipe no WhatsApp')

  setHTML(
    '.v6-proof',
    '<span>WhatsApps centralizados</span><span>Equipe e setores</span><span>CRM e pipeline</span><span>Agenda e follow-up</span>',
  )

  const vslLabel = document.querySelector('.v6-vsl-topline span')
  replaceTextNode(vslLabel, 'CONHEÇA A KORAX')
  setText('.v6-vsl-topline em', 'Veja a operação funcionando na prática')

  // DOR
  setText('.v5-pain .v5-label', 'ONDE AS OPORTUNIDADES COMEÇAM A ESCAPAR')
  setHTML(
    '.v5-pain .v5-section-head h2',
    'O cliente chama. <em>Sua equipe está preparada?</em>',
  )
  setText(
    '.v5-pain .v5-section-head p',
    'Quando os atendimentos se espalham entre números e pessoas, é difícil saber quem responde, qual é o histórico e o que precisa acontecer depois. Oportunidades ficam pelo caminho.',
  )
  setCards('.v5-pain-item:not(.v5-pain-item-paid)', [
    ['O cliente chama', 'Ele quer preço, disponibilidade, orçamento ou um próximo passo.'],
    ['A resposta demora', 'A equipe está ocupada e o cliente continua esperando enquanto fala com outras empresas.'],
    ['As informações se espalham', 'Histórico, contexto e responsável ficam divididos entre números, pessoas e conversas.'],
    ['O retorno fica para depois', 'Proposta, confirmação e follow-up dependem de alguém lembrar de voltar.'],
  ])

  const paid = document.querySelector('.v5-pain-item-paid')
  if (paid) {
    const strong = paid.querySelector('strong')
    const p = paid.querySelector('p')
    if (strong && strong.textContent.trim() !== 'Outro responde primeiro') strong.textContent = 'Outro responde primeiro'
    if (p && p.textContent.trim() !== 'O interesse existia. A oportunidade também. Faltou velocidade e continuidade.') {
      p.textContent = 'O interesse existia. A oportunidade também. Faltou velocidade e continuidade.'
    }
  }

  setText('.pw-result strong', 'O interesse existia.')
  setText('.pw-result span', 'A resposta chegou tarde demais.')
  ensurePainBridge()

  // SOLUÇÃO
  setText('.v5-employee .v5-label', 'A ESTRUTURA QUE SUA EQUIPE PRECISA')
  setHTML(
    '.v5-employee .v5-section-head h2',
    'Centralize. Organize. <em>Acompanhe cada oportunidade.</em>',
  )
  setText(
    '.v5-employee .v5-section-head p',
    'Uma plataforma para conectar atendimento, pessoas e processos. Sua equipe recebe, distribui, acompanha e dá continuidade aos clientes sem depender de conversas isoladas.',
  )
  setCards('.v5-capability', [
    ['Múltiplos WhatsApps', 'Reúna diferentes números em uma única plataforma, com histórico acessível à equipe autorizada.'],
    ['Equipe, setores e responsáveis', 'Distribua e transfira atendimentos preservando o contexto da conversa.'],
    ['CRM e funil comercial', 'Transforme conversas em oportunidades, com etapas, responsáveis e próximos passos.'],
    ['Visibilidade da operação', 'Acompanhe origem, etapa, negociação e andamento de cada oportunidade.'],
    ['Agenda e follow-up', 'Programe retornos, agendamentos e confirmações para manter a jornada em movimento.'],
    ['E-mails conectados', 'Acompanhe a comunicação da equipe no mesmo ambiente, conforme as conexões de e-mail.'],
    ['Formulários digitais', 'Padronize a coleta de informações necessárias ao atendimento e à negociação.'],
    ['Documentos e assinaturas', 'Envie documentos pelo Korax Sign e acompanhe abertura e assinatura.'],
    ['Karina · IA integrada', 'Adicione uma assistente de IA ao processo para apoiar atendimento e qualificação, conforme a configuração.'],
  ])
  setText('.v5-employee-quote p', 'Com o atendimento centralizado, sua equipe sabe quem está responsável, em que etapa cada cliente está e quando deve fazer o próximo contato.')
  setText('.v5-employee-quote strong', 'Uma operação que não depende da memória.')

  // IA
  setText('.v5-frustration .v5-label', 'KARINA · INTELIGÊNCIA ARTIFICIAL INTEGRADA')
  setHTML(
    '.v5-frustration-copy h2',
    'Conheça a Karina. <em>Inteligência a serviço da sua equipe.</em>',
  )
  setText(
    '.v5-frustration-copy p',
    'Com a operação organizada, a Karina pode apoiar o primeiro atendimento, tirar dúvidas, coletar informações e qualificar oportunidades seguindo as regras da empresa. Quando necessário, encaminha a conversa à equipe com contexto. A decisão e a gestão continuam com você.',
  )
  replaceTextNode(document.querySelector('.v5-frustration .v5-inline-link'), 'Agendar uma demonstração')

  // TREINAMENTO
  setText('.v5-training .v5-label', 'CONFIGURAÇÃO DA INTELIGÊNCIA ARTIFICIAL')
  setHTML('.v5-training-copy h2', 'Sua empresa, <em>suas regras.</em>')
  setText(
    '.v5-training-copy > p',
    'Se sua operação utilizar a Karina, definimos conhecimento, limites, responsáveis, critérios e próximos passos. A IA trabalha dentro desse processo, não no lugar dele.',
  )

  // PRODUTO
  setText('.v5-product .v5-label', 'CONHEÇA A PLATAFORMA POR DENTRO')
  setHTML(
    '.v5-product .v5-section-head h2',
    'Uma visão completa. <em>Da conversa à negociação.</em>',
  )
  setText(
    '.v5-product .v5-section-head p',
    'Conheça as ferramentas que conectam a rotina comercial: conversas, CRM, agenda, follow-up, respostas rápidas, e-mails, formulários e assinaturas.',
  )
  setCards('.v5-product-card .v5-product-copy', [
    ['Conversas', 'Reúna atendimentos da equipe em um único ambiente, com histórico e contexto.'],
    ['CRM e oportunidades', 'Etapa, responsável, origem, valor, histórico e próximo passo de cada oportunidade.'],
    ['Agenda', 'Disponibilidade, agendamentos e confirmações conectados ao atendimento.'],
    ['Follow-up', 'Retornos programados para que oportunidades não dependam da memória da equipe.'],
  ])

  // SEGMENTOS
  setText('.v5-segments .v5-label', 'UMA PLATAFORMA PARA DIFERENTES NEGÓCIOS')
  setHTML(
    '.v5-segments .v5-section-head h2',
    'Sua operação é única. <em>A Korax se adapta.</em>',
  )
  setText(
    '.v5-segments .v5-section-head p',
    'Explore como a plataforma pode organizar a rotina de diferentes segmentos, com equipe, atendimento, oportunidades e próximos passos adaptados ao seu negócio.',
  )

  // CASES
  setText('.v5-cases .v5-label', 'OPERAÇÕES REAIS')
  setHTML(
    '.v5-cases .v5-section-head h2',
    'Empresas reais. <em>Operações conectadas.</em>',
  )
  setText(
    '.v5-cases .v5-section-head p',
    'Conheça exemplos de como empresas organizaram seu atendimento e acompanhamento comercial com a Korax.',
  )

  const caseCopies = {
    'Pensou Seguros': 'Estruturação da entrada de clientes, responsáveis, oportunidades, CRM, follow-up e acompanhamento comercial dentro de uma operação conectada.',
    'Gold Alianças': 'Jornada comercial estruturada para transformar leads vindos de tráfego pago em oportunidades acompanháveis.',
    'Transpox': 'Estruturação da entrada de solicitações de frete, coleta das informações necessárias e acompanhamento da oportunidade comercial.',
  }

  ;[...document.querySelectorAll('.v5-case-card')].forEach(card => {
    const name = card.querySelector('h3')?.textContent.trim()
    const paragraph = card.querySelector('.v5-case-copy > p')
    const next = caseCopies[name]
    if (paragraph && next && paragraph.textContent.trim() !== next) paragraph.textContent = next
  })

  // DEMONSTRAÇÃO
  setText('.v5-test .v5-label', 'QUER ENTENDER COMO ISSO FUNCIONARIA NA SUA EMPRESA?')
  setHTML('.v5-test-copy h2', 'Veja como a Korax pode funcionar <em>na sua operação.</em>')
  setText(
    '.v5-test-copy > p',
    'Entendemos como seus clientes chegam, quem atende e onde as oportunidades podem estar ficando pelo caminho. Depois mostramos a Korax aplicada ao seu cenário.',
  )
  setText('.v5-test-copy > small', 'Demonstração orientada ao cenário real da sua empresa.')

  // IMPLANTAÇÃO
  setText('.v5-implementation .v5-label', 'IMPLANTAÇÃO ACOMPANHADA')
  setText('.v5-implementation .v5-section-head h2', 'Estruturamos com você.')
  setText(
    '.v5-implementation .v5-section-head p',
    'Entendemos como sua empresa atende e vende, organizamos setores, responsáveis, funil e automações, e acompanhamos a implantação.',
  )
  const stages = ['Diagnóstico', 'Estruturação', 'Configuração', 'Treinamento da equipe e IA, se aplicável', 'Testes', 'Implantação e refinamento']
  ;[...document.querySelectorAll('.v5-implementation-step strong')].forEach((item, index) => {
    const next = stages[index]
    if (next && item.textContent.trim() !== next) item.textContent = next
  })

  // FUNDADOR
  const founder = document.querySelector('.v5plus-founder')
  if (founder) {
    setText('.v5plus-founder-copy .v5plus-eyebrow', 'QUEM ESTÁ POR TRÁS DA KORAX')
    setHTML(
      '.v5plus-founder-copy h2',
      '<span>Diego Nogueira</span><em>Estratégia comercial e tecnologia para negócios.</em>',
    )
    setText('.v5plus-founder-intro', 'Diego Nogueira atua há mais de 7 anos nas áreas de marketing, vendas e tecnologia, com experiência em estruturação de operações comerciais e desenvolvimento de soluções digitais.')

    const story = founder.querySelector('.founder-v3-story')
    const storyCopy = 'À frente da Korax Tecnologia, une visão de negócios e desenvolvimento de software para ajudar empresas a estruturar atendimento, gestão comercial e automação. Seu trabalho é transformar necessidades reais de negócio em processos conectados, ferramentas úteis e soluções que possam evoluir junto com a operação.'
    if (story && story.textContent.trim() !== storyCopy) story.textContent = storyCopy

    const journey = founder.querySelector('.founder-v3-journey')
    if (journey && journey.style.display !== 'none') journey.style.display = 'none'
  }

  // FAQ
  setText('.v5-faq .v5-label', 'PERGUNTAS FREQUENTES')
  setText('.v5-faq-title h2', 'Dúvidas antes de colocar a Korax na sua operação.')
  setText(
    '.v5-faq-title p',
    'Respostas diretas sobre atendimento, equipe, CRM, follow-up, agenda, automações e inteligência artificial.',
  )
  setHTML(
    '.v5-faq-list',
    `<details open><summary>O que exatamente é a Korax?</summary><p>A Korax é uma plataforma de estruturação comercial. Ela reúne WhatsApps, equipe, setores, histórico, CRM, oportunidades, agenda, follow-ups e automações. A IA é uma camada integrada que pode apoiar a operação.</p></details>
    <details><summary>A Korax é só um chatbot com inteligência artificial?</summary><p>Não. A IA é uma das camadas da plataforma. A base da Korax é organizar a operação comercial e garantir continuidade para cada oportunidade.</p></details>
    <details><summary>Posso centralizar mais de um WhatsApp?</summary><p>Sim. A empresa pode reunir diferentes números dentro do mesmo ambiente, com equipe, histórico e oportunidades conectados.</p></details>
    <details><summary>Como funciona para equipes, setores e unidades?</summary><p>Os atendimentos podem ser organizados por responsáveis, setores e unidades, preservando o contexto da conversa.</p></details>
    <details><summary>O histórico se perde se um funcionário sair?</summary><p>Não. O histórico fica centralizado na operação da empresa, sem depender do aparelho ou da memória de uma única pessoa.</p></details>
    <details><summary>A Korax tem CRM e pipeline?</summary><p>Sim. Uma conversa pode virar uma oportunidade com etapa, responsável, valor, origem e próximo passo.</p></details>
    <details><summary>Consigo programar follow-ups?</summary><p>Sim. Retornos podem ser programados para que oportunidades não dependam da memória do atendente.</p></details>
    <details><summary>A agenda fica conectada ao atendimento?</summary><p>Sim. Disponibilidade, horários, agendamentos e confirmações podem fazer parte da mesma jornada.</p></details>
    <details><summary>Onde entra a inteligência artificial?</summary><p>A Karina é a assistente de IA da Korax. Conforme sua configuração, apoia atendimento, qualificação, agendamento e encaminhamento para a equipe, sem substituir a gestão comercial.</p></details>
    <details><summary>A IA pode trabalhar junto com atendentes humanos?</summary><p>Sim. A operação pode ser híbrida, com IA e equipe compartilhando histórico e contexto.</p></details>
    <details><summary>Como funciona a implantação?</summary><p>Primeiro entendemos sua operação. Depois estruturamos responsáveis, CRM, jornadas, automações e regras. Se a IA for utilizada, configuramos seu comportamento e testamos os cenários.</p></details>
    <details><summary>Para que tipo de empresa a Korax faz mais sentido?</summary><p>Para empresas que usam o WhatsApp no comercial e precisam organizar volume de conversas, equipe, oportunidades, retornos e acompanhamento.</p></details>`,
  )

  // CTA FINAL
  setText('.v5-final .v5-label', 'PRÓXIMO PASSO')
  setHTML(
    '.v5-final h2',
    'Mais controle para gerir. <em>Mais organização para vender.</em>',
  )
  setText(
    '.v5-final p',
    'Conheça a Korax aplicada à sua empresa e veja como centralizar o atendimento, organizar a equipe e acompanhar cada oportunidade do início ao fechamento.',
  )

  // FOOTER
  setText(
    '.v5plus-footer-brand h3',
    'Seu WhatsApp deixa de ser um conjunto de conversas e passa a fazer parte de uma operação comercial.',
  )
  setText(
    '.v5plus-footer-brand p',
    'WhatsApps, equipe, CRM, oportunidades, agenda e automações conectados. Inteligência artificial integrada quando sua operação precisar.',
  )

  removeLongDashes()
}

export default function FinalCopyStable() {
  useLayoutEffect(() => {
    applyFinalCopy()

    const observer = new MutationObserver(() => {
      applyFinalCopy()
    })

    observer.observe(document.body, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [])

  return null
}