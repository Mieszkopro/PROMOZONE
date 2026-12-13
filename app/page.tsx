const categories = [
  { icon: "⌘", name: "Elektronika", count: "Telefony, komputery, RTV" },
  { icon: "✳", name: "Dom", count: "Wyposażenie i AGD" },
  { icon: "◈", name: "Moda", count: "Ubrania i dodatki" },
  { icon: "▣", name: "Gry", count: "Gaming i konsole" },
  { icon: "✿", name: "Uroda", count: "Kosmetyki i pielęgnacja" },
  { icon: "＋", name: "Pozostałe", count: "Wszystkie inne okazje" },
];

const benefits = [
  { icon: "◎", title: "Zweryfikowane źródła", text: "Każda opublikowana okazja będzie miała wskazany sklep i źródło informacji." },
  { icon: "↻", title: "Aktualność ma znaczenie", text: "Daty weryfikacji i statusy pomogą odróżnić aktywne oferty od nieaktualnych." },
  { icon: "⌕", title: "Szukaj po swojemu", text: "Kategorie, wyszukiwarka i filtry ułatwią znalezienie tego, czego potrzebujesz." },
];

const stores = [
  { name: "MediaMarkt", category: "Elektronika, AGD, gaming", description: "Oficjalna strefa promocji i ofert specjalnych sklepu.", url: "https://mediamarkt.pl/pl/campaign/promocje", action: "Zobacz promocje", mark: "M" },
  { name: "Media Expert", category: "Elektronika, AGD, dom", description: "Aktualne promocje, kody rabatowe i oferty specjalne.", url: "https://www.mediaexpert.pl/lp,aktualne-promocje", action: "Zobacz promocje", mark: "ME" },
  { name: "Kaufland", category: "Zakupy codzienne, dom", description: "Oficjalne gazetki reklamowe i oferta na aktualny tydzień.", url: "https://sklep.kaufland.pl/gazeta-reklamowa.html", action: "Otwórz gazetki", mark: "K" },
];

