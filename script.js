/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */

const SEDI = [
  { city: "Bergamo",  address: "Via Andrea Gritti 25, 24125 Bergamo",                    tel: "035/217904",  cell: "345 558 9747" },
  { city: "Brescia",  address: "Via Camillo Brozzoni 9, 25125 Brescia",                  tel: "030/223993",  cell: "349 063 4446" },
  { city: "Cremona",  address: "Via dell'Innovazione Digitale 3, 26100 Cremona",         tel: "0372/432868", cell: "349 305 4643" },
  { city: "Lodi",     address: "Viale IV Novembre 14, 26900 Lodi",                       tel: "0371/430642", cell: "344 015 8858" },
  { city: "Mantova",  address: "Viale Piave 26/b, 46100 Mantova",                        tel: "0376/288025", cell: "345 026 3412" },
  { city: "Milano",   address: "Via dell'Unione ang. Via Arcimboldi, 20123 Milano",      tel: "02/62694050", cell: "342 040 0845" },
  { city: "Pavia",    address: "Via Rezia 11, 27100 Pavia",                              tel: "0382/538884", cell: "349 307 3445" },
  { city: "Sondrio",  address: "Via Stelvio 7, 23100 Sondrio",                           tel: "0342/211708", cell: "349 339 0887" },
  { city: "Varese",   address: "Via Santa Croce 7, 21100 Varese",                        tel: "0332/263983", cell: "342 794 5229" },
];

const courses = [
  {
    id: "safety-work",
    title: "Sicurezza sul lavoro — Base e aggiornamento",
    category: "Sicurezza",
    audience: "aziende",
    city: "Milano",
    mode: "In presenza",
    duration: "16 ore",
    start: "12 Maggio 2026",
    description:
      "Percorso obbligatorio per lavoratori e aggiornamento quinquennale in materia di salute e sicurezza nei luoghi di lavoro, conforme al D.Lgs. 81/08.",
    topics: [
      "Normativa vigente D.Lgs. 81/08 e aggiornamenti",
      "Valutazione e gestione dei rischi aziendali",
      "Dispositivi di Protezione Individuale (DPI)",
      "Procedure di primo soccorso ed emergenza",
      "Obblighi del datore di lavoro e dei lavoratori",
    ],
  },
  {
    id: "apprenticeship",
    title: "Formazione apprendistato professionalizzante",
    category: "Apprendistato",
    audience: "aziende",
    city: "Bergamo",
    mode: "Presenza/Online",
    duration: "40 ore",
    start: "20 Maggio 2026",
    description:
      "Formazione trasversale e professionalizzante per apprendisti, in linea con la normativa regionale e i piani formativi aziendali individuali.",
    topics: [
      "Diritti e doveri dell'apprendista",
      "Competenze trasversali e relazionali",
      "Comunicazione efficace in azienda",
      "Organizzazione del lavoro e gestione del tempo",
      "Normativa contrattuale sull'apprendistato",
    ],
  },
  {
    id: "hr-selection",
    title: "Ricerca e selezione del personale",
    category: "Risorse Umane",
    audience: "aziende",
    city: "Pavia",
    mode: "Online",
    duration: "18 ore",
    start: "15 Giugno 2026",
    description:
      "Dalla pubblicazione degli annunci al colloquio di selezione: strumenti pratici, valutazione delle candidature e gestione dell'onboarding.",
    topics: [
      "Tecniche di redazione degli annunci di lavoro",
      "Screening CV e valutazione competenze",
      "Colloquio di selezione strutturato",
      "Assessment e test attitudinali",
      "Onboarding e inserimento in azienda",
    ],
  },
  {
    id: "formazione-finanziata",
    title: "Formazione finanziata tramite Fondi Interprofessionali",
    category: "Finanza Agevolata",
    audience: "aziende",
    city: "Brescia",
    mode: "In presenza",
    duration: "20 ore",
    start: "5 Giugno 2026",
    description:
      "Come accedere ai fondi interprofessionali per finanziare la formazione aziendale. Piani formativi, procedure e rendicontazione.",
    topics: [
      "Il sistema dei Fondi Interprofessionali in Italia",
      "Come costruire un Piano Formativo Individuale",
      "Procedure di adesione e iter di finanziamento",
      "Rendicontazione e adempimenti documentali",
      "Case study e best practice aziendali",
    ],
  },
  {
    id: "gdpr-privacy",
    title: "GDPR e Privacy in azienda — Adempimenti pratici",
    category: "Compliance",
    audience: "aziende",
    city: "Milano",
    mode: "Online",
    duration: "12 ore",
    start: "19 Maggio 2026",
    description:
      "Percorso pratico sugli obblighi del Reg. UE 2016/679: registro trattamenti, informative, data breach, DPO e misure di sicurezza organizzative.",
    topics: [
      "Principi fondamentali del GDPR",
      "Registro dei trattamenti e basi giuridiche",
      "Gestione del data breach e notifica al Garante",
      "Diritti degli interessati e risposte ai reclami",
      "Misure tecniche e organizzative di sicurezza",
    ],
  },
  {
    id: "anticorruzione-231",
    title: "Anticorruzione e Modello 231/2001",
    category: "Compliance",
    audience: "aziende",
    city: "Bergamo",
    mode: "In presenza",
    duration: "16 ore",
    start: "26 Maggio 2026",
    description:
      "Percorso dedicato all'adozione e aggiornamento del Modello Organizzativo 231: analisi dei reati presupposto, Organismo di Vigilanza e codice etico.",
    topics: [
      "Il D.Lgs. 231/2001: struttura e finalità",
      "I reati presupposto più rilevanti",
      "Costruzione e aggiornamento del Modello Organizzativo",
      "Ruolo e funzionamento dell'Organismo di Vigilanza",
      "Codice etico e procedure interne",
    ],
  },
  {
    id: "leadership-team",
    title: "Leadership e gestione del team",
    category: "Management",
    audience: "aziende",
    city: "Varese",
    mode: "In presenza",
    duration: "24 ore",
    start: "2 Giugno 2026",
    description:
      "Sviluppare capacità di guida, motivazione e coordinamento del personale. Strumenti pratici per manager, responsabili di reparto e team leader.",
    topics: [
      "Stili di leadership e situational leadership",
      "Motivazione e ingaggio del team",
      "Feedback costruttivo e gestione dei conflitti",
      "Delega efficace e gestione per obiettivi",
      "Riunioni efficaci e comunicazione interna",
    ],
  },
  {
    id: "project-management",
    title: "Project Management — Metodi e strumenti",
    category: "Management",
    audience: "aziende",
    city: "Milano",
    mode: "Presenza/Online",
    duration: "28 ore",
    start: "9 Giugno 2026",
    description:
      "Gestire progetti complessi con metodi strutturati: dal project charter alla chiusura. Approccio tradizionale e Agile a confronto.",
    topics: [
      "Ciclo di vita del progetto e project charter",
      "WBS, Gantt e gestione delle risorse",
      "Risk management e gestione delle criticità",
      "Metodologie Agile e Scrum",
      "Monitoraggio avanzamento e reporting",
    ],
  },
  {
    id: "primo-soccorso",
    title: "Primo soccorso aziendale — Addetti al PS",
    category: "Sicurezza",
    audience: "aziende",
    city: "Cremona",
    mode: "In presenza",
    duration: "12 ore",
    start: "28 Maggio 2026",
    description:
      "Corso obbligatorio per gli addetti al primo soccorso aziendale (Gruppo A, B e C), ai sensi del D.M. 388/2003. Include esercitazioni pratiche con manichini.",
    topics: [
      "Normativa sul primo soccorso in azienda",
      "Riconoscimento delle emergenze sanitarie",
      "Rianimazione cardio-polmonare (BLS-D)",
      "Gestione di traumi, ferite e ustioni",
      "Utilizzo del defibrillatore (AED)",
    ],
  },
  {
    id: "antincendio",
    title: "Antincendio — Addetti alla prevenzione incendi",
    category: "Sicurezza",
    audience: "aziende",
    city: "Brescia",
    mode: "In presenza",
    duration: "8 ore",
    start: "22 Maggio 2026",
    description:
      "Corso per addetti antincendio con rischio basso e medio, conforme al D.M. 02/09/2021. Teoria ed esercitazione pratica con estintori.",
    topics: [
      "Principi della combustione e classi di incendio",
      "Prevenzione incendi e valutazione del rischio",
      "Mezzi di estinzione e loro utilizzo",
      "Procedure di evacuazione e piano di emergenza",
      "Esercitazione pratica con estintori",
    ],
  },
  {
    id: "excel-business",
    title: "Excel avanzato per il business",
    category: "Digitale",
    audience: "aziende",
    city: "Pavia",
    mode: "Online",
    duration: "16 ore",
    start: "4 Giugno 2026",
    description:
      "Padroneggiare Excel per analisi dati, dashboard aziendali e reportistica: funzioni avanzate, Power Query, tabelle pivot e visualizzazioni dinamiche.",
    topics: [
      "Funzioni avanzate: CERCA.X, INDIRETTO, matrici dinamiche",
      "Tabelle pivot e grafici dinamici",
      "Power Query per l'importazione e trasformazione dati",
      "Dashboard e KPI aziendali con Excel",
      "Automazioni con macro e introduzione a VBA",
    ],
  },
  {
    id: "contrattualistica-lavoro",
    title: "Contrattualistica del lavoro per le aziende",
    category: "Risorse Umane",
    audience: "aziende",
    city: "Lodi",
    mode: "In presenza",
    duration: "14 ore",
    start: "11 Giugno 2026",
    description:
      "Orientarsi tra i contratti di lavoro: tipologie, obblighi amministrativi, gestione delle variazioni e aggiornamenti normativi 2026.",
    topics: [
      "Tipologie contrattuali: tempo determinato, indeterminato, part-time",
      "Contratto di apprendistato e stage",
      "Obblighi di comunicazione e gestione delle variazioni",
      "Retribuzione, benefit e welfare aziendale",
      "Aggiornamenti normativi e giurisprudenziali 2026",
    ],
  },
  {
    id: "comunicazione-efficace",
    title: "Comunicazione efficace e public speaking",
    category: "Soft Skills",
    audience: "aziende",
    city: "Mantova",
    mode: "In presenza",
    duration: "20 ore",
    start: "16 Giugno 2026",
    description:
      "Migliorare la comunicazione professionale interna ed esterna: presentazioni efficaci, gestione dell'ansia da prestazione e linguaggio del corpo.",
    topics: [
      "Principi della comunicazione verbale e non verbale",
      "Strutturare e presentare speech efficaci",
      "Gestione dell'ansia e sicurezza davanti al pubblico",
      "Tecniche di storytelling professionale",
      "Comunicazione assertiva in riunione e in trattativa",
    ],
  },
  {
    id: "stress-resilienza",
    title: "Gestione dello stress e benessere organizzativo",
    category: "Soft Skills",
    audience: "aziende",
    city: "Sondrio",
    mode: "Presenza/Online",
    duration: "16 ore",
    start: "23 Giugno 2026",
    description:
      "Riconoscere e gestire lo stress lavorativo: strumenti pratici per manager e collaboratori per migliorare il benessere individuale e il clima aziendale.",
    topics: [
      "Riconoscere i segnali di stress e burnout",
      "Tecniche di mindfulness e rilassamento applicato",
      "Time management e work-life balance",
      "Resilienza organizzativa e gestione del cambiamento",
      "Costruire un clima aziendale positivo",
    ],
  },
  {
    id: "digital-office",
    title: "Competenze digitali per l'ufficio",
    category: "Digitale",
    audience: "persone",
    city: "Brescia",
    mode: "Online",
    duration: "24 ore",
    start: "27 Maggio 2026",
    description:
      "Uso professionale degli strumenti digitali: collaborazione online, fogli di calcolo avanzati, gestione documentale e sicurezza informatica di base.",
    topics: [
      "Suite Office/Google Workspace avanzata",
      "Collaborazione remota e strumenti di videoconferenza",
      "Gestione documentale digitale e cloud",
      "Sicurezza informatica e protezione dei dati",
      "Automazioni e produttività personale",
    ],
  },
  {
    id: "customer-care",
    title: "Customer care e gestione del cliente",
    category: "Soft Skills",
    audience: "persone",
    city: "Varese",
    mode: "In presenza",
    duration: "20 ore",
    start: "3 Giugno 2026",
    description:
      "Tecniche pratiche di relazione con il cliente: ascolto attivo, gestione dei reclami, comunicazione assertiva ed empatia professionale.",
    topics: [
      "Comunicazione efficace e ascolto attivo",
      "Gestione di clienti difficili e situazioni di conflitto",
      "Tecniche di negoziazione e problem solving",
      "Customer satisfaction e fidelizzazione",
      "Strumenti CRM di base",
    ],
  },
  {
    id: "ecm-health",
    title: "Percorso ECM — Area socio-sanitaria",
    category: "ECM",
    audience: "persone",
    city: "Lodi",
    mode: "In presenza",
    duration: "32 ore",
    start: "8 Giugno 2026",
    description:
      "Corso specialistico con rilascio di crediti ECM per operatori del settore sanitario e socio-assistenziale, accreditato da Regione Lombardia.",
    topics: [
      "Aggiornamento normativo area sanitaria",
      "Gestione del paziente e relazione terapeutica",
      "Tecniche di comunicazione in ambito clinico",
      "Prevenzione del burnout professionale",
      "Documentazione sanitaria e privacy",
    ],
  },
  {
    id: "lavoro-attivo",
    title: "Ricerca attiva del lavoro — GOL e Dote Unica",
    category: "Orientamento",
    audience: "persone",
    city: "Milano",
    mode: "In presenza",
    duration: "12 ore",
    start: "18 Maggio 2026",
    description:
      "Supporto alla ricerca attiva dell'occupazione nell'ambito dei programmi GOL e Dote Unica Lavoro, cofinanziati da Regione Lombardia e UE.",
    topics: [
      "Come costruire un CV efficace e aggiornato",
      "LinkedIn e social network per il lavoro",
      "Gestione del colloquio di selezione",
      "Autocandidatura e canali di ricerca",
      "Bilancio di competenze e orientamento",
    ],
  },
];

