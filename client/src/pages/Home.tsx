import { useEffect, useState } from "react";
import { MapPin, Clock, CreditCard, ChevronRight, X, PawPrint, Car, Users, Baby, Play, ExternalLink, CalendarCheck } from "lucide-react";

const WHATS = "5591984984520";
const IG = "https://www.instagram.com/pousadaerestauranteminhadeusa/";
const wa = (m: string) => `https://wa.me/${WHATS}?text=${encodeURIComponent(m)}`;

function WhatsIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" focusable="false">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
    </svg>
  );
}

function InstaIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="igbrand" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#feda75"/><stop offset="35%" stopColor="#fa7e1e"/>
          <stop offset="60%" stopColor="#d62976"/><stop offset="85%" stopColor="#962fbf"/><stop offset="100%" stopColor="#4f5bd5"/>
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#igbrand)"/>
      <rect x="6.4" y="6.4" width="11.2" height="11.2" rx="3.2" fill="none" stroke="#fff" strokeWidth="1.8"/>
      <circle cx="12" cy="12" r="3" fill="none" stroke="#fff" strokeWidth="1.8"/>
      <circle cx="15.5" cy="8.5" r="1.1" fill="#fff"/>
    </svg>
  );
}

const gallery = [
  { src: "/images/piscina-entrada.webp", alt: "Piscina da Pousada Minha Deusa com palmeiras e céu azul em Salinópolis", w: 1080, h: 567 },
  { src: "/images/piscina-area.webp", alt: "Área da piscina da Pousada Minha Deusa, com mesas e guarda-sóis", w: 530, h: 748 },
  { src: "/images/ig-piscina-palmeiras.webp", alt: "Palmeira e guarda-sóis à beira da piscina da Pousada Minha Deusa, foto do Instagram da pousada", w: 480, h: 639 },
  { src: "/images/quarto-duplo.webp", alt: "Quarto duplo da Pousada Minha Deusa com cama de casal", w: 391, h: 480 },
  { src: "/images/ig-quarto.webp", alt: "Cama de casal preparada em quarto da Pousada Minha Deusa, foto publicada no Instagram da pousada", w: 480, h: 640 },
  { src: "/images/praia-por-do-sol.webp", alt: "Pôr do sol na Praia do Atalaia, perto da Pousada Minha Deusa em Salinópolis", w: 639, h: 639 },
];

const igPosts = [
  { img: "/images/ig-reveillon.webp", w: 800, h: 800, alt: "Arte publicada no Instagram da Pousada Minha Deusa sobre o Réveillon em Salinópolis, com foto da piscina e dos quartos", titulo: "Réveillon em Salinópolis", texto: "Suítes, piscina, ar-condicionado e estacionamento na Praia do Atalaia.", url: "https://www.instagram.com/p/DhYvdnGKgU2/" },
  { img: "/images/ig-verao.webp", w: 800, h: 800, alt: "Arte publicada no Instagram da Pousada Minha Deusa sobre o verão na Praia do Atalaia, com fotos da piscina e dos quartos", titulo: "Verão na Praia do Atalaia", texto: "Piscina iluminada, quartos para casal e família — direto do nosso Instagram.", url: "https://www.instagram.com/p/DaTvhE_KkR0/" },
];

const igVideos = [
  { rotulo: "Vídeo · 14 jul. 2026", url: "https://www.instagram.com/reel/Daxs3GpRe_D/" },
  { rotulo: "Vídeo · 10 jul. 2026", url: "https://www.instagram.com/reel/Dan2QNoKukY/" },
  { rotulo: "Vídeo · 10 jul. 2026", url: "https://www.instagram.com/reel/Danf0tIA_dS/" },
  { rotulo: "Vídeo · 27 out. 2025", url: "https://www.instagram.com/reel/DQT8eDOAPTz/" },
  { rotulo: "Vídeo · 14 ago. 2025", url: "https://www.instagram.com/reel/DNVi2P4us9U/" },
];

