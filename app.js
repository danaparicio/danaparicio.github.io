/* Lógica de la web. No hace falta tocar este archivo: el contenido está en contenido.js */
(function () {
  /* También se ejecuta sin navegador (generar-paginas.js) para crear las páginas estáticas */
  const W = typeof window !== "undefined" ? window : globalThis;
  const NAVEGADOR = typeof document !== "undefined";
  const C = W.CONTENIDO;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (t = "") => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- Idiomas ---------- */
  const IDIOMAS = ["en", "es", "ca", "fr"];
  const UI = {
    en: { fullscreen: "full screen", play: "Play", close: "Close", piePropuesta: "Curatorial proposal", selected: "Selected", pieFoto: "Photo:", pieImagen: "Image:", pieStill: "Project still", pieCartel: "Official poster", piePortada: "Album cover", pieGuia: "Festival guide", pieRodaje: "On set", pieVista: "Exhibition view", pieCartela: "Title card", pieCampana: "Campaign image", pieEvento: "Event photo",
          work: "Archive", practice: "Practice", index: "Index", journal: "Journal", about: "About", contact: "Contact",
          all: "All", clients: "Collaborations", role: "Role", results: "Note", next: "Next",
          back: "Archive", year: "Year", project: "Project", client: "With", discipline: "Field",
          practiceIntro: "A practice between production, music and curatorship — read through anthropology: images, sounds and tables as ways of gathering.",
          atlas: "Atlas", atlasNote: "Places I return to — Catalonia, the Balearics and the Pyrenees.",
          profile: "Profile (PDF)", cv: "CV (PDF)", experience: "Experience", education: "Education", languages: "Languages",
          journalIntro: "Notes on images, music and food — kept in their original language.", readOn: "Instagram",
          reel: "Reel", private: "Private link — please do not share.", indexIntro: "Every project, in one list.", downloadCv: "Download CV", modoTexto: "text", modoImagen: "image", cvTitle: "Creative Producer | Music Supervisor", avisoMedicion: "This site measures visits anonymously and in aggregate, without cookies.",
          aboutDesc: "Selected work by Dan Aparicio: music supervision, creative production, film & TV, artist representation and curatorship. Based in Barcelona." },
    fr: { fullscreen: "plein écran", play: "Lire", close: "Fermer", piePropuesta: "Proposition curatoriale", selected: "Sélection", pieFoto: "Photo\u00A0:", pieImagen: "Image\u00A0:", pieStill: "Still du projet", pieCartel: "Affiche officielle", piePortada: "Pochette de l'album", pieGuia: "Guide du festival", pieRodaje: "Sur le tournage", pieVista: "Vue de l'exposition", pieCartela: "Carton titre", pieCampana: "Image de campagne", pieEvento: "Photo de l'événement",
          work: "Archives", practice: "Pratique", index: "Index", journal: "Journal", about: "À propos", contact: "Contact",
          all: "Tout", clients: "Collaborations", role: "Rôle", results: "Note", next: "Suivant",
          back: "Archives", year: "Année", project: "Projet", client: "Avec", discipline: "Champ",
          practiceIntro: "Une pratique entre production, musique et curation — lue à travers l'anthropologie : images, sons et tables comme manières de se réunir.",
          atlas: "Atlas", atlasNote: "Des lieux où je reviens — Catalogne, Baléares et Pyrénées.",
          profile: "Profil (PDF)", cv: "CV (PDF)", experience: "Expérience", education: "Formation", languages: "Langues",
          journalIntro: "Notes sur les images, la musique et la table — dans leur langue d'origine.", readOn: "Instagram",
          reel: "Reel", private: "Lien privé — merci de ne pas le partager.", indexIntro: "Tous les projets, en une liste.", downloadCv: "Télécharger le CV", modoTexto: "texte", modoImagen: "image", cvTitle: "Producteur Créatif | Superviseur Musical", avisoMedicion: "Ce site mesure les visites de façon anonyme et agrégée, sans cookies.",
          aboutDesc: "Travaux de Dan Aparicio : supervision musicale, production créative, cinéma et séries, représentation d'artistes et curation. Depuis Barcelone." },
    es: { fullscreen: "pantalla completa", play: "Reproducir", close: "Cerrar", piePropuesta: "Propuesta curatorial", selected: "Selección", pieFoto: "Foto:", pieImagen: "Imagen:", pieStill: "Still del proyecto", pieCartel: "Cartel oficial", piePortada: "Portada del álbum", pieGuia: "Guía del festival", pieRodaje: "En el rodaje", pieVista: "Vista de la exposición", pieCartela: "Cartela", pieCampana: "Imagen de campaña", pieEvento: "Foto del evento",
          work: "Archivo", practice: "Práctica", index: "Índice", journal: "Journal", about: "Sobre mí", contact: "Contacto",
          all: "Todo", clients: "Colaboraciones", role: "Rol", results: "Nota", next: "Siguiente",
          back: "Archivo", year: "Año", project: "Proyecto", client: "Con", discipline: "Campo",
          practiceIntro: "Una práctica entre la producción, la música y el comisariado — leída desde la antropología: imágenes, sonidos y mesas como formas de reunirse.",
          atlas: "Atlas", atlasNote: "Lugares a los que vuelvo — Cataluña, Baleares y Pirineos.",
          profile: "Perfil (PDF)", cv: "CV (PDF)", experience: "Experiencia", education: "Formación", languages: "Idiomas",
          journalIntro: "Notas sobre imagen, música y mesa — en su idioma original.", readOn: "Instagram",
          reel: "Reel", private: "Enlace privado — por favor, no lo compartas.", indexIntro: "Todos los proyectos, en una lista.", downloadCv: "Descargar CV", modoTexto: "texto", modoImagen: "imagen", cvTitle: "Productor Creativo | Supervisor Musical", avisoMedicion: "Esta web mide visitas de forma anónima y agregada, sin cookies.",
          aboutDesc: "Trabajos de Dan Aparicio: supervisión musical, producción creativa, cine y series, representación de artistas y comisariado. Desde Barcelona." },
    ca: { fullscreen: "pantalla completa", play: "Reprodueix", close: "Tanca", piePropuesta: "Proposta curatorial", selected: "Selecció", pieFoto: "Foto:", pieImagen: "Imatge:", pieStill: "Still del projecte", pieCartel: "Cartell oficial", piePortada: "Portada de l'àlbum", pieGuia: "Guia del festival", pieRodaje: "Al rodatge", pieVista: "Vista de l'exposició", pieCartela: "Cartel·la", pieCampana: "Imatge de campanya", pieEvento: "Foto de l'esdeveniment",
          work: "Arxiu", practice: "Pràctica", index: "Índex", journal: "Journal", about: "Sobre mi", contact: "Contacte",
          all: "Tot", clients: "Col·laboracions", role: "Rol", results: "Nota", next: "Següent",
          back: "Arxiu", year: "Any", project: "Projecte", client: "Amb", discipline: "Camp",
          practiceIntro: "Una pràctica entre la producció, la música i el comissariat — llegida des de l'antropologia: imatges, sons i taules com a formes de reunir-se.",
          atlas: "Atles", atlasNote: "Llocs als quals torno — Catalunya, Balears i Pirineus.",
          profile: "Perfil (PDF)", cv: "CV (PDF)", experience: "Experiència", education: "Formació", languages: "Idiomes",
          journalIntro: "Notes sobre imatge, música i taula — en la seva llengua original.", readOn: "Instagram",
          reel: "Reel", private: "Enllaç privat — si us plau, no el comparteixis.", indexIntro: "Tots els projectes, en una llista.",
          downloadCv: "Descarregar CV", modoTexto: "text", modoImagen: "imatge", cvTitle: "Productor Creatiu | Supervisor Musical", avisoMedicion: "Aquest web mesura les visites de manera anònima i agregada, sense galetes.",
          aboutDesc: "Treballs de Dan Aparicio: supervisió musical, producció creativa, cinema i sèries, representació d'artistes i comissariat. Des de Barcelona." },
  };
  /* Cada idioma tiene su dirección: /en/…, /es/…, /ca/…, /fr/… (la home en inglés es /) */
  let lang = "en";
  function preferido() {
    try { const g = localStorage.getItem("lang"); if (IDIOMAS.includes(g)) return g; } catch (e) {}
    return "en";   // la raíz (/) es la versión inglesa; solo se cambia si el visitante eligió antes otro idioma
  }
  /* Rutas: "" = About, índice (home) · "contact" = Contacto · id = proyecto */
  const BASE = "https://danaparicio.com";
  const url = (r = "", l = lang) => r ? `/${l}/${r}/` : l === "en" ? "/" : `/${l}/`;
  function lee(path) {
    const partes = path.split("/").filter(Boolean);
    const l = IDIOMAS.includes(partes[0]) ? partes.shift() : "en";
    return { lang: l, r: partes[0] || "", conPrefijo: l !== "en" || path.startsWith("/en/") };
  }
  const T = k => UI[lang][k] || UI.en[k] || k;
  const L = v => v == null ? "" : typeof v === "object" && !Array.isArray(v) ? (v[lang] ?? v.en ?? "") : v;

  /* Créditos en el idioma de cada versión: etiquetas (Client, Photography…) y algunos valores */
  const ETQ = {
    "Co-authors": { es: "Coautoría", ca: "Coautoria", fr: "Coauteur·rices" },
    "Platform": { es: "Plataforma", ca: "Plataforma", fr: "Plateforme" },
    "Director": { es: "Dirección", ca: "Direcció", fr: "Réalisation" },
    "Chefs": { es: "Chefs", ca: "Xefs", fr: "Chefs" },
    "Sommelier": { es: "Sumillería", ca: "Sommelieria", fr: "Sommellerie" },
    "Production (Transversal)": { es: "Producción (Transversal)", ca: "Producció (Transversal)", fr: "Production (Transversal)" },
    "Head of production (Transversal)": { es: "Jefe de producción (Transversal)", ca: "Cap de producció (Transversal)", fr: "Direction de production (Transversal)" },
    "Production assistant": { es: "Auxiliar de producción", ca: "Auxiliar de producció", fr: "Assistant·e de production" },
    "Creative team": { es: "Equipo creativo", ca: "Equip creatiu", fr: "Équipe créative" },
    "Artistic committee": { es: "Comité artístico", ca: "Comitè artístic", fr: "Comité artistique" },
    "Account manager": { es: "Gestión de cuentas", ca: "Gestió de comptes", fr: "Gestion de compte" },
    "Account team": { es: "Equipo de cuentas", ca: "Equip de comptes", fr: "Équipe commerciale" },
    "Production team": { es: "Equipo de producción", ca: "Equip de producció", fr: "Équipe de production" },
    "Spot — director": { es: "Spot — dirección", ca: "Espot — direcció", fr: "Spot — réalisation" },
    "Sound": { es: "Sonido", ca: "So", fr: "Son" },
    "Gaffer": { es: "Jefe de eléctricos", ca: "Cap d\'elèctrics", fr: "Chef électro" },
    "Line producer": { es: "Producción de línea", ca: "Producció de línia", fr: "Direction de production" },
    "Unit manager": { es: "Jefe de unidad", ca: "Cap d'unitat", fr: "Régisseur" },
    "Unit production manager": { es: "Jefe de producción", ca: "Cap de producció", fr: "Régie générale" },
    "2nd AC": { es: "Auxiliar de cámara", ca: "Auxiliar de càmera", fr: "2e assistant caméra" },
    "Camera trainee": { es: "Prácticas de cámara", ca: "Pràctiques de càmera", fr: "Stage caméra" },
    "Rigger": { es: "Rigger", ca: "Rigger", fr: "Rigger" },
    "Key grip": { es: "Jefe de maquinistas", ca: "Cap de maquinistes", fr: "Chef machinerie" },
    "Drone pilot": { es: "Piloto de dron", ca: "Pilot de dron", fr: "Pilote de drone" },
    "Drone camera operator": { es: "Cámara de dron", ca: "Càmera de dron", fr: "Cadrage drone" },
    "Drone assistant": { es: "Ayudante de dron", ca: "Ajudant de dron", fr: "Assistant drone" },
    "Sound mixer": { es: "Sonido directo", ca: "So directe", fr: "Son direct" },
    "Boom operators": { es: "Microfonistas", ca: "Microfonistes", fr: "Perche" },
    "Sound utility": { es: "Auxiliar de sonido", ca: "Auxiliar de so", fr: "Assistant son" },
    "Camera assistant": { es: "Ayudante de cámara", ca: "Ajudant de càmera", fr: "Assistant caméra" },
    "Sparks": { es: "Eléctricos", ca: "Elèctrics", fr: "Électriciens" },
    "DIT": { es: "DIT", ca: "DIT", fr: "DIT" },
    "Stills": { es: "Foto fija", ca: "Foto fixa", fr: "Photographe de plateau" },
    "Line-up (1st edition)": { es: "Line-up (1.ª edición)", ca: "Line-up (1a edició)", fr: "Line-up (1re édition)" },
    "Line-up (2nd edition)": { es: "Line-up (2.ª edición)", ca: "Line-up (2a edició)", fr: "Line-up (2e édition)" },
    "Genres": { es: "Géneros", ca: "Gèneres", fr: "Genres" },
    "Producer (Sala Taro)": { es: "Productor (Sala Taro)", ca: "Productor (Sala Taro)", fr: "Producteur (Sala Taro)" },
    "Sound engineering": { es: "Ingeniería de sonido", ca: "Enginyeria de so", fr: "Ingénierie du son" },
    "Talent agent": { es: "Agente de talento", ca: "Agent de talent", fr: "Agente artistique" },
    "Curation": { es: "Comisariado", ca: "Comissariat", fr: "Curation" },
    "Line-up": { es: "Line-up", ca: "Line-up", fr: "Line-up" },
    "Visuals": { es: "Visuales", ca: "Visuals", fr: "Visuels" },
    "Clients": { es: "Clientes", ca: "Clients", fr: "Clients" },
    "Production & sound design": { es: "Producción y diseño sonoro", ca: "Producció i disseny sonor", fr: "Production et design sonore" },
    "Creative producer (Scuffers)": { es: "Productor creativo (Scuffers)", ca: "Productor creatiu (Scuffers)", fr: "Producteur créatif (Scuffers)" },
    "Production manager": { es: "Jefe de producción", ca: "Cap de producció", fr: "Directeur de production" },
    "Academics": { es: "Académicos", ca: "Acadèmics", fr: "Universitaires" },
    "1st AD": { es: "Ayudante de dirección", ca: "Ajudant de direcció", fr: "1er assistant réalisation" },
    "1st photo assistant & gaffer": { es: "1.er ayudante de foto y gaffer", ca: "1r ajudant de foto i gaffer", fr: "1er assistant photo et chef électro" },
    "2nd photo assistant": { es: "2.º ayudante de foto", ca: "2n ajudant de foto", fr: "2e assistant photo" },
    "1st AC": { es: "Foquista", ca: "Foquista", fr: "1er assistant caméra" },
    "Digitech": { es: "Digitech", ca: "Digitech", fr: "Digitech" },
    "Spark": { es: "Electricista", ca: "Electricista", fr: "Électro" },
    "UGC shooter": { es: "Contenido UGC", ca: "Contingut UGC", fr: "Contenu UGC" },
    "Assistant direction": { es: "Ayudante de dirección", ca: "Ajudant de direcció", fr: "Assistant réalisation" },
    "Distribution": { es: "Distribución", ca: "Distribució", fr: "Distribution" },
    "Executive producers": { es: "Producción ejecutiva", ca: "Producció executiva", fr: "Producteurs exécutifs" },
    "Producers": { es: "Producción", ca: "Producció", fr: "Producteurs" },
    "Cinematography": { es: "Dir. de fotografía", ca: "Dir. de fotografia", fr: "Image" },
    "Production companies": { es: "Productoras", ca: "Productores", fr: "Sociétés de production" },
    "Co-production": { es: "Coproducción", ca: "Coproducció", fr: "Coproduction" },
    "Art direction": { es: "Dirección artística", ca: "Direcció artística", fr: "Direction artistique" },
    "Communication & curatorial team": { es: "Comunicación y curaduría", ca: "Comunicació i curadoria", fr: "Communication et curation" },
    "Collaboration": { es: "Colaboración", ca: "Col·laboració", fr: "Collaboration" },
    "Executive production": { es: "Producción ejecutiva", ca: "Producció executiva", fr: "Production exécutive" },
    "Assistant director & casting": { es: "Ayudante de dirección y casting", ca: "Ajudant de direcció i càsting", fr: "Assistante réalisation et casting" },
    "Production coordinator": { es: "Coordinación de producción", ca: "Coordinació de producció", fr: "Coordination de production" },
    "Editing": { es: "Edición y montaje", ca: "Edició i muntatge", fr: "Montage" },
    "Production": { es: "Producción", ca: "Producció", fr: "Production" },
    "Cast": { es: "Reparto", ca: "Repartiment", fr: "Distribution" },
    "Music supervision": { es: "Supervisión musical", ca: "Supervisió musical", fr: "Supervision musicale" },
    "Poster": { es: "Cartel", ca: "Cartell", fr: "Affiche" },
    "Creator": { es: "Creación", ca: "Creació", fr: "Création" },
    "Creators": { es: "Creación", ca: "Creació", fr: "Création" },
    "Brand": { es: "Marca", ca: "Marca", fr: "Marque" },
    "Film": { es: "Film", ca: "Film", fr: "Film" },
    "Photography": { es: "Fotografía", ca: "Fotografia", fr: "Photographie" },
    "Creative direction & photography": { es: "Dirección creativa y fotografía", ca: "Direcció creativa i fotografia", fr: "Direction créative & photographie" },
    "Stylist": { es: "Estilismo", ca: "Estilisme", fr: "Stylisme" },
    "Talent": { es: "Talento", ca: "Talent", fr: "Talent" },
    "Edit & music": { es: "Montaje y música", ca: "Muntatge i música", fr: "Montage & musique" },
    "Campaign": { es: "Campaña", ca: "Campanya", fr: "Campagne" },
    "DoP": { es: "Dir. de fotografía", ca: "Dir. de fotografia", fr: "Dir. de la photographie" },
    "Client": { es: "Cliente", ca: "Client", fr: "Client" },
    "Production company": { es: "Productora", ca: "Productora", fr: "Société de production" },
    "Type": { es: "Tipo", ca: "Tipus", fr: "Type" },
    "Artists": { es: "Artistas", ca: "Artistes", fr: "Artistes" },
    "Stages": { es: "Escenarios", ca: "Escenaris", fr: "Scènes" },
    "Venue": { es: "Lugar", ca: "Lloc", fr: "Lieu" },
    "Agency": { es: "Agencia", ca: "Agència", fr: "Agence" },
    "Club": { es: "Club", ca: "Club", fr: "Club" },
    "Occasion": { es: "Ocasión", ca: "Ocasió", fr: "Occasion" },
    "DOP & filmmaker": { es: "Dir. de fotografía y filmmaker", ca: "Dir. de fotografia i filmmaker", fr: "Chef opératrice et vidéaste" },
    "Event": { es: "Evento", ca: "Esdeveniment", fr: "Événement" },
    "Edit & VFX": { es: "Montaje y VFX", ca: "Muntatge i VFX", fr: "Montage & VFX" },
    "Music & sound": { es: "Música y sonido", ca: "Música i so", fr: "Musique & son" },
    "Voice over": { es: "Voz en off", ca: "Veu en off", fr: "Voix off" },
    "Network": { es: "Cadena", ca: "Cadena", fr: "Chaîne" },
    "Department": { es: "Departamento", ca: "Departament", fr: "Département" },
    "Service": { es: "Producción de servicio", ca: "Producció de servei", fr: "Production de service" },
    "Service production": { es: "Producción de servicio", ca: "Producció de servei", fr: "Production de service" },
    "Artist": { es: "Artista", ca: "Artista", fr: "Artiste" },
    "Album": { es: "Álbum", ca: "Àlbum", fr: "Album" },
    "Label": { es: "Sello", ca: "Segell", fr: "Label" },
    "Festivals": { es: "Festivales", ca: "Festivals", fr: "Festivals" },
    "Host": { es: "Presentador", ca: "Presentador", fr: "Présentateur" },
    "Location": { es: "Localización", ca: "Localització", fr: "Lieu" },
    "Images": { es: "Imágenes", ca: "Imatges", fr: "Images" },
    "Steadicam": { es: "Steadicam", ca: "Steadicam", fr: "Steadicam" },
    "Symposium": { es: "Simposio", ca: "Simposi", fr: "Symposium" },
    "Dates": { es: "Fechas", ca: "Dates", fr: "Dates" },
    "Organisers": { es: "Organización", ca: "Organització", fr: "Organisation" },
    "Venues": { es: "Sedes", ca: "Seus", fr: "Lieux" },
    "Mapping": { es: "Mapping", ca: "Mapping", fr: "Mapping" },
    "Festival": { es: "Festival", ca: "Festival", fr: "Festival" },
    "Fair": { es: "Feria", ca: "Fira", fr: "Foire" },
    "Theme": { es: "Lema", ca: "Lema", fr: "Thème" },
    "Artistic director": { es: "Dirección artística", ca: "Direcció artística", fr: "Direction artistique" },
    "Gallery": { es: "Galería", ca: "Galeria", fr: "Galerie" },
    "Gallerists & curators": { es: "Galeristas y comisarias", ca: "Galeristes i comissàries", fr: "Galeristes et commissaires" },
    "Exhibition": { es: "Exposición", ca: "Exposició", fr: "Exposition" },
    "With": { es: "Con", ca: "Amb", fr: "Avec" },
    "Poems": { es: "Poemas", ca: "Poemes", fr: "Poèmes" },
    "Graphic design": { es: "Diseño gráfico", ca: "Disseny gràfic", fr: "Design graphique" },
    "Concept & installation": { es: "Concepto e instalación", ca: "Concepte i instal·lació", fr: "Concept & installation" },
    "Chef": { es: "Chef", ca: "Xef", fr: "Chef" },
    "Sous chefs": { es: "Segundos de cocina", ca: "Segons de cuina", fr: "Seconds de cuisine" },
    "Producer": { es: "Productor", ca: "Productor", fr: "Producteur" },
    "Restaurant": { es: "Restaurante", ca: "Restaurant", fr: "Restaurant" },
    "Programme": { es: "Programa", ca: "Programa", fr: "Programme" },
    "Tutor": { es: "Tutor", ca: "Tutor", fr: "Directeur" },
    "Coordinator": { es: "Coordinación", ca: "Coordinació", fr: "Coordination" },
    "Coordination & jury": { es: "Coordinación y jurado", ca: "Coordinació i jurat", fr: "Coordination & jury" },
    "Presentation": { es: "Presentación", ca: "Presentació", fr: "Présentation" },
    "Production & art direction": { es: "Producción y dirección de arte", ca: "Producció i direcció d'art", fr: "Production & direction artistique" },
    "Format": { es: "Formato", ca: "Format", fr: "Format" },
    "Architecture": { es: "Arquitectura", ca: "Arquitectura", fr: "Architecture" }
  };
  const VAL = {
    "Commercial": { en: "Commercial", es: "Anuncio", ca: "Anunci", fr: "Publicité" },
    "Camera": { en: "Camera", es: "Cámara", ca: "Càmera", fr: "Caméra" },
    "Art": { en: "Art", es: "Arte", ca: "Art", fr: "Art" },
    "Probation, London — agent Matt Davey": { en: "Probation, London — agent Matt Davey", es: "Probation, Londres — agente Matt Davey", ca: "Probation, Londres — agent Matt Davey", fr: "Probation, Londres — agent Matt Davey" },
    "ISEA2022 Barcelona — 27th International Symposium on Electronic Art": { en: "ISEA2022 Barcelona — 27th International Symposium on Electronic Art", es: "ISEA2022 Barcelona — 27.º Simposio Internacional de Arte Electrónico", ca: "ISEA2022 Barcelona — 27è Simposi Internacional d'Art Electrònic", fr: "ISEA2022 Barcelona — 27e Symposium international d'art électronique" },
    "Villa Braggiotti, Florence — Pitti": { en: "Villa Braggiotti, Florence — Pitti", es: "Villa Braggiotti, Florencia — Pitti", ca: "Villa Braggiotti, Florència — Pitti", fr: "Villa Braggiotti, Florence — Pitti" },
    "Barcelona — 2,000 m²": { en: "Barcelona — 2,000 m²", es: "Barcelona — 2.000 m²", ca: "Barcelona — 2.000 m²", fr: "Barcelone — 2 000 m²" }
  };
  const etq = k => (lang !== "en" && ETQ[k] && ETQ[k][lang]) || k;
  const val = v => typeof v === "object" && v ? L(v) : (VAL[v] ? VAL[v][lang] : v);
  /* Los nombres de una misma línea de créditos van siempre en orden alfabético
     («A · B · C», o «Nombre Apellido, Nombre Apellido»); las líneas descriptivas con «—» no se tocan */
  const abc = (a, b) => a.localeCompare(b, "es", { sensitivity: "base" });
  const alfabetico = v => {
    if (typeof v !== "string" || v.includes(" — ")) return v;
    if (v.includes(" · ")) return v.split(" · ").sort(abc).join(" · ");
    const partes = v.split(", ");
    if (partes.length > 1 && partes.every(x => /\S+\s+\S+/.test(x) && !/ & /.test(x))) return partes.sort(abc).join(", ");
    return v;
  };
  const creditosDe = p => [[T("role"), L(p.rol)], ...(p.creditos || []).map(([k, v, enlace]) => [etq(k), alfabetico(val(v)), enlace])];   // 3.º elemento opcional: enlace

  const visibles = () => C.proyectos.filter(p => !p.privado);
  const conFotos = () => visibles().filter(p => p.imagenes.length);
  const cat = id => C.categorias.find(c => c.id === id);

  /* ---------- Logo unicase ---------- */
  /* Logo unicase según el alfabeto de Walter Porstmann (1920):
     minúsculas geométricas, «N» mayúscula, «ı» sin punto; siempre recto */
  /* El nombre alterna Archivo ↔ Contacto; desde un proyecto vuelve al Archivo, a la altura de ese proyecto */
  const destinoLogo = (r, l = lang) => !r ? url("contact", l) : r === "contact" ? url("", l) : url("", l) + "#" + r;
  /* Las imágenes llevan ?v= para que nadie vea versiones antiguas guardadas en su navegador */
  const IMGV = "8";   // 8: portada de Fousion (04-12-2026)
  const conV = f => f && !/^https?:|\?/.test(f) ? `${f}?v=${IMGV}` : f;
  /* El texto real es «Dan Aparicio» (buscadores y lectores de pantalla); la fuente dan-logo
     lo dibuja como «daN aparıcıo» (alfabeto de Porstmann: N mayúscula, ı sin punto) */
  const logoTexto = () => C.nombre;

  /* ---------- Cabecera ---------- */
  function menu(r) {
    const activo = k => k === "work" ? r !== "contact" : r === "contact";
    return [["work", ""], ["contact", "contact"]]
      .map(([k, ruta]) => `<a href="${url(ruta)}" data-r="${k}"${activo(k) ? ' class="activo" aria-current="page"' : ""}>${esc(T(k))}</a>`).join("") +
      /* Idiomas: solo se ve el de la página; los demás se despliegan en vertical (Dan, 04-12-2026) */
      `<span class="idiomas" data-idiomas><button type="button" class="idioma-actual on" aria-expanded="false" aria-controls="idiomas-lista" aria-label="${{ en: "Language", es: "Idioma", ca: "Idioma", fr: "Langue" }[lang]}: ${lang.toUpperCase()}">${lang.toUpperCase()}</button>` +
      `<span class="idiomas-lista" id="idiomas-lista">${[...IDIOMAS].sort().filter(i => i !== lang).map(i => `<a href="${url(r, i)}" hreflang="${i}" lang="${i}" data-lang="${i}">${i.toUpperCase()}</a>`).join("")}</span></span>`;
  }

  /* ---------- Piezas ---------- */
  /* Medidas de cada foto (medidas.js, lo crea generar-paginas.js) y versión WebP si existe */
  const medida = f => (W.MEDIDAS || {})[f];
  /* Imágenes adaptativas: el navegador elige 800, 1400 o 2400 px según la pantalla y la maquetación */
  const TAMANOS = { ancho: "(max-width: 760px) 100vw, 60vw", par: "(max-width: 760px) 100vw, 34vw", centro: "(max-width: 760px) 78vw, 30vw", pareja: "(max-width: 760px) 100vw, 44vw", columna: "(max-width: 760px) 100vw, 38vw" };
  function imagen(src, alt, titulo, tipo = "ancho") {
    if (!src) return `<div class="vacio"><div>${esc(titulo)}<em>add image</em></div></div>`;
    // un clip corto (.mp4) entre las fotos: en bucle, sin sonido, como una imagen en movimiento
    if (/\.mp4$/i.test(src)) return `<video class="clip" src="${esc(src)}" autoplay muted loop playsinline preload="metadata" aria-label="${esc(alt)}"></video>`;
    const m = medida(src), wh = m ? ` width="${m.w}" height="${m.h}"` : "";
    const img = `<img src="${esc(conV(src))}" alt="${esc(alt)}"${wh} loading="lazy" decoding="async">`;
    if (!m || !m.webp) return img;
    const base = src.replace(/\.jpe?g$/i, "");
    const real = n => Math.round(m.w * Math.min(1, n / Math.max(m.w, m.h)));   // ancho real de cada versión (las verticales son más estrechas)
    const set = [...(m.anchos || []).map(a => `${conV(`${base}-${a}.webp`)} ${real(a)}w`), `${conV(base + ".webp")} ${real(2400)}w`];
    return `<picture><source type="image/webp" srcset="${esc(set.join(", "))}" sizes="${TAMANOS[tipo] || TAMANOS.ancho}">${img}</picture>`;
  }
  /* Tres maquetaciones fijas: «ancho» (horizontal, a todo el ancho), «par» (dos verticales en paralelo)
     y «centro» (una vertical sola, centrada con margen) */
  /* Maquetación única de todas las fichas (Dan, 24-11-2026): las dos primeras fotos en paralelo,
     un poco más grandes y a la misma altura; el resto, una debajo de otra en una columna centrada
     en el eje, todas al mismo ancho. */
  function maqueta(fotos) {
    if (fotos.length < 2) return fotos.map(f => ["columna", [f]]);
    return [["pareja", fotos.slice(0, 2)], ...fotos.slice(2).map(f => ["columna", [f]])];
  }
  /* En la pareja, cada foto ocupa un ancho proporcional a su formato: así las dos quedan a la misma altura */
  const proporcion = f => { const m = medida(f); return m && m.w && m.h ? (m.w / m.h).toFixed(3) : "1"; };

  /* About: índice solo texto (como suffomoncloa.com). Cada trabajo es un bloque
     de créditos; al pasar el ratón o pulsar aparece su imagen de portada. */
  /* En el índice About no se muestran años ni fechas (se mantienen en cada página de proyecto) */
  const sinAnos = t => String(t)
    .replace(/\b\d{1,2}(\.\d{1,2}(\.\d{4})?)?\s*[–-]\s*\d{1,2}\.\d{1,2}(\.\d{4})?\b/g, "") // 02 – 04.06.2016
    .replace(/\b\d{1,2}\.\d{1,2}(\.\d{4})?\b/g, "")              // fechas 26.05 / 10.06.2016
    .replace(/\b(19|20)\d\d\s*[–-]\s*(19|20)\d\d\b/g, "")        // 1976–1979
    .replace(/\b(19|20)\d\d\b/g, "")                                // años sueltos
    .replace(/\(\s*\)/g, "")
    .replace(/(\s*[—–·-]\s*)+$/g, "").replace(/^(\s*[—–·-]\s*)+/g, "")
    .replace(/(\s*[—–-]\s*){2,}/g, " — ")
    .replace(/[\s.]+$/g, "").replace(/\s{2,}/g, " ").trim();
  const CREDITOS_ARCHIVO = 3;
  function creditosTexto(p) {
    // soloEnFicha: créditos que se ven en la página del proyecto pero no en el Archivo (p. ej. ["Photography"])
    const ocultos = new Set((p.soloEnFicha || []).map(etq));
    const filas = creditosDe(p).filter(([k]) => !ocultos.has(k)).map(([k, v], n) => [k, sinAnos(n === 0 && p.rolIndice ? L(p.rolIndice) : v)]).filter(([, v]) => v)   // rolIndice: rol abreviado solo para el Archivo
      .slice(0, 1 + CREDITOS_ARCHIVO);   // el Archivo resume: el rol y las tres primeras líneas; la ficha los tiene todos (Dan, 04-12-2026)
    // en francés, espacio fino inseparable antes de los dos puntos («rôle : …»), como pide su ortotipografía
    const dosPuntos = lang === "fr" ? " : " : ": ";
    return filas.map(([k, v]) => `<span>${esc(String(k).toLowerCase())}${dosPuntos}${esc(String(v).toLowerCase())}</span>`).join("");
  }
  function mosaico(lista) {
    let semilla = 7;
    const azar = () => (semilla = (semilla * 9301 + 49297) % 233280) / 233280;
    const piezas = lista.map((p, n) => {
      const col = n % 2 === 0 ? "izq" : "der";
      const dy = Math.round(azar() * 16);
      return `<a id="${esc(p.id)}" class="sx-bloque ${col}" style="--dy:${dy}vh" href="${url(p.id)}" data-img="${conV(`img/portadas/${esc(p.id)}.${medida(`img/portadas/${p.id}.jpg`) ? "webp" : "jpg"}`)}"${p.opacidadPortada ? ` data-op="${p.opacidadPortada}"` : ""}>
        <b>${esc(sinAnos(L(p.tituloIndice || p.titulo)))}</b>${creditosTexto(p)}
      </a>`;
    }).join("");
    return piezas;
  }
  /* Vista previa de la portada: aparece en el lado contrario al texto.
     Las portadas se precargan para que el cambio sea inmediato y nunca se quede la anterior. */
  const precargadas = {};
  function precarga(src) {
    if (!precargadas[src]) { const i = new Image(); i.decoding = "async"; i.src = src; precargadas[src] = i; }
    return precargadas[src];
  }
  let vistaActual = null;
  function mostrarVista(a) {
    const v = $(".sx-vista"); if (!v || !a) return;
    vistaActual = a;
    const src = a.dataset.img, img = precarga(src);
    v.classList.toggle("en-izq", a.classList.contains("der"));
    v.style.opacity = "";
    if (v.getAttribute("src") !== src) {
      v.classList.remove("on");                                   // nunca mostrar la portada anterior
      v.setAttribute("src", src);
      const ver = () => {
        if (vistaActual !== a) return;
        // misma escala por formato: horizontales, verticales y cuadradas
        const r = img.naturalWidth / (img.naturalHeight || 1);
        v.classList.remove("horizontal", "vertical", "cuadrada");
        v.classList.add(r > 1.1 ? "horizontal" : r < 0.9 ? "vertical" : "cuadrada");
        v.classList.add("on"); v.style.opacity = a.dataset.op || "";
      };
      img.complete ? ver() : img.decode().then(ver, ver);
    } else { v.classList.add("on"); v.style.opacity = a.dataset.op || ""; }
    document.querySelectorAll(".sx-bloque.activo").forEach(x => x !== a && x.classList.remove("activo"));
    a.classList.add("activo");
  }

  function ocultarVista() {
    vistaActual = null;
    const v = $(".sx-vista"); if (v) { v.classList.remove("on"); v.style.opacity = ""; }
    document.querySelectorAll(".sx-bloque.activo").forEach(x => x.classList.remove("activo"));
  }
  /* Vista previa solo en ordenador (pantalla grande y ratón); en el resto, el clic abre el trabajo */
  if (NAVEGADOR) {
  const conVista = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)");
  document.addEventListener("mouseover", e => { if (!conVista.matches) return; const a = e.target.closest(".sx-bloque"); if (a) mostrarVista(a); });
  // con teclado (tabulador), el trabajo enfocado muestra también su portada
  document.addEventListener("focusin", e => { if (!conVista.matches) return; const a = e.target.closest(".sx-bloque"); if (a) mostrarVista(a); });
  // al pasar del texto a su portada (o de la portada al texto) la vista se mantiene: la portada también es clicable
  const enVista = el => el && el.closest && (el.closest(".sx-vista") || el.closest(".sx-bloque.activo"));
  document.addEventListener("mouseout", e => {
    if (!conVista.matches) return;
    const a = e.target.closest(".sx-bloque"), v = e.target.closest(".sx-vista");
    if ((a && !a.contains(e.relatedTarget)) || v) { if (!enVista(e.relatedTarget)) ocultarVista(); }
  });
  /* Pulsar la portada abre el trabajo, en ordenador y en móvil */
  document.addEventListener("click", e => {
    if (!e.target.closest(".sx-vista.on") || !vistaActual) return;
    e.preventDefault(); location.href = vistaActual.href;
  });
  /* Al hacer scroll sin mover el ratón, actualizar la vista con el texto que queda bajo el cursor */
  let px = -1, py = -1, pendiente = false;
  document.addEventListener("mousemove", e => { px = e.clientX; py = e.clientY; }, { passive: true });
  // el trabajo activo sigue en pantalla (aunque sea en parte)
  const enPantalla = b => { const r = b.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
  window.addEventListener("scroll", () => {
    if (!conVista.matches || pendiente || !$(".sx-indice")) return;
    pendiente = true;
    requestAnimationFrame(() => {
      pendiente = false;
      // sin posición del ratón (p. ej. al volver de un proyecto y bajar con el trackpad): se oculta en cuanto su texto sale de pantalla
      if (px < 0) { if (vistaActual && !enPantalla(vistaActual)) ocultarVista(); return; }
      const el = document.elementFromPoint(px, py), a = el && el.closest(".sx-bloque");
      if (a) { if (a !== vistaActual || !$(".sx-vista.on")) mostrarVista(a); return; }
      // el cursor sobre la portada solo la mantiene mientras su texto siga a la vista; si no, se oculta enseguida
      const sobreVista = el && el.closest(".sx-vista.on");
      if (vistaActual && !(sobreVista && enPantalla(vistaActual))) ocultarVista();
    });
  }, { passive: true });
  /* Precarga de portadas en ordenador, cuando el navegador está libre */
  const precargarTodas = () => { if (conVista.matches) document.querySelectorAll(".sx-bloque[data-img]").forEach(b => precarga(b.dataset.img)); };
  window.addEventListener("load", () => ("requestIdleCallback" in window ? requestIdleCallback(precargarTodas) : setTimeout(precargarTodas, 800)));
  }

  function clientes() {
    return `<section class="clientes aparece"><h2 class="marca">${esc(T("clients"))}</h2>
      <p>${C.clientes.map(esc).join('<span class="sep"> · </span>')}</p></section>`;
  }

  /* ---------- Páginas ---------- */
  function portada() {
    return `<section class="hero">
        <video class="reel" src="${esc(C.showreel)}" poster="${esc(C.showreelPoster)}" autoplay muted loop playsinline preload="auto" aria-label="${esc(T("reel"))}"></video>
      </section>
      <section class="claim aparece">
        <p class="frase">${esc(L(C.claim))}</p>
      </section>
      ${mosaico(conFotos())}`;
  }

  /* Home (Archivo): una sola lista por orden de impacto, en dos columnas como el CV:
     la izquierda alineada a la izquierda y la derecha alineada a la derecha */
  function trabajos() {
    return `<h1 class="sr-only">${esc(C.nombre)} — ${esc(T("cvTitle"))}</h1><section class="sx-indice">${mosaico(conFotos())}</section><img class="sx-vista" alt="" aria-hidden="true">`;
  }


  /* Vídeo propio (mp4) o de YouTube / Vimeo incrustado */
  function videoHTML(src, poster, vertical, encuadre) {
    const yt = src.match(/(?:youtube\.com\/watch\?v=|youtube\.com\/shorts\/|youtu\.be\/)([\w-]{6,})/);
    const vm = src.match(/vimeo\.com\/(\d+)/);
    // Shorts verticales: sin barra, sin pantalla completa ni subtítulos, como los vídeos propios (se pulsa para reproducir)
    if (yt && /\/shorts\//.test(src)) return `<div class="video embed vertical aparece"><iframe src="https://www.youtube-nocookie.com/embed/${esc(yt[1])}?rel=0&controls=0&fs=0&disablekb=1&iv_load_policy=3&cc_load_policy=0&playsinline=1" title="Video" allow="autoplay; encrypted-media" loading="lazy"></iframe></div>`;
    if (yt) return `<div class="video embed aparece"><iframe src="https://www.youtube-nocookie.com/embed/${esc(yt[1])}?rel=0" title="Video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`;
    if (vm) return `<div class="video embed aparece"><iframe src="https://player.vimeo.com/video/${esc(vm[1])}" title="Video" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`;
    const pm = poster && medida(poster), cartel = pm && pm.anchos && pm.anchos.includes(1400) ? poster.replace(/\.jpe?g$/i, "-1400.webp") : poster;
    // preload="metadata": solo baja el formato del vídeo (para darle su ancho exacto); el resto se descarga al pulsar play
    // sin controles del navegador (ni descargar, ni velocidad, ni imagen en imagen): se pulsa para reproducir o pausar.
    // Un solo control discreto, «pantalla completa»; ya en pantalla completa se ven los controles del navegador (Dan, 04-12-2026, auditoría)
    return `<div class="video propio aparece${vertical ? " vertical" : ""}"><video src="${esc(src)}"${encuadre ? ` style="object-position:${esc(encuadre)}"` : ""} poster="${esc(conV(cartel) || "")}" playsinline preload="metadata" tabindex="0" controlslist="nodownload noplaybackrate noremoteplayback" disablepictureinpicture disableremoteplayback aria-label="${esc(T("play"))}"></video><button type="button" class="video-completa">${esc(T("fullscreen"))}</button></div>`;
  }

  /* Texto alternativo de cada foto (lo leen Google Imágenes y los lectores de pantalla) */
  function altFoto(p, n, f) {
    const propio = f && p.pies && typeof p.pies[f] === "object" ? L(p.pies[f]) : "";   // pie descriptivo de esa foto, si lo hay
    return [L(p.titulo), p.cliente && !L(p.titulo).includes(p.cliente) ? p.cliente : "", p.ano].filter(Boolean).join(", ") +
      (propio ? ` — ${propio}` : "") + `. ${C.nombre}: ${L(p.rol)} (${T("modoImagen")} ${n})`;
  }

  /* Pie de foto. En contenido.js: pie (para todas las fotos del proyecto) y pies (por foto).
     Formato "tipo" o "tipo:Nombre" (foto, imagen, still, cartel, portada, guia, rodaje, vista,
     cartela, campana, evento), o un texto en 4 idiomas { en, es, ca, fr }. */
  function pieDe(p, f) {
    const v = (p.pies && p.pies[f]) || p.pie;
    if (!v) return "";
    if (typeof v === "object") return L(v);
    const [tipo, ...resto] = String(v).split(":"), nombre = resto.join(":").trim();
    const clave = "pie" + tipo.charAt(0).toUpperCase() + tipo.slice(1);
    if (!UI.en[clave]) return v;
    return tipo === "foto" || tipo === "imagen" ? `${T(clave)} ${nombre}` : nombre ? `${T(clave)} — ${nombre}` : T(clave);
  }

  /* Enlaces dentro del texto: cada nombre de «vinculos» (cliente, productora, fotógrafo…) se convierte
     en hipervínculo donde aparece en los créditos. «titulo» enlaza el título de la ficha. */
  function enlazar(texto, vinculos) {
    const t = String(texto);
    const nombres = Object.keys(vinculos || {}).filter(n => n !== "titulo").sort((a, b) => b.length - a.length);
    const trozos = []; let i = 0;
    while (i < t.length) {
      let mejor = null;
      for (const n of nombres) { const j = t.indexOf(n, i); if (j >= 0 && (!mejor || j < mejor.j)) mejor = { j, n }; }
      if (!mejor) { trozos.push(esc(t.slice(i))); break; }
      trozos.push(esc(t.slice(i, mejor.j)), `<a href="${esc(vinculos[mejor.n])}" target="_blank" rel="noopener">${esc(mejor.n)}</a>`);
      i = mejor.j + mejor.n.length;
    }
    return trozos.join("");
  }

  function proyecto(p) {
    const lista = conFotos();
    const i = lista.indexOf(p);
    const sig = lista[(i + 1) % lista.length];
    const fotos = p.imagenes;
    const creditos = creditosDe(p);
    /* Textos largos (varios párrafos, p. ej. un texto de sala): como el CV y el Archivo,
       párrafos alternos en columna izquierda (alineados a la izquierda) y derecha (a la derecha) */
    const parrafos = String(L(p.texto)).split(/\n\s*\n/).map(t => t.trim()).filter(Boolean);
    const ensayo = parrafos.length > 1;
    const ensayoHTML = ensayo ? `<section class="ensayo">${parrafos.map((t, n) => `<p class="aparece ${n % 2 ? "der" : "izq"}">${esc(t)}</p>`).join("")}${p.firmaTexto ? `<p class="firma ${parrafos.length % 2 ? "izq" : "der"}">${esc(L(p.firmaTexto))}</p>` : ""}</section>` : "";   /* ensayoTras: el texto de sala va debajo de esa foto */
    return `<article class="proyecto">
      ${p.privado ? `<p class="aviso">${esc(T("private"))}</p>` : ""}
      <header class="cab aparece">
        <div>
          <h1>${p.vinculos && p.vinculos.titulo ? `<a href="${esc(p.vinculos.titulo)}" target="_blank" rel="noopener">${esc(L(p.titulo))}</a>` : esc(L(p.titulo))}</h1>
          <p class="meta">${[p.cliente, p.ano, L(cat(p.categoria)?.nombre)].filter(Boolean).map(esc).join(" · ")}</p>
        </div>
        <div class="texto">
          ${ensayo ? "" : `<p>${esc(L(p.texto))}</p>`}
          ${p.textoCabecera ? `<div class="texto-cabecera">${String(L(p.textoCabecera)).split(/\n\s*\n/).map(t => `<p>${marcado(t.trim())}</p>`).join("")}</div>` : ""}
          ${p.impacto ? `<p class="impacto"><span>${esc(T("results"))}</span>${esc(L(p.impacto))}</p>` : ""}
        </div>
      </header>
      ${ensayo && !p.ensayoTras ? ensayoHTML : ""}
      <dl class="creditos aparece">${creditos.map(([k, v, enlace], n) => `<div class="${n === 0 ? "mio" : ""}"><dt>${esc(k)}</dt><dd>${enlace ? `<a href="${esc(enlace)}" target="_blank" rel="noopener">${esc(v)}</a>` : enlazar(v, p.vinculos)}</dd></div>`).join("")}</dl>
      ${p.video ? videoHTML(p.video, p.poster || fotos[0] || `img/portadas/${p.id}.jpg`, p.videoVertical, p.videoEncuadre) : ""}

      ${p.video && p.pieVideo ? `<p class="pie-video aparece">${esc(L(p.pieVideo))}</p>` : ""}
      ${p.videos ? `<div class="videos-fila">${p.videos.map(v => videoHTML(v.src, v.poster)).join("")}${p.pieVideos ? `<p class="pie-videos aparece">${esc(L(p.pieVideos))}</p>` : ""}</div>` : ""}
      <div class="fotos"${p.opacidadFotos ? ` style="--op:${p.opacidadFotos}"` : ""}>${(() => { const lista = p.soloPortada ? [] : p.video && !p.poster ? fotos.slice(1) : fotos;   /* poster: cartel propio del vídeo, así se ven todas las fotos */ let n = 0;   /* soloPortada: las fotos solo sirven de carteles de los vídeos */
        return maqueta(lista).map(([tipo, fs]) => `${fs.map(f => laminaHTML(p.laminas && p.laminas[f])).join("")}<div class="fila ${tipo}"${tipo === "pareja" ? ` style="grid-template-columns:${fs.map(f => `${proporcion(f)}fr`).join(" ")}"` : ""}>${fs.map(f => { n++; const pie = pieDe(p, f);
          return `<figure class="aparece"${(p.opacidadPlena || []).includes(f) ? ` style="--op:1"` : ""}>${imagen(f, altFoto(p, n + (p.video ? 1 : 0), f), L(p.titulo), tipo)}${pie ? `<figcaption class="pie-foto">${esc(pie)}</figcaption>` : ""}</figure>`; }).join("")}</div>${ensayo && p.ensayoTras && fs.includes(p.ensayoTras) ? ensayoHTML : ""}`).join("") + laminaHTML(p.laminas && p.laminas.fin); })()}</div>
      ${sig && sig !== p ? `<nav class="siguiente"><a href="${url("")}" class="volver" aria-label="${esc(T("back"))}">←</a><a href="${url(sig.id)}">${esc(T("next"))}: ${esc(L(sig.titulo))} →</a></nav>` : ""}
    </article>`;
  }

  /* Láminas: texto de una diapositiva convertido en texto de la web (antes de una foto, o «fin» tras la última).
     En el texto, **negrita** y *cursiva*; párrafos separados por una línea en blanco. */
  function marcado(t) {
    return esc(t).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");
  }
  function laminaHTML(l) {
    if (!l) return "";
    if (Array.isArray(l)) return l.map(laminaHTML).join("");   /* varias láminas seguidas antes de la misma foto */
    // mismo estilo de párrafos que el texto de sala: alternan a izquierda y derecha
    const parrafos = t => String(L(t)).split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
    let lista = l.texto ? parrafos(l.texto) : [];
    if (l.columnas) { const cols = l.columnas.map(parrafos); for (let i = 0; i < Math.max(...cols.map(c => c.length)); i++) cols.forEach(c => c[i] && lista.push(c[i])); }
    return `<section class="ensayo lamina">${l.titulo ? `<h2 class="aparece">${esc(L(l.titulo))}</h2>` : ""}${lista.map((t, n) => `<p class="aparece ${n % 2 ? "der" : "izq"}">${marcado(t)}</p>`).join("")}</section>`;
  }


  /* Flecha del pie: vuelve a la última página vista (si se llegó desde otra página de la web); si no, al Archivo */
  if (NAVEGADOR) document.addEventListener("click", e => {
    const v = e.target.closest(".siguiente .volver"); if (!v) return;
    let interna = false; try { interna = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch (_) {}
    if (interna && history.length > 1) { e.preventDefault(); history.back(); }
  });

  function about() {
    return `<section class="about">
      <p class="bio aparece">${esc(L(C.sobreMi))}</p>
      <p class="descargas"><a href="${esc(C.imdb)}" target="_blank" rel="noopener">IMDb</a></p>
    </section>`;
  }

  /* Contacto (home): dos columnas como el CV — texto a la izquierda, datos a la derecha */
  function contacto() {
    return `<h1 class="sr-only">${esc(T("contact"))} — ${esc(C.nombre)}</h1><section class="ficha-cv dos-col">
      <div class="cv-izq">
        <p class="cv-bio">${esc(L(C.sobreMi))}</p>
      </div>
      <div class="cv-der">
        <div class="cv-contacto">
          <a href="mailto:${esc(C.email)}" data-correo="${esc(C.email)}" aria-label="${esc(C.email)}">MAIL</a>
        </div>
      </div>
    </section>`;
  }

  /* ---------- Rutas ---------- */
  const recorta = (t, n = 158) => { t = String(t).replace(/\s+/g, " ").trim(); return t.length <= n ? t : t.slice(0, t.lastIndexOf(" ", n - 1)) + "…"; };

  /* Todo lo que necesita una página: HTML, título, descripción e imagen para compartir */
  function pagina(r, l = lang) {
    lang = l;
    if (r === "work" || r === "index" || r === "about") r = "";
    const p = r && r !== "contact" && C.proyectos.find(x => x.id === r);
    if (p) return {
      r, p, html: proyecto(p), privado: !!p.privado,
      titulo: `${L(p.titulo)}${p.ano && !L(p.titulo).includes(p.ano.slice(0, 4)) ? " (" + p.ano + ")" : ""} | ${C.nombre}`,   // el proyecto primero: es lo que se busca y lo que se ve en Google
      descripcion: recorta(`${L(p.rol)}. ${L(p.texto)}`),
      imagen: `img/portadas/${p.id}.jpg`
    };
    if (r === "contact") return {
      r, html: contacto(), titulo: `${C.nombre} | ${T("contact")}`,
      descripcion: recorta(L(C.sobreMi)), imagen: "img/og-image.jpg"
    };
    return {
      r: "", html: trabajos(), titulo: `${C.nombre} | ${T("cvTitle")}`,
      descripcion: T("aboutDesc"), imagen: "img/og-image.jpg"
    };
  }

  /* Para generar-paginas.js */
  W.WEB = { creditosDe, pagina, menu, logoTexto, destinoLogo, url, esc, L, T, IDIOMAS, BASE, visibles, cat, setLang: l => { lang = l; } };
  if (!NAVEGADOR) return;

  /* Enlaces antiguos con # (…/#/p/hinds) → dirección nueva (/en/hinds/) */
  const viejo = location.hash.match(/^#\/(p\/)?([\w-]+)?/);
  if (viejo) { location.replace(url(viejo[1] ? viejo[2] : viejo[2] === "contact" || viejo[2] === "about" ? "contact" : "", lee(location.pathname).conPrefijo ? lee(location.pathname).lang : preferido())); return; }

  const actual = lee(location.pathname);
  /* Primera visita sin idioma en la dirección: usa el del visitante */
  if (!actual.conPrefijo) {
    const pref = preferido();
    if (pref !== "en") { location.replace(url(actual.r, pref) + location.search); return; }
  }

  /* Vídeos propios: pulsar = reproducir / pausar (solo uno a la vez); sin menú contextual para guardar */
  document.addEventListener("click", e => {
    const v = e.target.closest(".video.propio video");
    if (!v || v.controls) return;   // en pantalla completa mandan los controles del navegador
    if (v.paused) { document.querySelectorAll(".video.propio video").forEach(o => { if (o !== v) o.pause(); }); v.play(); } else v.pause();
  });
  document.addEventListener("play", e => e.target.closest && e.target.closest(".video.propio") && e.target.parentElement.classList.add("sonando"), true);
  ["pause", "ended"].forEach(t => document.addEventListener(t, e => e.target.closest && e.target.closest(".video.propio") && e.target.parentElement.classList.remove("sonando"), true));
  document.addEventListener("contextmenu", e => { if (e.target.closest("video")) e.preventDefault(); });
  /* «Pantalla completa»: el vídeo pasa a pantalla completa con los controles del navegador; al salir, vuelve a ser
     un vídeo sin controles (en iPhone, la pantalla completa propia del sistema) */
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest(".video-completa");
    if (!b) return;
    const v = b.parentElement.querySelector("video");
    v.controls = true;
    if (v.requestFullscreen) v.requestFullscreen().catch(() => { v.controls = false; });
    else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
    else v.controls = false;
  });
  const sinControles = v => { if (v && v.tagName === "VIDEO" && v.closest(".video.propio")) v.controls = false; };
  document.addEventListener("fullscreenchange", e => { if (!document.fullscreenElement) sinControles(e.target); });
  document.addEventListener("webkitendfullscreen", e => sinControles(e.target), true);
  /* Contacto, «mail»: en móvil y tableta abre la app de correo (mailto:). En ordenador, muchos visitantes no tienen
     programa de correo y mailto: no hace nada o pregunta con qué abrirlo: ahí se abre una hoja con la dirección y
     «copy» (Dan, 04-12-2026) */
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a[data-correo]");
    if (!a || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    e.preventDefault();
    let d = document.getElementById("hoja-correo");
    if (!d) {
      d = document.createElement("dialog");
      d.id = "hoja-correo"; d.className = "hoja-correo";
      d.innerHTML = `<p class="hoja-correo-dir"></p><button type="button" class="hoja-correo-copiar">copy</button>` +
        `<button type="button" class="hoja-correo-x" aria-label="${esc(T("close"))}">×</button>`;
      d.setAttribute("aria-label", "mail");
      d.querySelector(".hoja-correo-copiar").setAttribute("aria-live", "polite");   // «copied» también se anuncia con lector de pantalla
      d.addEventListener("click", async ev => {
        if (ev.target === d || ev.target.closest(".hoja-correo-x")) return d.close();
        const b = ev.target.closest(".hoja-correo-copiar");
        if (!b) return;
        const dir = d.querySelector(".hoja-correo-dir").textContent;
        try { await navigator.clipboard.writeText(dir); }
        catch (err) {   // sin permiso de portapapeles: seleccionar el texto y copiar a la antigua
          const r = document.createRange(); r.selectNodeContents(d.querySelector(".hoja-correo-dir"));
          const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
          try { document.execCommand("copy"); } catch (e2) {}
        }
        b.textContent = "copied";
        clearTimeout(b._t); b._t = setTimeout(() => { b.textContent = "copy"; }, 1800);
      });
      document.body.appendChild(d);
    }
    d.querySelector(".hoja-correo-dir").textContent = a.dataset.correo;
    d.querySelector(".hoja-correo-copiar").textContent = "copy";
    d.showModal();
    d.querySelector(".hoja-correo-copiar").focus();
  });

  /* Selector de idioma: pulsar el idioma actual abre o cierra la lista; se cierra al pulsar fuera o con Esc */
  const idiomas = (abrir) => document.querySelectorAll("[data-idiomas]").forEach(s => {
    s.classList.toggle("abierto", abrir);
    s.querySelector(".idioma-actual").setAttribute("aria-expanded", String(abrir));
  });
  document.addEventListener("click", e => {
    const t = e.target.closest && e.target.closest(".idioma-actual");
    if (t) { idiomas(!t.closest("[data-idiomas]").classList.contains("abierto")); return; }
    if (!(e.target.closest && e.target.closest("[data-idiomas]"))) idiomas(false);
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    const s = document.querySelector("[data-idiomas].abierto");
    if (s) { idiomas(false); s.querySelector(".idioma-actual").focus(); }
  });

  // con teclado: Intro o espacio sobre un vídeo propio también lo reproduce o pausa
  document.addEventListener("keydown", e => {
    const v = e.target.closest && e.target.closest(".video.propio video");
    if (!v || (e.key !== "Enter" && e.key !== " ")) return;
    e.preventDefault(); v.click();
  });

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-lang]");
    if (b) try { localStorage.setItem("lang", b.dataset.lang); } catch (err) {}
    // al cambiar de idioma, recordar en qué punto de la página estaba el visitante
    if (b && b.href) try {
      const centro = innerHeight / 2;
      let bloque = null, d = Infinity;
      document.querySelectorAll(".sx-bloque").forEach(x => { const r = x.getBoundingClientRect(), k = Math.abs((r.top + r.bottom) / 2 - centro); if (k < d) { d = k; bloque = x; } });
      const alto = document.documentElement.scrollHeight - innerHeight;
      sessionStorage.setItem("idiomaScroll", JSON.stringify({
        a: new URL(b.href, location.href).pathname,
        bloque: bloque && bloque.id, desfase: bloque ? bloque.getBoundingClientRect().top : 0,
        ratio: alto > 0 ? scrollY / alto : 0
      }));
    } catch (err) {}
  });
  /* Tras cambiar de idioma: volver al mismo punto, ahora en la versión traducida */
  try {
    const st = JSON.parse(sessionStorage.getItem("idiomaScroll") || "null");
    sessionStorage.removeItem("idiomaScroll");
    if (st && st.a === location.pathname && !location.hash) {
      if ("scrollRestoration" in history) history.scrollRestoration = "manual";
      const volver = () => {
        const el = st.bloque && document.getElementById(st.bloque);
        if (el) window.scrollTo({ top: scrollY + el.getBoundingClientRect().top - st.desfase, behavior: "instant" });
        else window.scrollTo({ top: st.ratio * (document.documentElement.scrollHeight - innerHeight), behavior: "instant" });
      };
      volver();
      window.addEventListener("load", volver, { once: true });
    }
  } catch (err) {}

  const io = "IntersectionObserver" in window
    ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); } }), { rootMargin: "0px 0px 20% 0px" })
    : null;
  function observa() {
    document.querySelectorAll(".aparece").forEach(el => io ? io.observe(el) : el.classList.add("visto"));
    clearTimeout(observa.t);
    observa.t = setTimeout(() => document.querySelectorAll(".aparece:not(.visto)").forEach(el => el.classList.add("visto")), 600);
  }

  /* La página ya viene escrita en el HTML (generar-paginas.js); aquí solo se activan los efectos.
     Si cambias contenido.js, vuelve a ejecutar el generador para que se vea. */
  const pg = pagina(actual.r, actual.lang);
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-logo]").forEach(el => { el.textContent = logoTexto(); el.setAttribute("href", destinoLogo(pg.r)); });
  // Las páginas vienen ya escritas por generar-paginas.js: solo se pintan aquí si no lo están (p. ej. al abrir app.js sin generar)
  if (!$("#app").dataset.pre) { $("#menu").innerHTML = menu(pg.r); $("#app").innerHTML = pg.html; }
  document.title = pg.titulo;
  if (pg.privado) $('meta[name="robots"]').setAttribute("content", "noindex, nofollow");
  observa();
  /* Al volver desde un proyecto (…/#marfil), situarse en su bloque del Archivo */
  const ancla = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  /* Móvil y tableta: al hacer scroll, el trabajo que pasa por el centro de la pantalla se destaca
     (como al pasar el ratón en ordenador) y se precargan las dos portadas siguientes */
  const tactil = !window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)").matches;
  const bloques = [...document.querySelectorAll(".sx-indice .sx-bloque")];
  if (tactil && bloques.length && "IntersectionObserver" in window) {
    // al abrir la home no se ve ninguna portada: aparecen tras bajar un 18 % de la pantalla
    const umbral = () => window.scrollY > innerHeight * 0.18;
    // Solo se destaca el trabajo que está cruzando el centro; al salir de esa franja, el texto vuelve a su intensidad normal
    const enFranja = new Set();
    const alto = () => document.documentElement.clientHeight;   // estable aunque la barra del navegador se oculte
    const distancia = b => { const r = b.getBoundingClientRect(); return Math.abs((r.top + r.bottom) / 2 - alto() / 2); };
    const elegir = () => {
      // durante el rebote elástico de iOS (arriba o abajo del todo) no se cambia nada
      const max = document.documentElement.scrollHeight - alto();
      if (window.scrollY < -1 || window.scrollY > max + 2) return;
      let mejor = null, d = Infinity;
      if (umbral()) enFranja.forEach(b => { const x = distancia(b); if (x < d) { d = x; mejor = b; } });
      // margen de tolerancia: el trabajo activo se mantiene hasta alejarse claramente del centro
      if (!mejor && umbral() && vistaActual && distancia(vistaActual) < alto() * 0.2) return;
      if (mejor) { if (mejor !== vistaActual) mostrarVista(mejor); }
      else if (vistaActual) ocultarVista();
    };
    const centro = new IntersectionObserver(es => {
      es.forEach(e => {
        if (e.isIntersecting) {
          enFranja.add(e.target);
          const i = bloques.indexOf(e.target);
          bloques.slice(i + 1, i + 3).forEach(b => precarga(b.dataset.img));
        } else enFranja.delete(e.target);
      });
      elegir();
    }, { rootMargin: "-38% 0px -38% 0px" });           // franja central (24 % de la pantalla)
    bloques.forEach(b => centro.observe(b));
    bloques.slice(0, 2).forEach(b => precarga(b.dataset.img));
    let pendiente = false;
    window.addEventListener("scroll", () => {
      if (pendiente) return; pendiente = true;
      requestAnimationFrame(() => { pendiente = false; elegir(); });
    }, { passive: true });
  }
  if (ancla) {
    ancla.scrollIntoView({ block: "center", behavior: "instant" });   // salto inmediato, sin desplazamiento lento
    mostrarVista(ancla);                                               // como si el cursor estuviera encima
    // al mover el ratón, todo vuelve a funcionar como en la home
    document.addEventListener("mousemove", e => { ancla.blur(); if (!ancla.contains(e.target)) ocultarVista(); }, { once: true });
  }
})();