/* ─────────────────────────────────────────────
   JOB LISTINGS DATA
───────────────────────────────────────────── */

const jobs = [
  {
    id: "commerciale-hr-mi",
    title: "Commerciale HR",
    city: "Milano",
    province: "MI",
    office: "Milano Servizi Lavoro",
    type: "Tempo indeterminato",
    sector: "Risorse Umane",
    posted: "10 Aprile 2026",
    description:
      "Ricerchiamo una figura commerciale per lo sviluppo del portafoglio clienti nell'area HR. La risorsa si occuperà di acquisizione nuovi clienti, gestione relazioni e proposta di servizi di selezione e formazione.",
  },
  {
    id: "addetto-formazione-va",
    title: "Addetto/a alla gestione della formazione",
    city: "Varese",
    province: "VA",
    office: "Varese",
    type: "Tempo determinato",
    sector: "Formazione",
    posted: "8 Aprile 2026",
    description:
      "La risorsa supporterà la pianificazione, organizzazione e rendicontazione delle attività formative nella sede di Varese, interfacciandosi con enti finanziatori e docenti.",
  },
  {
    id: "politiche-attive-cr",
    title: "Addetto/a Politiche Attive — Servizi per il lavoro",
    city: "Cremona",
    province: "CR",
    office: "Cremona",
    type: "Tempo determinato",
    sector: "Servizi al Lavoro",
    posted: "7 Aprile 2026",
    description:
      "Nell'ambito dei programmi GOL e Dote Unica Lavoro, la figura supporterà l'accoglienza, l'orientamento e il bilancio di competenze per i beneficiari della sede di Cremona.",
  },
  {
    id: "addetto-formazione-cr",
    title: "Addetto/a alla gestione della formazione",
    city: "Cremona",
    province: "CR",
    office: "Cremona",
    type: "Tempo indeterminato",
    sector: "Formazione",
    posted: "5 Aprile 2026",
    description:
      "Ricerchiamo un/a addetto/a alla gestione operativa dei corsi finanziati per la sede di Cremona: pianificazione aule, gestione docenti, reporting ad enti finanziatori.",
  },
  {
    id: "progettazione-stage-lo",
    title: "Supporto alla Progettazione Formazione — Stage",
    city: "Lodi",
    province: "LO",
    office: "Sede Centrale",
    type: "Stage",
    sector: "Formazione",
    posted: "3 Aprile 2026",
    description:
      "Stage nell'area progettazione formativa: supporto alla stesura di progetti formativi, ricerca fondi interprofessionali e europei, redazione di report e documenti di rendicontazione.",
  },
  {
    id: "servizi-lavoro-bg",
    title: "Addetta/o ai servizi per il lavoro — politiche attive",
    city: "Bergamo",
    province: "BG",
    office: "Bergamo",
    type: "Tempo determinato",
    sector: "Servizi al Lavoro",
    posted: "2 Aprile 2026",
    description:
      "Operatore/trice Job Center per la sede di Bergamo: accoglienza utenti, orientamento, stesura PSP e supporto alla ricerca attiva del lavoro nell'ambito di GOL.",
  },
  {
    id: "consulente-orientamento-bs",
    title: "Consulente per il lavoro e l'orientamento",
    city: "Brescia",
    province: "BS",
    office: "Brescia",
    type: "Tempo indeterminato",
    sector: "Servizi al Lavoro",
    posted: "1 Aprile 2026",
    description:
      "La figura affiancherà il team della sede di Brescia nell'erogazione di servizi di orientamento individuale e di gruppo, bilancio di competenze e accompagnamento al lavoro.",
  },
  {
    id: "operatore-jobcenter-pv",
    title: "Operatore/trice Job Center",
    city: "Pavia",
    province: "PV",
    office: "Pavia",
    type: "Part-time",
    sector: "Servizi al Lavoro",
    posted: "28 Marzo 2026",
    description:
      "Ricerchiamo un/a operatore/trice part-time per il Job Center di Pavia: front-office, gestione appuntamenti, supporto alle attività di orientamento e inserimento lavorativo.",
  },
  {
    id: "tutor-formativo-va",
    title: "Tutor formativo aziendale",
    city: "Varese",
    province: "VA",
    office: "Varese",
    type: "Tempo determinato",
    sector: "Formazione",
    posted: "25 Marzo 2026",
    description:
      "Il/la tutor seguirà i percorsi di formazione in azienda per i contratti di apprendistato, coordinandosi con le imprese clienti e verificando l'avanzamento dei piani formativi.",
  },
  {
    id: "amministrazione-mn",
    title: "Addetto/a segreteria e amministrazione",
    city: "Mantova",
    province: "MN",
    office: "Mantova",
    type: "Tempo indeterminato",
    sector: "Amministrazione",
    posted: "20 Marzo 2026",
    description:
      "Supporto amministrativo alla sede di Mantova: gestione documentazione corsi, pratiche amministrative, contatto con clienti e fornitori e supporto alla fatturazione.",
  },
];

