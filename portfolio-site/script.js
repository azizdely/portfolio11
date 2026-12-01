const h = React.createElement, { useState, useEffect } = React;
const IMG = { photo: "img/photo.jpg", login: "img/login.jpg", kpi: "img/dashboard.jpg", form: "img/ajout-produit.jpg" };
const EMAIL = "azizdely1@gmail.com";
// Quand tu auras ton attestation de stage : mets ici le nom du fichier ou le lien (ex. "attestation-tac-tic.pdf")
const ATTESTATION_URL = "";

const PAGES = [["index", "Accueil", "index.html"], ["projets", "Projets", "projets.html"], ["competences", "Compétences", "competences.html"], ["contact", "Contact", "contact.html"]];
const advanced = ["React", "Angular", "JavaScript", "HTML/CSS", "PHP", "Java"];
const inter = ["TypeScript", "Python", "C", "Laravel", "PostgreSQL (pgAdmin)", "Unity", "Illustrator", "Photoshop"];
const parcours = [
  ["2024 – 2027", "Licence en Développement et Multimédia", "ISET Sidi Bouzid, 3e année"],
  ["Janvier 2026", "Stage professionnel, TAC-TIC (Tunis)", "Interface React, authentification et rôles d’une application de gestion de stock."],
  ["Janvier 2025", "Stage d’initiation, Tunisie Telecom (Sidi Bouzid)", "Support technique : assistance aux utilisateurs et dépannage."],
  ["2023", "Baccalauréat, section Économie et Gestion", ""]
];
const mine = [
  "L’interface React : tableau de bord, recherche de produits, ajout de produits, ajustement des quantités avec les boutons + et −.",
  "Les indicateurs : nombre de produits, articles en stock bas, valeur totale du stock.",
  "L’authentification et la gestion des rôles (administrateur et utilisateur)."
];
const others = [
  { t: "Mini-CMS, application web Laravel", c: ["Laravel", "PHP", "Git"], d: "Mini système de gestion de contenu réalisé avec Laravel dans le cadre de ma formation à l’ISET Sidi Bouzid. Projet suivi avec Git pour travailler proprement : dépôt, commits et historique." },
  { t: "CampusConnect, application mobile Android", c: ["Java", "Android Studio", "XML"], d: "Application Android (Java) avec un écran d’accueil et quatre écrans : Événements, Services, Tâches et Paramètres. Navigation entre écrans avec des Intents explicites, activités déclarées dans le manifeste. Atelier de programmation mobile, ISET Sidi Bouzid." }
];

function Section(p) { return h("section", null, h("div", { className: "wrap" }, h("h2", null, p.title), p.children)); }
function Chips(p) { return h("div", { className: "chips" }, p.items.map(x => h("span", { key: x, className: "chip" + (p.n ? " n" : "") }, x))); }
function Shot(p) { return h("figure", null, h("img", { src: p.src, alt: p.cap, loading: "lazy" }), h("figcaption", null, p.cap)); }

function Home() {
  return h(React.Fragment, null,
    h("div", { className: "wrap hero" },
      h("img", { src: IMG.photo, alt: "Portrait de Mohamed Aziz Ouled Ahmed Ben Ali" }),
      h("div", { style: { flex: "1 1 320px" } },
        h("p", { className: "eyebrow" }, "Développeur Front-End junior"),
        h("h1", null, "Mohamed Aziz Ouled Ahmed Ben Ali"),
        h("p", { className: "sub" }, "Licence en Développement et Multimédia, ISET Sidi Bouzid"),
        h("a", { className: "btn", href: "projets.html" }, "Voir mes projets"),
        h("a", { className: "btn alt", href: "contact.html" }, "Me contacter"))),
    h(Section, { title: "À propos" },
      h("p", null, "Je suis étudiant en troisième année de Licence en Développement et Multimédia et je cherche un premier poste de développeur Front-End. Je travaille avec React, Angular, JavaScript et HTML/CSS, et j’ai déjà livré une application utilisée en entreprise pendant mon stage chez TAC-TIC."),
      h("p", null, "Mon baccalauréat en Économie et Gestion m’aide à comprendre les besoins métier derrière une interface, comme le suivi d’un stock.")));
}