const faqs = [
  ["Qual é o horário de check-in e check-out?", "Check-in a partir das 13h. Check-out até as 11h. Se precisar de um horário diferente, fale com a gente no WhatsApp que a gente vê o que dá para fazer."],
  ["Quais são as formas de pagamento?", "Aceitamos Visa, Mastercard, Elo, American Express, Maestro e Hipercard. Para confirmar valores e condições da sua reserva, chame no WhatsApp (91) 98498-4520."],
  ["Crianças são bem-vindas?", "Sim, crianças de qualquer idade são bem-vindas. Não temos berço nem cama extra disponível, então informe quantas pessoas vêm na reserva."],
  ["Posso levar meu animal de estimação?", "Pode. A pousada aceita pets. Pode haver custo adicional — confirme antes pelo WhatsApp."],
  ["Tem estacionamento?", "Tem. O estacionamento é privativo e gratuito, no próprio local."],
  ["A pousada tem café da manhã e restaurante?", "Somos pousada e restaurante. Para saber o funcionamento do restaurante nas suas datas, chame no WhatsApp que informamos na hora."],
  ["Quanto custa a diária?", "O valor muda conforme a data e a temporada. Chame no WhatsApp com as datas e número de hóspedes que passamos o preço certo, direto com a pousada."],
];