/* ─────────────────────────────────────────────
   UTILITIES
───────────────────────────────────────────── */

function getUniqueValues(list, key) {
  return [...new Set(list.map((item) => item[key]))].sort((a, b) =>
    a.localeCompare(b, "it")
  );
}

function populateSelect(select, values) {
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.append(option);
  });
}

/**
 * Build pill-button category filter.
 * @param {string[]} categories  sorted list of category names
 * @param {HTMLElement} container  #categoryPills element
 * @param {(cat:string)=>void} onSelect  callback with selected value ("all" | category)
 * @param {"aziende"|"persone"|"all"} audience  controls active pill color
 */
function buildCategoryPills(categories, container, onSelect, audience) {
  container.innerHTML = "";

  function makeBtn(label, value) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pill-btn";
    btn.dataset.value = value;
    btn.setAttribute("aria-pressed", value === "all" ? "true" : "false");
    if (value === "all") btn.classList.add("active");
    if (audience) btn.dataset.audience = audience;
    btn.textContent = label;
    btn.addEventListener("click", () => {
      container.querySelectorAll(".pill-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      onSelect(value);
    });
    return btn;
  }

  container.append(makeBtn("Tutte le aree", "all"));
  categories.forEach((cat) => container.append(makeBtn(cat, cat)));
}

const AUDIENCE_ICON = {
  aziende: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`,
  persone: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>`,
};

const AUDIENCE_LABEL = { aziende: "Per aziende", persone: "Per persone" };

/* ─────────────────────────────────────────────
   COURSES PAGE
───────────────────────────────────────────── */

function createCourseCard(course) {
  const card = document.createElement("article");
  card.className = `course-card course-card--${course.audience}`;
  card.innerHTML = `
    <div class="card-accent"></div>
    <div class="card-body">
      <div class="card-tags">
        <span class="badge badge--${course.audience}">
          ${AUDIENCE_ICON[course.audience]}
          ${AUDIENCE_LABEL[course.audience]}
        </span>
        <span class="tag">${course.category}</span>
      </div>
      <h3 class="card-title">${course.title}</h3>
      <p class="card-desc">${course.description}</p>
      <ul class="card-meta" aria-label="Dettagli corso">
        <li>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
          ${course.city}
        </li>
        <li>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
          ${course.duration}
        </li>
        <li>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
          ${course.mode}
        </li>
        <li>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
          ${course.start}
        </li>
      </ul>
      <a class="btn-card" href="course.html?id=${encodeURIComponent(course.id)}">
        Scopri il corso
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
    </div>
  `;
  return card;
}

function renderGroup(grid, list) {
  grid.innerHTML = "";
  if (!list.length) {
    grid.innerHTML = `
      <div class="no-results">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/><path d="M8 11h6"/></svg>
        <p>Nessun corso trovato con i filtri selezionati.</p>
      </div>`;
    return;
  }
  const fragment = document.createDocumentFragment();
  list.forEach((course, i) => {
    const card = createCourseCard(course);
    card.style.animationDelay = `${i * 60}ms`;
    card.classList.add("card-enter");
    fragment.append(card);
  });
  grid.append(fragment);
}

