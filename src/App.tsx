import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

const nav = [
  ['Início', 'inicio'],
  ['Cardápio', 'cardapio'],
  ['Avaliações', 'avaliacoes'],
  ['Nossa história', 'historia'],
  ['Contato', 'contato'],
]
const dishes = [
  { image: 'classico', name: 'Lámen Clássico', description: 'Caldo tradicional, macarrão artesanal, ovo e cebolinha fresca.', price: 34.9, label: 'TRADICIONAL' },
  { image: 'naruto', name: 'Lámen do Naruto', description: 'A especialidade da casa com chashu, ovo e narutomaki em dobro.', price: 42.9, label: 'FAVORITO DO NARUTO' },
  { image: 'hokage', name: 'Lámen Especial do Hokage', description: 'Caldo encorpado, um toque picante e porção extra de chashu.', price: 49.9, label: 'ESPECIAL DA CASA' },
  { image: 'missao', name: 'Lámen de Missão S', description: 'Nossa versão premium, com missô, alho negro e nori crocante.', price: 54.9, label: 'PREMIUM' },
  { image: 'vegetariano', name: 'Lámen Vegetariano', description: 'Caldo de cogumelos, bok choy e vegetais frescos. Sem carne.', price: 37.9, label: 'SEM CARNE' },
  { image: 'combo', name: 'Combo Ninja', description: 'Lámen da casa, guiozas crocantes e uma bebida gelada.', price: 59.9, label: 'COMBO' },
]
const benefits = [
  { icon: 'leaf', color: 'bg-[#e9edcf] text-[#45632c]', title: 'Ingredientes fresquinhos', text: 'Ingredientes selecionados e muito sabor em cada tigela.' },
  { icon: 'bowl', color: 'bg-[#ffe6ae] text-[#974114]', title: 'Receita especial', text: 'O sabor tradicional que conquistou gerações de ninjas.' },
  { icon: 'heart', color: 'bg-[#f9ded3] text-[#a72c22]', title: 'Feito com carinho', text: 'Cada pedido preparado com dedicação pelo nosso mestre cozinheiro.' },
]
const reviews = [
  { photo: 'avatar-naruto', name: 'Naruto Uzumaki', role: 'O ninja mais faminto da vila', quote: 'Esse é o melhor lámen do mundo! Eu poderia comer aqui todos os dias! Tô certo!' },
  { photo: 'iruka', name: 'Iruka Sensei', role: 'Professor da Academia Ninja', quote: 'Um lugar acolhedor, comida deliciosa e um atendimento que faz você se sentir em casa.' },
  { photo: 'kakashi', name: 'Kakashi Hatake', role: 'O ninja que copia', quote: 'Excelente caldo, sabor equilibrado e uma experiência digna de uma missão de nível S.' },
]
const gallery = [
  { image: 'fachada', title: 'A fachada que todo ninja reconhece' },
  { image: 'time7', title: 'O Time 7 no balcão do Ichiraku' },
  { image: 'jiraiya', title: 'Uma tigela de lámen com Jiraiya' },
]
// Endereços de exemplo. Substitua pelos canais oficiais antes de publicar.
const channels = [
  { label: 'Pedir pelo iFood', url: 'https://example.com/ichiraku/ifood', logo: 'ifood-logo' },
  { label: 'Pedir pelo 99Food', url: 'https://example.com/ichiraku/99food', logo: '99food-logo' },
  { label: 'Falar pelo WhatsApp', url: 'https://example.com/ichiraku/whatsapp', logo: 'whatsapp-logo' },
]
const socials = ['Instagram', 'TikTok', 'Facebook', 'WhatsApp']
const money = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const shell = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12'
const headline = 'font-display text-[clamp(2.2rem,5.1vw,4rem)] font-extrabold leading-[1.02] tracking-[-.053em] text-ink'
const button = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-sm font-extrabold transition hover:-translate-y-0.5 active:translate-y-0'
const primary = `${button} bg-brand text-white shadow-[0_4px_0_#811e16] hover:bg-[#a72a21]`
const outlined = `${button} border border-[#a76937] bg-white/35 text-ink hover:bg-white/70`