export default function Home() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [hospedes, setHospedes] = useState("2");
  const [quarto, setQuarto] = useState("Quarto duplo (até 2 pessoas)");
  const [reservaErro, setReservaErro] = useState("");

  const fmtData = (v: string) => {
    if (!v) return "";
    const [a, m, d] = v.split("-");
    return `${d}/${m}/${a}`;
  };

  const montarReserva = () => {
    if (!checkin || !checkout) {
      setReservaErro("Escolha a data de chegada e a de saída para montar sua reserva.");
      return;
    }
    if (checkout <= checkin) {
      setReservaErro("A saída precisa ser depois da chegada. Confira as datas.");
      return;
    }
    setReservaErro("");
    const msg = `Olá! Quero reservar na Pousada Minha Deusa.\nChegada: ${fmtData(checkin)}\nSaída: ${fmtData(checkout)}\nHóspedes: ${hospedes}\nQuarto: ${quarto}\nPodem me passar disponibilidade e valores?`;
    window.open(wa(msg), "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLightbox(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen bg-[#fffdf6] text-[#2b2620]">
      {/* Topo */}
      <header className="sticky top-0 z-40 bg-[#fffdf6] border-b border-[#ece3cb]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <a href="#inicio" className="flex items-center gap-3 min-h-[44px]">
            <img src="/images/logo-minha-deusa.webp" alt="Logo da Pousada Minha Deusa" width="150" height="150" className="h-11 w-11 rounded-full object-cover border border-[#ece3cb]" />
            <span className="leading-tight">
              <span className="block font-display font-bold text-base sm:text-lg whitespace-nowrap">Minha Deusa</span>
              <span className="block text-[11px] font-semibold tracking-wide text-[#6b5d2e] uppercase">Salinópolis · PA</span>
            </span>
          </a>
          <nav aria-label="Principal" className="hidden md:flex items-center gap-6 text-sm font-semibold">
            <a href="#reserva" className="min-h-[44px] flex items-center gap-1.5 font-bold text-[#0f7a3d] hover:text-[#0b5e2e]"><CalendarCheck className="h-4 w-4" aria-hidden="true" /> Monte sua reserva</a>
            <a href="#quartos" className="min-h-[44px] flex items-center hover:text-[#0e6e87]">Quartos</a>
            <a href="#piscina" className="min-h-[44px] flex items-center hover:text-[#0e6e87]">Piscina</a>
            <a href="#fotos" className="min-h-[44px] flex items-center hover:text-[#0e6e87]">Fotos</a>
            <a href="#instagram" className="min-h-[44px] flex items-center hover:text-[#0e6e87]">Instagram</a>
            <a href="#localizacao" className="min-h-[44px] flex items-center hover:text-[#0e6e87]">Localização</a>
            <a href="#perguntas" className="min-h-[44px] flex items-center hover:text-[#0e6e87]">Perguntas frequentes</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href={IG} target="_blank" rel="noreferrer" aria-label="Instagram da Pousada Minha Deusa (abre em nova aba)" className="h-11 w-11 flex items-center justify-center rounded-full border border-[#ece3cb] bg-white hover:bg-[#fdf3d8]"><InstaIcon className="h-6 w-6" /></a>
            <a href={wa("Olá! Vim pelo site da Pousada Minha Deusa e quero informações sobre reservas")} target="_blank" rel="noreferrer" className="min-h-[44px] inline-flex items-center gap-2 rounded-full bg-[#0f7a3d] px-4 font-bold text-white hover:bg-[#0b5e2e]"><WhatsIcon className="h-5 w-5" /><span className="hidden sm:inline">Reservar pelo WhatsApp</span><span className="sm:hidden">Reservar</span></a>
          </div>
        </div>
        <nav aria-label="Navegação rápida" className="md:hidden border-t border-[#ece3cb]">
          <div className="flex gap-1 overflow-x-auto px-3 py-1.5 text-sm font-bold whitespace-nowrap">
            <a href="#reserva" className="min-h-[44px] inline-flex items-center gap-1.5 px-3 rounded-full bg-[#0f7a3d] text-white"><CalendarCheck className="h-4 w-4" aria-hidden="true" /> Monte sua reserva</a>
            <a href="#quartos" className="min-h-[44px] inline-flex items-center px-3 rounded-full hover:bg-[#fdf3d8]">Quartos</a>
            <a href="#piscina" className="min-h-[44px] inline-flex items-center px-3 rounded-full hover:bg-[#fdf3d8]">Piscina</a>
            <a href="#fotos" className="min-h-[44px] inline-flex items-center px-3 rounded-full hover:bg-[#fdf3d8]">Fotos</a>
            <a href="#instagram" className="min-h-[44px] inline-flex items-center gap-1.5 px-3 rounded-full bg-[#fdf3d8] text-[#8a5a00]"><InstaIcon className="h-4 w-4" /> Instagram</a>
            <a href="#localizacao" className="min-h-[44px] inline-flex items-center px-3 rounded-full hover:bg-[#fdf3d8]">Localização</a>
            <a href="#perguntas" className="min-h-[44px] inline-flex items-center px-3 rounded-full hover:bg-[#fdf3d8]">Perguntas</a>
          </div>
        </nav>
      </header>

      <main>
        {/* 1. Abertura */}
        <section id="inicio" className="mx-auto max-w-7xl px-4 sm:px-6 pt-8 sm:pt-12">
          <div className="grid grid-cols-12 gap-4 sm:gap-6 items-end">
            <div className="col-span-12 lg:col-span-7 pb-2">
              <p className="text-sm font-bold text-[#0e6e87] flex items-center gap-2"><MapPin className="h-4 w-4" aria-hidden="true" /> Vale do Sal II · Salinópolis (PA) · a 1,3 km da Praia do Atalaia</p>
              <h1 className="font-display text-[42px] leading-[1.05] sm:text-6xl font-bold mt-4">Pousada Minha Deusa</h1>
              <p className="mt-4 text-lg text-[#5c5548] max-w-xl">Pousada com piscina em Salinópolis, a 15 minutos a pé da Praia do Atalaia. Quartos duplo e quádruplo com ar-condicionado, estacionamento grátis e atendimento familiar.</p>
              <p className="mt-3 text-sm font-semibold text-[#5c5548]">Nota 8,3 de 10 no Booking.com, com 51 avaliações de hóspedes.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#reserva" className="min-h-[48px] inline-flex items-center gap-2 rounded-full bg-[#0f7a3d] px-6 font-bold text-white text-base hover:bg-[#0b5e2e]"><CalendarCheck className="h-6 w-6" aria-hidden="true" /> Monte sua reserva</a>
                <a href="#quartos" className="min-h-[48px] inline-flex items-center gap-2 rounded-full border-2 border-[#2b2620] px-6 font-bold hover:bg-[#fdf3d8]">Ver os quartos <ChevronRight className="h-5 w-5" aria-hidden="true" /></a>
              </div>
              <a href="#instagram" className="mt-5 flex items-center gap-3 rounded-md border-2 border-[#dfa93c] bg-[#fdf3d8] px-4 py-3 max-w-xl hover:bg-[#fbeec4]">
                <img src="/images/logo-minha-deusa.webp" alt="" width="150" height="150" className="h-12 w-12 rounded-full object-cover shrink-0" />
                <span className="min-w-0">
                  <span className="block font-bold break-all leading-snug">@pousadaerestauranteminhadeusa</span>
                  <span className="block text-sm text-[#5c5548]">Fotos e vídeos reais da pousada — toque para ver</span>
                </span>
                <InstaIcon className="h-7 w-7 shrink-0 ml-auto" />
              </a>
            </div>
            <figure className="col-span-12 lg:col-span-5">
              <img src="/images/piscina-entrada.webp" alt="Piscina da Pousada Minha Deusa com palmeiras e céu azul em Salinópolis" width="1080" height="567" fetchPriority="high" className="w-full h-[300px] sm:h-[380px] object-cover rounded-md" />
              <figcaption className="mt-2 text-sm text-[#6f6a5e]">Nossa piscina com palmeiras — foto real, publicada no Instagram da pousada.</figcaption>
            </figure>
          </div>
        </section>

        {/* 1b. Monte sua reserva */}
        <section id="reserva" className="mx-auto max-w-7xl px-4 sm:px-6 pt-12 sm:pt-16 scroll-mt-28 md:scroll-mt-20">
          <div className="rounded-md border-2 border-[#0f7a3d] bg-white p-5 sm:p-8">
            <h2 className="font-display text-3xl sm:text-4xl font-bold flex items-center gap-3"><CalendarCheck className="h-8 w-8 shrink-0 text-[#0f7a3d]" aria-hidden="true" /> Monte sua reserva</h2>
            <p className="mt-3 text-[#5c5548] max-w-2xl">Escolha as datas, quantas pessoas vêm e o quarto. A gente monta a mensagem prontinha e você confirma direto no nosso WhatsApp — sem cadastro e sem pagar nada agora.</p>
            <form className="mt-6 grid grid-cols-12 gap-4" onSubmit={(e) => { e.preventDefault(); montarReserva(); }}>
              <div className="col-span-6 md:col-span-3">
                <label htmlFor="res-checkin" className="block font-bold mb-1.5">Chegada</label>
                <input id="res-checkin" type="date" required value={checkin} onChange={(e) => setCheckin(e.target.value)} className="w-full min-h-[48px] rounded-md border-2 border-[#ece3cb] px-3 font-semibold focus-visible:outline-[3px] focus-visible:outline-[#0f7a3d]" />
              </div>
              <div className="col-span-6 md:col-span-3">
                <label htmlFor="res-checkout" className="block font-bold mb-1.5">Saída</label>
                <input id="res-checkout" type="date" required value={checkout} onChange={(e) => setCheckout(e.target.value)} className="w-full min-h-[48px] rounded-md border-2 border-[#ece3cb] px-3 font-semibold focus-visible:outline-[3px] focus-visible:outline-[#0f7a3d]" />
              </div>
              <div className="col-span-6 md:col-span-3">
                <label htmlFor="res-hospedes" className="block font-bold mb-1.5">Hóspedes</label>
                <select id="res-hospedes" value={hospedes} onChange={(e) => setHospedes(e.target.value)} className="w-full min-h-[48px] rounded-md border-2 border-[#ece3cb] px-3 font-semibold bg-white focus-visible:outline-[3px] focus-visible:outline-[#0f7a3d]">
                  <option value="1">1 pessoa</option>
                  <option value="2">2 pessoas</option>
                  <option value="3">3 pessoas</option>
                  <option value="4">4 pessoas</option>
                </select>
              </div>
              <div className="col-span-6 md:col-span-3">
                <label htmlFor="res-quarto" className="block font-bold mb-1.5">Quarto</label>
                <select id="res-quarto" value={quarto} onChange={(e) => setQuarto(e.target.value)} className="w-full min-h-[48px] rounded-md border-2 border-[#ece3cb] px-3 font-semibold bg-white focus-visible:outline-[3px] focus-visible:outline-[#0f7a3d]">
                  <option>Quarto duplo (até 2 pessoas)</option>
                  <option>Quarto quádruplo (até 4 pessoas)</option>
                  <option>Ainda não sei — preciso de ajuda</option>
                </select>
              </div>
              <div className="col-span-12 flex flex-wrap items-center gap-3">
                <button type="submit" className="min-h-[52px] inline-flex items-center gap-2 rounded-full bg-[#0f7a3d] px-7 font-bold text-white text-base hover:bg-[#0b5e2e] focus-visible:outline-[3px]"><WhatsIcon className="h-6 w-6" /> Enviar minha reserva no WhatsApp</button>
                <p className="text-sm text-[#5c5548]">Check-in a partir das 13h · check-out até as 11h. Respondemos pelo WhatsApp (91) 98498-4520.</p>
              </div>
              {reservaErro && <p role="alert" className="col-span-12 font-bold text-[#b3261e]">{reservaErro}</p>}
            </form>
          </div>
        </section>

        {/* 2. Quartos */}
        <section id="quartos" className="mx-auto max-w-7xl px-4 sm:px-6 pt-16 sm:pt-24 scroll-mt-20">
          <h2 className="font-display text-3xl sm:text-4xl font-bold">Quartos</h2>
          <p className="mt-3 text-[#5c5548] max-w-2xl">Temos quarto duplo para casais e quádruplo para famílias e grupos. Os dois têm banheiro privativo, ar-condicionado, TV de tela plana, frigobar, guarda-roupa e roupa de cama.</p>

          <div className="mt-8 grid grid-cols-12 gap-4 sm:gap-6">
            <article className="col-span-12 md:col-span-6 border-t-4 border-[#dfa93c] pt-5">
              <img src="/images/quarto-duplo.webp" alt="Quarto duplo da Pousada Minha Deusa com cama de casal" width="391" height="480" loading="lazy" className="w-full h-72 object-cover rounded-md" />
              <h3 className="font-display text-2xl font-bold mt-5">Quarto duplo</h3>
              <p className="mt-1 font-semibold text-[#0e6e87] flex items-center gap-2"><Users className="h-4 w-4" aria-hidden="true" /> Até 2 pessoas · 1 cama de casal</p>
              <ul className="mt-3 space-y-1.5 text-[#5c5548]">
                <li>Ar-condicionado e TV de tela plana</li>
                <li>Banheiro privativo com produtos de banho</li>
                <li>Frigobar e guarda-roupa</li>
                <li>Roupa de cama inclusa</li>
              </ul>
              <a href={wa("Olá! Tenho interesse no quarto duplo da Pousada Minha Deusa. Podem me passar disponibilidade e valores para minhas datas?")} target="_blank" rel="noreferrer" className="mt-5 min-h-[48px] inline-flex items-center gap-2 rounded-full bg-[#0f7a3d] px-6 font-bold text-white hover:bg-[#0b5e2e]"><WhatsIcon className="h-5 w-5" /> Consultar valores no WhatsApp</a>
            </article>

            <article className="col-span-12 md:col-span-6 border-t-4 border-[#1593b5] pt-5 md:mt-16">
              <div className="bg-[#fdf3d8] rounded-md h-72 flex flex-col items-center justify-center px-6 text-center">
                <p className="font-display text-2xl font-bold">Quarto quádruplo</p>
                <p className="mt-2 text-[#5c5548]">2 camas de casal e beliche, para até 4 pessoas. Mesmos itens do duplo: ar-condicionado, TV, banheiro privativo e frigobar.</p>
                <p className="mt-3 font-semibold text-[#0e6e87] flex items-center gap-2"><Users className="h-4 w-4" aria-hidden="true" /> Até 4 pessoas · ideal para famílias</p>
              </div>
              <h3 className="font-display text-2xl font-bold mt-5">Para família e amigos</h3>
              <p className="mt-2 text-[#5c5548]">Se vocês são 3 ou 4 pessoas, esse é o quarto certo. Consulte a disponibilidade para o Réveillon e feriados com antecedência pelo WhatsApp.</p>
              <a href={wa("Olá! Tenho interesse no quarto quádruplo da Pousada Minha Deusa. Podem me passar disponibilidade e valores para minhas datas?")} target="_blank" rel="noreferrer" className="mt-5 min-h-[48px] inline-flex items-center gap-2 rounded-full bg-[#0f7a3d] px-6 font-bold text-white hover:bg-[#0b5e2e]"><WhatsIcon className="h-5 w-5" /> Consultar valores no WhatsApp</a>
            </article>
          </div>
          <p className="mt-6 text-sm text-[#6f6a5e]">Os preços variam conforme a data. Não publicamos uma tabela fixa: chame no WhatsApp com check-in, check-out e número de hóspedes que passamos o valor certo.</p>
        </section>

        {/* 3. Piscina e estrutura */}
        <section id="piscina" className="mt-16 sm:mt-24 bg-[#2e4b3f] text-white scroll-mt-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20 grid grid-cols-12 gap-4 sm:gap-6 items-center">
            <div className="col-span-12 lg:col-span-7">
              <h2 className="font-display text-3xl sm:text-4xl font-bold">Piscina e estrutura</h2>
              <p className="mt-4 text-white/85 max-w-xl">Depois da praia, a piscina é o nosso ponto alto. Tem área externa com mesas para ficar à vontade, estacionamento privativo gratuito e quartos para não fumantes.</p>
              <ul className="mt-6 space-y-3 font-medium">
                <li className="flex gap-3"><Car className="h-5 w-5 shrink-0 mt-0.5 text-[#f4c95d]" aria-hidden="true" /> Estacionamento privativo gratuito no local</li>
                <li className="flex gap-3"><Users className="h-5 w-5 shrink-0 mt-0.5 text-[#f4c95d]" aria-hidden="true" /> Quartos para famílias e serviço de quarto</li>
                <li className="flex gap-3"><PawPrint className="h-5 w-5 shrink-0 mt-0.5 text-[#f4c95d]" aria-hidden="true" /> Aceitamos pets — confirme pelo WhatsApp se há custo adicional</li>
                <li className="flex gap-3"><Clock className="h-5 w-5 shrink-0 mt-0.5 text-[#f4c95d]" aria-hidden="true" /> Check-in a partir das 13h · check-out até as 11h</li>
              </ul>
            </div>
            <figure className="col-span-12 lg:col-span-5">
              <img src="/images/piscina-area.webp" alt="Área da piscina da Pousada Minha Deusa, com mesas e guarda-sóis" width="530" height="748" loading="lazy" className="w-full max-w-sm lg:ml-auto aspect-[3/4] object-cover rounded-md" />
            </figure>
          </div>
        </section>

        {/* 4. Galeria */}
        <section id="fotos" className="mx-auto max-w-7xl px-4 sm:px-6 pt-16 sm:pt-24 scroll-mt-20">
          <h2 className="font-display text-3xl sm:text-4xl font-bold">Fotos da pousada</h2>
          <p className="mt-3 text-[#5c5548]">Toque em uma foto para ampliar.</p>
          <div className="mt-8 columns-2 lg:columns-3 gap-4">
            {gallery.map((g, i) => (
              <button key={g.src} type="button" onClick={() => setLightbox(i)} aria-label={`Ampliar foto: ${g.alt}`} className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-md focus-visible:outline-[3px]">
                <img src={g.src} alt={g.alt} width={g.w} height={g.h} loading="lazy" className="w-full h-auto" />
              </button>
            ))}
          </div>
        </section>

        {/* 5. Localização */}
        <section id="localizacao" className="mx-auto max-w-7xl px-4 sm:px-6 pt-16 sm:pt-24 scroll-mt-20">
          <div className="grid grid-cols-12 gap-4 sm:gap-6">
            <div className="col-span-12 lg:col-span-5">
              <h2 className="font-display text-3xl sm:text-4xl font-bold">Localização</h2>
              <p className="mt-4 text-[#5c5548]">Estamos no Vale do Sal II, em Salinópolis. A Praia do Atalaia fica a <strong className="text-[#2b2620]">1,3 km</strong> daqui — uns 15 minutos a pé. O centro da cidade fica a 4,5 km e o aeroporto de Salinópolis a 14 km.</p>
              <p className="mt-3 text-[#5c5548]">Vale do Sal II, Salinópolis-PA · CEP 68721-000</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://www.google.com/maps/dir/?api=1&destination=Pousada+Minha+Deusa+Vale+do+Sal+II+Salin%C3%B3polis+PA" target="_blank" rel="noreferrer" className="min-h-[48px] inline-flex items-center gap-2 rounded-full bg-[#0e6e87] px-6 font-bold text-white hover:bg-[#0a5468]"><MapPin className="h-5 w-5" aria-hidden="true" /> Como chegar</a>
                <a href={wa("Olá! Podem me passar a localização exata da Pousada Minha Deusa e como chegar?")} target="_blank" rel="noreferrer" className="min-h-[48px] inline-flex items-center gap-2 rounded-full border-2 border-[#2b2620] px-6 font-bold hover:bg-[#fdf3d8]"><WhatsIcon className="h-5 w-5" /> Pedir a localização no WhatsApp</a>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-7">
              <iframe title="Mapa da Pousada Minha Deusa, Vale do Sal II, Salinópolis-PA" src="https://www.google.com/maps?q=Pousada+Minha+Deusa,+Vale+do+Sal+II,+Salin%C3%B3polis+-+PA&output=embed" className="w-full h-[360px] rounded-md border border-[#ece3cb]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            </div>
          </div>
        </section>

        {/* 4b. Instagram: posts e vídeos reais, sem pesar a página */}
        <section id="instagram" className="mt-16 sm:mt-24 bg-[#2b2620] text-white scroll-mt-28 md:scroll-mt-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20">
            <div className="flex flex-wrap items-center gap-4">
              <img src="/images/logo-minha-deusa.webp" alt="Logo da Pousada Minha Deusa" width="150" height="150" loading="lazy" className="h-16 w-16 rounded-full object-cover border-2 border-[#f4c95d]" />
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold">Veja a pousada no Instagram</h2>
                <p className="mt-1 text-white/75 font-semibold">@pousadaerestauranteminhadeusa · fotos e vídeos de verdade, publicados pela pousada</p>
              </div>
              <a href={IG} target="_blank" rel="noreferrer" className="min-h-[48px] inline-flex items-center gap-2 rounded-full bg-[#f4c95d] px-6 font-bold text-[#2b2620] hover:bg-[#dfa93c]"><InstaIcon className="h-6 w-6" /> Seguir no Instagram</a>
            </div>

            <div className="mt-10 grid grid-cols-12 gap-4 sm:gap-6">
              {igPosts.map(p => (
                <a key={p.url} href={p.url} target="_blank" rel="noreferrer" aria-label={`${p.titulo} — ver no Instagram (abre em nova aba)`} className="col-span-12 md:col-span-6 group rounded-md overflow-hidden bg-white text-[#2b2620] focus-visible:outline-[3px]">
                  <img src={p.img} alt={p.alt} width={p.w} height={p.h} loading="lazy" className="w-full aspect-square object-cover group-hover:opacity-90" />
                  <span className="flex items-start gap-3 px-5 py-4">
                    <span className="min-w-0">
                      <span className="block font-display text-xl font-bold">{p.titulo}</span>
                      <span className="block mt-1 text-[#5c5548]">{p.texto}</span>
                      <span className="mt-3 min-h-[44px] inline-flex items-center gap-2 font-bold text-[#0e6e87]">Ver no Instagram <ExternalLink className="h-5 w-5" aria-hidden="true" /></span>
                    </span>
                  </span>
                </a>
              ))}
            </div>

            <h3 className="font-display text-2xl font-bold mt-12">Vídeos no Instagram</h3>
            <p className="mt-2 text-white/75">Toque em um vídeo para assistir no Instagram.</p>
            <div className="mt-6 grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
              {igVideos.map(v => (
                <a key={v.url} href={v.url} target="_blank" rel="noreferrer" aria-label={`${v.rotulo} — assistir no Instagram (abre em nova aba)`} className="rounded-md bg-white/10 border border-white/15 px-4 py-5 hover:bg-white/20 focus-visible:outline-[3px]">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#f4c95d] text-[#2b2620]"><Play className="h-7 w-7 ml-0.5" aria-hidden="true" /></span>
                  <span className="mt-3 block text-center font-bold">{v.rotulo}</span>
                  <span className="mt-1 block text-center text-sm text-white/70">Assistir no Instagram</span>
                </a>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href={IG} target="_blank" rel="noreferrer" className="min-h-[48px] inline-flex items-center gap-2 rounded-full bg-[#f4c95d] px-6 font-bold text-[#2b2620] hover:bg-[#dfa93c]"><InstaIcon className="h-6 w-6" /> Ver tudo no Instagram</a>
              <a href={wa("Olá! Vi as fotos e vídeos no Instagram e quero informações sobre reservas na Pousada Minha Deusa")} target="_blank" rel="noreferrer" className="min-h-[48px] inline-flex items-center gap-2 rounded-full bg-[#0f7a3d] px-6 font-bold text-white hover:bg-[#0b5e2e]"><WhatsIcon className="h-6 w-6" /> Reservar pelo WhatsApp</a>
            </div>
          </div>
        </section>

        {/* 6. Perguntas frequentes */}
        <section id="perguntas" className="mx-auto max-w-7xl px-4 sm:px-6 pt-16 sm:pt-24 scroll-mt-20">
          <div className="grid grid-cols-12 gap-4 sm:gap-6">
            <div className="col-span-12 lg:col-span-4">
              <h2 className="font-display text-3xl sm:text-4xl font-bold">Perguntas frequentes</h2>
              <p className="mt-3 text-[#5c5548]">Não achou sua dúvida? Chame no WhatsApp que respondemos.</p>
              <a href={wa("Olá! Tenho uma dúvida sobre a Pousada Minha Deusa")} target="_blank" rel="noreferrer" className="mt-5 min-h-[48px] inline-flex items-center gap-2 rounded-full bg-[#0f7a3d] px-6 font-bold text-white hover:bg-[#0b5e2e]"><WhatsIcon className="h-5 w-5" /> Perguntar no WhatsApp</a>
              <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#5c5548]"><CreditCard className="h-5 w-5 text-[#0e6e87]" aria-hidden="true" /> Visa · Mastercard · Elo · Amex · Maestro · Hipercard</p>
              <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#5c5548]"><Baby className="h-5 w-5 text-[#0e6e87]" aria-hidden="true" /> Crianças bem-vindas, de qualquer idade</p>
            </div>
            <div className="col-span-12 lg:col-span-8">
              {faqs.map(([q, a]) => (
                <details key={q} className="group border-b border-[#ece3cb] py-4">
                  <summary className="min-h-[44px] flex items-center justify-between gap-4 font-bold cursor-pointer list-none">
                    {q}
                    <ChevronRight className="h-5 w-5 shrink-0 text-[#1593b5] transition group-open:rotate-90" aria-hidden="true" />
                  </summary>
                  <p className="mt-2 text-[#5c5548] leading-relaxed max-w-2xl">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Contato e rodapé */}
        <section id="contato" className="mx-auto max-w-7xl px-4 sm:px-6 pt-16 sm:pt-24 pb-16 scroll-mt-20">
          <div className="border-t-4 border-[#dfa93c] pt-8 grid grid-cols-12 gap-4 sm:gap-6">
            <div className="col-span-12 md:col-span-6">
              <h2 className="font-display text-3xl font-bold mt-4">Fale com a pousada</h2>
              <p className="mt-2 text-[#5c5548]">WhatsApp (91) 98498-4520 · Vale do Sal II, Salinópolis-PA</p>
              <p className="text-[#5c5548]">Check-in a partir das 13h · check-out até as 11h</p>
            </div>
            <div className="col-span-12 md:col-span-6 flex flex-col sm:flex-row md:justify-end items-start gap-3">
              <a href={wa("Olá! Quero reservar na Pousada Minha Deusa")} target="_blank" rel="noreferrer" className="min-h-[48px] inline-flex items-center gap-2 rounded-full bg-[#0f7a3d] px-6 font-bold text-white hover:bg-[#0b5e2e]"><WhatsIcon className="h-5 w-5" /> (91) 98498-4520</a>
              <a href={IG} target="_blank" rel="noreferrer" className="min-h-[48px] inline-flex items-center gap-2 rounded-full border-2 border-[#2b2620] px-6 font-bold hover:bg-[#fdf3d8]"><InstaIcon className="h-5 w-5" /> @pousadaerestauranteminhadeusa</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2b2620] text-white/75">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 pb-28 sm:pb-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p className="font-semibold text-white">Pousada Minha Deusa · Salinópolis (PA)</p>
          <p>Vale do Sal II · CEP 68721-000 · WhatsApp (91) 98498-4520</p>
          <p className="text-white/50">© 2026 Pousada Minha Deusa</p>
        </div>
      </footer>

      {/* WhatsApp fixo, sem cobrir o rodapé no desktop */}
      <a href={wa("Olá! Quero informações sobre a Pousada Minha Deusa")} target="_blank" rel="noreferrer" aria-label="Reservar pelo WhatsApp" className="fixed bottom-4 right-4 z-50 min-h-[52px] inline-flex items-center gap-2 rounded-full bg-[#0f7a3d] pl-4 pr-5 font-bold text-white shadow-xl hover:bg-[#0b5e2e] border-2 border-white">
        <WhatsIcon className="h-6 w-6" /> Reservar
      </a>

      {/* Lightbox da galeria */}
      {lightbox !== null && (
        <div role="dialog" aria-modal="true" aria-label="Foto ampliada da pousada" className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button type="button" autoFocus aria-label="Fechar foto" onClick={() => setLightbox(null)} className="absolute top-4 right-4 h-11 w-11 rounded-full bg-white flex items-center justify-center text-black"><X className="h-6 w-6" /></button>
          <figure className="max-w-5xl w-full" onClick={e => e.stopPropagation()}>
            <img src={gallery[lightbox].src} alt={gallery[lightbox].alt} className="w-full max-h-[82vh] object-contain rounded-md" />
            <figcaption className="mt-3 text-center text-white/80 text-sm">{gallery[lightbox].alt}</figcaption>
            <div className="mt-3 flex items-center justify-between">
              <button type="button" aria-label="Foto anterior" onClick={() => setLightbox((lightbox - 1 + gallery.length) % gallery.length)} className="min-h-[44px] px-4 rounded-full bg-white/15 text-white font-bold">← Anterior</button>
              <span className="text-white/70 font-semibold text-sm">{lightbox + 1} de {gallery.length}</span>
              <button type="button" aria-label="Próxima foto" onClick={() => setLightbox((lightbox + 1) % gallery.length)} className="min-h-[44px] px-4 rounded-full bg-white/15 text-white font-bold">Próxima →</button>
            </div>
          </figure>
        </div>
      )}
    </div>
  );
}