function initCoursesPage() {
  const searchInput = document.querySelector("#searchInput");
  const citySelect = document.querySelector("#citySelect");
  const categoryPillsEl = document.querySelector("#categoryPills");
  const resultsCount = document.querySelector("#resultsCount");
  const countAziende = document.querySelector("#countAziende");
  const countPersone = document.querySelector("#countPersone");
  const gridAziende = document.querySelector("#coursesGridAziende");
  const gridPersone = document.querySelector("#coursesGridPersone");
  const groupAziende = document.querySelector("#groupAziende");
  const groupPersone = document.querySelector("#groupPersone");
  const tabBtns = document.querySelectorAll(".tab-btn");
  const resetBtn = document.querySelector("#resetFilters");

  if (!searchInput) return;

  populateSelect(citySelect, getUniqueValues(courses, "city"));

  let activeAudience = "all";
  let activeCategory = "all";

  buildCategoryPills(
    getUniqueValues(courses, "category"),
    categoryPillsEl,
    (cat) => { activeCategory = cat; refreshView(); },
    "all"
  );

  function filterCourses() {
    const term = searchInput.value.trim().toLowerCase();
    const city = citySelect.value;

    return courses.filter((course) => {
      const matchesSearch =
        !term ||
        course.title.toLowerCase().includes(term) ||
        course.description.toLowerCase().includes(term) ||
        course.category.toLowerCase().includes(term);
      const matchesCategory = activeCategory === "all" || course.category === activeCategory;
      const matchesCity = city === "all" || course.city === city;
      const matchesAudience = activeAudience === "all" || course.audience === activeAudience;
      return matchesSearch && matchesCategory && matchesCity && matchesAudience;
    });
  }

  function refreshView() {
    const filtered = filterCourses();
    const az = filtered.filter((c) => c.audience === "aziende");
    const pe = filtered.filter((c) => c.audience === "persone");

    resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? "corso trovato" : "corsi trovati"}`;
    countAziende.textContent = `${az.length} corso${az.length !== 1 ? "i" : ""}`;
    countPersone.textContent = `${pe.length} corso${pe.length !== 1 ? "i" : ""}`;

    groupAziende.hidden = activeAudience === "persone";
    groupPersone.hidden = activeAudience === "aziende";

    renderGroup(gridAziende, az);
    renderGroup(gridPersone, pe);
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      activeAudience = btn.dataset.audience;
      refreshView();
    });
  });

  resetBtn.addEventListener("click", () => {
    searchInput.value = "";
    citySelect.value = "all";
    activeAudience = "all";
    activeCategory = "all";
    tabBtns.forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
    document.querySelector(".tab-btn[data-audience='all']").classList.add("active");
    document.querySelector(".tab-btn[data-audience='all']").setAttribute("aria-selected", "true");
    categoryPillsEl.querySelectorAll(".pill-btn").forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
    const allPill = categoryPillsEl.querySelector("[data-value='all']");
    if (allPill) { allPill.classList.add("active"); allPill.setAttribute("aria-pressed", "true"); }
    refreshView();
  });

  [searchInput, citySelect].forEach((el) => {
    el.addEventListener("input", refreshView);
    el.addEventListener("change", refreshView);
  });

  refreshView();
}

/* ─────────────────────────────────────────────
   COURSE DETAIL PAGE
───────────────────────────────────────────── */

function initCourseDetailPage() {
  const detailHero = document.querySelector("#detailHero");
  const detailMain = document.querySelector("#detailMain");
  const bookingCard = document.querySelector("#bookingCard");

  if (!detailMain) return;

  const id = new URLSearchParams(window.location.search).get("id");
  const course = courses.find((c) => c.id === id);

  if (!course) {
    detailMain.innerHTML = `
      <div class="not-found">
        <p class="eyebrow">Corso non trovato</p>
        <h1>La scheda richiesta non è disponibile.</h1>
        <a class="btn btn-primary" href="courses.html">← Torna ai corsi</a>
      </div>`;
    if (bookingCard) bookingCard.hidden = true;
    return;
  }

  document.title = `${course.title} — CESVIP Lombardia`;

  /* Hero */
  detailHero.innerHTML = `
    <div class="detail-hero-bg detail-hero-bg--${course.audience}">
      <div class="container detail-hero-content">
        <a class="back-link" href="courses.html">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          Torna ai corsi
        </a>
        <div class="detail-hero-badges">
          <span class="badge badge--${course.audience}">
            ${AUDIENCE_ICON[course.audience]} ${AUDIENCE_LABEL[course.audience]}
          </span>
          <span class="badge badge--category">${course.category}</span>
        </div>
        <h1>${course.title}</h1>
        <div class="detail-hero-meta">
          <span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
            ${course.city}
          </span>
          <span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
            ${course.duration}
          </span>
          <span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
            ${course.mode}
          </span>
          <span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
            Inizio: ${course.start}
          </span>
        </div>
      </div>
    </div>`;

  /* Main content */
  const topicsHTML = course.topics
    .map(
      (t) => `<li>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
        ${t}
      </li>`
    )
    .join("");

  detailMain.innerHTML = `
    <section class="detail-section">
      <h2>Descrizione del corso</h2>
      <p>${course.description}</p>
    </section>
    <section class="detail-section">
      <h2>Cosa imparerai</h2>
      <ul class="topics-list">${topicsHTML}</ul>
    </section>
    <section class="detail-section detail-info-grid">
      <h2>Informazioni pratiche</h2>
      <dl class="info-dl">
        <div>
          <dt>
            <span class="info-dt-icon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg></span>
            Area tematica
          </dt>
          <dd>${course.category}</dd>
        </div>
        <div>
          <dt>
            <span class="info-dt-icon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span>
            Durata
          </dt>
          <dd>${course.duration}</dd>
        </div>
        <div>
          <dt>
            <span class="info-dt-icon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2.5" y="3.5" width="19" height="13" rx="2"/><path d="M8 20.5h8M12 16.5v4"/></svg></span>
            Modalità
          </dt>
          <dd>${course.mode}</dd>
        </div>
        <div>
          <dt>
            <span class="info-dt-icon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg></span>
            Sede principale
          </dt>
          <dd>${course.city}</dd>
        </div>
        <div>
          <dt>
            <span class="info-dt-icon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/></svg></span>
            Data inizio
          </dt>
          <dd>${course.start}</dd>
        </div>
        <div>
          <dt>
            <span class="info-dt-icon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/></svg></span>
            Destinatari
          </dt>
          <dd>${AUDIENCE_LABEL[course.audience]}</dd>
        </div>
      </dl>
    </section>`;

  /* Booking form: populate sede select */
  const fSede = document.querySelector("#fSede");
  const fAziendaGroup = document.querySelector("#fAziendaGroup");
  let defaultSede = "";
  if (fSede) {
    SEDI.forEach(({ city }) => {
      const opt = document.createElement("option");
      opt.value = city;
      opt.textContent = city;
      fSede.append(opt);
    });
    /* Pre-select the course city if available */
    const match = SEDI.find((s) => s.city === course.city);
    if (match) {
      fSede.value = match.city;
      defaultSede = match.city;
    }
  }

  /* Show azienda field for company courses */
  if (fAziendaGroup && course.audience === "aziende") {
    fAziendaGroup.style.display = "";
  }

  /* CV file label update */
  const fCVInput = document.querySelector("#fCV");
  const fCVLabel = document.querySelector("#fCVLabel");
  fCVInput?.addEventListener("change", () => {
    if (fCVLabel) fCVLabel.textContent = fCVInput.files[0]?.name || "Seleziona PDF o Word…";
  });

  /* Form validation + submit */
  const form = document.querySelector("#bookingForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    const btn = form.querySelector(".btn-submit");
    btn.disabled = true;
    btn.textContent = "Invio in corso…";

    const cvInputEl = document.querySelector("#fCV");
    const iscData = {
      nome:           document.querySelector("#fNome").value.trim(),
      cognome:        document.querySelector("#fCognome").value.trim(),
      email:          document.querySelector("#fEmail").value.trim(),
      tel:            (document.querySelector("#fTel")?.value || "").trim(),
      codiceFiscale:  (document.querySelector("#fCF")?.value || "").trim().toUpperCase(),
      citta:          (document.querySelector("#fCitta")?.value || "").trim(),
      cap:            (document.querySelector("#fCAP")?.value || "").trim(),
      via:            (document.querySelector("#fVia")?.value || "").trim(),
      azienda:        (document.querySelector("#fAzienda")?.value || "").trim(),
      sede:           document.querySelector("#fSede").value,
      note:           (document.querySelector("#fNote")?.value || "").trim(),
      cvFilename:     cvInputEl?.files[0]?.name || "",
    };
    saveIscrizione(course.id, iscData);

    setTimeout(() => {
      form.reset();
      if (fSede && defaultSede) fSede.value = defaultSede;
      if (fCVLabel) fCVLabel.textContent = "Seleziona PDF o Word…";
      btn.disabled = false;
      btn.textContent = "Prenota il tuo posto";
    }, 800);
  });

  function validateForm() {
    let valid = true;

    function setError(id, msg) {
      const el = document.querySelector(`#${id}`);
      if (el) { el.textContent = msg; el.closest(".form-group, .privacy-row")?.classList.toggle("has-error", !!msg); }
      if (msg) valid = false;
    }

    const nome = document.querySelector("#fNome").value.trim();
    const cognome = document.querySelector("#fCognome").value.trim();
    const email = document.querySelector("#fEmail").value.trim();
    const sede = document.querySelector("#fSede").value;
    const privacy = document.querySelector("#fPrivacy").checked;

    setError("errNome", nome ? "" : "Il nome è obbligatorio.");
    setError("errCognome", cognome ? "" : "Il cognome è obbligatorio.");
    setError("errEmail", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Inserisci un'email valida.");
    setError("errSede", sede ? "" : "Seleziona una sede.");
    setError("errPrivacy", privacy ? "" : "Accetta la privacy policy per continuare.");

    return valid;
  }
}

/* ─────────────────────────────────────────────
   DEDICATED AUDIENCE PAGES (courses-aziende / courses-persone)
───────────────────────────────────────────── */

function initDedicatedPage() {
  const audience = document.body.dataset.audience;
  if (!audience) return;

  const searchInput = document.querySelector("#searchInput");
  const citySelect = document.querySelector("#citySelect");
  const categoryPillsEl = document.querySelector("#categoryPills");
  const resultsCount = document.querySelector("#resultsCount");
  const resetBtn = document.querySelector("#resetFilters");

  const gridAziende = document.querySelector("#coursesGridAziende");
  const gridPersone = document.querySelector("#coursesGridPersone");
  const grid = gridAziende || gridPersone;

  if (!searchInput || !grid) return;

  const pool = courses.filter((c) => c.audience === audience);

  populateSelect(citySelect, getUniqueValues(pool, "city"));

  let activeCategory = "all";

  buildCategoryPills(
    getUniqueValues(pool, "category"),
    categoryPillsEl,
    (cat) => { activeCategory = cat; refresh(); },
    audience
  );

  function filter() {
    const term = searchInput.value.trim().toLowerCase();
    const city = citySelect.value;

    return pool.filter((course) => {
      const matchesSearch =
        !term ||
        course.title.toLowerCase().includes(term) ||
        course.description.toLowerCase().includes(term) ||
        course.category.toLowerCase().includes(term);
      const matchesCategory = activeCategory === "all" || course.category === activeCategory;
      const matchesCity = city === "all" || course.city === city;
      return matchesSearch && matchesCategory && matchesCity;
    });
  }

  function refresh() {
    const list = filter();
    resultsCount.textContent = `${list.length} ${list.length === 1 ? "corso trovato" : "corsi trovati"}`;
    renderGroup(grid, list);
  }

  refresh();

  resetBtn?.addEventListener("click", () => {
    searchInput.value = "";
    citySelect.value = "all";
    activeCategory = "all";
    categoryPillsEl.querySelectorAll(".pill-btn").forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
    const allPill = categoryPillsEl.querySelector("[data-value='all']");
    if (allPill) { allPill.classList.add("active"); allPill.setAttribute("aria-pressed", "true"); }
    refresh();
  });

  [searchInput, citySelect].forEach((el) => {
    el.addEventListener("input", refresh);
    el.addEventListener("change", refresh);
  });
}

/* ─────────────────────────────────────────────
   CANDIDATURE — localStorage
───────────────────────────────────────────── */

const STORAGE_KEY = "cesvip_candidature";