export default function Home() {
  return (
    <main>
      <div className="announcement"><span className="pulse" /> PROMOZONE już powstaje <span className="announcement-muted">· Dobre okazje. Bez ściemy.</span></div>
      <header className="site-header">
        <a className="brand" href="#" aria-label="PROMOZONE strona główna"><span className="brand-mark">P<span>.</span></span><span>PROMO<span className="brand-accent">ZONE</span></span></a>
        <nav className="main-nav" aria-label="Główna nawigacja">
          <a className="nav-active" href="#kategorie">Kategorie</a><a href="#sklepy">Sklepy</a><a href="#zasady">Jak działamy</a><a href="#oferty">Oferty</a>
        </nav>
        <a className="header-cta" href="#sklepy">Oficjalne sklepy <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> ŁOWIMY DOBRE OKAZJE</div>
          <h1>Więcej okazji.<br /><span>Mniej przepłacania.</span></h1>
          <p className="hero-lead">Promocje, kody rabatowe i darmowe oferty w jednym miejscu. Bez wymyślonych obniżek — liczą się konkretne źródła i aktualne informacje.</p>
          <div className="hero-actions"><a className="button-primary" href="#oferty">Zobacz okazje <span>↗</span></a><a className="button-quiet" href="#sklepy">Przejdź do sklepów <span>↓</span></a></div>
          <div className="hero-proof"><span className="proof-check">✓</span> Źródło i data weryfikacji przy każdej ofercie</div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="floating-tag tag-top"><span>✦</span> DOBRA OKAZJA</div>
          <div className="discount-card"><div className="discount-card-top"><span className="mini-logo">P.</span><span className="live-dot">SYSTEM OKAZJI</span></div><div className="discount-symbol">%</div><div className="discount-caption">MĄDRZEJ<br />KUPUJESZ.</div><div className="discount-footer"><span>TYLKO SPRAWDZONE</span><span>↗</span></div></div>
          <div className="floating-tag tag-bottom"><span className="tag-check">✓</span> BEZ ŚCIEMY. BEZ ZGADYWANIA.</div>
          <div className="hero-spark spark-one">✳</div><div className="hero-spark spark-two">✦</div>
        </div>
        <div className="hero-bottom"><span>01 / DOBRE ZAKUPY ZACZYNAJĄ SIĘ TUTAJ</span><span>PRZEWIŃ, ABY ODKRYĆ <b>↓</b></span></div>
      </section>

      <section className="category-section section-wrap" id="kategorie">
        <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> PRZEGLĄDAJ TEMATY</div><h2>Okazje na <span>każdą okazję.</span></h2></div><p>Od technologii po codzienne drobiazgi.<br />Wybierz kategorię i szukaj tego, co ważne.</p></div>
        <div className="category-grid">{categories.map((category, index) => <a className="category-card" href="#oferty" key={category.name}><div className="category-top"><span className="category-icon">{category.icon}</span><span className="category-number">0{index + 1}</span></div><h3>{category.name}</h3><p>{category.count}</p><span className="category-arrow">↗</span></a>)}</div>
      </section>

      <section className="offers-section" id="oferty"><div className="section-wrap offers-inner">
        <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> TABLICA OKAZJI</div><h2>Najlepsze <span>znaleziska.</span></h2></div><div className="offers-status"><span className="status-dot" /> BAZA OFERT W PRZYGOTOWANIU</div></div>
        <div className="empty-state"><div className="empty-icon">✳</div><div className="empty-label">PIERWSZE OKAZJE JUŻ WKRÓTCE</div><h3>Nie publikujemy promocji<br />w ciemno.</h3><p>Pracujemy nad podłączeniem wiarygodnych źródeł ofert. Pojawią się tutaj dopiero wtedy, gdy będziemy mogli potwierdzić ich pochodzenie i aktualność.</p><div className="empty-meta"><span>✓ Źródło oferty</span><span>✓ Data weryfikacji</span><span>✓ Status dostępności</span></div></div>
      </div></section>

      <section className="stores-section section-wrap" id="sklepy">
        <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> SPRAWDZONE ŹRÓDŁA</div><h2>Oficjalne <span>sklepy.</span></h2></div><p>Przejdź bezpośrednio do stron sklepów<br />i sprawdź ich aktualne promocje.</p></div>
        <div className="stores-grid">{stores.map((store) => <article className="store-card" key={store.name}><div className="store-card-top"><span className="store-mark">{store.mark}</span><span className="store-official">OFICJALNA STRONA</span></div><div className="store-category">{store.category}</div><h3>{store.name}</h3><p>{store.description}</p><a className="store-link" href={store.url} target="_blank" rel="noopener noreferrer">{store.action} <span>↗</span></a></article>)}</div>
        <p className="stores-note">Linki prowadzą do oficjalnych serwisów sklepów. Promocje, ceny i dostępność sprawdzaj na stronie sprzedawcy — nie są jeszcze automatycznie importowane do PROMOZONE.</p>
      </section>

      <section className="principles-section section-wrap" id="zasady"><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> NASZE ZASADY</div><h2>Transparentnie. <span>Konkretnie.</span></h2></div><p>Promocja ma być prawdziwa.<br />To proste.</p></div><div className="benefit-grid">{benefits.map((benefit, index) => <article className="benefit-card" key={benefit.title}><div className="benefit-index">0{index + 1}</div><div className="benefit-icon">{benefit.icon}</div><h3>{benefit.title}</h3><p>{benefit.text}</p></article>)}</div></section>

      <section className="closing-cta"><div className="closing-glow" /><div className="eyebrow"><span className="eyebrow-line" /> DOBRE ZAKUPY ZACZYNAJĄ SIĘ OD DOBREJ INFORMACJI</div><h2>Nie goń za promocją.<br /><span>Znajdź tę właściwą.</span></h2><a className="button-primary" href="#kategorie">Przeglądaj kategorie <span>↗</span></a></section>

      <footer className="site-footer"><a className="brand footer-brand" href="#"><span className="brand-mark">P<span>.</span></span><span>PROMO<span className="brand-accent">ZONE</span></span></a><p>Dobre okazje. Bez ściemy.</p><span className="footer-copy">© 2026 PROMOZONE · POLSKA</span></footer>
    </main>
  );
}