function Projects() {
  return h(React.Fragment, null,
    h(Section, { title: "Easy Stock, application de gestion de stock" },
      h("div", { className: "card" },
        h("p", { style: { marginTop: 0 } }, "Projet réalisé pendant mon stage chez TAC-TIC à Tunis, du 5 au 30 janvier 2026, à la demande de l’entreprise."),
        h(Chips, { items: ["React", "PHP"] }),
        h("h3", null, "Ma part du projet"),
        h("ul", null, mine.map(x => h("li", { key: x }, x))),
        h("div", { className: "shots" },
          h(Shot, { src: IMG.login, cap: "Écran de connexion." }),
          h(Shot, { src: IMG.kpi, cap: "Indicateurs du tableau de bord." }),
          h(Shot, { src: IMG.form, cap: "Formulaire d’ajout de produit." })),
        h("h3", null, "Ce que je travaille ensuite"),
        h("p", null, "L’application ne s’adapte pas encore aux téléphones. Je prévois de la rendre responsive, d’ajouter des tests et d’améliorer l’accessibilité."))),
    h(Section, { title: "Autres projets" },
      h("div", { className: "grid2" }, others.map(o => h("div", { key: o.t, className: "card" }, h("h3", null, o.t), h(Chips, { items: o.c }), h("p", null, o.d))))));
}

function Skills() {
  return h(React.Fragment, null,
    h(Section, { title: "Compétences" },
      h("div", { className: "skills" },
        h("div", null, h("h3", { style: { marginTop: 0 } }, "Avancé"), h(Chips, { items: advanced })),
        h("div", null, h("h3", { style: { marginTop: 0 } }, "Intermédiaire"), h(Chips, { items: inter, n: true })))),
    h(Section, { title: "Parcours" },
      h("ul", { className: "tl" }, parcours.map(p => h("li", { key: p[0] }, h("small", null, p[0]), h("b", null, p[1]), p[2] && h("span", null, p[2]))))));
}

function Contact() {
  return h(React.Fragment, null,
    h(Section, { title: "Contact" },
      h("p", null, "Pour un poste, un entretien ou une question sur un projet :"),
      h("a", { className: "btn", href: "mailto:" + EMAIL }, EMAIL)),
    h(Section, { title: "Attestation de stage" },
      h("div", { className: "card att" },
        h("p", { style: { margin: 0, flex: "1 1 240px" } }, ATTESTATION_URL ? "Attestation de stage délivrée par TAC-TIC." : "L’attestation de stage TAC-TIC sera ajoutée prochainement."),
        ATTESTATION_URL && h("a", { className: "btn", href: ATTESTATION_URL, target: "_blank", rel: "noopener" }, "Voir l’attestation"))));
}

const VIEWS = { index: Home, projets: Projects, competences: Skills, contact: Contact };

function App() {
  const page = document.body.dataset.page || "index";
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem("theme") || ""; } catch (e) { return ""; } });
  useEffect(() => {
    if (theme) document.documentElement.setAttribute("data-theme", theme); else document.documentElement.removeAttribute("data-theme");
    try { theme ? localStorage.setItem("theme", theme) : localStorage.removeItem("theme"); } catch (e) {}
  }, [theme]);
  const dark = theme ? theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  const View = VIEWS[page] || Home;

  return h(React.Fragment, null,
    h("header", null, h("div", { className: "wrap" }, h("nav", null,
      h("a", { href: "index.html", className: "logo" }, "M. Aziz"),
      h("div", { className: "links" }, PAGES.map(p => h("a", { key: p[0], href: p[2], className: p[0] === page ? "active" : "", "aria-current": p[0] === page ? "page" : undefined }, p[1]))),
      h("button", { onClick: () => setTheme(dark ? "light" : "dark"), "aria-label": "Changer de thème" }, dark ? "Clair" : "Sombre")))),
    h("main", null, h(View)),
    h("footer", null, h("div", { className: "wrap" }, "© 2026 Mohamed Aziz Ouled Ahmed Ben Ali")));
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));