function getCandidature() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); }
  catch { return {}; }
}

function saveCandidatura(jobId, data) {
  const all = getCandidature();
  if (!all[jobId]) all[jobId] = [];
  all[jobId].unshift({ ...data, id: Date.now().toString(36), timestamp: new Date().toISOString() });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

function deleteCandidatura(jobId, candId) {
  const all = getCandidature();
  if (!all[jobId]) return;
  all[jobId] = all[jobId].filter((c) => c.id !== candId);
  if (!all[jobId].length) delete all[jobId];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

function clearAllCandidature() {
  localStorage.removeItem(STORAGE_KEY);
}

function seedDemoData() {
  const demo = {
    "commerciale-hr-mi": [
      { id: "d1", nome: "Marco", cognome: "Bianchi", email: "marco.bianchi@email.it", tel: "333 123 4567", sede: "Milano", cvFilename: "CV_Marco_Bianchi.pdf", lettera: "Sono molto interessato alla posizione di Commerciale HR. Ho maturato 3 anni di esperienza nel settore.", timestamp: "2026-04-10T10:30:00.000Z" },
      { id: "d2", nome: "Giulia", cognome: "Rossi", email: "giulia.rossi@gmail.com", tel: "347 987 6543", sede: "Bergamo", cvFilename: "CV_GRossi_2026.pdf", lettera: "Lavoro in ambito HR da 5 anni con focus sulla selezione. Cerco una nuova sfida commerciale.", timestamp: "2026-04-11T14:22:00.000Z" },
    ],
    "addetto-formazione-va": [
      { id: "d3", nome: "Laura", cognome: "Ferrari", email: "l.ferrari@outlook.it", tel: "348 555 4321", sede: "Varese", cvFilename: "CV_LFerrari.docx", lettera: "", timestamp: "2026-04-09T09:15:00.000Z" },
    ],
    "servizi-lavoro-bg": [
      { id: "d4", nome: "Andrea", cognome: "Colombo", email: "a.colombo@gmail.com", tel: "339 112 2334", sede: "Bergamo", cvFilename: "CV_Colombo_Andrea.pdf", lettera: "Lavoro da 4 anni come orientatore nei servizi per il lavoro. Conosco bene i programmi GOL e Dote Unica.", timestamp: "2026-04-12T16:45:00.000Z" },
      { id: "d5", nome: "Sara", cognome: "Moretti", email: "sara.moretti@libero.it", tel: "", sede: "Milano", cvFilename: "SaraMoretti_CV.pdf", lettera: "", timestamp: "2026-04-13T11:00:00.000Z" },
    ],
    "politiche-attive-cr": [
      { id: "d6", nome: "Luca", cognome: "Fontana", email: "luca.fontana@gmail.com", tel: "340 667 8899", sede: "Cremona", cvFilename: "FontanaLuca_cv.pdf", lettera: "Ho lavorato 2 anni come operatore Job Center a Cremona. Sono disponibile subito.", timestamp: "2026-04-14T08:30:00.000Z" },
    ],
    "amministrazione-mn": [
      { id: "d7", nome: "Chiara", cognome: "De Luca", email: "c.deluca@email.it", tel: "328 445 5566", sede: "Mantova", cvFilename: "DeLuca_Chiara_CV2026.pdf", lettera: "Sono segretaria con 6 anni di esperienza in ente di formazione. Conosco bene la gestione documentale corsi.", timestamp: "2026-04-08T15:10:00.000Z" },
    ],
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(demo));
}

/* ─────────────────────────────────────────────
   ISCRIZIONI CORSI — localStorage
───────────────────────────────────────────── */

const ISCRIZIONI_KEY = "cesvip_iscrizioni";
const EXTRA_COURSES_KEY = "cesvip_extra_corsi";

function getIscrizioni() {
  try { return JSON.parse(localStorage.getItem(ISCRIZIONI_KEY) || "{}"); }
  catch { return {}; }
}

function saveIscrizione(courseId, data) {
  const all = getIscrizioni();
  if (!all[courseId]) all[courseId] = [];
  all[courseId].unshift({ ...data, id: Date.now().toString(36), timestamp: new Date().toISOString() });
  localStorage.setItem(ISCRIZIONI_KEY, JSON.stringify(all));
}

function deleteIscrizione(courseId, iscId) {
  const all = getIscrizioni();
  if (!all[courseId]) return;
  all[courseId] = all[courseId].filter((i) => i.id !== iscId);
  if (!all[courseId].length) delete all[courseId];
  localStorage.setItem(ISCRIZIONI_KEY, JSON.stringify(all));
}

function getExtraCourses() {
  try { return JSON.parse(localStorage.getItem(EXTRA_COURSES_KEY) || "[]"); }
  catch { return []; }
}

function saveExtraCourse(course) {
  const all = getExtraCourses();
  const idx = all.findIndex((c) => c.id === course.id);
  if (idx >= 0) all[idx] = course;
  else all.push(course);
  localStorage.setItem(EXTRA_COURSES_KEY, JSON.stringify(all));
}

function deleteExtraCourse(id) {
  localStorage.setItem(EXTRA_COURSES_KEY, JSON.stringify(getExtraCourses().filter((c) => c.id !== id)));
}

function getAllCourses(audience) {
  const base = [...courses, ...getExtraCourses()];
  return audience ? base.filter((c) => c.audience === audience) : base;
}

/* Deterministic fake-person generator — all data is fictional */
function makeIscritto(seed, prefix, isAziende) {
  const NOMI_M  = ["Marco","Luca","Andrea","Matteo","Roberto","Giorgio","Davide","Paolo","Riccardo","Alessandro","Simone","Filippo","Nicola","Stefano","Massimo"];
  const NOMI_F  = ["Giulia","Laura","Elena","Sara","Valentina","Francesca","Martina","Chiara","Sofia","Paola","Beatrice","Alessia","Monica","Silvia","Federica"];
  const COGNOMI = ["Rossi","Ferrari","Colombo","Bianchi","Ricci","Marino","Greco","Bruno","Gallo","Conti","De Luca","Mancini","Costa","Giordano","Rizzo","Lombardi","Moretti","Barbieri","Fontana","Esposito","Ferretti","Marchetti","Grassi","Romano","Cattaneo","Villa","Sala","Colombi","Valli","Negri"];
  const CITTA   = ["Milano","Bergamo","Brescia","Varese","Como","Lecco","Mantova","Cremona","Pavia","Sondrio","Monza","Lodi","Busto Arsizio","Gallarate","Vigevano","Saronno","Cinisello Balsamo","Sesto San Giovanni"];
  const CAP_MAP = { "Milano":"20123","Bergamo":"24125","Brescia":"25121","Varese":"21100","Como":"22100","Lecco":"23900","Mantova":"46100","Cremona":"26100","Pavia":"27100","Sondrio":"23100","Monza":"20900","Lodi":"26900","Busto Arsizio":"21052","Gallarate":"21013","Vigevano":"27029","Saronno":"21047","Cinisello Balsamo":"20092","Sesto San Giovanni":"20099" };
  const SEDI_L  = ["Milano","Bergamo","Brescia","Varese","Mantova","Cremona","Pavia","Sondrio","Lodi"];
  const VIE     = ["Roma","Garibaldi","Manzoni","Dante","Cavour","Vittorio Emanuele","Verdi","Leopardi","Marconi","Carducci","Pascoli","Matteotti","Gramsci","Amendola","Pertini","Repubblica"];
  const AZIENDE = ["Rossi & Figli Srl","Tech Solutions Spa","Manifattura Bergamo Srl","Studio Tecnico Ferrari","Lombardi Group Srl","Innovazione Italia Spa","Costruzioni Bianchi Srl","Servizi Plus Srl","Consulting Network Italia","Digital Future Srl","Artigiani del Nord Srl","Meccanica Avanzata Spa","Nord Logistics Srl","Euro Services Group","Alfa Engineering Spa"];
  const TITOLI  = ["","Dott.","Ing.","Rag.","Geom.","Avv.",""];
  const NOTE_L  = [
    "Partecipante molto motivato. Ha frequentato corsi simili in precedenza e porta buona esperienza di base.",
    "Necessita di certificazione per obbligo normativo aziendale. Richiede attestato ufficiale al termine del corso.",
    "Prima esperienza formativa con CESVIP Lombardia. Ha chiesto informazioni su corsi di approfondimento avanzato.",
    "Profilo junior altamente motivato. Disponibile sia per sessioni in presenza che per formazione online.",
    "Candidato con esperienza pluriennale nel settore. Cerca aggiornamento normativo e consolidamento delle competenze.",
    "Ha partecipato all'edizione precedente dello stesso corso. Richiede il modulo avanzato.",
    "Consigliato da un collega già iscritto. Disponibile a partecipare anche ad altri corsi del catalogo CESVIP.",
    "Profilo senior con ruolo di responsabile. Richiede materiali extra e possibilità di accesso alla piattaforma e-learning.",
    "Azienda invia più dipendenti allo stesso corso; coordinamento con l'ufficio HR in corso.",
    "",
  ];

  const isFemale = seed % 3 === 0;
  const nome     = isFemale ? NOMI_F[seed % NOMI_F.length] : NOMI_M[seed % NOMI_M.length];
  const cognome  = COGNOMI[(seed * 7) % COGNOMI.length];
  const titolo   = TITOLI[(seed * 3) % TITOLI.length];
  const citta    = CITTA[seed % CITTA.length];
  const via      = VIE[(seed * 3) % VIE.length];
  const civico   = 1 + (seed * 11) % 120;
  const sede     = SEDI_L[seed % SEDI_L.length];
  const azienda  = isAziende ? AZIENDE[(seed * 5) % AZIENDE.length] : "";
  const cap      = CAP_MAP[citta] || "20100";
  const note     = NOTE_L[seed % NOTE_L.length];

  /* Fake but plausible-looking codice fiscale */
  const cons     = (s) => s.toUpperCase().replace(/[AEIOU\s']/g, "");
  const vowels   = (s) => s.toUpperCase().replace(/[^AEIOU]/g, "");
  const enc3     = (s) => (cons(s) + vowels(s) + "XXX").substring(0, 3);
  const MESI_CF  = "ABCDEHLMPRST";
  const anno     = 60 + (seed * 7) % 40;
  const mese     = MESI_CF[seed % 12];
  const giorno   = (isFemale ? 40 : 1) + (seed * 9) % 28;
  const comune   = "L" + (100 + seed * 13).toString().padStart(3, "0");
  const CTRL     = "BCDFGLMNPRSTVZ";
  const codiceFiscale = `${enc3(cognome)}${enc3(nome)}${anno}${mese}${giorno.toString().padStart(2,"0")}${comune}${CTRL[seed % CTRL.length]}`;

  const tel = seed % 4 === 0 ? "" : `3${30 + seed % 10}${seed.toString().padStart(2, "0")} ${100 + (seed * 37) % 900} ${1000 + (seed * 73) % 9000}`;
  const emailDomain = isAziende ? `${azienda.toLowerCase().replace(/[^a-z]/g, "").substring(0,8)}.it` : ["gmail.com","libero.it","outlook.it","email.it"][seed % 4];
  const email  = `${nome.toLowerCase()}.${cognome.toLowerCase().replace(/[^a-z]/g, "")}@${emailDomain}`;
  const cvFilename = seed % 5 === 0 ? "" : `CV_${titolo ? titolo.replace(".","") + "_" : ""}${nome}_${cognome.replace(/\s/g,"")}_2026.pdf`;

  const daysAgo = 2 + (seed * 3) % 28;
  const ts = new Date(Date.UTC(2026, 3, Math.max(1, 15 - daysAgo), 8 + (seed % 10), (seed * 7) % 60)).toISOString();

  return {
    id: `${prefix}_${seed}`,
    titolo,
    nome,
    cognome,
    email,
    tel,
    codiceFiscale,
    citta,
    cap,
    via: `Via ${via} ${civico}`,
    azienda,
    sede,
    note,
    cvFilename,
    timestamp: ts,
  };
}

function seedIscrizioniDemo() {
  const demo = {};
  let seed = 0;
  courses.forEach((c) => {
    const isAziende = c.audience === "aziende";
    /* 2–4 iscritti per corso, varied by position */
    const count = 2 + (seed % 3);
    demo[c.id] = [];
    for (let i = 0; i < count; i++) {
      demo[c.id].push(makeIscritto(seed++, c.id.substring(0, 4), isAziende));
    }
  });
  localStorage.setItem(ISCRIZIONI_KEY, JSON.stringify(demo));
}

function updateIscrizioneNote(courseId, iscId, note) {
  const all = getIscrizioni();
  const found = (all[courseId] || []).find((i) => i.id === iscId);
  if (found) { found.note = note; localStorage.setItem(ISCRIZIONI_KEY, JSON.stringify(all)); }
}

function updateCandidaturaNote(jobId, candId, note) {
  const all = getCandidature();
  const found = (all[jobId] || []).find((c) => c.id === candId);
  if (found) { found.note = note; localStorage.setItem(STORAGE_KEY, JSON.stringify(all)); }
}

/* ─────────────────────────────────────────────
   JOB REQUIREMENTS by sector
───────────────────────────────────────────── */

const SECTOR_REQUIREMENTS = {
  "Risorse Umane": [
    "Laurea in Psicologia, Economia o discipline umanistiche",
    "Esperienza di 2-3 anni in ambito commerciale o HR",
    "Ottima conoscenza degli strumenti CRM e di selezione",
    "Capacità di gestione autonoma del portafoglio clienti",
    "Patente B e disponibilità a trasferte sul territorio",
  ],
  "Formazione": [
    "Diploma o Laurea in discipline umanistiche o economiche",
    "Esperienza in gestione e organizzazione di corsi o eventi formativi",
    "Conoscenza dei Fondi Interprofessionali e della normativa formazione",
    "Precisione, organizzazione e capacità di gestione multi-task",
    "Buona padronanza del pacchetto Office e strumenti gestionali",
  ],
  "Servizi al Lavoro": [
    "Laurea in Psicologia, Scienze dell'Educazione o discipline affini",
    "Esperienza in orientamento professionale o servizi al lavoro",
    "Conoscenza dei programmi GOL, Dote Unica Lavoro e strumenti DID/PSP",
    "Empatia, ascolto attivo e forte orientamento alla persona",
    "Capacità di lavorare in team e gestire un caseload di utenti",
  ],
  "Amministrazione": [
    "Diploma di ragioneria o Laurea triennale in Economia",
    "Esperienza in segreteria o amministrazione di almeno 1 anno",
    "Ottima conoscenza del pacchetto Office (Excel avanzato)",
    "Precisione, affidabilità e riservatezza assoluta",
    "Buone capacità organizzative e di gestione delle priorità",
  ],
};

const SECTOR_OFFER = {
  "Risorse Umane": [
    "Contratto e RAL commisurati all'esperienza",
    "Piano di formazione e aggiornamento professionale continuo",
    "Ambiente dinamico con reali prospettive di crescita",
  ],
  "Formazione": [
    "Inserimento in un team professionale e motivato",
    "Possibilità di crescita interna e responsabilità crescenti",
    "Formazione certificata e aggiornamento costante",
  ],
  "Servizi al Lavoro": [
    "Contratto in linea con le competenze e la seniority",
    "Formazione certificata in orientamento e servizi al lavoro",
    "Una mission che ha un impatto reale: aiutare le persone a lavorare",
  ],
  "Amministrazione": [
    "Ambiente di lavoro stabile, organizzato e accogliente",
    "Orario flessibile compatibile con le esigenze personali",
    "Percorso di inserimento graduale con affiancamento dedicato",
  ],
};

const DEFAULT_REQUIREMENTS = [
  "Diploma o Laurea coerente con il ruolo",
  "Esperienza pregressa nel settore di riferimento",
  "Ottime capacità organizzative e relazionali",
  "Orientamento al risultato e spirito di squadra",
  "Conoscenza base degli strumenti informatici",
];

const DEFAULT_OFFER = [
  "Contratto e retribuzione commisurati all'esperienza",
  "Formazione e aggiornamento professionale",
  "Ambiente di lavoro collaborativo e professionale",
];

/* ─────────────────────────────────────────────
   TROVA LAVORO PAGE
───────────────────────────────────────────── */

function initJobsPage() {
  const jobsList = document.querySelector("#jobsList");
  if (!jobsList) return;

  const searchInput = document.querySelector("#jobSearch");
  const sedeSelect = document.querySelector("#jobSede");
  const typeSelect = document.querySelector("#jobType");
  const jobsCount = document.querySelector("#jobsCount");
  const resetBtn = document.querySelector("#resetJobFilters");

  const TYPE_COLORS = {
    "Tempo indeterminato": "job-type--indeterminato",
    "Tempo determinato":   "job-type--determinato",
    "Stage":               "job-type--stage",
    "Part-time":           "job-type--parttime",
  };

  /* Populate sede select */
  const offices = [...new Set(jobs.map((j) => j.office))].sort((a, b) => a.localeCompare(b, "it"));
  offices.forEach((o) => {
    const opt = document.createElement("option");
    opt.value = o;
    opt.textContent = o;
    sedeSelect.append(opt);
  });

  function filterJobs() {
    const term = searchInput.value.trim().toLowerCase();
    const sede = sedeSelect.value;
    const type = typeSelect.value;

    return jobs.filter((job) => {
      const matchSearch =
        !term ||
        job.title.toLowerCase().includes(term) ||
        job.sector.toLowerCase().includes(term) ||
        job.city.toLowerCase().includes(term) ||
        job.description.toLowerCase().includes(term);
      const matchSede = sede === "all" || job.office === sede;
      const matchType = type === "all" || job.type === type;
      return matchSearch && matchSede && matchType;
    });
  }

  function renderJobs(list) {
    jobsList.innerHTML = "";
    jobsCount.textContent = `${list.length} ${list.length === 1 ? "offerta trovata" : "offerte trovate"}`;

    if (!list.length) {
      jobsList.innerHTML = `
        <li class="jobs-empty">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/><path d="M8 11h6"/></svg>
          <p>Nessuna offerta trovata con i filtri selezionati.<br/>Prova a modificare la ricerca o <a href="#autocandidatura" class="link-inline">invia la tua autocandidatura</a>.</p>
        </li>`;
      return;
    }

    list.forEach((job, i) => {
      const li = document.createElement("li");
      li.className = "job-card";
      li.style.animationDelay = `${i * 50}ms`;
      li.classList.add("card-enter");
      li.innerHTML = `
        <div class="job-card-main">
          <div class="job-card-top">
            <span class="job-type-badge ${TYPE_COLORS[job.type] || ""}">${job.type}</span>
            <span class="job-office">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
              ${job.office}
            </span>
          </div>
          <h3 class="job-title">${job.title}</h3>
          <p class="job-desc">${job.description}</p>
          <div class="job-card-footer">
            <span class="job-location">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
              ${job.city} (${job.province})
            </span>
            <span class="job-sector">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/></svg>
              ${job.sector}
            </span>
            <span class="job-posted">Pubblicato: ${job.posted}</span>
          </div>
        </div>
        <div class="job-card-action">
          <a href="job.html?id=${encodeURIComponent(job.id)}" class="btn-job-apply">
            Vedi offerta e candidati
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
      `;
      jobsList.append(li);
    });
  }

  function refresh() {
    renderJobs(filterJobs());
  }

  refresh();

  [searchInput, sedeSelect, typeSelect].forEach((el) => {
    el.addEventListener("input", refresh);
    el.addEventListener("change", refresh);
  });

  resetBtn?.addEventListener("click", () => {
    searchInput.value = "";
    sedeSelect.value = "all";
    typeSelect.value = "all";
    refresh();
  });
}

/* ─────────────────────────────────────────────
   JOB DETAIL PAGE  (job.html?id=...)
───────────────────────────────────────────── */

function initJobDetailPage() {
  const hero = document.getElementById("jobDetailHero");
  const main = document.getElementById("jobDetailMain");
  if (!hero || !main) return;

  const id = new URLSearchParams(window.location.search).get("id");
  const job = jobs.find((j) => j.id === id);

  if (!job) {
    main.innerHTML = `<div class="detail-not-found"><h2>Offerta non trovata</h2><p>L'offerta potrebbe essere scaduta o rimossa.</p><a href="trova-lavoro.html" class="btn btn-primary">Torna alle offerte</a></div>`;
    return;
  }

  document.title = `${job.title} — CESVIP Lombardia`;

  const TYPE_CLASS = { "Tempo indeterminato": "badge-green", "Tempo determinato": "badge-blue", "Apprendistato": "badge-yellow", "Stage": "badge-purple", "Part-time": "badge-orange" };

  hero.innerHTML = `
    <div class="detail-hero-bg" style="background: linear-gradient(135deg,var(--teal) 0%,var(--blue-dark) 100%)">
      <div class="hero-decoration">
        <div class="hero-circle hero-circle--1"></div>
        <div class="hero-circle hero-circle--2"></div>
      </div>
      <div class="container">
        <a href="trova-lavoro.html" class="back-link">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          Torna alle offerte
        </a>
        <div class="detail-hero-badges">
          <span class="course-badge ${TYPE_CLASS[job.type] || "badge-blue"}">${job.type}</span>
          <span class="course-badge badge-outline">${job.sector}</span>
        </div>
        <h1 class="detail-hero-title">${job.title}</h1>
        <div class="detail-hero-meta">
          <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>${job.city} (${job.province})</span>
          <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>Sede: ${job.office}</span>
          <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>Pubblicato: ${job.posted}</span>
        </div>
      </div>
    </div>
  `;

  const requirements = SECTOR_REQUIREMENTS[job.sector] || DEFAULT_REQUIREMENTS;
  const offer = SECTOR_OFFER[job.sector] || DEFAULT_OFFER;

  main.innerHTML = `
    <section class="detail-section">
      <h2 class="detail-section-title">La posizione</h2>
      <p class="detail-desc">${job.description}</p>
      <p class="detail-desc">Questa figura professionale opererà presso la sede di <strong>${job.office}</strong> (${job.city}), inserita nel team dedicato ai ${job.sector.toLowerCase()}. Il candidato/a selezionato/a avrà l'opportunità di crescere all'interno di un ente accreditato e radicato sul territorio lombardo dal 1996.</p>
    </section>

    <section class="detail-section">
      <h2 class="detail-section-title">Requisiti richiesti</h2>
      <ul class="detail-topics">
        ${requirements.map((r) => `<li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" stroke-width="2.5" aria-hidden="true"><path d="m9 12 2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg><span>${r}</span></li>`).join("")}
      </ul>
    </section>

    <section class="detail-section">
      <h2 class="detail-section-title">Cosa offriamo</h2>
      <ul class="detail-topics">
        ${offer.map((o) => `<li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" stroke-width="2.5" aria-hidden="true"><path d="m9 12 2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg><span>${o}</span></li>`).join("")}
      </ul>
    </section>

    <dl class="info-dl">
      <div class="info-dl-item">
        <dt>
          <span class="info-dt-icon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M8 7h8M8 12h8M8 17h5"/><rect x="3" y="4" width="18" height="16" rx="2"/></svg></span>
          Tipo contratto
        </dt>
        <dd>${job.type}</dd>
      </div>
      <div class="info-dl-item">
        <dt>
          <span class="info-dt-icon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 10h18M5 6h14M7 14h10M9 18h6"/></svg></span>
          Settore
        </dt>
        <dd>${job.sector}</dd>
      </div>
      <div class="info-dl-item">
        <dt>
          <span class="info-dt-icon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg></span>
          Sede
        </dt>
        <dd>${job.office}, ${job.city}</dd>
      </div>
      <div class="info-dl-item">
        <dt>
          <span class="info-dt-icon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/></svg></span>
          Data pubblicazione
        </dt>
        <dd>${job.posted}</dd>
      </div>
    </dl>
  `;

  // Populate sede select
  const sedeSelect = document.getElementById("aSede");
  if (sedeSelect) {
    SEDI.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.city;
      opt.textContent = `${s.city} — ${s.address}`;
      sedeSelect.appendChild(opt);
    });
  }

  // File input label
  const cvInput = document.getElementById("aCV");
  const cvLabel = document.getElementById("cvLabel");
  cvInput?.addEventListener("change", () => {
    cvLabel.textContent = cvInput.files[0]?.name || "Seleziona PDF o Word…";
  });

  // Form submit
  const form = document.getElementById("applicationForm");
  const submitBtn = document.getElementById("applySubmitBtn");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const fields = [
      { id: "aNome", errId: "errANome", msg: "Inserisci il nome." },
      { id: "aCognome", errId: "errACognome", msg: "Inserisci il cognome." },
      { id: "aEmail", errId: "errAEmail", msg: "Inserisci un'email valida." },
      { id: "aSede", errId: "errASede", msg: "Scegli una sede." },
    ];

    fields.forEach(({ id, errId, msg }) => {
      const el = document.getElementById(id);
      const err = document.getElementById(errId);
      const ok = el.value.trim() !== "" && (id !== "aEmail" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value));
      err.textContent = ok ? "" : msg;
      el.classList.toggle("input-error", !ok);
      if (!ok) valid = false;
    });

    const privacy = document.getElementById("aPrivacy");
    const errPrivacy = document.getElementById("errAPrivacy");
    if (!privacy.checked) {
      errPrivacy.textContent = "Devi accettare la privacy policy per procedere.";
      valid = false;
    } else {
      errPrivacy.textContent = "";
    }

    if (!valid) return;

    const data = {
      nome: document.getElementById("aNome").value.trim(),
      cognome: document.getElementById("aCognome").value.trim(),
      email: document.getElementById("aEmail").value.trim(),
      tel: document.getElementById("aTel").value.trim(),
      sede: document.getElementById("aSede").value,
      cvFilename: cvInput?.files[0]?.name || "",
      lettera: document.getElementById("aLettera").value.trim(),
      jobTitle: job.title,
    };

    saveCandidatura(job.id, data);

    form.reset();
    if (cvLabel) cvLabel.textContent = "Seleziona PDF o Word…";
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Invia candidatura";
    }
  });
}