function Icon({ name, size = 21 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    bowl: <><path d="M2.5 12h19c-.8 5-4.3 8-9.5 8s-8.7-3-9.5-8ZM8 20l-1 2h10l-1-2M6 8c-1.6-2 2-2.4.5-4.5M11 8c-1.6-2 2-2.4.5-4.5M16 8 22 2M18 9l5-4" /></>,
    leaf: <><path d="M20.5 3c-1 6.5.1 11.8-5.3 15-3 1.8-7.2.8-8.7-2.3C4.3 11.2 8 6.9 13 6c3.4-.6 5.2-1.6 7.5-3Z"/><path d="M3 21c3.7-5.1 7.5-7.8 12-10.5"/></>,
    heart: <path d="M20.8 5.8a5 5 0 0 0-7.1 0L12 7.5l-1.7-1.7a5 5 0 0 0-7.1 7.1l8.8 8.5 8.8-8.5a5 5 0 0 0 0-7.1Z"/>,
    bag: <><path d="M5 7h14l2 14H3L5 7Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>,
    arrow: <path d="M3.5 12h16m-6-6 6 6-6 6"/>,
    plus: <path d="M12 5v14M5 12h14"/>,
    minus: <path d="M5 12h14"/>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
    chat: <path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5 8.6 8.6 0 0 1-3.4-.7L4 21l1.5-4.7a8.5 8.5 0 1 1 15-4.8Z"/>,
    pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></>,
    clock: <><circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/></>,
  }
  if (name === 'swirl') {
    return <svg width={size} height={size} viewBox="43 121 514 358" fill="none" stroke="currentColor" strokeWidth="31" aria-hidden="true" className="shrink-0">
      <path d="M175 249 75 425 251 439" />
      <path d="M535 164 436 219C400 178 341 160 296 162 208 162 163 221 153 282 148 342 177 408 219 430 260 451 324 437 369 411 405 390 421 354 403 306 387 263 351 240 300 241 260 241 235 263 235 298 235 335 260 360 288 360 308 360 325 347 335 329" strokeLinecap="round" />
    </svg>
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">{paths[name]}</svg>
}

function Brand({ dark = false }: { dark?: boolean }) {
  return <a href="#inicio" aria-label="Ichiraku Ramen — início" className="inline-flex min-h-12 items-center gap-2.5">
    <span className="grid size-11 place-items-center rounded-full bg-brand text-[#fff1ca]"><Icon name="bowl" size={26} /></span>
    <span className="grid leading-none"><span className={`font-display text-[24px] font-black tracking-[-.055em] ${dark ? 'text-[#fff3d6]' : 'text-ink'}`}>ICHIRAKU</span><span className={`mt-1 text-[12px] font-black tracking-[.21em] ${dark ? 'text-[#ffc879]' : 'text-brand'}`}>RAMEN <span lang="ja">一楽</span></span></span>
  </a>
}

function Picture({ image, alt, className = '', position = 'center', eager = false }: { image: string; alt: string; className?: string; position?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div role="img" aria-label={alt} className={`${className} grid place-content-center justify-items-center gap-2 bg-[#844423] p-4 text-center text-sm text-white`}><Icon name="bowl" size={32} /><span>Imagem indisponível</span></div>
    : <img src={`/ichiraku/${image}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} onError={() => setFailed(true)} style={{ objectPosition: position }} className={`${className} object-cover`} />
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <div className={`mb-3 inline-flex items-center gap-2 text-xs font-black tracking-[.18em] uppercase ${light ? 'text-[#ffc879]' : 'text-brand'}`}><span className="h-px w-5 bg-current" aria-hidden="true" />{children}<span className="h-px w-5 bg-current" aria-hidden="true" /></div>
}

function SectionTitle({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <div className="mx-auto mb-9 max-w-[780px] text-center sm:mb-12"><Eyebrow>{label}</Eyebrow><h2 className={headline}>{title}</h2>{children && <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted">{children}</p>}</div>
}

export default function App() {
  const [mobile, setMobile] = useState(false)
  const [order, setOrder] = useState<Record<string, number>>({})
  const [active, setActive] = useState('inicio')
  const [notice, setNotice] = useState('')
  const [contact, setContact] = useState('')
  const [autoplayVideo] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const dialog = useRef<HTMLDialogElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const count = Object.values(order).reduce((a, b) => a + b, 0)
  const total = dishes.reduce((sum, dish) => sum + dish.price * (order[dish.image] ?? 0), 0)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('motion-safe:animate-[rise_.55s_ease-out_both]')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.14 })
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section[id]'))
    let frame = 0
    const updateActive = () => {
      frame = 0
      const current = sections.reduce<HTMLElement | null>((previous, section) =>
        section && section.getBoundingClientRect().top <= 112 ? section : previous, null)
      const atEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 1
      setActive(atEnd ? 'contato' : current?.id ?? 'inicio')
    }
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActive)
    }
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    updateActive()
    return () => {
      observer.disconnect()
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [])

  useEffect(() => {
    if (!notice) return
    const timeout = window.setTimeout(() => setNotice(''), 2800)
    return () => window.clearTimeout(timeout)
  }, [notice])

  function changeItem(id: string, delta: number, name?: string) {
    setOrder((items) => ({ ...items, [id]: Math.max(0, (items[id] ?? 0) + delta) }))
    if (name) setNotice(`${name} adicionado ao pedido.`)
  }

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setContact(`Obrigado, ${String(form.get('nome')).trim()}! Os campos foram validados, mas nenhuma mensagem foi enviada.`)
  }

  return (
    <>
      <a href="#conteudo" className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-lg bg-white p-3 font-bold focus:translate-y-0">Ir para o conteúdo</a>
      <header onKeyDown={(event) => { if (mobile && event.key === 'Escape') { setMobile(false); menuButton.current?.focus() } }} className="sticky top-0 z-40 border-t-[4px] border-brand bg-[#fff8e9] shadow-[0_2px_14px_#3c211211]">
        <div className={`${shell} flex h-[72px] items-center justify-between gap-3 lg:h-[78px]`}>
          <Brand />
          <nav aria-label="Navegação principal" className="hidden items-center gap-4 lg:flex xl:gap-7">
            {nav.map(([text, id]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} className={`relative flex min-h-11 items-center text-sm font-extrabold whitespace-nowrap hover:text-brand ${active === id ? 'text-brand after:absolute after:inset-x-0 after:bottom-1 after:h-[2px] after:rounded after:bg-brand' : 'text-ink'}`}>{text}</a>)}
          </nav>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <button type="button" onClick={() => dialog.current?.showModal()} aria-label={`Ver pedido, ${count} ${count === 1 ? 'item' : 'itens'}`} className="relative grid size-11 cursor-pointer place-items-center rounded-xl text-ink hover:bg-[#ffeece]"><Icon name="bag" /><span className="absolute -right-0.5 top-0 grid min-w-5 place-items-center rounded-full bg-brand px-1 text-xs font-bold text-white">{count}</span></button>
            <a href="#pedido" aria-current={active === 'pedido' ? 'location' : undefined} onClick={() => setMobile(false)} className={`${primary} hidden sm:inline-flex`}>Peça agora <Icon name="arrow" size={16} /></a>
            <button ref={menuButton} type="button" aria-expanded={mobile} aria-controls="menu-mobile" aria-label={mobile ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMobile(!mobile)} className="grid size-11 cursor-pointer place-items-center rounded-xl hover:bg-[#ffeece] lg:hidden"><Icon name={mobile ? 'close' : 'menu'} /></button>
          </div>
        </div>
        <nav id="menu-mobile" aria-label="Navegação móvel" hidden={!mobile} className="absolute inset-x-0 top-full max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-[#ebd5b6] bg-[#fff8e9] px-5 py-3 shadow-lg lg:hidden">
          {nav.map(([text, id]) => <a className={`flex min-h-11 items-center rounded-lg px-3 text-sm font-extrabold hover:bg-[#ffeece] ${active === id ? 'bg-[#ffeece] text-brand' : 'text-ink'}`} href={`#${id}`} key={id} aria-current={active === id ? 'location' : undefined} onClick={() => setMobile(false)}>{text}</a>)}
          <a href="#pedido" aria-current={active === 'pedido' ? 'location' : undefined} onClick={() => setMobile(false)} className={`${primary} mt-2 sm:hidden`}>Peça agora <Icon name="arrow" size={16} /></a>
        </nav>
      </header>

      <main id="conteudo" className="scroll-mt-24">
        <section id="inicio" className="relative isolate scroll-mt-24 overflow-hidden bg-[#ffcf65] lg:min-h-[594px]">
          <div className="relative h-[300px] bg-[#d98834] sm:h-[395px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[64%]">
            <Picture image="hero" alt="Naruto come lámen com hashis, segurando uma tigela do Ichiraku." className="size-full" position="center 42%" eager />
            <div className="absolute inset-0 bg-[linear-gradient(0deg,#ffcf65_0%,transparent_23%)] lg:bg-[linear-gradient(90deg,#ffcf65_0%,#ffcf65eb_9%,#ffcf6599_20%,transparent_39%)]" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute left-[-58px] top-18 hidden size-[315px] rounded-full border border-[#a65c3130] lg:block"><div className="absolute inset-[24px] rounded-full border border-[#a65c3130]" /><div className="absolute inset-[48px] rounded-full border border-[#a65c3130]" /></div>
          <div className={`${shell} relative z-10 -mt-5 pb-11 pt-1 lg:mt-0 lg:flex lg:min-h-[594px] lg:items-center lg:py-16`}>
            <div className="max-w-[555px] motion-safe:animate-[rise_.65s_ease-out_both]">
              <div className="mb-5 inline-flex min-h-8 items-center gap-2 rounded-full border border-[#92451d80] bg-[#fff1c5]/80 px-3.5 text-xs font-black tracking-[.14em] text-[#823216] uppercase"><Icon name="swirl" size={17} /> Tradição da Vila da Folha</div>
              <h1 className="font-display text-[clamp(4rem,9vw,7.8rem)] font-black leading-[.79] tracking-[-.07em] text-ink">ICHIRAKU <span className="mt-1.5 block text-brand sm:mt-3">RAMEN<span className="ml-3 align-middle font-jp text-[.23em] font-black tracking-normal sm:ml-5" lang="ja">一楽</span></span></h1>
              <p className="mt-6 font-display text-[clamp(1.45rem,3vw,2.2rem)] font-extrabold leading-tight tracking-[-.045em] text-ink">O sabor que conquistou até o Hokage!</p>
              <p className="mt-3 max-w-[415px] text-base leading-7 text-[#503321]">Uma tigela de tradição, sabor e amizade. Venha experimentar o verdadeiro lámen favorito de Naruto!</p>
              <div className="mt-6 flex flex-wrap gap-3 sm:mt-7"><a className={primary} href="#cardapio">Explorar cardápio <Icon name="arrow" size={17} /></a><a className={outlined} href="#pedido"><Icon name="bag" size={17} /> Fazer pedido</a></div>
            </div>
        </div>
          <div className="absolute bottom-6 right-[4%] hidden items-center gap-2 rounded-full border border-[#ffc879]/70 bg-[#3d2017] px-4 py-2 text-xs font-extrabold tracking-[.15em] text-[#fff0c9] uppercase xl:flex"><Icon name="swirl" size={16} /> Konohagakure <span lang="ja">木ノ葉</span></div>
        </section>

        <div className="border-y border-[#752016] bg-[#922b22] text-[#fff0ce]">
          <div className={`${shell} flex min-h-12 flex-wrap items-center justify-center gap-x-5 gap-y-1 py-2.5 text-center text-xs font-black tracking-[.15em] uppercase sm:gap-x-10`}>
            <span className="inline-flex items-center gap-2"><Icon name="swirl" size={17} /> Direto da Vila da Folha</span><span className="text-[#ffc268]" aria-hidden="true">✦</span><span>Caldo quente, coração feliz</span><span className="hidden text-[#ffc268] sm:inline" aria-hidden="true">✦</span><span className="hidden sm:inline" lang="ja">一楽ラーメン</span>
          </div>
        </div>

        <section id="diferenciais" className={`${shell} scroll-mt-24 py-14 lg:py-[72px]`} data-reveal>
          <SectionTitle label="O segredo da casa" title="Muito mais que um simples lámen!" />
          <div className="grid gap-4 md:grid-cols-3">
            {benefits.map((item) => <article key={item.title} className="flex items-start gap-4 rounded-2xl border border-line bg-[#fffaf0] p-5 shadow-[0_4px_0_#edd9bb80] transition hover:-translate-y-1 lg:p-6">
              <span className={`grid size-13 shrink-0 place-items-center rounded-2xl ${item.color}`}><Icon name={item.icon} size={27} /></span><div><h3 className="font-display text-xl font-extrabold tracking-[-.035em]">{item.title}</h3><p className="mt-1 text-sm leading-6 text-muted">{item.text}</p></div>
            </article>)}
          </div>
        </section>

        <section id="cardapio" className="scroll-mt-24 border-y border-line bg-[#fff0d2] py-15 lg:py-22">
          <div className={shell} data-reveal>
            <SectionTitle label="O cardápio" title="Escolha sua próxima missão gastronômica!">Do clássico ao lendário, tem uma tigela para cada ninja.</SectionTitle>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {dishes.map((dish) => <article key={dish.image} className="group flex flex-col overflow-hidden rounded-[22px] border border-line bg-[#fffaf0] shadow-[0_7px_20px_#5c2e1210] transition hover:-translate-y-1 hover:shadow-[0_12px_24px_#5c2e1220]">
                <div className="relative aspect-[5/4] overflow-hidden border-b border-line bg-[#844423]">
                  <Picture image={dish.image} alt={dish.image === 'combo' ? 'Tigela de lámen com guiozas e um copo de chá gelado' : `Ilustração do ${dish.name}`} className="size-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]" />
                  <span className={`absolute top-3 left-3 rounded-full px-3 py-1.5 text-xs font-black tracking-wide ${dish.image === 'vegetariano' ? 'bg-[#e9edcf] text-[#385323]' : dish.image === 'naruto' ? 'bg-[#f9ded3] text-[#8b2e20]' : 'bg-[#ffe6ae] text-[#693615]'}`}>{dish.label}</span>
                </div>
                <div className="flex flex-1 flex-col p-5"><h3 className="font-display text-2xl font-extrabold leading-tight tracking-[-.04em]">{dish.name}</h3><p className="mt-2 mb-5 text-sm leading-6 text-muted">{dish.description}</p><div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4"><strong className="text-lg font-black text-brand">{money(dish.price)}</strong><button type="button" onClick={() => changeItem(dish.image, 1, dish.name)} aria-label={`Adicionar ${dish.name} ao pedido`} className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg border border-[#e6b789] bg-[#fff0d6] px-3 text-sm font-extrabold text-[#8b2e20] transition hover:bg-[#ffdfad]"><Icon name="plus" size={16} /> Adicionar ao pedido</button></div></div>
              </article>)}
            </div>
          </div>
        </section>

        <section id="avaliacoes" className={`${shell} scroll-mt-24 py-15 lg:py-22`} data-reveal>
          <SectionTitle label="Avaliações" title="Aprovado pelos melhores ninjas da Vila da Folha!" />
          <div className="grid gap-4 md:grid-cols-3">
            {reviews.map((review) => <figure key={review.name} className="flex flex-col rounded-[22px] border border-line bg-[#fffaf0] p-6 shadow-[0_5px_0_#edd9bb80]">
              <span aria-label="5 de 5 estrelas" className="text-xl tracking-[.11em] text-[#915000]">★★★★★</span><blockquote className="mt-3 mb-6 text-base leading-7 text-ink">“{review.quote}”</blockquote>
              <figcaption className="mt-auto flex items-center gap-3 border-t border-line pt-4"><Picture image={review.photo} alt="" className="size-12 shrink-0 rounded-full ring-2 ring-[#f2bd69]" /><span><strong className="block font-extrabold">{review.name}</strong><span className="text-sm text-muted">{review.role}</span></span></figcaption>
            </figure>)}
          </div>
        </section>

        <section id="ambiente" className="scroll-mt-24 bg-[#352016] py-15 text-[#fff2d7] lg:py-21">
          <div className={shell} data-reveal>
            <div className="mb-8"><Eyebrow light>Nosso ambiente</Eyebrow><h2 className={`${headline} !text-[#fff2d7]`}>Um pedacinho da Vila da Folha!</h2><p className="mt-3 text-base leading-7 text-[#f3d7b8]">Siga o brilho das lanternas. Tem sempre um lugar no balcão.</p></div>
            <div className="grid gap-4 sm:grid-cols-2 lg:h-[476px] lg:grid-cols-[1.55fr_1fr] lg:grid-rows-2">
              {gallery.map((scene, i) => <figure key={scene.image} className={`group relative isolate min-h-[225px] overflow-hidden rounded-2xl border border-[#96613a] ${i === 0 ? 'sm:col-span-2 lg:col-span-1 lg:row-span-2' : ''}`}>
                <Picture image={scene.image} alt={scene.title} position={i === 0 ? 'center 65%' : 'center 45%'} className="absolute inset-0 size-full transition duration-500 group-hover:scale-105" /><figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#21110c] to-transparent px-5 pt-10 pb-4 text-sm font-bold">{scene.title}</figcaption>
              </figure>)}
            </div>
          </div>
        </section>

        <section id="historia" className={`${shell} grid scroll-mt-24 items-center gap-9 py-15 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:py-22`} data-reveal>
          <figure className="relative overflow-hidden rounded-[26px] border border-line shadow-[0_8px_0_#edcd9c]">
            <Picture image="cozinha" alt="Teuchi e Ayame lado a lado no Ichiraku." position="right top" className="aspect-[1.55] w-full [&:is(img)]:origin-[68%_0%] [&:is(img)]:scale-[1.6]" />
            <figcaption className="absolute bottom-4 left-4 rounded-full bg-[#352016] px-4 py-2 text-sm font-extrabold text-[#fff0c9]">Teuchi &amp; Ayame</figcaption>
          </figure>
          <div><Eyebrow>Quem criou essa lenda?</Eyebrow><h2 className={headline}>Por trás de cada tigela, uma história!</h2><p className="mt-5 text-base leading-8 text-muted">Uma história construída com dedicação, tradição e muito sabor. Desde os primeiros dias da Vila da Folha, o Ichiraku se tornou um ponto de encontro para ninjas, amigos e famílias. Aqui, cada tigela carrega um pouquinho da nossa história.</p><p className="mt-4 text-base leading-7 text-muted">Teuchi cuida do caldo e Ayame ajuda a preparar e servir cada tigela. Juntos, fazem do balcão um ponto de encontro para toda a vila.</p><a href="#cardapio" className={`${outlined} mt-6`}>Conheça o cardápio <Icon name="arrow" size={17} /></a></div>
        </section>

        <section id="momentos" className="scroll-mt-24 border-y border-line bg-[#fff0d2] py-15 lg:py-21">
          <div className={shell} data-reveal>
            <SectionTitle label="Personagens e momentos" title="Quem já passou por aqui?" />
            <figure className="mx-auto max-w-[860px] overflow-hidden rounded-[20px] border border-[#775039] bg-[#352016] text-[#fff0d3] shadow-[0_5px_0_#edd9bb]">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/MRUzsjdYPNE?playsinline=1${autoplayVideo ? '&autoplay=1&mute=1' : ''}`}
                title="Vídeo da seção Quem já passou por aqui? — Ichiraku Ramen"
                loading="lazy"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="block aspect-video min-h-[200px] w-full bg-[#21110c] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#ffc879]"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-x-4 border-t border-[#89634c] px-4 py-1 sm:px-5">
                <span className="py-2 text-sm font-extrabold">Momentos em vídeo</span>
                <a href="https://youtu.be/MRUzsjdYPNE" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-extrabold text-[#ffc879] underline-offset-4 hover:underline">Abrir no YouTube <Icon name="arrow" size={16} /></a>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="pedido" className="relative isolate scroll-mt-24 overflow-hidden bg-gradient-to-br from-[#ffdb80] to-[#f2a744] py-14 lg:py-19">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-22 -z-10 text-[#8a381e]/15"><Icon name="swirl" size={370} /></div>
          <div className={`${shell} text-center`} data-reveal>
            <Eyebrow>Hora de comer</Eyebrow><h2 className={headline}>Sua próxima tigela está esperando!</h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#503321]">Não precisa ser um ninja para experimentar o melhor lámen da Vila da Folha. Escolha seu favorito e peça agora!</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {channels.map((channel, index) => <a key={channel.logo} className={index === 0 ? primary : outlined} href={channel.url} target="_blank" rel="noreferrer">
                <span aria-hidden="true" className="size-6 shrink-0 overflow-hidden rounded-sm"><Picture image={channel.logo} alt="" className="size-full" /></span>
                {channel.label}
              </a>)}
            </div>
            <button type="button" onClick={() => dialog.current?.showModal()} className="mt-4 min-h-11 cursor-pointer rounded-md px-2 text-sm font-extrabold text-[#732616] underline underline-offset-4">Ver meu pedido ({count})</button>
          </div>
        </section>

        <section id="contato" className={`${shell} grid scroll-mt-24 gap-8 py-15 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:py-21`} data-reveal>
          <div><Eyebrow>Contato</Eyebrow><h2 className={headline}>Mande um recado!</h2><p className="mt-4 max-w-sm text-base leading-7 text-muted">Dúvidas, sugestões ou só um “dattebayo”? Escreva para o Ichiraku.</p><div className="mt-6 grid gap-3 text-sm font-semibold text-muted"><span className="flex items-center gap-2"><Icon name="pin" /> Rua dos Hokages, 7 · Vila da Folha</span><span className="flex items-center gap-2"><Icon name="clock" /> Terça a domingo, 12h às 22h</span></div></div>
          <form onSubmit={submitContact} onChange={() => { if (contact) setContact('') }} className="grid gap-4 rounded-[22px] border border-line bg-[#fffaf0] p-5 shadow-[0_5px_0_#edd9bb80] sm:grid-cols-2 sm:p-7">
            {[['Nome', 'nome', 'text', 'name'], ['E-mail', 'email', 'email', 'email'], ['Assunto', 'assunto', 'text', 'off']].map(([label, name, type, complete]) => <label key={name} className={`grid gap-1.5 text-sm font-bold ${name === 'assunto' ? 'sm:col-span-2' : ''}`}>{label}<input name={name} type={type} autoComplete={complete} required maxLength={120} className="min-h-11 min-w-0 rounded-lg border border-[#b99874] bg-white px-3 font-medium" /></label>)}
            <label className="grid gap-1.5 text-sm font-bold sm:col-span-2">Mensagem<textarea name="mensagem" rows={4} maxLength={2000} required className="min-h-24 w-full resize-y rounded-lg border border-[#b99874] bg-white p-3 font-medium" /></label>
            <div className="sm:col-span-2"><button type="submit" className={`${primary} cursor-pointer`}>Validar mensagem <Icon name="arrow" size={17} /></button><p className="mt-3 text-sm text-muted">O formulário valida os campos sem enviar nem salvar a mensagem.</p><p role="status" className={contact ? 'mt-3 rounded-lg bg-[#e9edcf] p-3 text-sm font-bold text-[#385323]' : 'sr-only'}>{contact}</p></div>
          </form>
        </section>
      </main>

      <footer className="bg-[#352016] py-11 text-[#fff0d3]">
        <div className={shell}>
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-[1.25fr_.9fr_.8fr_1.1fr]">
            <div><Brand dark /><p className="mt-3 max-w-xs text-sm leading-6 text-[#f3d7b8]">O balcão mais querido da Vila da Folha. Um espaço de fãs para celebrar o lámen, Naruto e a amizade ninja.</p></div>
            <div><h2 className="font-display text-lg font-extrabold">Explore</h2><nav aria-label="Links do rodapé" className="mt-1 grid grid-cols-2 gap-x-1 lg:grid-cols-1">{nav.map(([name, id]) => <a key={id} href={`#${id}`} className="flex min-h-11 items-center text-sm text-[#f3d7b8] hover:underline">{name}</a>)}</nav></div>
            <div><h2 className="font-display text-lg font-extrabold">Redes sociais</h2><div className="mt-1 grid grid-cols-2 gap-x-1 lg:grid-cols-1">{socials.map((name) => <a key={name} href={`https://example.com/ichiraku/${name.toLowerCase()}`} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-1.5 text-sm text-[#f3d7b8] hover:underline">{name}<Icon name="arrow" size={13} /></a>)}</div></div>
            <div><h2 className="font-display text-lg font-extrabold">Na Vila da Folha</h2><p className="mt-3 text-sm leading-6 text-[#f3d7b8]">Rua dos Hokages, 7<br />Konohagakure · Vila da Folha<br />Terça a domingo, das 12h às 22h</p></div>
          </div>
          <div className="mt-7 flex flex-wrap justify-between gap-3 border-t border-[#89634c] pt-5 text-sm text-[#f3d7b8]"><span>© {new Date().getFullYear()} Ichiraku Ramen · Projeto temático não oficial.</span><strong>Ichiraku Ramen — O verdadeiro sabor da amizade ninja!</strong></div>
        </div>
      </footer>

      <div role="status" className={notice ? 'pointer-events-none fixed right-4 bottom-4 z-40 max-w-[calc(100%-2rem)] rounded-xl bg-[#352016] px-5 py-3 text-sm font-bold text-white shadow-lg' : 'sr-only'}>{notice}</div>
      <dialog ref={dialog} aria-labelledby="order-title" onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close() }} className="m-auto max-h-[86dvh] w-[min(92vw,520px)] overflow-auto rounded-[22px] border border-line bg-[#fff8e9] p-0 text-ink shadow-2xl backdrop:bg-[#24130bb8]">
        <div className="p-5 sm:p-7">
          <div className="flex items-center justify-between gap-3"><h2 id="order-title" className="font-display text-3xl font-extrabold tracking-tight">Seu pedido</h2><button autoFocus type="button" aria-label="Fechar pedido" onClick={() => dialog.current?.close()} className="grid size-11 cursor-pointer place-items-center rounded-xl hover:bg-[#ffe7bb]"><Icon name="close" /></button></div>
          {count ? <><ul className="mt-3 divide-y divide-line">{dishes.filter((dish) => order[dish.image]).map((dish) => <li key={dish.image} className="flex flex-wrap items-center justify-between gap-2 py-3"><div><strong>{dish.name}</strong><p className="text-sm text-muted">{money(dish.price * order[dish.image])}</p></div><div className="flex items-center gap-2"><button type="button" aria-label={`Remover um ${dish.name}`} onClick={() => changeItem(dish.image, -1)} className="grid size-11 cursor-pointer place-items-center rounded-lg border border-line hover:bg-[#ffe7bb]"><Icon name="minus" size={17} /></button><span className="min-w-4 text-center font-bold">{order[dish.image]}</span><button type="button" aria-label={`Adicionar um ${dish.name}`} onClick={() => changeItem(dish.image, 1)} className="grid size-11 cursor-pointer place-items-center rounded-lg border border-line hover:bg-[#ffe7bb]"><Icon name="plus" size={17} /></button></div></li>)}</ul><p className="mt-3 flex justify-between border-t border-line py-4 text-lg font-extrabold"><span>Total</span><span>{money(total)}</span></p><p className="mb-4 text-sm leading-6 text-muted">Seu pedido fica apenas nesta página.</p><a href="#pedido" onClick={() => dialog.current?.close()} className={primary}>Ver opções de pedido <Icon name="arrow" size={17} /></a></> : <><p className="my-5 text-base text-muted">Sua tigela ainda está vazia. Escolha um lámen no cardápio para começar!</p><a href="#cardapio" onClick={() => dialog.current?.close()} className={primary}>Explorar cardápio <Icon name="arrow" size={17} /></a></>}
        </div>
      </dialog>
    </>
  )
}
