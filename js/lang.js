/* =========================================================
   CAMBIO LINGUA: Italiano · English · Deutsch
   Da caricare DOPO data.js, app.js e mobile.js.

   Come funziona:
   1. In alto a destra crea il bottone con la bandiera della lingua attiva.
      Cliccandolo si apre sotto un menu con le altre due bandiere.
   2. Quando scegli una lingua, percorre la pagina e sostituisce ogni testo
      italiano che trova nel DIZIONARIO qui sotto (anche aria-label, alt, title).
   3. Un MutationObserver traduce anche i contenuti disegnati dopo
      (cambio categoria, guida aperta, sezioni mobile...).
   4. La scelta resta salvata nel browser (localStorage).

   Per tradurre un testo nuovo: aggiungi una riga in "en" e in "de",
   scrivendo a sinistra il testo italiano ESATTO com'è in data.js.
   I testi senza traduzione restano in italiano.
   ========================================================= */
(function () {
  "use strict";

  const LINGUE = {
    it: { nome: "Italiano", html: "it" },
    en: { nome: "English", html: "en" },
    de: { nome: "Deutsch", html: "de" }
  };

  /* ---------------- DIZIONARIO ---------------- */
  const DIZIONARIO = {
    en: {
      // Profilo
      "Test e validazione di sistemi e qualità del software. Studente di Informatica (L-31) all'Università di Catania.":
        "System testing and validation, and software quality. Computer Science student (L-31) at the University of Catania.",
      "Sono uno studente universitario L-31 con un percorso di studi orientato verso lo sviluppo software e la Internet security. Ho maturato competenze attraverso corsi e progetti di Web e Mobile Development.":
        "I am an L-31 university student whose studies focus on software development and Internet security. I have built my skills through courses and projects in Web and Mobile Development.",
      "Tedesco B2": "German B2",
      "Inglese B1": "English B1",

      // Categorie
      "Esperienze": "Experience",
      "Formazione": "Education",
      "Competenze": "Skills",
      "Progetti": "Projects",
      "Risorse": "Resources",
      "Contatti": "Contact",
      "Dove ho lavorato": "Where I've worked",
      "Cosa sto studiando": "What I'm studying",
      "Strumenti che uso": "Tools I use",
      "Cose che ho costruito": "Things I've built",
      "Appunti e guide interattive": "Notes and interactive guides",
      "Parliamone": "Let's talk",

      // Esperienze
      "Ottobre 2026 — oggi": "October 2026 — present",
      "Programmatore e operatore specialista": "Programmer and technical specialist",
      "Percorso di apprendistato come programmatore e operatore specialista, con affiancamento a un Senior Engineer.":
        "Apprenticeship as a programmer and technical specialist, working alongside a Senior Engineer.",
      "Analisi e sviluppo software": "Software analysis and development",
      "Documentazione tecnica e manuali d'uso": "Technical documentation and user manuals",
      "Modelli UML, prototipi e mockup": "UML models, prototypes and mockups",
      "Manutenzione del software": "Software maintenance",
      "Algoritmi, controlli e simulazioni": "Algorithms, checks and simulations",
      "Prima": "Before",
      "Italia e estero": "Italy and abroad",
      "Qualità, produzione e servizio": "Quality, production and service",
      "Controllo qualità in Amazon, responsabile di produzione all'estero, ristorazione, panificazione, portalettere. Da qui vengono attenzione al dettaglio e sangue freddo sotto pressione.":
        "Quality control at Amazon, production manager abroad, food service, bakery, postal delivery. That's where my attention to detail and composure under pressure come from.",

      // Formazione
      "2024 — in corso": "2024 — ongoing",
      "Scienze e Tecnologie Informatiche (L-31)": "Computer Science and Technology (L-31)",
      "Università degli Studi di Catania": "University of Catania",
      "PHP, SQL e MySQL, JavaScript e DOM, Bootstrap e Tailwind.": "PHP, SQL and MySQL, JavaScript and DOM, Bootstrap and Tailwind.",

      // Competenze
      "Linguaggi": "Languages",
      "Dati": "Data",
      "Strumenti & Progettazione": "Tools & Design",
      "Trasversali": "Soft skills",
      "In apprendimento": "Learning",
      "Lavoro sotto pressione": "Working under pressure",
      "Attenzione al dettaglio": "Attention to detail",
      "Sistemi embedded": "Embedded systems",
      "Design pattern": "Design patterns",

      // Progetti
      "Laboratorio per studenti del Dipartimento di Matematica e Informatica.": "Lab for students of the Department of Mathematics and Computer Science.",
      "Automazione dei processi per le imprese edili.": "Process automation for construction companies.",

      // Risorse
      "Algoritmi e Strutture Dati": "Algorithms and Data Structures",
      "Design Pattern GoF": "GoF Design Patterns",
      "Reti di calcolatori e internet": "Computer networks and the Internet",
      "Uso di algoritmi per varie soluzioni": "Using algorithms to solve different problems",
      "I 23 pattern della Gang of Four.": "The 23 Gang of Four patterns.",
      "I 7 livelli di rete": "The 7 network layers",
      "Utilizzo di python nel testing di un sistema": "Using Python to test a system",

      // Testi aggiornati su GitHub
      "Sono uno studente del dipartimento di matematica e informatica dell'Università Catania, il mio percorso di studi è orientato verso lo sviluppo software e Internet security. Ho maturato competenze attraverso corsi e progetti di Web e Mobile Development.":
        "I am a student at the Department of Mathematics and Computer Science of the University of Catania; my studies focus on software development and Internet security. I have built my skills through courses and projects in Web and Mobile Development.",
      "Test e validazione di sistemi e qualità del software. Validazione e sicurezza dei sistemi.":
        "System testing and validation, and software quality. System validation and security.",
      "Dove sono attualmente attivo": "Where I'm currently active",
      "Sicurezza informatica": "Cybersecurity",
      "Test e validazione della sicurezza di alcuni sistemi": "Security testing and validation of selected systems",
      "Dashboard per il monitoraggio degli asteroidi": "Dashboard for monitoring asteroids",

      // Interfaccia
      "SCORRI": "SCROLL",
      "SCORRI DI LATO →": "SWIPE SIDEWAYS →",
      "ESPLORA": "EXPLORE",
      "Ingrandisci la foto": "Enlarge photo",
      "Chiudi la foto": "Close photo",
      "Torna all'elenco": "Back to the list",
      "Categorie": "Categories",
      "Apri ↗": "Open ↗",
      "guida": "guide",
      "Apri la guida": "Open guide",
      "Chiudi la guida": "Close guide",
      "Si aprono qui, dentro il pannello.": "They open right here, inside the panel.",
      "Guide interattive": "Interactive guides",
      "Community in cui sono attivo": "Communities I'm active in",
      "Telefono": "Phone",
      "Curriculum (PDF)": "CV (PDF)",
      "Scarica ↓": "Download ↓",
      "Scarica CV": "Download CV",
      "Scarica il CV (PDF) ↓": "Download CV (PDF) ↓",
      "Vai alla sezione successiva": "Go to the next section",
      "Guida": "Guide",
      "Cambia lingua": "Change language"
    },

    de: {
      // Profilo
      "Test e validazione di sistemi e qualità del software. Studente di Informatica (L-31) all'Università di Catania.":
        "Test und Validierung von Systemen sowie Softwarequalität. Informatikstudent (L-31) an der Universität Catania.",
      "Sono uno studente universitario L-31 con un percorso di studi orientato verso lo sviluppo software e la Internet security. Ho maturato competenze attraverso corsi e progetti di Web e Mobile Development.":
        "Ich studiere im Bachelorstudiengang L-31 mit Schwerpunkt Softwareentwicklung und Internetsicherheit. Meine Kenntnisse habe ich in Kursen und Projekten der Web- und Mobile-Entwicklung erworben.",
      "Tedesco B2": "Deutsch B2",
      "Inglese B1": "Englisch B1",

      // Categorie
      "Esperienze": "Erfahrung",
      "Formazione": "Ausbildung",
      "Competenze": "Kenntnisse",
      "Progetti": "Projekte",
      "Risorse": "Ressourcen",
      "Contatti": "Kontakt",
      "Dove ho lavorato": "Wo ich gearbeitet habe",
      "Cosa sto studiando": "Was ich studiere",
      "Strumenti che uso": "Werkzeuge, die ich nutze",
      "Cose che ho costruito": "Was ich gebaut habe",
      "Appunti e guide interattive": "Notizen und interaktive Leitfäden",
      "Parliamone": "Lass uns sprechen",

      // Esperienze
      "Ottobre 2026 — oggi": "Oktober 2026 — heute",
      "Programmatore e operatore specialista": "Programmierer und technischer Spezialist",
      "Percorso di apprendistato come programmatore e operatore specialista, con affiancamento a un Senior Engineer.":
        "Ausbildung als Programmierer und technischer Spezialist an der Seite eines Senior Engineers.",
      "Analisi e sviluppo software": "Softwareanalyse und -entwicklung",
      "Documentazione tecnica e manuali d'uso": "Technische Dokumentation und Benutzerhandbücher",
      "Modelli UML, prototipi e mockup": "UML-Modelle, Prototypen und Mockups",
      "Manutenzione del software": "Softwarewartung",
      "Algoritmi, controlli e simulazioni": "Algorithmen, Prüfungen und Simulationen",
      "Prima": "Davor",
      "Italia e estero": "Italien und Ausland",
      "Qualità, produzione e servizio": "Qualität, Produktion und Service",
      "Controllo qualità in Amazon, responsabile di produzione all'estero, ristorazione, panificazione, portalettere. Da qui vengono attenzione al dettaglio e sangue freddo sotto pressione.":
        "Qualitätskontrolle bei Amazon, Produktionsleiter im Ausland, Gastronomie, Bäckerei, Postzustellung. Daher kommen meine Liebe zum Detail und meine Ruhe unter Druck.",

      // Formazione
      "2024 — in corso": "2024 — laufend",
      "Scienze e Tecnologie Informatiche (L-31)": "Informatik und Informationstechnologie (L-31)",
      "Università degli Studi di Catania": "Universität Catania",
      "PHP, SQL e MySQL, JavaScript e DOM, Bootstrap e Tailwind.": "PHP, SQL und MySQL, JavaScript und DOM, Bootstrap und Tailwind.",

      // Competenze
      "Linguaggi": "Programmiersprachen",
      "Dati": "Daten",
      "Strumenti & Progettazione": "Werkzeuge & Design",
      "Trasversali": "Soft Skills",
      "In apprendimento": "Am Lernen",
      "Lavoro sotto pressione": "Arbeiten unter Druck",
      "Problem solving": "Problemlösung",
      "Attenzione al dettaglio": "Liebe zum Detail",
      "Sistemi embedded": "Eingebettete Systeme",
      "Design pattern": "Entwurfsmuster",

      // Progetti
      "Laboratorio per studenti del Dipartimento di Matematica e Informatica.": "Labor für Studierende des Fachbereichs Mathematik und Informatik.",
      "Automazione dei processi per le imprese edili.": "Prozessautomatisierung für Bauunternehmen.",

      // Risorse
      "Algoritmi e Strutture Dati": "Algorithmen und Datenstrukturen",
      "Design Pattern GoF": "GoF-Entwurfsmuster",
      "Reti di calcolatori e internet": "Rechnernetze und Internet",
      "Uso di algoritmi per varie soluzioni": "Algorithmen für verschiedene Problemlösungen",
      "I 23 pattern della Gang of Four.": "Die 23 Muster der Gang of Four.",
      "I 7 livelli di rete": "Die 7 Netzwerkschichten",
      "Utilizzo di python nel testing di un sistema": "Python beim Testen eines Systems",

      // Testi aggiornati su GitHub
      "Sono uno studente del dipartimento di matematica e informatica dell'Università Catania, il mio percorso di studi è orientato verso lo sviluppo software e Internet security. Ho maturato competenze attraverso corsi e progetti di Web e Mobile Development.":
        "Ich studiere am Fachbereich Mathematik und Informatik der Universität Catania; mein Studium ist auf Softwareentwicklung und Internetsicherheit ausgerichtet. Meine Kenntnisse habe ich in Kursen und Projekten der Web- und Mobile-Entwicklung erworben.",
      "Test e validazione di sistemi e qualità del software. Validazione e sicurezza dei sistemi.":
        "Test und Validierung von Systemen sowie Softwarequalität. Validierung und Sicherheit von Systemen.",
      "Dove sono attualmente attivo": "Wo ich derzeit aktiv bin",
      "Sicurezza informatica": "IT-Sicherheit",
      "Test e validazione della sicurezza di alcuni sistemi": "Sicherheitstests und -validierung ausgewählter Systeme",
      "Dashboard per il monitoraggio degli asteroidi": "Dashboard zur Überwachung von Asteroiden",

      // Interfaccia
      "SCORRI": "SCROLLEN",
      "SCORRI DI LATO →": "ZUR SEITE WISCHEN →",
      "ESPLORA": "ENTDECKEN",
      "Ingrandisci la foto": "Foto vergrößern",
      "Chiudi la foto": "Foto schließen",
      "Torna all'elenco": "Zurück zur Liste",
      "Categorie": "Kategorien",
      "Apri ↗": "Öffnen ↗",
      "guida": "Leitfaden",
      "Apri la guida": "Leitfaden öffnen",
      "Chiudi la guida": "Leitfaden schließen",
      "Si aprono qui, dentro il pannello.": "Sie öffnen sich direkt hier im Panel.",
      "Guide interattive": "Interaktive Leitfäden",
      "Community in cui sono attivo": "Communitys, in denen ich aktiv bin",
      "Telefono": "Telefon",
      "Curriculum (PDF)": "Lebenslauf (PDF)",
      "Scarica ↓": "Herunterladen ↓",
      "Scarica CV": "Lebenslauf herunterladen",
      "Scarica il CV (PDF) ↓": "Lebenslauf herunterladen (PDF) ↓",
      "Vai alla sezione successiva": "Zum nächsten Abschnitt",
      "Guida": "Leitfaden",
      "Cambia lingua": "Sprache ändern"
    }
  };

  // Frasi con una parte variabile (es. il nome)
  const MODELLI = {
    en: [[/^Foto di (.+)$/, "Photo of $1"], [/^Anteprima di (.+)$/, "Preview of $1"]],
    de: [[/^Foto di (.+)$/, "Foto von $1"], [/^Anteprima di (.+)$/, "Vorschau von $1"]]
  };

  /* ---------------- MOTORE DI TRADUZIONE ---------------- */
  let lingua = "it";
  const originaleTesto = new WeakMap();          // nodo di testo → testo italiano
  const ATTRIBUTI = ["aria-label", "alt", "title", "placeholder"];

  // Indice in MAIUSCOLO per i testi resi in maiuscolo (es. "RISORSE")
  const maiuscole = {};
  for (const l of Object.keys(DIZIONARIO)) {
    maiuscole[l] = {};
    for (const [k, v] of Object.entries(DIZIONARIO[l])) maiuscole[l][k.toUpperCase()] = v.toUpperCase();
  }

  // Confronto tollerante: ignora maiuscole/minuscole, spazi doppi e punto finale.
  // Così "i 7 livelli di rete" trova anche "I 7 livelli di rete".
  const norm = (t) => t.normalize("NFC").replace(/\s+/g, " ").trim().replace(/[.!;:]+$/, "").toLowerCase();
  const indiceNorm = {};
  for (const l of Object.keys(DIZIONARIO)) {
    indiceNorm[l] = {};
    for (const [k, v] of Object.entries(DIZIONARIO[l])) indiceNorm[l][norm(k)] = v;
  }

  function traduci(testo) {
    if (lingua === "it") return testo;
    const dz = DIZIONARIO[lingua];
    if (dz[testo] !== undefined) return dz[testo];
    if (maiuscole[lingua][testo] !== undefined && testo === testo.toUpperCase()) return maiuscole[lingua][testo];
    const n = norm(testo);
    if (n && indiceNorm[lingua][n] !== undefined) {
      const t = indiceNorm[lingua][n];
      return testo === testo.toUpperCase() && /[A-ZÀ-Ý]/.test(testo) ? t.toUpperCase() : t;
    }
    for (const [re, sost] of MODELLI[lingua]) if (re.test(testo)) return testo.replace(re, sost);
    // testi composti: "02 · FORMAZIONE", "RISORSE / GUIDA", "HTML · guida"
    for (const sep of [" · ", " / "]) {
      if (testo.includes(sep)) {
        const parti = testo.split(sep);
        const tradotte = parti.map(traduci);
        if (tradotte.some((t, i) => t !== parti[i])) return tradotte.join(sep);
      }
    }
    return testo;
  }

  function traduciNodoTesto(n) {
    if (!originaleTesto.has(n)) originaleTesto.set(n, n.nodeValue);
    const orig = originaleTesto.get(n);
    const m = orig.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const tradotto = m[2] ? traduci(m[2]) : "";
    const nuovo = m[2] ? m[1] + tradotto + m[3] : orig;
    if (n.nodeValue !== nuovo) n.nodeValue = nuovo;
    if (lingua !== "it" && m[2] && tradotto === m[2]) segnaMancante(m[2]);
  }

  /* Testi rimasti in italiano: nella console del browser (F12) scrivi
     testiNonTradotti()  per vedere quali righe aggiungere al DIZIONARIO.
     Compaiono anche nomi propri e tecnologie (React, GitHub...): quelli ignorali. */
  const mancanti = new Set();
  function segnaMancante(t) {
    if (/[a-zà-ú]{3,}/i.test(t) && /\s/.test(t.trim())) mancanti.add(t);
  }
  window.testiNonTradotti = () => {
    const lista = [...mancanti];
    console.log(lista.length ? lista.map((t) => `"${t}": "",`).join("\n") : "Tutto tradotto");
    return lista;
  };

  function traduciElemento(el) {
    for (const a of ATTRIBUTI) {
      if (!el.hasAttribute(a)) continue;
      const chiave = "data-i18n-" + a;
      if (!el.hasAttribute(chiave)) el.setAttribute(chiave, el.getAttribute(a));
      const v = el.getAttribute(chiave);
      const nuovo = v ? traduci(v) : v;
      if (el.getAttribute(a) !== nuovo) el.setAttribute(a, nuovo);
    }
  }

  function traduciAlbero(radice) {
    if (radice.nodeType === Node.TEXT_NODE) {
      const p = radice.parentElement;
      if (p && !p.closest("script, style, .lang-switch")) traduciNodoTesto(radice);
      return;
    }
    if (radice.nodeType !== Node.ELEMENT_NODE || radice.closest("script, style, .lang-switch")) return;
    traduciElemento(radice);
    const w = document.createTreeWalker(radice, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => {
        const el = n.nodeType === Node.ELEMENT_NODE ? n : n.parentElement;
        return el && el.closest("script, style, .lang-switch") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    let n;
    while ((n = w.nextNode())) {
      if (n.nodeType === Node.TEXT_NODE) traduciNodoTesto(n);
      else traduciElemento(n);
    }
  }

  // Traduce anche ciò che app.js e mobile.js disegnano dopo
  const osservatore = new MutationObserver((mutazioni) => {
    osservatore.disconnect();
    for (const m of mutazioni) {
      if (m.type === "childList") m.addedNodes.forEach(traduciAlbero);
      else if (m.type === "attributes" && ATTRIBUTI.includes(m.attributeName)) {
        // un attributo cambiato dal codice del sito diventa il nuovo originale
        m.target.removeAttribute("data-i18n-" + m.attributeName);
        traduciElemento(m.target);
      }
    }
    osserva();
  });
  function osserva() {
    osservatore.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ATTRIBUTI });
  }

  /* ---------------- BANDIERE (SVG) ---------------- */
  const BANDIERE = {
    it: '<svg viewBox="0 0 3 3" aria-hidden="true"><rect width="1" height="3" fill="#009246"/><rect x="1" width="1" height="3" fill="#F4F5F0"/><rect x="2" width="1" height="3" fill="#CE2B37"/></svg>',
    de: '<svg viewBox="0 0 3 3" aria-hidden="true"><rect width="3" height="1" fill="#000"/><rect y="1" width="3" height="1" fill="#DD0000"/><rect y="2" width="3" height="1" fill="#FFCE00"/></svg>',
    en: '<svg viewBox="15 0 30 30" aria-hidden="true"><path d="M0 0h60v30H0z" fill="#012169"/><path d="M0 0l60 30M60 0L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30M60 0L0 30" stroke="#C8102E" stroke-width="2"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/></svg>'
  };

  /* ---------------- SELETTORE ---------------- */
  const box = document.createElement("div");
  box.className = "lang-switch";
  box.innerHTML = `
    <button class="lang-current" type="button" aria-haspopup="true" aria-expanded="false"></button>
    <div class="lang-menu" role="menu" hidden></div>`;
  document.body.appendChild(box);
  const btn = box.querySelector(".lang-current");
  const menu = box.querySelector(".lang-menu");

  function disegnaSelettore() {
    btn.innerHTML = `<span class="flag">${BANDIERE[lingua]}</span>`;
    btn.setAttribute("aria-label", `${traduci("Cambia lingua")}: ${LINGUE[lingua].nome}`);
    menu.innerHTML = Object.keys(LINGUE).filter((l) => l !== lingua).map((l) => `
      <button class="lang-option" type="button" role="menuitem" data-lang="${l}" lang="${LINGUE[l].html}" aria-label="${LINGUE[l].nome}" title="${LINGUE[l].nome}">
        <span class="flag">${BANDIERE[l]}</span>
      </button>`).join("");
  }

  function apri(si) {
    menu.hidden = !si;
    btn.setAttribute("aria-expanded", String(si));
    if (si) menu.querySelector("button")?.focus();
  }

  btn.addEventListener("click", () => apri(menu.hidden));
  menu.addEventListener("click", (e) => {
    const o = e.target.closest("[data-lang]");
    if (!o) return;
    impostaLingua(o.dataset.lang);
    apri(false);
    btn.focus();
  });
  document.addEventListener("click", (e) => { if (!box.contains(e.target)) apri(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { apri(false); btn.focus(); } });

  function impostaLingua(l) {
    if (!LINGUE[l]) l = "it";
    lingua = l;
    document.documentElement.lang = LINGUE[l].html;
    try { localStorage.setItem("lingua", l); } catch (e) { /* navigazione privata: niente memoria */ }
    osservatore.disconnect();
    traduciAlbero(document.body);
    osserva();
    disegnaSelettore();
  }

  /* ---------------- AVVIO ---------------- */
  let salvata = null;
  try { salvata = localStorage.getItem("lingua"); } catch (e) { /* ignora */ }
  // ?lang=en nell'indirizzo ha la precedenza (utile per mandare il link già in inglese)
  const daUrl = new URLSearchParams(location.search).get("lang");
  impostaLingua(daUrl || salvata || "it");
})();