/* ─────────────────────────────────────────────
   ADMIN PAGE  (admin.html)
───────────────────────────────────────────── */

function initAdminPage() {
  const statsEl = document.getElementById("adminStats");
  if (!statsEl) return;

  // timestamp
  const ts = document.getElementById("adminTimestamp");
  if (ts) {
    const now = new Date();
    ts.textContent = now.toLocaleDateString("it-IT", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  }

  // seed / clear buttons
  document.getElementById("btnSeedData")?.addEventListener("click", () => {
    if (confirm("Caricare i dati di esempio? I dati esistenti verranno sovrascritti.")) {
      seedDemoData();
      renderAdmin();
    }
  });
  document.getElementById("btnClearAll")?.addEventListener("click", () => {
    if (confirm("Eliminare TUTTE le candidature? L'operazione è irreversibile.")) {
      clearAllCandidature();
      renderAdmin();
    }
  });

  // populate job filter select
  const jobFilter = document.getElementById("adminJobFilter");
  jobs.forEach((j) => {
    const opt = document.createElement("option");
    opt.value = j.id;
    opt.textContent = j.title;
    jobFilter?.appendChild(opt);
  });

  // search + filter
  document.getElementById("adminSearch")?.addEventListener("input", renderAdmin);
  jobFilter?.addEventListener("change", renderAdmin);

  renderAdmin();

  function renderAdmin() {
    const allCandidature = getCandidature();
    const query = (document.getElementById("adminSearch")?.value || "").toLowerCase();
    const jobSel = document.getElementById("adminJobFilter")?.value || "all";

    // stats
    let totalCands = 0;
    let jobsWithCands = 0;
    jobs.forEach((j) => {
      const list = allCandidature[j.id] || [];
      totalCands += list.length;
      if (list.length > 0) jobsWithCands++;
    });

    statsEl.innerHTML = `
      <div class="admin-stat-card">
        <span class="admin-stat-value">${jobs.length}</span>
        <span class="admin-stat-label">Offerte attive</span>
      </div>
      <div class="admin-stat-card">
        <span class="admin-stat-value">${totalCands}</span>
        <span class="admin-stat-label">Candidature totali</span>
      </div>
      <div class="admin-stat-card">
        <span class="admin-stat-value">${jobsWithCands}</span>
        <span class="admin-stat-label">Offerte con candidature</span>
      </div>
      <div class="admin-stat-card">
        <span class="admin-stat-value">${jobs.length - jobsWithCands}</span>
        <span class="admin-stat-label">Offerte senza candidature</span>
      </div>
    `;

    // jobs list
    const content = document.getElementById("adminContent");
    content.innerHTML = "";

    const displayJobs = jobSel === "all" ? jobs : jobs.filter((j) => j.id === jobSel);

    displayJobs.forEach((job) => {
      let list = allCandidature[job.id] || [];

      if (query) {
        list = list.filter((c) =>
          [c.nome, c.cognome, c.email, c.sede, c.lettera].join(" ").toLowerCase().includes(query)
        );
      }

      if (jobSel !== "all" && list.length === 0 && !query) {
        /* always show the selected job even if empty */
      } else if (jobSel === "all" && list.length === 0 && query) {
        return; // hide jobs with no matching candidates when searching
      }

      const card = document.createElement("div");
      card.className = "admin-job-card";

      const TYPE_CLASS = { "Tempo indeterminato": "badge-green", "Tempo determinato": "badge-blue", "Apprendistato": "badge-yellow", "Stage": "badge-purple", "Part-time": "badge-orange" };

      card.innerHTML = `
        <div class="admin-job-header" data-job="${job.id}">
          <div class="admin-job-header-left">
            <span class="admin-job-badge ${TYPE_CLASS[job.type] || "badge-blue"}">${job.type}</span>
            <div>
              <div class="admin-job-title">${job.title}</div>
              <div class="admin-job-meta">${job.city} · ${job.office}</div>
            </div>
          </div>
          <div class="admin-job-header-right">
            <span class="admin-cand-count ${list.length > 0 ? "admin-cand-count--has" : ""}">${list.length} candidat${list.length === 1 ? "a" : "e"}</span>
            <svg class="admin-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </div>
        <div class="admin-job-body ${list.length > 0 ? "admin-job-body--open" : ""}" id="body-${job.id}">
          ${list.length === 0
            ? `<div class="admin-empty-state"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/></svg><p>Nessuna candidatura ricevuta per questa offerta.</p><a href="job.html?id=${encodeURIComponent(job.id)}" class="admin-link-ext" target="_blank">Visualizza offerta pubblica →</a></div>`
            : `<div class="admin-table-wrap"><table class="admin-table">
                <thead><tr>
                  <th>Candidato</th>
                  <th>Email</th>
                  <th>Telefono</th>
                  <th>Sede preferita</th>
                  <th>CV</th>
                  <th>Lettera</th>
                  <th>Data</th>
                  <th></th>
                </tr></thead>
                <tbody>
                  ${list.map((c) => {
                    const date = new Date(c.timestamp).toLocaleDateString("it-IT", { day: "2-digit", month: "short", year: "numeric" });
                    return `<tr>
                      <td class="admin-td-name"><strong>${c.nome} ${c.cognome}</strong></td>
                      <td><a href="mailto:${c.email}" class="admin-link">${c.email}</a></td>
                      <td>${c.tel || "<span class='admin-muted'>—</span>"}</td>
                      <td>${c.sede}</td>
                      <td>${c.cvFilename ? `<span class="admin-cv-badge">${c.cvFilename}</span>` : "<span class='admin-muted'>—</span>"}</td>
                      <td class="admin-td-lettera">${c.lettera ? `<span class="admin-lettera-preview" title="${c.lettera.replace(/"/g, "&quot;")}">${c.lettera.substring(0, 60)}${c.lettera.length > 60 ? "…" : ""}</span>` : "<span class='admin-muted'>—</span>"}</td>
                      <td class="admin-td-date">${date}</td>
                      <td><button class="admin-btn-del" data-job="${job.id}" data-cand="${c.id}" title="Elimina candidatura">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
                      </button></td>
                    </tr>`;
                  }).join("")}
                </tbody>
              </table></div>`
          }
        </div>
      `;

      content.appendChild(card);
    });

    if (content.children.length === 0) {
      content.innerHTML = `<div class="admin-empty-state admin-empty-state--full"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg><h3>Nessun risultato</h3><p>Nessuna candidatura corrisponde ai filtri selezionati.</p></div>`;
    }

    // accordion toggle
    content.querySelectorAll(".admin-job-header").forEach((hdr) => {
      hdr.addEventListener("click", () => {
        const body = document.getElementById(`body-${hdr.dataset.job}`);
        const chevron = hdr.querySelector(".admin-chevron");
        body.classList.toggle("admin-job-body--open");
        chevron.classList.toggle("admin-chevron--up");
      });
    });

    // delete buttons
    content.querySelectorAll(".admin-btn-del").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (confirm("Eliminare questa candidatura?")) {
          deleteCandidatura(btn.dataset.job, btn.dataset.cand);
          renderAdmin();
        }
      });
    });
  }
}

function initMouseCarousels() {
  const carousels = document.querySelectorAll("[data-mouse-carousel]");
  if (!carousels.length) return;

  carousels.forEach((track) => {
    const shell = track.closest(".mouse-carousel-shell");
    if (shell) {
      const prevBtn = shell.querySelector("[data-carousel-prev]");
      const nextBtn = shell.querySelector("[data-carousel-next]");
      const step = () => Math.max(280, Math.round(track.clientWidth * 0.78));
      const updateArrows = () => {
        if (!prevBtn) return;
        const atStart = track.scrollLeft <= 4;
        prevBtn.classList.toggle("is-hidden", atStart);
      };

      if (prevBtn) {
        prevBtn.classList.add("is-hidden");
        prevBtn.addEventListener("click", () => {
          track.scrollBy({ left: -step(), behavior: "smooth" });
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          track.scrollBy({ left: step(), behavior: "smooth" });
        });
      }

      track.addEventListener("scroll", updateArrows, { passive: true });
      window.addEventListener("resize", updateArrows);
      updateArrows();
    }
  });
}

/* ─────────────────────────────────────────────
   BOOT
───────────────────────────────────────────── */

if (document.body.dataset.audience) {
  initDedicatedPage();
} else {
  initCoursesPage();
}
initCourseDetailPage();
initJobDetailPage();
initJobsPage();
initAdminPage();
initMouseCarousels();
