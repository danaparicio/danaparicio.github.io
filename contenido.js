/* =====================================================================
   CONTENIDO DE LA WEB — DAN APARICIO
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas tocar para editar la web.

   Reglas sencillas:
   - El texto va entre comillas "así". Cada elemento de una lista acaba en coma.
   - Textos en 4 idiomas:  { en: "English", es: "Español", ca: "Català", fr: "Français" }
     Si solo escribes un texto normal "así", sale igual en los 4 idiomas.
   - Fotos: mételas en /img y escribe su ruta, p. ej. "img/mi-foto.jpg".
     La primera foto de un proyecto es la de la portada.
   - Vídeo propio: ponlo en /video y escribe  video: "video/mi-video.mp4"
   - tamano en la portada: "l" grande · "m" mediana · "s" pequeña
   - privado: true  → el proyecto no aparece en ningún listado; solo se
     ve con el enlace directo (útil para trabajos bajo confidencialidad).
   - Un proyecto sin fotos no sale en la portada, pero sí en el Índice.
   ===================================================================== */

window.CONTENIDO = {

  nombre: "Dan Aparicio",
  nombreCompleto: "Daniel Onrubia Aparicio",
  subtitulo: "Creative Producer · Music Supervisor",
  lema: "Film & Art | Anthropology & Aesthetics",

  email: "doa.aparicio@gmail.com",
  ciudad: "Barcelona",
  imdb: "https://www.imdb.com/name/nm14772998/",

  /* Foto para About: deja "" para no mostrar ninguna */
  fotoRetrato: "",

  /* Showreel de la portada (sin sonido, en bucle) */
  showreel: "video/showreel.mp4?v=2",
  showreelPoster: "img/showreel-poster.jpg",

  /* Frase de posicionamiento (portada) */
  claim: {
    en: "Creative producer & music supervisor",
    es: "Productor creativo y supervisor musical",
    ca: "Productor creatiu i supervisor musical",
    fr: "Producteur créatif & superviseur musical"
  },
  ciudades: ["Barcelona", "Paris", "London", "Milan", "Los Angeles", "New York"],

  /* Colaboraciones (aparece en «Sobre mí»). Revisa que puedas nombrarlos todos. */
  clientes: ["Netflix", "Prime Video", "Peacock", "Dior", "NIVEA", "Nike", "Carolina Herrera", "Zalando", "Cupra",
             "Veuve Clicquot", "Voll-Damm", "Estrella Damm", "Scuffers", "Fetico", "Deutsche Grammophon", "Afterlife", "Hinds", "Ordino Arcalís", "Hogarth (WPP)", "3Cat"],

  /* Categorías de trabajo (filtros) */
  categorias: [
    { id: "music-supervision", nombre: { en: "Music Supervision", fr: "Supervision musicale", es: "Supervisión musical", ca: "Supervisió musical" } },
    { id: "production",        nombre: { en: "Production", fr: "Production", es: "Producción", ca: "Producció" } },
    { id: "direction",         nombre: { en: "Direction", fr: "Réalisation", es: "Dirección", ca: "Direcció" } },
    { id: "art",               nombre: { en: "Art & Curatorship", fr: "Art & curation", es: "Arte y comisariado", ca: "Art i comissariat" } },
    { id: "culinary",          nombre: { en: "Culinary", fr: "Culinaire", es: "Culinario", ca: "Culinari" } }
  ],

  /* ---------------------------------------------------------------
     PROYECTOS — el orden aquí es el orden en la portada
     creditos: lista de [puesto, nombre]
     impacto: resultados (una línea)
     --------------------------------------------------------------- */
  proyectos: [
    {
      id: "fetico",
      titulo: "Fetico × Suffo Moncloa × MONA",
      cliente: "FETICO",
      categoria: "music-supervision",
      ano: "2026",
      rol: { en: "Producer · Music Supervisor · MONA Music Studio", fr: "Producteur · Superviseur musical · MONA Music Studio", es: "Productor · Supervisor musical · MONA Music Studio", ca: "Productor · Supervisor musical · MONA Music Studio" },
      texto: {
        en: "FETICO 2026SS Collection — a fashion film by Chris Varas Matta with photography by Suffo Moncloa.",
        fr: "Collection FETICO 2026SS — un film de mode de Chris Varas Matta, photographie de Suffo Moncloa.",
        es: "Colección FETICO 2026SS — un fashion film de Chris Varas Matta con fotografía de Suffo Moncloa.", ca: "Col·lecció FETICO 2026SS — un fashion film de Chris Varas Matta amb fotografia de Suffo Moncloa."
      },
      creditos: [["Client", "FETICO"], ["Film", "Chris Varas Matta"], ["Creative direction & photography", "Suffo Moncloa"], ["Stylist", "Shotaro Yamaguchi"], ["Talent", "Vakare Steputyte"], ["Edit & music", "MONA Music Studio · Raquel Torinos"]],
      video: "video/fetico.mp4",
      poster: "img/fetico-video.jpg",   /* fotograma del vídeo en el marco 16:9; la portada de la revista se ve debajo */
      pieVideo: { en: "Film by Chris Varas Matta", es: "Film de Chris Varas Matta", ca: "Film de Chris Varas Matta", fr: "Film de Chris Varas Matta" },
      videoEncuadre: "50% 0%",   /* encuadre arriba para no cortar la cabeza */
      pie: "foto:Suffo Moncloa",
      imagenes: ["img/fetico-portada.jpg", "img/fetico-1.jpg", "img/fetico-2.jpg", "img/fetico-3.jpg"],
      vinculos: { "Chris Varas Matta": "https://chrisvarasmatta.com/contact/", "FETICO": "https://shop.fetico.jp/", "Suffo Moncloa": "https://suffomoncloa.com/", "MONA Music Studio": "https://monamusic.studio/" },   /* nombre en los créditos → enlace */
      tamano: "s"
    },
    {
      id: "scuffers",
      titulo: "Scuffers — guapo. ft. Arón Piper",
      cliente: "Scuffers",
      categoria: "production",
      ano: "2026",
      rol: { en: "Production Coordinator", fr: "Coordination de production", es: "Coordinación de producción", ca: "Coordinació de producció" },
      texto: {
        en: "guapo. — Arón Piper for Scuffers, SS26. Production coordination, location scouting and shoot logistics in Mallorca.",
        fr: "guapo. — Arón Piper pour Scuffers, SS26. Coordination de production, repérages et logistique de tournage à Majorque.",
        es: "guapo. — Arón Piper para Scuffers, SS26. Coordinación de producción, localizaciones y logística de rodaje en Mallorca.", ca: "guapo. — Arón Piper per a Scuffers, SS26. Coordinació de producció, localitzacions i logística de rodatge a Mallorca."
      },
      creditos: [["Client", "Scuffers"], ["Talent", "Arón Piper"], ["Campaign", "guapo. — SS26"], ["Producer", "Roger Vericat"], ["Unit manager", "Tato Massot"], ["Creative producer (Scuffers)", "Nicolas Garrido"], ["Photography", "Carlos Mimet"], ["1st AD", "Camila Pineda"], ["DoP", "Jorge Preciado"], ["1st photo assistant & gaffer", "Pablo Rothschild"], ["2nd photo assistant", "Juan Amengual"], ["1st AC", "Pepe Baronet"], ["Digitech", "Juan Amengual · Pep Bestard"], ["Spark", "Vincent Rubin"], ["UGC shooter", "Julia Baños"], ["Stylist", "Bea Leoz"]],
      video: "video/guapo.mp4",
      videoEncuadre: "50% 30%",   /* vídeo vertical en el marco 16:9 de los demás: se centra en la cara y el torso */
      pie: "foto:Carlos Mimet",
      pies: { "img/guapo-bts-1.jpg": { en: "BTS — Photo: Dan Aparicio", es: "BTS — Foto: Dan Aparicio", ca: "BTS — Foto: Dan Aparicio", fr: "BTS — Photo : Dan Aparicio" }, "img/guapo-bts-2.jpg": { en: "BTS — Photo: Dan Aparicio", es: "BTS — Foto: Dan Aparicio", ca: "BTS — Foto: Dan Aparicio", fr: "BTS — Photo : Dan Aparicio" } },
      imagenes: ["img/guapo-5.jpg", "img/guapo-2.jpg", "img/guapo-4.jpg", "img/guapo-6.jpg", "img/guapo-8.jpg", "img/guapo-bts-1.jpg", "img/guapo-bts-2.jpg"],
      vinculos: { "Bea Leoz": "https://www.instagram.com/bealeoz/", "Carlos Mimet": "https://www.carlosmimet.com/", "Jorge Preciado": "https://jorgerpreciado.com/", "guapo.": "https://www.instagram.com/p/DZAycAjDXdP/" },   /* nombre en los créditos → enlace */
      tamano: "m"
    },
    {
      id: "carolina-herrera",
      titulo: "Carolina Herrera — Stallion Leather Sirocco",
      cliente: "Carolina Herrera",
      categoria: "production",
      ano: "2026",
      rol: { en: "Production", es: "Producción", ca: "Producció", fr: "Production" },
      texto: {
        en: "A fragrance decoded. The raw ingredients behind Stallion Leather Sirocco laid out as a naturalist's specimen board: leather, benzoin, date liqueur, black pepper, agarwood.",
        es: "Una fragancia descifrada. Los ingredientes de Stallion Leather Sirocco dispuestos como una lámina de naturalista: cuero, benjuí, licor de dátil, pimienta negra y madera de agar.",
        ca: "Una fragància desxifrada. Els ingredients de Stallion Leather Sirocco disposats com una làmina de naturalista: cuir, benjuí, licor de dàtil, pebre negre i fusta d'agar.",
        fr: "Un parfum décodé. Les ingrédients de Stallion Leather Sirocco disposés comme une planche de naturaliste : cuir, benjoin, liqueur de datte, poivre noir, bois d'agar."
      },
      creditos: [["Client", "Carolina Herrera"], ["Art direction", "Lua Oliver"], ["DoP", "Anna Farré"], ["Production company", "Armando Cacao"]],
      video: "video/carolinaherrera.mp4",
      videoVertical: true,   /* vídeo vertical: misma altura que los demás, en su proporción */
      pie: "still",
      imagenes: ["img/carolinaherrera-1.jpg"],
      vinculos: { "Carolina Herrera": "https://www.carolinaherrera.com", "Lua Oliver": "https://luaoliver.com/" },   /* nombre en los créditos → enlace */
      tamano: "s"
    },
    {
      id: "estrella-damm-merce",
      titulo: "Estrella Damm — Concerts de La Mercè 2025",
      cliente: "Estrella Damm",
      categoria: "production",
      ano: "2025",
      rol: { en: "Agency Producer · Hogarth (WPP)", fr: "Producteur d'agence · Hogarth (WPP)", es: "Productor de agencia · Hogarth (WPP)", ca: "Productor d'agència · Hogarth (WPP)" },
      texto: {
        en: "Estrella Damm opened La Mercè's music programme on Bogatell beach, Barcelona, on 26 September 2025 with Mushka, Rigoberta Bandini and Lia Kali on the Mediterràniament stage. Produced at Hogarth (WPP). Photography by Nerea Coll and Brava Estudio.",
        fr: "Estrella Damm a ouvert la programmation musicale de La Mercè sur la plage du Bogatell, à Barcelone, le 26 septembre 2025, avec Mushka, Rigoberta Bandini et Lia Kali sur la scène Mediterràniament. Produit chez Hogarth (WPP). Photographie de Nerea Coll et Brava Estudio.",
        es: "Estrella Damm inauguró la programación musical de La Mercè en la playa del Bogatell, Barcelona, el 26 de septiembre de 2025, con Mushka, Rigoberta Bandini y Lia Kali en el escenario Mediterràniament. Producido en Hogarth (WPP). Fotografía de Nerea Coll y Brava Estudio.", ca: "Estrella Damm va inaugurar la programació musical de La Mercè a la platja del Bogatell, Barcelona, el 26 de setembre de 2025, amb Mushka, Rigoberta Bandini i Lia Kali a l'escenari Mediterràniament. Produït a Hogarth (WPP). Fotografia de Nerea Coll i Brava Estudio."
      },
      creditos: [["Client", "Estrella Damm"], ["Artists", "Mushka · Rigoberta Bandini · Lia Kali"], ["Venue", "Platja del Bogatell, Barcelona — 26.09.2025"], ["Agency", "Hogarth (WPP)"], ["Account team", "Amanda Bellart · Andrea Gonzalez"], ["Creative team", "Manuel Guillen · Maria Ibarguren · Raül Sánchez"], ["Production team", "Dan Aparicio · Marla Lopez · Susanna Berges"], ["Photography", "Nerea Coll · Brava Estudio"], ["Service production", "småll"]],
      video: "video/merce.mp4",
      poster: "img/merce-inicio.jpg",   /* primer fotograma del vídeo; la foto de Nerea Coll se ve debajo */
      videoEncuadre: "50% 0%",   /* encuadre arriba para no cortar el título */
      pie: { en: "Photo: Nerea Coll · Brava Estudio", es: "Foto: Nerea Coll · Brava Estudio", ca: "Foto: Nerea Coll · Brava Estudio", fr: "Photo : Nerea Coll · Brava Estudio" },
      pies: { "img/merce-estrelladamm.jpg": { en: "Photo: Nerea Coll", es: "Foto: Nerea Coll", ca: "Foto: Nerea Coll", fr: "Photo : Nerea Coll" } },
      imagenes: ["img/merce-estrelladamm.jpg"],
      vinculos: { "Estrella Damm": "https://www.dammcorporate.com/es/estrella-damm-celebra-la-merce-con-mushka-rigoberta-bandini-y-lia-kali", "Brava Estudio": "https://www.instagram.com/brava_es/", "småll": "https://www.smallbcn.com/" },   /* nombre en los créditos → enlace */
      tamano: "m"
    },
    {
      id: "ronda-epica",
      titulo: "Estrella Damm × Blon — Ronda Épica",
      cliente: "Estrella Damm",
      categoria: "production",
      ano: "2025",
      rol: { en: "Co-producer · Hogarth (WPP)", fr: "Coproducteur · Hogarth (WPP)", es: "Coproductor · Hogarth (WPP)", ca: "Coproductor · Hogarth (WPP)" },
      texto: {
        en: "Ronda Épica — Vuelta a casa: a film for Estrella Damm with the artist Blon, celebrating the return home to the Spotify Camp Nou, shot among the fans in the stands. Co-produced at Hogarth (WPP) for VML. Cinematography and film by Istar Gutierrez.",
        fr: "Ronda Épica — Vuelta a casa : un film pour Estrella Damm avec l'artiste Blon, qui célèbre le retour au Spotify Camp Nou, tourné au milieu des supporters dans les tribunes. Coproduit chez Hogarth (WPP) pour VML. Image et réalisation d'Istar Gutierrez.",
        es: "Ronda Épica — Vuelta a casa: una pieza para Estrella Damm con el artista Blon que celebra la vuelta a casa al Spotify Camp Nou, rodada entre la afición en las gradas. Coproducida en Hogarth (WPP) para VML. Dirección de fotografía y filmación de Istar Gutierrez.",
        ca: "Ronda Épica — Vuelta a casa: una peça per a Estrella Damm amb l'artista Blon que celebra la tornada a casa a l'Spotify Camp Nou, rodada entre l'afició a les grades. Coproduïda a Hogarth (WPP) per a VML. Direcció de fotografia i filmació d'Istar Gutierrez."
      },
      creditos: [["Client", "Estrella Damm"], ["Artist", "Blon"], ["Agency", "VML Barcelona"], ["Production", "Hogarth (WPP)"], ["DOP & filmmaker", "Istar Gutierrez"], ["Account team", "Joana Sabartés"], ["Creative team", "Noemí Rebull"], ["Production team", "Dan Aparicio · Susanna Berges"]],
      pie: { en: "Still — Istar Gutierrez", es: "Still — Istar Gutierrez", ca: "Still — Istar Gutierrez", fr: "Still — Istar Gutierrez" },
      pies: { "img/ronda-epica-2.jpg": { en: "Key visual — Estrella Damm × Blon Doblefilo", es: "Key visual — Estrella Damm × Blon Doblefilo", ca: "Key visual — Estrella Damm × Blon Doblefilo", fr: "Key visual — Estrella Damm × Blon Doblefilo" } },
      imagenes: ["img/ronda-epica-2.jpg", "img/ronda-epica-3.jpg", "img/ronda-epica-4.jpg", "img/ronda-epica-5.jpg", "img/ronda-epica-6.jpg"],
      vinculos: { "Estrella Damm": "https://www.estrelladamm.com/", "VML Barcelona": "https://www.vml.com/es/spain", "Istar Gutierrez": "https://www.instagram.com/istargutierrez/", "Blon": "https://www.instagram.com/blon_doblefilo/" },   /* nombre en los créditos → enlace */
      tamano: "m"
    },
    {
      id: "tornem-a-casa",
      titulo: "Estrella Damm × FC Barcelona — Tornem a casa",
      cliente: "Estrella Damm",
      categoria: "production",
      ano: "2025",
      rol: { en: "Co-producer · Hogarth (WPP), in-house production", fr: "Coproducteur · Hogarth (WPP), production interne", es: "Coproductor · Hogarth (WPP), producción interna", ca: "Coproductor · Hogarth (WPP), producció interna" },
      texto: {
        en: "Social mini-campaign for Estrella Damm marking FC Barcelona's return home to the Spotify Camp Nou in November 2025: the Estrella Damm truck arriving at the stadium, the driver among the crates, a chat that answers “where shall we meet?” with “at home” and the Barça crest hanging from the mirror. Co-produced in-house at Hogarth (WPP).",
        fr: "Mini-campagne sociale pour Estrella Damm à l'occasion du retour du FC Barcelone au Spotify Camp Nou en novembre 2025 : le camion Estrella Damm qui arrive au stade, le chauffeur au milieu des caisses, une conversation qui répond « on se retrouve où ? » par « à la maison » et l'écusson du Barça accroché au rétroviseur. Coproduite en interne chez Hogarth (WPP).",
        es: "Mini campaña en redes para Estrella Damm con motivo de la vuelta del FC Barcelona al Spotify Camp Nou en noviembre de 2025: el camión de Estrella Damm llegando al estadio, el conductor entre las cajas, un chat que responde «¿dónde quedamos?» con «en casa» y el escudo del Barça colgado del retrovisor. Coproducida en producción interna en Hogarth (WPP).",
        ca: "Mini campanya a xarxes per a Estrella Damm amb motiu de la tornada del FC Barcelona a l'Spotify Camp Nou el novembre de 2025: el camió d'Estrella Damm arribant a l'estadi, el conductor entre les caixes, un xat que respon «on quedem?» amb «a casa» i l'escut del Barça penjat del retrovisor. Coproduïda en producció interna a Hogarth (WPP)."
      },
      creditos: [["Client", "Estrella Damm"], ["Club", "FC Barcelona"], ["Agency", "VML Barcelona"], ["Account team", "Andrea Gonzalez · Joana Sabartés"], ["Creative team", "Amanda Bellart · Lorena Pedre · Raül Sánchez"], ["Production team", "Dan Aparicio"]],
      pie: "imagen:Estrella Damm",
      imagenes: ["video/tornem-camion.mp4", "img/tornem-1.jpg", "img/tornem-3.jpg"],
      juntas: [["video/tornem-camion.mp4", "img/tornem-1.jpg"]],
      vinculos: { "Estrella Damm": "https://www.estrelladamm.com/", "VML Barcelona": "https://www.vml.com/es/spain" },   /* nombre en los créditos → enlace */
      tamano: "m"
    },
    {
      id: "volldamm",
      titulo: "Voll-Damm × MIRA Festival 2025",
      cliente: "Voll-Damm",
      categoria: "production",
      ano: "2025",
      rol: { en: "Co-Producer · Hogarth (WPP)", es: "Coproductor · Hogarth (WPP)", ca: "Coproductor · Hogarth (WPP)", fr: "Coproducteur · Hogarth (WPP)" },
      texto: {
        en: "Voll-Damm took its “Doble o Nada” motto into digital territory for MIRA Digital Arts Festival 2025 (7–8 November, Fira Montjuïc, Barcelona). A spot directed by Abuela Studio with cinematography by Ariana Oña, co-produced at Hogarth (WPP).",
        es: "Voll-Damm llevó su lema «Doble o Nada» al terreno digital para el MIRA Digital Arts Festival 2025 (7 y 8 de noviembre, Fira Montjuïc, Barcelona). Un spot dirigido por Abuela Studio con fotografía de Ariana Oña, coproducido en Hogarth (WPP).",
        ca: "Voll-Damm va portar el seu lema «Doble o Nada» al terreny digital per al MIRA Digital Arts Festival 2025 (7 i 8 de novembre, Fira Montjuïc, Barcelona). Un espot dirigit per Abuela Studio amb fotografia d'Ariana Oña, coproduït a Hogarth (WPP).",
        fr: "Voll-Damm a porté sa devise « Doble o Nada » sur le terrain numérique pour le MIRA Digital Arts Festival 2025 (7 et 8 novembre, Fira Montjuïc, Barcelone). Un spot réalisé par Abuela Studio, image d'Ariana Oña, coproduit chez Hogarth (WPP)."
      },
      creditos: [["Clients", "MIRA · Voll-Damm"], ["Director", "Abuela Studio"], ["DoP", "Ariana Oña"], ["Agency", "Hogarth (WPP) · VML The Cocktail"], ["Edit & VFX", "Abuela Studio"]],
      video: "https://vimeo.com/1133451661",
      pie: "still",
      pies: { "img/mira-cartel.jpg": "cartel:MIRA 2025", "img/mira-abuela-1.jpg": "imagen:Abuela Studio", "img/mira-abuela-2.jpg": "imagen:Abuela Studio", "video/mira-abuela-clip.mp4": "imagen:Abuela Studio" },
      imagenes: ["img/mira-vimeo.jpg", "img/mira-cartel.jpg", "img/mira-1.jpg", "img/mira-abuela-1.jpg", "img/mira-abuela-2.jpg", "video/mira-abuela-clip.mp4"],
      juntas: [["img/mira-abuela-1.jpg", "img/mira-abuela-2.jpg"]],
      vinculos: { "Ariana Oña": "https://vimeo.com/1133451661" },   /* nombre en los créditos → enlace */
      tamano: "l"
    },
    {
      id: "ordino-arcalis",
      titulo: "Ordino Arcalís — Untameable",
      cliente: "Ordino Arcalís",
      categoria: "production",
      ano: "2025",
      rol: { en: "Co-producer · Voice Over Artist · Hogarth (WPP)", fr: "Coproducteur · Voix off · Hogarth (WPP)", es: "Coproductor · Locutor (voz en off) · Hogarth (WPP)", ca: "Coproductor · Locutor (veu en off) · Hogarth (WPP)" },
      texto: {
        en: "Original composition, sound design and voiceover adaptation in four languages for Ordino Arcalís, the alpine destination in Andorra. Produced at Hogarth (WPP) with MONA Music Studio.",
        fr: "Composition originale, design sonore et adaptation de la voix off en quatre langues pour Ordino Arcalís, station alpine d'Andorre. Produit chez Hogarth (WPP) avec MONA Music Studio.",
        es: "Composición original, diseño sonoro y adaptación de la voz en off a cuatro idiomas para Ordino Arcalís, destino alpino de Andorra. Producido en Hogarth (WPP) con MONA Music Studio.", ca: "Composició original, disseny sonor i adaptació de la veu en off a quatre idiomes per a Ordino Arcalís, destinació alpina d'Andorra. Produït a Hogarth (WPP) amb MONA Music Studio."
      },
      creditos: [["Client", "Ordino Arcalís — Grandvalira Resorts (Andorra)"], ["Agency", "Hogarth (WPP)"], ["Music & sound", "MONA Music Studio"], ["Account team", "Maria Utches"], ["Creative team", "Alba Carbonell · Sergi Rabasa"], ["Production team", "Dan Aparicio · Rebeca Gonzalez · Susanna Berges"]],
      video: "https://www.youtube.com/watch?v=09iQuIkBTcw",
      pieVideo: { en: "Voice over: Dan Aparicio — Catalan and English", es: "Voz en off: Dan Aparicio — catalán e inglés", ca: "Veu en off: Dan Aparicio — català i anglès", fr: "Voix off : Dan Aparicio — catalan et anglais" },
      imagenes: ["img/ordino-arcalis.jpg"],   /* cartel del vídeo; con imagen, el proyecto sale en la portada y el Archivo */
      vinculos: { "MONA Music Studio": "https://monamusic.studio/" },   /* nombre en los créditos → enlace */
      tamano: "m"
    },
    {
      id: "zalando",
      titulo: "Zalando — For All Your Vibes",
      cliente: "Zalando",
      categoria: "direction",
      ano: "2023",
      rol: { en: "Directing team", fr: "Équipe de réalisation", es: "Equipo de dirección", ca: "Equip de direcció" },
      texto: {
        en: "Director Jordan Hemingway journeys in style for Zalando — a bus ride through the city, from window daydreams to street parades. Produced by Diplomats for Convoy, serviced in Spain by NEVADA.",
        fr: "Le réalisateur Jordan Hemingway voyage avec style pour Zalando — un trajet en bus à travers la ville, des rêveries à la fenêtre aux parades de rue. Produit par Diplomats pour Convoy, production exécutive en Espagne par NEVADA.",
        es: "El director Jordan Hemingway viaja con estilo para Zalando — un trayecto en autobús por la ciudad, de las ensoñaciones en la ventanilla a los desfiles en la calle. Producido por Diplomats para Convoy, con service en España de NEVADA.", ca: "El director Jordan Hemingway viatja amb estil per a Zalando — un trajecte en autobús per la ciutat, de les ensonyacions a la finestreta a les desfilades al carrer. Produït per Diplomats per a Convoy, amb service a Espanya de NEVADA."
      },
      creditos: [["Client", "Zalando"], ["Agency", "Convoy"], ["Production", "Diplomats"], ["Director", "Jordan Hemingway"], ["DoP", "Steve Annis"], ["Music & sound", "Tracks & Fields"], ["Service", "NEVADA"]],
      video: "video/zalando.mp4",
      pie: "still",
      pies: { "img/zalando-bts-1.jpg": { en: "BTS", es: "BTS", ca: "BTS", fr: "BTS" }, "img/zalando-bts-2.jpg": { en: "BTS", es: "BTS", ca: "BTS", fr: "BTS" }, "img/zalando-bts-3.jpg": { en: "BTS", es: "BTS", ca: "BTS", fr: "BTS" }, "img/zalando-bts-4.jpg": { en: "BTS", es: "BTS", ca: "BTS", fr: "BTS" }, "img/zalando-bts-5.jpg": { en: "BTS", es: "BTS", ca: "BTS", fr: "BTS" } },
      imagenes: ["img/zalando-4.jpg", "img/zalando-2.jpg", "img/zalando-1.jpg", "img/zalando-3.jpg", "img/zalando-5.jpg", "img/zalando-6.jpg", "img/zalando-7.jpg", "img/zalando-8.jpg", "img/zalando-9.jpg", "img/zalando-bts-1.jpg", "img/zalando-bts-2.jpg", "img/zalando-bts-3.jpg", "img/zalando-bts-4.jpg", "img/zalando-bts-5.jpg"],
      vinculos: { "NEVADA": "https://www.nevada-service.com/" },   /* nombre en los créditos → enlace */
      tamano: "m"
    },
    {
      id: "mrs-davis",
      titulo: "Mrs. Davis",
      cliente: "Peacock",
      categoria: "direction",
      ano: "2023",
      rol: { en: "Camera Trainee · 5 episodes", fr: "Stage caméra · 5 épisodes", es: "Prácticas de cámara · 5 episodios", ca: "Pràctiques de càmera · 5 episodis" },
      texto: {
        en: "Camera department on the series Mrs. Davis, created by Tara Hernandez and Damon Lindelof, during its shoot on location in Spain.",
        fr: "Département caméra de la série Mrs. Davis, créée par Tara Hernandez et Damon Lindelof, pendant son tournage en Espagne.",
        es: "Departamento de cámara de la serie Mrs. Davis, creada por Tara Hernandez y Damon Lindelof, durante su rodaje en España.", ca: "Departament de càmera de la sèrie Mrs. Davis, creada per Tara Hernandez i Damon Lindelof, durant el seu rodatge a Espanya."
      },
      creditos: [["Distribution", "Peacock"], ["Creators", "Tara Hernandez, Damon Lindelof"], ["Executive producers", "Tara Hernandez · Damon Lindelof · Owen Harris · Alethea Jones · Eugene Kelly"], ["Producers", "Tiffany Chung · Louis Shaw Milito · Terri Murphy"], ["Cinematography", "Joe Anderson · Jay Keitel · Xavier Dolléans"], ["Production company", "Warner Bros. Television"], ["Co-production", "Little Bug · White Rabbit Productions"], ["Service production", "Fresco Films"], ["Line producer", "Luis Montalvo"], ["Unit production manager", "Ana Tarbernero"], ["1st AD", "Ana Maluenda"], ["1st AC", "Alfredo Suarez"], ["2nd AC", "Sergio Santana"], ["Gaffer", "Jorge Sacristán"], ["Rigger", "Ferran Parera"], ["Key grip", "Xavi Gordi"], ["Drone pilot", "Brandon Carrera Arias"], ["Drone camera operator", "Alejandro Maestra Segur"], ["Drone assistant", "Xavier Ollé Aguilera"], ["Sound mixer", "Jorge Adrados"], ["Boom operators", "Jamaica Ruiz · Sergi Nogué"], ["Sound utility", "Amaia Yañez"]],
      pie: { en: "On set — Photo by the author", es: "En el rodaje — Foto del autor", ca: "Al rodatge — Foto de l'autor", fr: "Sur le tournage — Photo de l'auteur" },
      pies: { "img/mrsdavis-poster.jpg": "cartel:Peacock", "img/mrsdavis-bts-8.jpg": { en: "BTS", es: "BTS", ca: "BTS", fr: "BTS" }, "img/mrsdavis-bts-9.jpg": { en: "BTS", es: "BTS", ca: "BTS", fr: "BTS" }, "img/mrsdavis-bts-10.jpg": { en: "BTS", es: "BTS", ca: "BTS", fr: "BTS" }, "img/mrsdavis-bts-11.jpg": { en: "BTS", es: "BTS", ca: "BTS", fr: "BTS" }, "img/mrsdavis-bts-12.jpg": { en: "BTS", es: "BTS", ca: "BTS", fr: "BTS" }, "img/mrsdavis-bts-13.jpg": { en: "BTS", es: "BTS", ca: "BTS", fr: "BTS" }, "img/mrsdavis-bts-14.jpg": { en: "BTS", es: "BTS", ca: "BTS", fr: "BTS" }, "img/mrsdavis-bts-16.jpg": { en: "BTS", es: "BTS", ca: "BTS", fr: "BTS" }, "img/mrsdavis-bts-17.jpg": { en: "BTS", es: "BTS", ca: "BTS", fr: "BTS" }, "img/mrsdavis-bts-19.jpg": { en: "BTS", es: "BTS", ca: "BTS", fr: "BTS" } },
      imagenes: ["img/mrsdavis-poster.jpg", "img/mrsdavis-1.jpg", "img/mrsdavis-bts-8.jpg", "img/mrsdavis-bts-9.jpg", "img/mrsdavis-bts-10.jpg", "img/mrsdavis-bts-11.jpg", "img/mrsdavis-bts-12.jpg", "img/mrsdavis-bts-13.jpg", "img/mrsdavis-bts-14.jpg", "img/mrsdavis-bts-16.jpg", "img/mrsdavis-bts-17.jpg", "img/mrsdavis-bts-19.jpg"],
      vinculos: { "titulo": "https://www.imdb.com/title/tt14759574/" },   /* nombre en los créditos → enlace */
      tamano: "s"
    },
    {
      id: "clanes",
      titulo: { en: "Clanes (Gangs of Galicia) — Season 2", es: "Clanes — Temporada 2", ca: "Clanes — Temporada 2", fr: "Clanes (Gangs of Galicia) — Saison 2" },
      cliente: "Netflix",
      categoria: "music-supervision",
      ano: "2026",
      rol: { en: "Music Supervision · MONA Music Studio", fr: "Supervision musicale · MONA Music Studio", es: "Supervisión musical · MONA Music Studio", ca: "Supervisió musical · MONA Music Studio" },
      impacto: { en: "#1 series on Netflix Spain", fr: "Série n°1 sur Netflix Espagne", es: "Serie nº 1 en Netflix España", ca: "Sèrie núm. 1 a Netflix Espanya" },
      texto: {
        en: "Music supervision for Season 2 of Netflix's narco-thriller. We soundtracked Galicia's criminal underworld and the chemistry between Ana and Daniel, curating and licensing local and international records by C. Tangana, T. Rex, The Alan Parsons Project, Billie Eilish and more.",
        fr: "Supervision musicale de la saison 2 du narco-thriller de Netflix. Nous avons mis en musique la pègre galicienne et l'alchimie entre Ana et Daniel, en sélectionnant et licenciant des titres de C. Tangana, T. Rex, The Alan Parsons Project, Billie Eilish et d'autres.",
        es: "Supervisión musical de la segunda temporada del narco-thriller de Netflix. Pusimos música al submundo criminal gallego y a la química entre Ana y Daniel, seleccionando y licenciando temas de C. Tangana, T. Rex, The Alan Parsons Project, Billie Eilish y más.", ca: "Supervisió musical de la segona temporada del narcothriller de Netflix. Vam posar música al submón criminal gallec i a la química entre l'Ana i el Daniel, seleccionant i llicenciant temes de C. Tangana, T. Rex, The Alan Parsons Project, Billie Eilish i més."
      },
      creditos: [["Client", "Netflix"], ["Creator", "Jorge Guerricaechevarría"], ["Cast", "Clara Lago, Tamar Novas"]],
      video: "video/clanes.mp4",
      pie: "cartela",
      imagenes: ["img/clanes-still.jpg"],   /* fotograma de prensa de Netflix (Jaime Olmedo) en lugar del cartel: es la imagen del vídeo (Dan, 04-12-2026) */
      vinculos: { "MONA Music Studio": "https://monamusic.studio/" },   /* nombre en los créditos → enlace */
      tamano: "s"
    },
    {
      id: "marfil",
      titulo: "Enfrentados: Marfil",
      cliente: "Prime Video",
      categoria: "music-supervision",
      ano: "2026",
      rol: { en: "Music Supervision · MONA Music Studio", fr: "Supervision musicale · MONA Music Studio", es: "Supervisión musical · MONA Music Studio", ca: "Supervisió musical · MONA Music Studio" },
      impacto: { en: "#1 on Prime Video in 45 countries within four days · licensed songs on the Shazam Viral Chart", fr: "N°1 sur Prime Video dans 45 pays en quatre jours · titres licenciés dans le Shazam Viral Chart", es: "Nº 1 en Prime Video en 45 países en cuatro días · temas licenciados en la Shazam Viral Chart", ca: "Núm. 1 a Prime Video en 45 països en quatre dies · temes llicenciats a la Shazam Viral Chart" },
      texto: {
        en: "For the feature film Marfil we curated and licensed songs by Fontaines D.C., Stevie Wonder, No Doubt, Jefferson Airplane, Addison Rae and more — a soundtrack moving between romance, tension and attitude. Released worldwide on Prime Video on 9 September 2026.",
        fr: "Pour le long-métrage Marfil, nous avons sélectionné et licencié des titres de Fontaines D.C., Stevie Wonder, No Doubt, Jefferson Airplane, Addison Rae et d'autres — une bande-son entre romance, tension et attitude. Sorti sur Prime Video le 9 septembre 2026.",
        es: "Para el largometraje Marfil seleccionamos y licenciamos temas de Fontaines D.C., Stevie Wonder, No Doubt, Jefferson Airplane, Addison Rae y más — una banda sonora entre el romance, la tensión y la actitud. Estreno mundial en Prime Video el 9 de septiembre de 2026.", ca: "Per al llargmetratge Marfil vam seleccionar i llicenciar temes de Fontaines D.C., Stevie Wonder, No Doubt, Jefferson Airplane, Addison Rae i més — una banda sonora entre el romanticisme, la tensió i l'actitud. Estrena mundial a Prime Video el 9 de setembre de 2026."
      },
      creditos: [["Platform", "Prime Video"], ["Director", "Óscar Pedraza"], ["Production", "Pokeepsie Films"], ["Cast", "Ester Expósito, Hugo Diego García"]],
      video: "video/marfil.mp4",
      pie: "still",
      imagenes: ["img/marfil-still.jpg"],   /* fotograma de prensa de Prime Video en lugar del cartel: es la imagen del vídeo (Dan, 04-12-2026) */
      vinculos: { "titulo": "https://www.imdb.com/title/tt36073210/", "MONA Music Studio": "https://monamusic.studio/" },   /* nombre en los créditos → enlace */
      tamano: "s"
    },
    {
      id: "tale-of-us",
      titulo: "Tale Of Us — ENDLESS",
      cliente: "Deutsche Grammophon",
      categoria: "production",
      ano: "2017",
      rol: { en: "Producer · Fixer · Location Scout — Probation, London", fr: "Producteur · Fixeur · Repérages — Probation, Londres", es: "Productor · Fixer · Localizaciones — Probation, Londres", ca: "Productor · Fixer · Localitzacions — Probation, Londres" },
      texto: {
        en: "Album cover and campaign for ENDLESS, Tale Of Us' debut album on Deutsche Grammophon, photographed by Eliot Lee Hazel: two figures lost in brutalist architecture — concrete, ramps and suspended platforms. I worked as producer, fixer and location scout for Probation, the London agency, alongside its agent Matt Davey: I produced the shoot and scouted the locations.",
        fr: "Pochette et campagne d'ENDLESS, premier album de Tale Of Us chez Deutsche Grammophon, photographiées par Eliot Lee Hazel : deux silhouettes perdues dans une architecture brutaliste — béton, rampes et plateformes suspendues. J'ai travaillé comme producteur, fixeur et repéreur pour Probation, l'agence londonienne, aux côtés de son agent Matt Davey : j'ai produit la séance et repéré les lieux.",
        es: "Portada y campaña de ENDLESS, el primer álbum de Tale Of Us en Deutsche Grammophon, fotografiadas por Eliot Lee Hazel: dos figuras perdidas en arquitectura brutalista — hormigón, rampas y plataformas suspendidas. Trabajé como productor, fixer y location scout para Probation, la agencia de Londres, junto a su agente Matt Davey: produje la sesión y busqué las localizaciones.", ca: "Portada i campanya d'ENDLESS, el primer àlbum de Tale Of Us a Deutsche Grammophon, fotografiades per Eliot Lee Hazel: dues figures perdudes en una arquitectura brutalista — formigó, rampes i plataformes suspeses. Vaig treballar com a productor, fixer i location scout per a Probation, l'agència de Londres, al costat del seu agent Matt Davey: vaig produir la sessió i vaig buscar les localitzacions."
      },
      creditos: [["Artist", "Tale Of Us (Afterlife)"], ["Album", "ENDLESS — 31.03.2017"], ["Label", "Deutsche Grammophon"], ["Photography", "Eliot Lee Hazel"], ["Agency", "Probation, London — agent Matt Davey"], ["Talent agent", "Aurelia S. Ortiz"]],
      pie: "foto:Eliot Lee Hazel",
      pies: { "img/taleofus-endless.jpg": "portada" },
      imagenes: ["img/taleofus-endless.jpg", "img/taleofus-1.jpg", "img/taleofus-10.jpg", "img/taleofus-11.jpg", "img/taleofus-12.jpg", "img/taleofus-2.jpg", "img/taleofus-3.jpg", "img/taleofus-4.jpg", "img/taleofus-5.jpg", "img/taleofus-6.jpg", "img/taleofus-7.jpg", "img/taleofus-8.jpg", "img/taleofus-9.jpg"],
      juntas: [["img/taleofus-endless.jpg", "img/taleofus-1.jpg"], ["img/taleofus-10.jpg", "img/taleofus-11.jpg"], ["img/taleofus-12.jpg", "img/taleofus-2.jpg"], ["img/taleofus-3.jpg", "img/taleofus-4.jpg"], ["img/taleofus-5.jpg", "img/taleofus-6.jpg"], ["img/taleofus-7.jpg", "img/taleofus-8.jpg"]],   /* todas las fotos en dos columnas */
      vinculos: { "Deutsche Grammophon": "https://www.deutschegrammophon.com/en/catalogue/products/endless-tale-of-us-2271", "Eliot Lee Hazel": "https://www.eliotleehazel.com/tale-of-us/", "Probation": "https://www.probationagency.com/" },   /* nombre en los créditos → enlace */
      tamano: "l"
    },
    {
      id: "hinds",
      titulo: "Hinds — VIVA HINDS",
      cliente: "Hinds",
      categoria: "production",
      ano: "2024",
      rol: { en: "Producer · Representing Noah Pharrell", fr: "Producteur · Représentation de Noah Pharrell", es: "Productor · Representante de Noah Pharrell", ca: "Productor · Representant de Noah Pharrell" },
      texto: {
        en: "Album cover for VIVA HINDS, photographed by Noah Pharrell. As Noah's representative, I produced the cover shoot.",
        fr: "Pochette de l'album VIVA HINDS, photographiée par Noah Pharrell. En tant qu'agent de Noah, j'ai produit la séance.",
        es: "Portada del álbum VIVA HINDS, fotografiada por Noah Pharrell. Como representante de Noah, produje la sesión de portada.", ca: "Portada de l'àlbum VIVA HINDS, fotografiada per Noah Pharrell. Com a representant del Noah, vaig produir la sessió de portada."
      },
      creditos: [["Artist", "Hinds"], ["Album", "VIVA HINDS"], ["Photography", "Noah Pharrell"]],
      pie: "foto:Noah Pharrell",
      pies: { "img/hinds-2.jpg": "portada", "img/hinds-3.jpg": "portada" },
      imagenes: ["img/hinds-1.jpg", "img/hinds-2.jpg", "img/hinds-3.jpg"],
      vinculos: { "Hinds": "https://linktr.ee/HindsBand_", "Noah Pharrell": "https://noahpharrell.com/" },   /* nombre en los créditos → enlace */
      tamano: "m"
    },
    {
      id: "peter-doherty",
      titulo: "Peter Doherty, The Libertines & The Puta Madres",
      cliente: "Peter Doherty / The Libertines / The Puta Madres",
      categoria: "production",
      ano: "2023 – 2025",
      rol: { en: "Music Promoter · Producer · Poetry & performance curation", fr: "Promoteur musical · Producteur · Curation poétique et performative", es: "Promotor musical · Productor · Curaduría poética y performativa", ca: "Promotor musical · Productor · Curadoria poètica i performativa" },
      texto: {
        en: "Music promotion for Peter Doherty and The Libertines, alongside the production and management of The Puta Madres, a band developed from its inception. Poetic and performative curation at Vida Festival and Paral·lel 62, including poetry readings and live presentations of original work.",
        fr: "Promotion musicale pour Peter Doherty et The Libertines, ainsi que la production et le management de The Puta Madres, un groupe développé dès sa conception. Curation poétique et performative au Vida Festival et à Paral·lel 62, avec des lectures de poésie et des présentations en direct d'œuvres originales.",
        es: "Promoción musical para Peter Doherty y The Libertines, junto a la producción y gestión de The Puta Madres, banda desarrollada desde su concepción. Curaduría poética y performativa en Vida Festival y Paral·lel 62, con lecturas de poesía y presentaciones en directo de obra original.",
        ca: "Promoció musical per a Peter Doherty i The Libertines, juntament amb la producció i la gestió de The Puta Madres, banda desenvolupada des de la concepció. Curadoria poètica i performativa al Vida Festival i a Paral·lel 62, amb lectures de poesia i presentacions en directe d'obra original."
      },
      creditos: [["Artists", "Peter Doherty · The Libertines · The Puta Madres"], ["Stages", "Vida Festival · Paral·lel 62 (Primavera Sound) · FIB · Sala Sidecar"], ["Photography", "Will Baldwin"]],
      pie: "foto:Will Baldwin",
      imagenes: ["img/doherty-9.jpg", "img/doherty-2.jpg", "img/doherty-3.jpg", "img/doherty-7.jpg"],
      vinculos: { "Peter Doherty": "https://peterdoherty.strap-originals.com/", "The Puta Madres": "https://open.spotify.com/intl-es/artist/0lptzuVPvuFDXk3WNIfTv3", "The Libertines": "https://www.thelibertines.com/" },   /* nombre en los créditos → enlace */
      tamano: "l"
    },
    {
      id: "rait",
      titulo: "RAIT × The Lazy Jesus — Sala Taro",
      cliente: "RAIT",
      categoria: "production",
      ano: "2024",
      rol: { en: "Promoter · Artist manager for The Lazy Jesus", es: "Promotor · Representante de The Lazy Jesus", ca: "Promotor · Representant de The Lazy Jesus", fr: "Promoteur · Manager de The Lazy Jesus" },
      texto: {
        en: "A series of nights curated by the Ukrainian producer The Lazy Jesus at Sala Taro, Barcelona: roots, urban ethnic sounds and global futurism woven into drum 'n' bass, breaks, footwork and bass. I promoted the series and managed The Lazy Jesus.",
        es: "Ciclo de noches comisariado por el productor ucraniano The Lazy Jesus en la Sala Taro de Barcelona: raíces, sonidos urbanos étnicos y futurismo global entretejidos con drum 'n' bass, breaks, footwork y bass. Promoví el ciclo y representé a The Lazy Jesus.",
        ca: "Cicle de nits comissariat pel productor ucraïnès The Lazy Jesus a la Sala Taro de Barcelona: arrels, sons urbans ètnics i futurisme global entreteixits amb drum 'n' bass, breaks, footwork i bass. Vaig promoure el cicle i vaig representar The Lazy Jesus.",
        fr: "Cycle de soirées curaté par le producteur ukrainien The Lazy Jesus à la Sala Taro, Barcelone : racines, sons urbains ethniques et futurisme global tissés avec la drum 'n' bass, les breaks, le footwork et la bass. J'ai promu le cycle et été le manager de The Lazy Jesus."
      },
      creditos: [["Curation", "The Lazy Jesus"], ["Line-up (1st edition)", "Bass Resistance · Jehia · Opoku · The Lazy Jesus"], ["Line-up (2nd edition)", "Eyra · Mooki6 · Muna Khaled · The Lazy Jesus"], ["Genres", "Bass · Breakbeat"], ["VJ", "Magister of Magic"], ["Venue", "Sala Taro, Barcelona"], ["Producer (Sala Taro)", "Josep Comas"], ["Sound engineering", "Nara is Neus"]],
      pie: "imagen:The Lazy Jesus",
      imagenes: ["img/rait-montaje.jpg"],
      pies: { "img/rait-montaje.jpg": { en: "Image: The Lazy Jesus · Sala Taro", es: "Imagen: The Lazy Jesus · Sala Taro", ca: "Imatge: The Lazy Jesus · Sala Taro", fr: "Image : The Lazy Jesus · Sala Taro" } },
      vinculos: { "The Lazy Jesus": "https://thelazyjesus.bandcamp.com/", "Magister of Magic": "https://www.instagram.com/magister_of_magic/", "Josep Comas": "https://www.instagram.com/__amiga/", "Nara is Neus": "https://nara-is-neus.com" },   /* nombre en los créditos → enlace */
      tamano: "m"
    },
    {
      id: "lamanso",
      titulo: "Milu Brega × La Manso",
      cliente: "La Manso",
      categoria: "music-supervision",
      ano: "2024",
      rol: { en: "Music Supervisor · Music curation", es: "Supervisor musical · Comisariado musical", ca: "Supervisor musical · Comissariat musical", fr: "Superviseur musical · Curation musicale" },
      texto: {
        en: "Music supervision for a collaborative editorial video project conceived, produced and art-directed by Milu Brega. The prototype comprises three short films featuring dice, a jigsaw puzzle and a Rubik’s cube played with in the sunlight, with La Manso rings adorning the hands. La Manso forms part of Brega’s broader creative and curatorial vision for the project.",
        es: "Supervisión musical de un proyecto de vídeo editorial colaborativo concebido, producido y con dirección de arte de Milu Brega. El prototipo reúne tres piezas breves con dados, un puzle y un cubo de Rubik con los que se juega bajo la luz del sol, con anillos de La Manso adornando las manos. La Manso forma parte de la visión creativa y curatorial más amplia de Brega para el proyecto.",
        ca: "Supervisió musical d'un projecte de vídeo editorial col·laboratiu concebut, produït i amb direcció d'art de Milu Brega. El prototip reuneix tres peces breus amb daus, un trencaclosques i un cub de Rubik amb què es juga sota la llum del sol, amb anells de La Manso adornant les mans. La Manso forma part de la visió creativa i curatorial més àmplia de Brega per al projecte.",
        fr: "Supervision musicale d'un projet vidéo éditorial collaboratif conçu, produit et dirigé artistiquement par Milu Brega. Le prototype réunit trois courts films avec des dés, un puzzle et un Rubik's cube avec lesquels on joue au soleil, les mains ornées de bagues La Manso. La Manso s'inscrit dans la vision créative et curatoriale plus large de Brega pour le projet."
      },
      creditos: [["Client", "La Manso", "https://lamanso.shop/"], ["Production & art direction", "Milu Brega", "https://www.instagram.com/emilia.brega/"], ["Format", { en: "Prototype — 3 videos", es: "Prototipo — 3 vídeos", ca: "Prototip — 3 vídeos", fr: "Prototype — 3 vidéos" }]],
      videos: [
        { src: "video/lamanso-dados.mp4", poster: "img/lamanso-dados.jpg" },
        { src: "video/lamanso-puzzle.mp4", poster: "img/lamanso-puzzle.jpg" },
        { src: "video/lamanso-rubik.mp4", poster: "img/lamanso-rubik.jpg" }
      ],
      pieVideos: { en: "Directed and produced by Milu Brega", es: "Dirigido y producido por Milu Brega", ca: "Dirigit i produït per Milu Brega", fr: "Réalisé et produit par Milu Brega" },
      imagenes: ["img/lamanso-portada.jpg", "img/lamanso-dados.jpg", "img/lamanso-puzzle.jpg", "img/lamanso-rubik.jpg"],
      soloPortada: true,
      tamano: "s"
    },
    {
      id: "the-traitors",
      titulo: "The Traitors España",
      cliente: "HBO Max",
      categoria: "art",
      ano: "2023",
      rol: { en: "Art Department", fr: "Département artistique", es: "Departamento de arte", ca: "Departament d'art" },
      texto: {
        en: "Art department on The Traitors España, the reality competition hosted by Juanra Bonet in which a group of 'faithfuls' try to unmask the 'traitors' among them. Shot in Madrid, 2023.",
        fr: "Département artistique de The Traitors España, le jeu de téléréalité présenté par Juanra Bonet où les « fidèles » tentent de démasquer les « traîtres ». Tourné à Madrid en 2023.",
        es: "Departamento de arte de The Traitors España, el concurso presentado por Juanra Bonet en el que un grupo de «fieles» intenta descubrir a los «traidores». Rodado en Madrid en 2023.", ca: "Departament d'art de The Traitors España, el concurs presentat per Juanra Bonet en què un grup de «fidels» intenta descobrir els «traïdors». Rodat a Madrid el 2023."
      },
      creditos: [["Client", "HBO Max"], ["Service production", "Nia San Juan & Tinet Rubira"], ["Host", "Juanra Bonet"], ["Location", "Madrid"]],
      pie: "cartel:HBO Max",
      pies: { "img/traitors-bts-1.jpg": { en: "BTS", es: "BTS", ca: "BTS", fr: "BTS" }, "img/traitors-bts-2.jpg": { en: "BTS", es: "BTS", ca: "BTS", fr: "BTS" }, "img/traitors-bts-3.jpg": { en: "BTS", es: "BTS", ca: "BTS", fr: "BTS" }, "img/traitors-bts-4.jpg": { en: "BTS", es: "BTS", ca: "BTS", fr: "BTS" } },
      imagenes: ["img/traitors-max.jpg", "img/traitors-bts-1.jpg", "img/traitors-bts-2.jpg", "img/traitors-bts-3.jpg", "img/traitors-bts-4.jpg"],
      vinculos: { "titulo": "https://www.imdb.com/title/tt21272398/" },   /* nombre en los créditos → enlace */
      tamano: "s"
    },
    {
      id: "fantastix",
      titulo: "Fantàstix del Super3 — La fàbrica de la imaginació",
      cliente: "Grup Transversal × 3Cat",
      categoria: "production",
      ano: "2026",
      rol: { en: "Freelance Production Coordinator · Music Supervision · Sound Design", fr: "Coordinateur de production freelance · Supervision musicale · Design sonore", es: "Coordinador de producción freelance · Supervisión musical · Diseño sonoro", ca: "Coordinador de producció freelance · Supervisió musical · Disseny sonor" },
      texto: {
        en: "Produced by Transversal for 3Cat (TV3). Sound design and music supervision, together with the studio Dichosa Música, for the Fantàstix advertising spot and the immersive space. In parallel, involvement in producing the launch commercial and the audiovisual pieces for this immersive, interactive experience for families, which brings the Super3 universe into the physical world in a 2,000 m² space next to the Sagrada Família in Barcelona, combining storytelling, set design, immersive technology and 4D effects.",
        fr: "Production de Transversal pour 3Cat (TV3). Sonorisation et supervision musicale, avec le studio Dichosa Música, du spot publicitaire de Fantàstix et de l'espace immersif. En parallèle, participation à la production du film de lancement et des pièces audiovisuelles de cette expérience immersive et interactive pour les familles, qui transpose l'univers du Super3 dans le monde physique, dans un espace de 2 000 m² près de la Sagrada Família à Barcelone, entre récit, scénographie, technologie immersive et effets 4D.",
        es: "Producción de Transversal para 3Cat (TV3). Sonorización y supervisión musical, junto al estudio Dichosa Música, del spot publicitario de Fantàstix y del espacio inmersivo. En paralelo, participación en la producción del anuncio de lanzamiento y de las piezas audiovisuales de esta experiencia inmersiva e interactiva para familias, que traslada el universo del Super3 al mundo físico en un espacio de 2.000 m² junto a la Sagrada Família de Barcelona, combinando narrativa, escenografía, tecnología inmersiva y efectos 4D.",
        ca: "Producció de Transversal per a 3Cat (TV3). Sonorització i supervisió musical, amb l'estudi Dichosa Música, de l'espot publicitari de Fantàstix i de l'espai immersiu. En paral·lel, participació en la producció de l'anunci de llançament i de les peces audiovisuals d'aquesta experiència immersiva i interactiva per a famílies, que trasllada l'univers del Super3 al món físic en un espai de 2.000 m² al costat de la Sagrada Família de Barcelona, combinant narrativa, escenografia, tecnologia immersiva i efectes 4D."
      },
      creditos: [["Client", "Grup Transversal × 3Cat"], ["Venue", "Barcelona — 2,000 m²"], ["Music supervision", "Dichosa"], ["Production & sound design", "Dichosa · Joan Manel Fortun · Juaco Molins"], ["Production (Transversal)", "Laura Guinovart"], ["Head of production (Transversal)", "Georgina Altarriba"], ["Production assistant", "Ramon Pons"], ["Creative team", "Ferran Esquirol · Gemma Adell · Maria Claustre Colell"], ["Assistant direction", "Sara Garcia Sors"], ["Spot — director", "Miguel Martínez"], ["DoP", "Felipe Contreras"], ["Sound", "Pol Romano"], ["Gaffer", "Geraldo Souza"], ["Camera assistant", "Camille Irrgang"], ["Sparks", "Ana Fernández · Edinaldo Ferreira Beneyto"], ["DIT", "Joel Badia"], ["Stills", "Jordi Garcia Coll"]],
      pie: "imagen:Grup Transversal · 3Cat",
      pies: { "img/fantastix-cartel.jpg": "cartel", "img/fantastix-vilaweb.jpg": "imagen:VilaWeb", "img/fantastix-timeout.jpg": "imagen:Time Out Barcelona" },
      imagenes: ["img/fantastix-cartel.jpg", "img/fantastix-vilaweb.jpg", "img/fantastix-timeout.jpg"],
      vinculos: { "Grup Transversal": "https://www.gruptransversal.com/es/experiencias-inmersivas/fantastix-del-super3-la-fabrica-de-la-imaginacion/", "Dichosa": "https://www.dichosamusica.com/" },   /* nombre en los créditos → enlace */
      tamano: "m"
    },
    {
      id: "nivea",
      titulo: "NIVEA Q10 & NIVEA Derma",
      cliente: "NIVEA",
      categoria: "production",
      ano: "2022",
      rol: { en: "Production", fr: "Production", es: "Producción", ca: "Producció" },
      texto: {
        en: "Campaign for NIVEA Q10 and NIVEA Derma, directed by Hans Emanuel with cinematography by Aril Wretblad. Produced by Casta Diva and serviced in Barcelona by La Cosa.",
        fr: "Campagne pour NIVEA Q10 et NIVEA Derma, réalisée par Hans Emanuel, image d'Aril Wretblad. Produite par Casta Diva, production exécutive à Barcelone par La Cosa.",
        es: "Campaña para NIVEA Q10 y NIVEA Derma, dirigida por Hans Emanuel con fotografía de Aril Wretblad. Producida por Casta Diva y con service en Barcelona de La Cosa.", ca: "Campanya per a NIVEA Q10 i NIVEA Derma, dirigida per Hans Emanuel amb fotografia d'Aril Wretblad. Produïda per Casta Diva i amb service a Barcelona de La Cosa."
      },
      creditos: [["Client", "NIVEA — Q10 & Derma"], ["Director", "Hans Emanuel"], ["1st AD", "Silvia Martínez"], ["DoP", "Aril Wretblad"], ["Production", "Casta Diva"], ["Service production", "La Cosa"]],
      pie: "still",
      imagenes: ["img/nivea-1.jpg"],
      tamano: "s"
    },
    {
      id: "colacao",
      titulo: "ColaCao — #NoParesDeSerÚnic@",
      cliente: "ColaCao",
      categoria: "direction",
      ano: "2023",
      rol: { en: "Steadicam", es: "Steadicam", ca: "Steadicam", fr: "Steadicam" },
      texto: {
        en: "Spot for ColaCao directed by Calorro and produced by Smile.",
        es: "Spot para ColaCao dirigido por Calorro y producido por Smile.",
        ca: "Espot per a ColaCao dirigit per Calorro i produït per Smile.",
        fr: "Spot pour ColaCao réalisé par Calorro et produit par Smile."
      },
      creditos: [["Director", "Calorro"], ["Production", "Smile"], ["DoP", "Carles Galí"], ["Steadicam", "Chiqui de Palma"]],
      video: "video/colacao.mp4",
      pie: "still",
      imagenes: ["img/colacao-1.jpg", "img/colacao-2.jpg", "img/colacao-3.jpg", "img/colacao-4.jpg"],
      tamano: "m"
    },
    {
      id: "el-prat",
      titulo: "El Prat Film Commission",
      cliente: "El Prat Film Commission",
      categoria: "production",
      ano: "",
      rol: { en: "Production Manager", es: "Jefe de producción", ca: "Cap de producció", fr: "Directeur de production" },
      texto: {
        en: "El Prat de Llobregat as a film set: a spot to bring shoots to the city.",
        es: "El Prat de Llobregat como plató: un spot para atraer rodajes a la ciudad.",
        ca: "El Prat de Llobregat com a plató: un espot per atreure rodatges a la ciutat.",
        fr: "El Prat de Llobregat comme plateau : un spot pour attirer les tournages dans la ville."
      },
      creditos: [["Director", "Xavi Esteban Casas"], ["Executive production", "Antivaho"], ["Assistant director & casting", "Lía Pérez Cruz"], ["Production coordinator", "Georgina Altarriba"], ["Editing", "Jaume Martí"]],
      pie: { en: "Location — El Prat de Llobregat", es: "Localización — El Prat de Llobregat", ca: "Localització — El Prat de Llobregat", fr: "Lieu de tournage — El Prat de Llobregat" },
      pies: { "img/prat-casa-1.jpg": { en: "Photo: Dan Aparicio", es: "Foto: Dan Aparicio", ca: "Foto: Dan Aparicio", fr: "Photo : Dan Aparicio" }, "img/prat-casa-3.jpg": { en: "Photo: Dan Aparicio", es: "Foto: Dan Aparicio", ca: "Foto: Dan Aparicio", fr: "Photo : Dan Aparicio" }, "img/prat-casa-2.jpg": { en: "Photo: Dan Aparicio", es: "Foto: Dan Aparicio", ca: "Foto: Dan Aparicio", fr: "Photo : Dan Aparicio" }, "img/prat-casa-4.jpg": { en: "Photo: Dan Aparicio", es: "Foto: Dan Aparicio", ca: "Foto: Dan Aparicio", fr: "Photo : Dan Aparicio" }, "img/prat-playa.jpg": { en: "Photo: Lía Pérez Cruz", es: "Foto: Lía Pérez Cruz", ca: "Foto: Lía Pérez Cruz", fr: "Photo : Lía Pérez Cruz" } },
      imagenes: ["img/prat-1.jpg", "img/prat-casa-1.jpg", "img/prat-casa-3.jpg", "img/prat-casa-2.jpg", "img/prat-casa-4.jpg", "img/prat-playa.jpg"],
      vinculos: { "Antivaho": "https://antivahocine.com/" },   /* nombre en los créditos → enlace */
      tamano: "l"
    },
    {
      id: "geointeractiva",
      titulo: "Geointeractiva",
      cliente: "Geointeractiva",
      categoria: "art",
      ano: "2026",
      rol: { en: "Co-founder · Creative Director · Project Manager · Co-developer", fr: "Cofondateur · Directeur créatif · Project Manager · Codéveloppeur", es: "Cofundador · Director creativo · Project Manager · Codesarrollador", ca: "Cofundador · Director creatiu · Project Manager · Codesenvolupador" },
      rolIndice: { en: "Co-founder · Creative Director", fr: "Cofondateur · Directeur créatif", es: "Cofundador · Director creativo", ca: "Cofundador · Director creatiu" },   /* en la portada y el Archivo, rol abreviado */
      texto: {
        en: "Geointeractiva carries printed school cartography into the digital classroom: a vector map viewer with layers, tools and games for reading territory. The idea dates back to 2012, born from classroom wall maps; the new phase redraws the product, its identity and its website.",
        fr: "Geointeractiva fait passer la cartographie scolaire imprimée dans la classe numérique : une visionneuse de cartes vectorielles avec couches, outils et jeux pour lire le territoire. L'idée remonte à 2012, née des cartes murales ; la nouvelle étape redessine le produit, son identité et son site.",
        es: "Geointeractiva lleva la cartografía escolar impresa al aula digital: un visor de mapas vectoriales con capas, herramientas y juegos para leer el territorio. La idea se remonta a 2012 y nace de los murales de pared; la nueva etapa redibuja el producto, su identidad y su web.",
        ca: "Geointeractiva porta la cartografia escolar impresa a l'aula digital: un visor de mapes vectorials amb capes, eines i jocs per llegir el territori. La idea es remunta al 2012 i neix dels murals de paret; la nova etapa redibuixa el producte, la identitat i la web."
      },
      creditos: [["Co-authors", "Carmentxu Magallón · Jordi Alastruey · Pere Moron Alemany"], ["Web", "geointeractiva.com"]],
      pies: {
        "img/geointeractiva-visor.jpg": { en: "Viewer · globe, dark mode", fr: "Visionneuse · globe, mode sombre", es: "Visor · globo, modo oscuro", ca: "Visor · globus, mode fosc" },
        "img/geointeractiva-mural.jpg": { en: "Printed wall map · South America", fr: "Carte murale imprimée · Amérique du Sud", es: "Mural impreso · América del Sur", ca: "Mural imprès · Amèrica del Sud" },
        "img/geointeractiva-mexico.jpg": { en: "Vector cartography · Mexico, physical", fr: "Cartographie vectorielle · Mexique physique", es: "Cartografía vectorial · México físico", ca: "Cartografia vectorial · Mèxic físic" },
        "img/geointeractiva-juegos.jpg": { en: "Games · the Andes", fr: "Jeux · les Andes", es: "Juegos · los Andes", ca: "Jocs · els Andes" },
        "img/geointeractiva-pacifico.jpg": { en: "Vector cartography · the Pacific", fr: "Cartographie vectorielle · le Pacifique", es: "Cartografía vectorial · el Pacífico", ca: "Cartografia vectorial · el Pacífic" },
        "img/geointeractiva-banderas.jpg": { en: "Games · flags and names", fr: "Jeux · drapeaux et noms", es: "Juegos · banderas y nombres", ca: "Jocs · banderes i noms" }
      },
      imagenes: ["img/geointeractiva-visor.jpg", "img/geointeractiva-mural.jpg", "img/geointeractiva-mexico.jpg", "img/geointeractiva-juegos.jpg", "img/geointeractiva-pacifico.jpg", "img/geointeractiva-banderas.jpg"],
      opacidadPlena: ["img/geointeractiva-mural.jpg"],
      vinculos: { "geointeractiva.com": "https://www.geointeractiva.com" },   /* nombre en los créditos → enlace */
      tamano: "m"
    },
    {
      id: "isea",
      titulo: "ISEA2022 Barcelona — Possibles",
      cliente: "ISEA International",
      categoria: "art",
      ano: "2022",
      rol: { en: "Creative Copywriter", fr: "Concepteur-rédacteur", es: "Copywriter creativo", ca: "Copywriter creatiu" },
      texto: {
        en: "Creative copywriting for ISEA2022 Barcelona, the 27th International Symposium on Electronic Art (10 – 16 June 2022) and its first European edition in over a decade, led by the UOC under the theme “Possibles”. An open call of 1,100 proposals shaped a programme of more than 140 papers, artist talks, workshops, screenings and performances at the CCCB, with keynotes by Christl Baur, Joan Fontcuberta, Olga Goriunova and Ricard Solé. More than 80 works spread across Arts Santa Mònica, the Recinte Modernista de Sant Pau, La Capella and Cal Massó in Reus, alongside the second Summit on New Media Art Archiving at MACBA, Barcelona's first drone show and an extended programme in ten Catalan cities.",
        es: "Copywriting creativo para ISEA2022 Barcelona, el 27.º Simposio Internacional de Arte Electrónico (10 – 16 de junio de 2022) y su primera edición europea en más de una década, impulsada por la UOC bajo el lema «Possibles». Una convocatoria abierta de 1.100 propuestas dio forma a un programa de más de 140 ponencias, charlas de artistas, talleres, proyecciones y performances en el CCCB, con conferencias de Christl Baur, Joan Fontcuberta, Olga Goriunova y Ricard Solé. Más de 80 obras se repartieron entre Arts Santa Mònica, el Recinte Modernista de Sant Pau, La Capella y Cal Massó, en Reus, junto a la segunda Cumbre sobre Archivo de Arte de los Nuevos Medios en el MACBA, el primer espectáculo de drones de Barcelona y un programa extendido en diez ciudades catalanas.",
        ca: "Copywriting creatiu per a ISEA2022 Barcelona, el 27è Simposi Internacional d'Art Electrònic (10 – 16 de juny de 2022) i la seva primera edició europea en més d'una dècada, impulsada per la UOC sota el lema «Possibles». Una convocatòria oberta de 1.100 propostes va donar forma a un programa de més de 140 ponències, xerrades d'artistes, tallers, projeccions i performances al CCCB, amb conferències de Christl Baur, Joan Fontcuberta, Olga Goriunova i Ricard Solé. Més de 80 obres es van repartir entre Arts Santa Mònica, el Recinte Modernista de Sant Pau, La Capella i Cal Massó, a Reus, al costat de la segona Cimera sobre Arxiu d'Art dels Nous Mitjans al MACBA, el primer espectacle de drons de Barcelona i un programa estès a deu ciutats catalanes.",
        fr: "Rédaction créative pour ISEA2022 Barcelona, 27e Symposium international d'art électronique (10 – 16 juin 2022) et sa première édition européenne depuis plus de dix ans, portée par l'UOC sous le thème « Possibles ». Un appel ouvert de 1 100 propositions a dessiné un programme de plus de 140 communications, rencontres d'artistes, ateliers, projections et performances au CCCB, avec des conférences de Christl Baur, Joan Fontcuberta, Olga Goriunova et Ricard Solé. Plus de 80 œuvres se sont réparties entre Arts Santa Mònica, le Recinte Modernista de Sant Pau, La Capella et Cal Massó à Reus, aux côtés du deuxième Sommet sur l'archivage de l'art des nouveaux médias au MACBA, du premier spectacle de drones de Barcelone et d'un programme étendu dans dix villes catalanes."
      },
      creditos: [["Symposium", "ISEA2022 Barcelona — 27th International Symposium on Electronic Art"], ["Dates", "10 – 16.06.2022"], ["Organisers", "UOC · Ajuntament de Barcelona · Generalitat de Catalunya"], ["Venues", "MACBA · CCCB · Arts Santa Mònica · Recinte Modernista de Sant Pau"], ["Artistic committee", "Irma Vilà · Pau Alsina · Pau Waelder · Tere Badia · Vicente Matallana"]],
      pie: "cartel",
      pies: {
        "img/isea-santpau.jpg": { en: "Recinte Modernista de Sant Pau", es: "Recinte Modernista de Sant Pau", ca: "Recinte Modernista de Sant Pau", fr: "Recinte Modernista de Sant Pau" },
        "img/isea-capella.jpg": { en: "What Is Possible and What Is Not — La Capella, Barcelona", es: "What Is Possible and What Is Not — La Capella, Barcelona", ca: "What Is Possible and What Is Not — La Capella, Barcelona", fr: "What Is Possible and What Is Not — La Capella, Barcelone" },
        "img/isea-beep.jpg": { en: "BEEPCollection: Origins — Cal Massó, Reus", es: "BEEPCollection: Origins — Cal Massó, Reus", ca: "BEEPCollection: Origins — Cal Massó, Reus", fr: "BEEPCollection: Origins — Cal Massó, Reus" },
        "img/isea-tapestry.jpg": { en: "The Tapestry: Past and Possibility in the History of Magic — Peter Anders", es: "The Tapestry: Past and Possibility in the History of Magic — Peter Anders", ca: "The Tapestry: Past and Possibility in the History of Magic — Peter Anders", fr: "The Tapestry: Past and Possibility in the History of Magic — Peter Anders" },
        "img/isea-performance.jpg": "imagen:CCCB",
        "img/isea-3.jpg": { en: "Last Breaths — Linda Dement, Paul Brown & Carmine Gentile, Sant Pau", es: "Last Breaths — Linda Dement, Paul Brown y Carmine Gentile, Sant Pau", ca: "Last Breaths — Linda Dement, Paul Brown i Carmine Gentile, Sant Pau", fr: "Last Breaths — Linda Dement, Paul Brown et Carmine Gentile, Sant Pau" }
      },
      imagenes: ["img/isea-portada.jpg", "img/isea-santpau.jpg", "img/isea-performance.jpg", "img/isea-3.jpg", "img/isea-capella.jpg", "img/isea-beep.jpg", "img/isea-tapestry.jpg"],
      vinculos: { "ISEA2022 Barcelona": "https://www.cccb.org/es/w/ciclos/isea2022-barcelona" },   /* nombre en los créditos → enlace */
      tamano: "s"
    },
    {
      id: "loop",
      titulo: "LOOP Barcelona 2016 — Faraway, So Close!",
      tituloIndice: "LOOP Barcelona",   /* título abreviado solo en el Archivo */
      cliente: "LOOP Barcelona",
      categoria: "art",
      ano: "2016",
      rol: { en: "Creative Copywriter · Communications Department", fr: "Concepteur-rédacteur · Service communication", es: "Copywriter creativo · Departamento de comunicación", ca: "Copywriter creatiu · Departament de comunicació" },
      rolIndice: { en: "Creative Copywriter", fr: "Concepteur-rédacteur", es: "Copywriter creativo", ca: "Copywriter creatiu" },   /* en el Archivo, sin el departamento */
      texto: {
        en: "Creative copywriter in the communications department of LOOP Barcelona 2016, the festival and fair devoted to the moving image. That year's edition, \u201c(video)art & cinema. Faraway, So Close!\u201d, looked at what separates and what joins artists' video and cinema. I prepared content for the festival guide: the Fair's list of 47 works and their galleries, the maps of more than 70 venues across six areas of the city, the exhibition calendar and the route of artist-run spaces.",
        fr: "Concepteur-rédacteur au service communication de LOOP Barcelona 2016, festival et foire consacrés à l'image en mouvement. L'édition, \u00ab (video)art & cinema. Faraway, So Close! \u00bb, interrogeait ce qui sépare et ce qui unit la vidéo d'artiste et le cinéma. J'ai préparé les contenus du guide du festival : la liste des 47 œuvres de la Foire et de leurs galeries, les plans de plus de 70 lieux répartis dans six zones de la ville, le calendrier des expositions et le parcours des espaces autogérés.",
        es: "Copywriter creativo en el departamento de comunicación de LOOP Barcelona 2016, el festival y feria dedicados a la imagen en movimiento. La edición, \u00ab(video)art & cinema. Faraway, So Close!\u00bb, exploraba lo que separa y lo que une el vídeo de artista y el cine. Preparé contenidos de la guía del festival: el listado de las 47 obras de la Feria y sus galerías, los mapas de más de 70 espacios repartidos en seis zonas de la ciudad, el calendario de exposiciones y la ruta de espacios autogestionados.",
        ca: "Copywriter creatiu al departament de comunicació de LOOP Barcelona 2016, el festival i fira dedicats a la imatge en moviment. L'edició, \u00ab(video)art & cinema. Faraway, So Close!\u00bb, explorava allò que separa i allò que uneix el vídeo d'artista i el cinema. Vaig preparar continguts de la guia del festival: el llistat de les 47 obres de la Fira i les seves galeries, els mapes de més de 70 espais repartits en sis zones de la ciutat, el calendari d'exposicions i la ruta d'espais autogestionats."
      },
      creditos: [["Festival", "LOOP Barcelona 2016 — 26.05 – 10.06.2016"], ["Fair", "LOOP Fair — 02 – 04.06.2016"], ["Theme", "(video)art & cinema. Faraway, So Close!"], ["Artistic director", "Conrado Uribe"], ["Communication & curatorial team", "Anna Penalva Halpin · Carolina Ciuti · Victoria Sacco"]],
      pie: "guia:LOOP Barcelona 2016",
      imagenes: ["img/loop-1.jpg", "img/loop-2.jpg", "img/loop-3.jpg"],
      vinculos: { "LOOP Barcelona": "https://loop-barcelona.com" },   /* nombre en los créditos → enlace */
      soloEnFicha: ["Theme", "Fair"],   /* el lema y la feria solo se ven dentro de la ficha */
      tamano: "s"
    },
    {
      id: "rocio-santa-cruz",
      titulo: "RocioSantaCruz · ArtsLibris Barcelona 2023",
      cliente: "RocioSantaCruz",
      categoria: "art",
      ano: "2023",
      rol: { en: "Gallerist · ArtsLibris production", fr: "Galeriste · Production d'ArtsLibris", es: "Galerista · Producción de ArtsLibris", ca: "Galerista · Producció d'ArtsLibris" },
      texto: {
        en: "Gallerist at RocioSantaCruz, a gallery of more than 300 m² on Gran Via in Barcelona devoted to photography, experimental film, archives and artists' publications, representing artists such as ORLAN, Colita, Pilar Aymerich, Ouka Leele, Marcel Giró and Palmira Puig. During that time the gallery opened Pintadas. 1976\u20131979, Manel Armengol's photographs of political graffiti from the Spanish Transition (10.06 – 09.09.2023, with Ojos de Buey). I also collaborated on the production of ArtsLibris Barcelona 2023, the 14th edition of the international fair of artists' publications founded by Rocío Santa Cruz: around a hundred publishers at the Mercat de Sant Antoni, 9 – 11 June 2023.",
        fr: "Galeriste chez RocioSantaCruz, une galerie de plus de 300 m² sur la Gran Via de Barcelone consacrée à la photographie, au cinéma expérimental, aux archives et aux publications d'artistes, qui représente notamment ORLAN, Colita, Pilar Aymerich, Ouka Leele, Marcel Giró et Palmira Puig. Pendant cette période, la galerie a présenté Pintadas. 1976\u20131979, les photographies de Manel Armengol sur les graffitis politiques de la Transition espagnole (10.06 – 09.09.2023, avec Ojos de Buey). J'ai aussi collaboré à la production d'ArtsLibris Barcelona 2023, 14e édition de la foire internationale des publications d'artistes fondée par Rocío Santa Cruz : une centaine d'éditeurs au Mercat de Sant Antoni, du 9 au 11 juin 2023.",
        es: "Galerista en RocioSantaCruz, una galería de más de 300 m² en la Gran Via de Barcelona dedicada a la fotografía, el cine experimental, los archivos y las publicaciones de artista, que representa a artistas como ORLAN, Colita, Pilar Aymerich, Ouka Leele, Marcel Giró y Palmira Puig. Durante esa etapa, la galería inauguró Pintadas. 1976\u20131979, las fotografías de Manel Armengol sobre las pintadas políticas de la Transición (10.06 – 09.09.2023, con Ojos de Buey). También colaboré en la producción de ArtsLibris Barcelona 2023, la 14.ª edición de la feria internacional de publicaciones de artista fundada por Rocío Santa Cruz: un centenar de editoriales en el Mercat de Sant Antoni, del 9 al 11 de junio de 2023.",
        ca: "Galerista a RocioSantaCruz, una galeria de més de 300 m² a la Gran Via de Barcelona dedicada a la fotografia, el cinema experimental, els arxius i les publicacions d'artista, que representa artistes com ORLAN, Colita, Pilar Aymerich, Ouka Leele, Marcel Giró i Palmira Puig. Durant aquella etapa, la galeria va inaugurar Pintadas. 1976\u20131979, les fotografies de Manel Armengol sobre les pintades polítiques de la Transició (10.06 – 09.09.2023, amb Ojos de Buey). També vaig col·laborar en la producció d'ArtsLibris Barcelona 2023, la 14a edició de la fira internacional de publicacions d'artista fundada per Rocío Santa Cruz: un centenar d'editorials al Mercat de Sant Antoni, del 9 a l'11 de juny de 2023."
      },
      creditos: [["Gallery", "RocioSantaCruz — Gran Via 627, Barcelona"], ["Fair", "ArtsLibris Barcelona 2023 — Mercat de Sant Antoni"], ["Director", "Rocío Santa Cruz"]],
      pie: "vista:Manel Armengol, Pintadas. 1976–1979",
      pies: {
        "img/rocio-santa-cruz-5.jpg": { en: "ArtsLibris 2023 edition — gloves", es: "Edición ArtsLibris 2023 — guantes", ca: "Edició ArtsLibris 2023 — guants", fr: "Édition ArtsLibris 2023 — gants" },
        "img/rocio-santa-cruz-3.jpg": "foto:Manel Armengol",
        "img/rocio-santa-cruz-4.jpg": "cartel:ArtsLibris Barcelona 2023"
      },
      imagenes: ["img/rocio-santa-cruz-5.jpg", "img/rocio-santa-cruz-1.jpg", "img/rocio-santa-cruz-2.jpg", "img/rocio-santa-cruz-3.jpg", "img/rocio-santa-cruz-4.jpg"],
      vinculos: { "RocioSantaCruz": "https://rociosantacruz.com", "ArtsLibris": "https://artslibris.cat" },   /* nombre en los créditos → enlace */
      tamano: "s"
    },
    {
      id: "fousion",
      titulo: "Spring Spirits — Fousion Gallery",
      tituloIndice: "Fousion Gallery",   /* título abreviado solo en el Archivo */
      cliente: "Fousion Gallery",
      categoria: "art",
      ano: "2024",
      rol: { en: "Art Curator · Gallerist", fr: "Commissaire · Galeriste", es: "Comisario · Galerista", ca: "Comissari · Galerista" },
      texto: {
        en: "Group exhibition at Fousion Gallery, Barcelona (18.04 – 01.06.2024, extended until 20 July): a journey through contemporary surrealism, urban illustrative art and abstract graffiti, with Alberto de Blobs, Bruno Pontiroli, David de la Mano, Dilka Bear, Dunja Janković, Ilia Mayer, Julia Benz, Kenor, Miss Van, Mono Cieza, O.Two, Peca, Phil Ashcroft, Poe de Laf, Samuel Salcedo, SheOne, Txemy, Victor Castillo and Will Barras.",
        fr: "Exposition collective à la Fousion Gallery, Barcelone (18.04 – 01.06.2024, prolongée jusqu'au 20 juillet) : un parcours entre surréalisme contemporain, art urbain illustratif et graffiti abstrait, avec Alberto de Blobs, Bruno Pontiroli, David de la Mano, Dilka Bear, Dunja Janković, Ilia Mayer, Julia Benz, Kenor, Miss Van, Mono Cieza, O.Two, Peca, Phil Ashcroft, Poe de Laf, Samuel Salcedo, SheOne, Txemy, Victor Castillo et Will Barras.",
        es: "Exposición colectiva en Fousion Gallery, Barcelona (18.04 – 01.06.2024, prorrogada hasta el 20 de julio): un recorrido por el surrealismo contemporáneo, el arte urbano ilustrativo y el grafiti abstracto, con Alberto de Blobs, Bruno Pontiroli, David de la Mano, Dilka Bear, Dunja Janković, Ilia Mayer, Julia Benz, Kenor, Miss Van, Mono Cieza, O.Two, Peca, Phil Ashcroft, Poe de Laf, Samuel Salcedo, SheOne, Txemy, Victor Castillo y Will Barras.",
        ca: "Exposició col·lectiva a Fousion Gallery, Barcelona (18.04 – 01.06.2024, prorrogada fins al 20 de juliol): un recorregut pel surrealisme contemporani, l'art urbà il·lustratiu i el grafit abstracte, amb Alberto de Blobs, Bruno Pontiroli, David de la Mano, Dilka Bear, Dunja Janković, Ilia Mayer, Julia Benz, Kenor, Miss Van, Mono Cieza, O.Two, Peca, Phil Ashcroft, Poe de Laf, Samuel Salcedo, SheOne, Txemy, Victor Castillo i Will Barras."
      },
      creditos: [["Gallery", "Fousion Gallery — c/ Comerç 15-B, Barcelona"], ["Gallerists & curators", "Betty Bigas · Jasmin Waschl"]],
      pie: "cartel",
      imagenes: ["img/fousion-spring-spirits.jpg", "img/fousion-whisper-visions.jpg"],
      vinculos: { "Fousion Gallery": "https://fousiongallery.com/en", "Betty Bigas": "https://www.bettybigas.com/" },   /* nombre en los créditos → enlace */
      tamano: "s"
    },
    {
      id: "cosmic-ray",
      titulo: "The Death of a Cosmic Ray — Anthology of Death Poems",
      cliente: "Galerie Podchod",
      categoria: "art",
      ano: "2025",
      rol: { en: "Text curation", fr: "Curation des textes", es: "Curaduría de textos", ca: "Curadoria de textos" },
      texto: {
        en: "Co-curation of the anthology of poems accompanying Kai Landre Strauss's installation and performance “The Death of a Cosmic Ray”, presented at Galerie Podchod within the collective exhibition “Wounded Bodies” (18.09 – 30.10.2025).",
        es: "Cocomisariado de la antología de poemas que acompañaba la instalación y performance «The Death of a Cosmic Ray» de Kai Landre Strauss, presentada en Galerie Podchod dentro de la exposición colectiva «Wounded Bodies» (18.09 – 30.10.2025).",
        ca: "Cocomissariat de l'antologia de poemes que acompanyava la instal·lació i performance «The Death of a Cosmic Ray» de Kai Landre Strauss, presentada a Galerie Podchod dins l'exposició col·lectiva «Wounded Bodies» (18.09 – 30.10.2025).",
        fr: "Co-commissariat de l'anthologie de poèmes accompagnant l'installation et la performance « The Death of a Cosmic Ray » de Kai Landre Strauss, présentée à la Galerie Podchod dans l'exposition collective « Wounded Bodies » (18.09 – 30.10.2025)."
      },
      creditos: [["Artist", "Kai Landre Strauss"], ["Venue", "Galerie Podchod — Wounded Bodies"], ["Poems", "jovendelaperla · Adriana Petit · eeveezayas · Dan Aparicio · Pepa"], ["Graphic design", "Pepa"]],
      pie: { en: "The anthology — Galerie Podchod", es: "La antología — Galerie Podchod", ca: "L'antologia — Galerie Podchod", fr: "L'anthologie — Galerie Podchod" },
      imagenes: ["img/cosmicray-1.jpg", "img/cosmicray-2.jpg", "img/cosmicray-3.jpg"],
      vinculos: { "Kai Landre Strauss": "https://www.instagram.com/p/DOvzLICjBl2/" },   /* nombre en los créditos → enlace */
      tamano: "s"
    },
    {
      id: "tfm-esdi",
      titulo: "Un martillo y mala hierba — Punk, techno y nuevos naturalismos relacionales",
      cliente: "ESDi · Universitat Ramon Llull",
      categoria: "art",
      ano: "2023",
      rol: { en: "Curator · Essay and curatorial proposal (MA thesis)", es: "Comisario · Ensayo y propuesta curatorial (TFM)", ca: "Comissari · Assaig i proposta curatorial (TFM)", fr: "Commissaire · Essai et proposition curatoriale (mémoire de master)" },
      texto: {
        en: "If gender theories have moved beyond rhetorical frameworks and political struggles to become philosophical positions in their own right, art offers a space in which their epistemological potential can be explored. This work examines the relationships between the present and its historical references.\n\nMusic and listening resist being reduced to a stable, autonomous field of study. This exhibition brings together the agents, spaces and institutions that shape artistic culture, often disconnected from their social and cultural contexts. It explores the relationships between technology and art, science and anthropology, ethics and aesthetics, approaching music as an anthropological expression of the bonds between human beings and their environments.\n\nMedia are not merely technical or technological tools; they also shape the ways in which knowledge is produced and understood. Music, in particular, can challenge established categories and open up new ways of thinking. Drawing on Deleuze and Guattari’s notion of the “tangle of aberrant lines”, music becomes a medium through which to question established ideas of beauty and explore forms of experience that exist beyond normative frameworks.\n\nThe question is not whether techno or punk can survive as fashion, but how they might function as aesthetic practices in the service of politics, philosophy and anthropology. By examining the networks of relations between human and non-human agents, we can better understand how aesthetic and political forms emerge and transform. Such an approach may offer new ways of thinking about coexistence beyond the human-centred perspective.\n\nThe aim is to approach art as a living, relational practice: one that, beyond proposing, becomes a space of reference for the problems and possibilities that shape life, always collective.",
        es: "Si las teorías de género han trascendido los marcos retóricos y las luchas políticas hasta convertirse en posiciones filosóficas por derecho propio, el arte ofrece un espacio en el que explorar su potencial epistemológico. Este trabajo examina las relaciones entre el presente y sus referencias históricas.\n\nLa música y la escucha se resisten a quedar reducidas a un campo de estudio estable y autónomo. Esta exposición reúne a los agentes, espacios e instituciones que conforman la cultura artística, a menudo desconectados de sus contextos sociales y culturales. Explora las relaciones entre tecnología y arte, ciencia y antropología, ética y estética, y se acerca a la música como expresión antropológica de los vínculos entre el ser humano y su entorno.\n\nLos medios no son solo herramientas técnicas o tecnológicas: también moldean la manera en que se produce y se entiende el conocimiento. La música, en particular, puede cuestionar las categorías establecidas y abrir nuevas formas de pensar. A partir de la noción de Deleuze y Guattari del «enmarañado de líneas aberrantes», la música se convierte en un medio desde el que cuestionar las ideas establecidas de belleza y explorar formas de experiencia que existen más allá de los marcos normativos.\n\nLa pregunta no es si el techno o el punk pueden sobrevivir como moda, sino cómo podrían funcionar como prácticas estéticas al servicio de la política, la filosofía y la antropología. Al examinar las redes de relaciones entre agentes humanos y no humanos, podemos entender mejor cómo surgen y se transforman las formas estéticas y políticas. Un enfoque así puede abrir nuevas maneras de pensar la convivencia más allá de la perspectiva centrada en lo humano.\n\nEl objetivo es abordar el arte como una práctica viva y relacional: una práctica que, más allá de proponer, deviene un espacio de referencia para los problemas y las posibilidades que dan forma a la vida, siempre colectiva.",
        ca: "Si les teories de gènere han transcendit els marcs retòrics i les lluites polítiques fins a convertir-se en posicions filosòfiques per dret propi, l'art ofereix un espai on explorar-ne el potencial epistemològic. Aquest treball examina les relacions entre el present i les seves referències històriques.\n\nLa música i l'escolta es resisteixen a quedar reduïdes a un camp d'estudi estable i autònom. Aquesta exposició aplega els agents, espais i institucions que configuren la cultura artística, sovint desconnectats dels seus contextos socials i culturals. Explora les relacions entre tecnologia i art, ciència i antropologia, ètica i estètica, i s'acosta a la música com a expressió antropològica dels vincles entre l'ésser humà i el seu entorn.\n\nEls mitjans no són només eines tècniques o tecnològiques: també modelen la manera com es produeix i s'entén el coneixement. La música, en particular, pot qüestionar les categories establertes i obrir noves maneres de pensar. A partir de la noció de Deleuze i Guattari de l'«embolic de línies aberrants», la música esdevé un mitjà des del qual qüestionar les idees establertes de bellesa i explorar formes d'experiència que existeixen més enllà dels marcs normatius.\n\nLa pregunta no és si el techno o el punk poden sobreviure com a moda, sinó com podrien funcionar com a pràctiques estètiques al servei de la política, la filosofia i l'antropologia. Examinant les xarxes de relacions entre agents humans i no humans, podem entendre millor com sorgeixen i es transformen les formes estètiques i polítiques. Un enfocament així pot obrir noves maneres de pensar la convivència més enllà de la perspectiva centrada en l'humà.\n\nL'objectiu és abordar l'art com una pràctica viva i relacional: una pràctica que, més enllà de proposar, esdevé un espai de referència per als problemes i les possibilitats que donen forma a la vida, sempre col·lectiva.",
        fr: "Si les théories du genre ont dépassé les cadres rhétoriques et les luttes politiques pour devenir des positions philosophiques à part entière, l'art offre un espace où explorer leur potentiel épistémologique. Ce travail examine les relations entre le présent et ses références historiques.\n\nLa musique et l'écoute résistent à toute réduction à un champ d'étude stable et autonome. Cette exposition réunit les agents, les espaces et les institutions qui façonnent la culture artistique, souvent déconnectés de leurs contextes sociaux et culturels. Elle explore les relations entre technologie et art, science et anthropologie, éthique et esthétique, en abordant la musique comme une expression anthropologique des liens entre les êtres humains et leur environnement.\n\nLes médias ne sont pas seulement des outils techniques ou technologiques : ils façonnent aussi la manière dont le savoir est produit et compris. La musique, en particulier, peut remettre en question les catégories établies et ouvrir de nouvelles manières de penser. En s'appuyant sur la notion d'« enchevêtrement de lignes aberrantes » de Deleuze et Guattari, la musique devient un médium à travers lequel interroger les idées établies du beau et explorer des formes d'expérience qui existent au-delà des cadres normatifs.\n\nLa question n'est pas de savoir si la techno ou le punk peuvent survivre comme mode, mais comment ils pourraient fonctionner comme pratiques esthétiques au service de la politique, de la philosophie et de l'anthropologie. En examinant les réseaux de relations entre agents humains et non humains, nous pouvons mieux comprendre comment les formes esthétiques et politiques émergent et se transforment. Une telle approche peut ouvrir de nouvelles manières de penser la coexistence au-delà de la perspective centrée sur l'humain.\n\nL'objectif est d'aborder l'art comme une pratique vivante et relationnelle : une pratique qui, au-delà de proposer, devient un espace de référence pour les problèmes et les possibilités qui façonnent la vie, toujours collective."
      },
      creditos: [["Programme", { en: "MA Digital Art & New Media Curatorship — ESDi · URL", es: "Máster en Comisariado de Arte Digital y Nuevos Medios — ESDi · URL", ca: "Màster en Comissariat d'Art Digital i Nous Mitjans — ESDi · URL", fr: "Master en commissariat d'art numérique et nouveaux médias — ESDi · URL" }], ["Tutor", "Óscar Abril Ascaso", "https://es.wikipedia.org/wiki/%C3%93scar_Abril_Ascaso"], ["Coordination & jury", "Clara Laguillo · Victoria Saco Monje · Bani Brusadin"], ["Artists", "Huaquian Zang · Candela Capitán · Víctor Pallarés · Lolo & Sosaku · Arnau Sala Saez"], ["Academics", "Óscar Abril Ascaso · David G. Torres · Oriol Rosell · Chantal Maillard · Paul B. Preciado · Servando Rocha"]],
      pie: "propuesta",
      pies: {
        "img/tfm-spoerri.jpg": { en: "Daniel Spoerri, Eaten by Marcel Duchamp, 1964", es: "Daniel Spoerri, Eaten by Marcel Duchamp, 1964", ca: "Daniel Spoerri, Eaten by Marcel Duchamp, 1964", fr: "Daniel Spoerri, Eaten by Marcel Duchamp, 1964" },
        "img/tfm-bussotti.jpg": { en: "Graphic score of “XIV piano piece for David Tudor 4” by Sylvano Bussotti, 1959 (based on his own drawing from 1949) — from “Rhizome”, Capitalism and Schizophrenia, Deleuze and Guattari", es: "Partitura gráfica de «XIV piano piece for David Tudor 4», de Sylvano Bussotti, 1959 (basada en un dibujo suyo de 1949) — extraída de «Rizoma», Capitalismo y esquizofrenia, Deleuze y Guattari", ca: "Partitura gràfica de «XIV piano piece for David Tudor 4», de Sylvano Bussotti, 1959 (basada en un dibuix seu de 1949) — extreta de «Rizoma», Capitalisme i esquizofrènia, Deleuze i Guattari", fr: "Partition graphique de « XIV piano piece for David Tudor 4 » de Sylvano Bussotti, 1959 (d'après un dessin de 1949) — extraite de « Rhizome », Capitalisme et schizophrénie, Deleuze et Guattari" }
      },
      imagenes: ["img/tfm-portada.jpg", "img/tfm-spoerri.jpg", "img/tfm-bussotti.jpg"],   /* portada, texto de sala, Spoerri y Bussotti en columna, e Interlocutores al final */
      ensayoTras: "img/tfm-portada.jpg",   /* el texto de sala, debajo de la portada roja */
      textoCabecera: {"es": "Una acción que converge el formato académico de la mesa redonda y el performativo del happening para acercar un planteamiento de base crítica y teórica, a una posición más relacional que disponga la producción de motores de decisión colectiva con la finalidad de una identidad emancipada en aras de un autogobierno de lo estético.\n\n*Jornadas de reflexión en torno a algunos de los límites del ser provocados por las tecnologías.*", "ca": "Una acció que fa convergir el format acadèmic de la taula rodona i el performatiu del happening per apropar un plantejament de base crítica i teòrica a una posició més relacional, que disposi la producció de motors de decisió col·lectiva amb la finalitat d'una identitat emancipada en favor d'un autogovern de l'estètic.\n\n*Jornades de reflexió entorn d'alguns dels límits de l'ésser provocats per les tecnologies.*", "en": "An action that brings together the academic format of the round table and the performative format of the happening, moving a critical and theoretical approach towards a more relational position: one that sets in motion engines of collective decision-making, aiming at an emancipated identity for the sake of a self-governance of the aesthetic.\n\n*Days of reflection on some of the limits of being brought about by technologies.*", "fr": "Une action qui fait converger le format académique de la table ronde et le format performatif du happening, pour rapprocher une démarche critique et théorique d'une position plus relationnelle, qui mette en place des moteurs de décision collective en vue d'une identité émancipée, au nom d'une autogestion de l'esthétique.\n\n*Journées de réflexion autour de certaines des limites de l'être provoquées par les technologies.*"},   /* texto de las jornadas, junto al título, en el hueco libre del texto de sala */
      laminas: {   /* texto de las diapositivas convertido en texto de la web */
        fin: [
          { titulo: {"es": "Interlocutores", "ca": "Interlocutors", "en": "Interlocutors", "fr": "Interlocuteurs"}, columnas: [{"es": "**Chantal Maillard:** Por su aportación a una solución político-estética del conflicto.\n\n**David G. Torres:** como crítico especializado en la estética del punk y comisario con una experiencia directa en una propuesta curatorial en torno a la temática de la exposición aquí tratada.\n\n**Oriol Rosell:** por su conocimiento del panorama musical actual y las distintas teorías filosóficas tangentes.\n\n**Óscar Abril Ascaso:** como tutor del master, como jefe de mesa del dispositivo *mesa-gastronómica*, y por su experiencia y conocimiento curatorial del arte performático y de la música-electrónica.\n\n**Paul B. Preciado:** Por su agudo análisis político y epistemológico de la actualidad.\n\n**Servando Rocha:** Por su arqueología de los movimientos disidentes como elemento indispensable para articular el martillo invisible que es el arte.", "ca": "**Chantal Maillard:** per la seva aportació a una solució politicoestètica del conflicte.\n\n**David G. Torres:** com a crític especialitzat en l'estètica del punk i comissari amb una experiència directa en una proposta curatorial entorn de la temàtica de l'exposició aquí tractada.\n\n**Oriol Rosell:** pel seu coneixement del panorama musical actual i de les diverses teories filosòfiques tangents.\n\n**Óscar Abril Ascaso:** com a tutor del màster, com a cap de taula del dispositiu *taula-gastronòmica*, i per la seva experiència i coneixement curatorial de l'art performatiu i de la música electrònica.\n\n**Paul B. Preciado:** per la seva aguda anàlisi política i epistemològica de l'actualitat.\n\n**Servando Rocha:** per la seva arqueologia dels moviments dissidents com a element indispensable per articular el martell invisible que és l'art.", "en": "**Chantal Maillard:** for her contribution towards a political-aesthetic resolution of conflict.\n\n**David G. Torres:** as a critic specialising in punk aesthetics and a curator with direct experience of a curatorial proposal on the theme of this exhibition.\n\n**Oriol Rosell:** for his knowledge of today's music scene and of the various tangential philosophical theories.\n\n**Óscar Abril Ascaso:** as the master's tutor, as head of the table of the *gastronomic-table* device, and for his curatorial experience and knowledge of performance art and electronic music.\n\n**Paul B. Preciado:** for his sharp political and epistemological analysis of the present.\n\n**Servando Rocha:** for his archaeology of dissident movements as an essential element in articulating the invisible hammer that is art.", "fr": "**Chantal Maillard :** pour sa contribution à une résolution politico-esthétique du conflit.\n\n**David G. Torres :** en tant que critique spécialisé dans l'esthétique punk et commissaire ayant une expérience directe d'une proposition curatoriale sur le thème de l'exposition.\n\n**Oriol Rosell :** pour sa connaissance de la scène musicale actuelle et des différentes théories philosophiques tangentes.\n\n**Óscar Abril Ascaso :** en tant que tuteur du master, chef de table du dispositif *table-gastronomique*, et pour son expérience et sa connaissance curatoriale de l'art performatif et de la musique électronique.\n\n**Paul B. Preciado :** pour son analyse politique et épistémologique aiguë de l'actualité.\n\n**Servando Rocha :** pour son archéologie des mouvements dissidents, élément indispensable pour articuler le marteau invisible qu'est l'art."}, {"es": "El minimalismo glitch y su articulación como dispositivo existencial en la obra sonora de **Arnau Sala Saez.**\n\nDe la relación entre la teoría del cuerpo sin órganos y las nuevas epistemologías de género y su relación con la obra de **Candela Capitán.**\n\nEn torno al Fun Palace de **Huaquian Zang** y su relación con la estética del ludismo experimental y político.\n\nDe la relación escultórica, arquitectónica y media del sonido en la obra de **Lolo & Sosaku.**\n\nSobre la antítesis el punk como teoría aceleracionista y antisistema en la obra de **Victor Pallarés.**", "ca": "El minimalisme glitch i la seva articulació com a dispositiu existencial en l'obra sonora d'**Arnau Sala Saez.**\n\nDe la relació entre la teoria del cos sense òrgans i les noves epistemologies de gènere, i el seu vincle amb l'obra de **Candela Capitán.**\n\nEntorn del Fun Palace de **Huaquian Zang** i la seva relació amb l'estètica del ludisme experimental i polític.\n\nDe la relació escultòrica, arquitectònica i mediàtica del so en l'obra de **Lolo & Sosaku.**\n\nSobre l'antítesi del punk com a teoria acceleracionista i antisistema en l'obra de **Victor Pallarés.**", "en": "Glitch minimalism and its articulation as an existential device in the sound work of **Arnau Sala Saez.**\n\nOn the relationship between the theory of the body without organs and the new epistemologies of gender, and its bearing on the work of **Candela Capitán.**\n\nOn the Fun Palace by **Huaquian Zang** and its relationship with the aesthetics of experimental and political play.\n\nOn the sculptural, architectural and media dimensions of sound in the work of **Lolo & Sosaku.**\n\nOn the antithesis of punk as accelerationist and anti-system theory in the work of **Victor Pallarés.**", "fr": "Le minimalisme glitch et son articulation comme dispositif existentiel dans l'œuvre sonore d'**Arnau Sala Saez.**\n\nSur la relation entre la théorie du corps sans organes et les nouvelles épistémologies du genre, et son lien avec l'œuvre de **Candela Capitán.**\n\nAutour du Fun Palace de **Huaquian Zang** et de sa relation avec l'esthétique du ludisme expérimental et politique.\n\nSur la dimension sculpturale, architecturale et médiatique du son dans l'œuvre de **Lolo & Sosaku.**\n\nSur l'antithèse du punk comme théorie accélérationniste et antisystème dans l'œuvre de **Victor Pallarés.**"}] }
        ]
      },
      firmaTexto: { en: "Wall text — Dan Aparicio, ESDi, Barcelona, 18 January 2023", es: "Texto de sala — Dan Aparicio, ESDi, Barcelona, 18 de enero de 2023", ca: "Text de sala — Dan Aparicio, ESDi, Barcelona, 18 de gener de 2023", fr: "Texte de salle — Dan Aparicio, ESDi, Barcelone, 18 janvier 2023" },
      opacidadFotos: 0.8,   /* diapositivas de la propuesta, algo atenuadas */
      opacidadPlena: ["img/tfm-portada.jpg"],   /* la portada, con el mismo grano y tono que su vista en el Archivo */
      tamano: "s"
    },
    {
      id: "lovage",
      titulo: { en: "LOVAGE × POGLIA — Villa Braggiotti, Florence", es: "LOVAGE × POGLIA — Villa Braggiotti, Florencia", ca: "LOVAGE × POGLIA — Villa Braggiotti, Florència", fr: "LOVAGE × POGLIA — Villa Braggiotti, Florence" },
      cliente: "Le Fawnhawk",
      categoria: "culinary",
      ano: "2026",
      rol: { en: "Sous Chef", fr: "Sous-chef", es: "Segundo de cocina (sous chef)", ca: "Segon de cuina (sous chef)" },
      texto: {
        en: "LOVAGE is a culinary events project by Petecia Le Fawnhawk and Eliot Lee Hazel that brings photography, design and the table together. This edition, the LOVAGE luncheon, was made with Max Poglia: a long black-and-white table beneath the cascading tablecloth installation by Le Fawnhawk, Petecia's multimedia artist persona.",
        es: "LOVAGE es una propuesta de producción de eventos culinarios de Petecia Le Fawnhawk y Eliot Lee Hazel que reúne fotografía, diseño y mesa. Esta edición, el luncheon de LOVAGE, se hizo junto a Max Poglia: una larga mesa en blanco y negro bajo la instalación de mantel en cascada de Le Fawnhawk, la persona artística multimedia de Petecia.",
        ca: "LOVAGE és una proposta de producció d'esdeveniments culinaris de Petecia Le Fawnhawk i Eliot Lee Hazel que aplega fotografia, disseny i taula. Aquesta edició, el luncheon de LOVAGE, es va fer amb Max Poglia: una llarga taula en blanc i negre sota la instal·lació d'estovalles en cascada de Le Fawnhawk, la persona artística multimèdia de Petecia.",
        fr: "LOVAGE est un projet d'événements culinaires de Petecia Le Fawnhawk et Eliot Lee Hazel qui réunit photographie, design et table. Cette édition, le luncheon LOVAGE, a été réalisée avec Max Poglia : une longue table en noir et blanc sous l'installation de nappe en cascade de Le Fawnhawk, la persona artistique multimédia de Petecia."
      },
      creditos: [["Concept & installation", "Le Fawnhawk"], ["Location", "Villa Braggiotti"], ["Chef", "Eliot Lee Hazel"], ["Producer", "McLean Haws"], ["Executive production", "Mark Maggiori · Petecia Le Fawnhawk"], ["Collaboration", { en: "Max Poglia — knife designer and maker", es: "Max Poglia — diseñador y artesano de cuchillos", ca: "Max Poglia — dissenyador i artesà de ganivets", fr: "Max Poglia — designer et artisan coutelier" }], ["Photography", "Michelle Faucheux"]],
      vinculos: { "Villa Braggiotti": "https://www.villabraggiotti.com/", "Le Fawnhawk": "https://www.instagram.com/lefawnhawk/", "Max Poglia": "https://poglia.com/", "Mark Maggiori": "https://markmaggiori.com/" },
      soloEnFicha: ["Photography"],   /* la fotografía solo se cita dentro de la ficha */   /* nombre en los créditos → enlace */
      pie: "foto:Michelle Faucheux",
      pies: { "img/lovage-carta.jpg": { en: "Photo: Michelle Faucheux", es: "Foto: Michelle Faucheux", ca: "Foto: Michelle Faucheux", fr: "Photo : Michelle Faucheux" } },
      imagenes: ["img/lovage-1.jpg", "img/lovage-equipo.jpg", "img/lovage-carta.jpg", "img/lovage-4.jpg", "img/lovage-6.jpg"],
      tamano: "m"
    },
    {
      id: "les-cols",
      titulo: "Les Cols",
      cliente: "Les Cols",
      categoria: "culinary",
      ano: "2019 – 2020",
      rol: { en: "Sous Chef", fr: "Sous-chef", es: "Segundo de cocina (sous chef)", ca: "Segon de cuina (sous chef)" },
      texto: {
        en: "I cooked at Les Cols, Fina Puigdevall's two-Michelin-star restaurant in Olot, set in a space by RCR Arquitectes. A kitchen rooted in the volcanic landscape of La Garrotxa and the cycle of the seasons — a culinary background I read as an anthropologist: food as territory, ritual and memory.",
        fr: "J'ai cuisiné aux Les Cols, le restaurant deux étoiles de Fina Puigdevall à Olot, dans un espace signé RCR Arquitectes. Une cuisine ancrée dans le paysage volcanique de la Garrotxa et le cycle des saisons — un parcours culinaire que je lis en anthropologue : la nourriture comme territoire, rituel et mémoire.",
        es: "Cociné en Les Cols, el restaurante de dos estrellas Michelin de Fina Puigdevall en Olot, en un espacio de RCR Arquitectes. Una cocina enraizada en el paisaje volcánico de La Garrotxa y el ciclo de las estaciones — una formación culinaria que leo como antropólogo: la comida como territorio, ritual y memoria.", ca: "Vaig cuinar a Les Cols, el restaurant de dues estrelles Michelin de Fina Puigdevall a Olot, en un espai de RCR Arquitectes. Una cuina arrelada al paisatge volcànic de la Garrotxa i al cicle de les estacions — una formació culinària que llegeixo com a antropòleg: el menjar com a territori, ritual i memòria."
      },
      creditos: [["Chefs", "Fina Puigdevall · Cristina Puigvert · Jordi Arroyo · Martina Puigvert"], ["Sommelier", "Carlota Puigvert"], ["Venue", "Restaurant Les Cols (★★ Michelin), Olot"], ["Architecture", "RCR"]],
      pie: "imagen:Les Cols",
      pies: { "img/lescols-cocina.jpg": "imagen:Arquitectura Viva" },
      imagenes: ["img/lescols-1.jpg", "img/lescols-cocina.jpg", "img/lescols-6.jpg"],
      vinculos: { "titulo": "https://www.lescols.com/es/restaurante/" },   /* nombre en los créditos → enlace */
      tamano: "l"
    }
  ],

  /* ---------------------------------------------------------------
     PRÁCTICA — los campos de trabajo (sección «Práctica»)
     --------------------------------------------------------------- */
  practica: [
    {
      titulo: { en: "Production", fr: "Production", es: "Producción", ca: "Producció" },
      texto: {
        en: "Shoots for film, fashion and music — from the first scout to the last call sheet. Working with directors, photographers and crews across Spain and abroad.",
        fr: "Tournages pour le cinéma, la mode et la musique — du premier repérage à la dernière feuille de service. Aux côtés de réalisateurs, photographes et équipes, en Espagne et ailleurs.",
        es: "Rodajes de cine, moda y música — de la primera localización a la última hoja de rodaje. Junto a directores, fotógrafos y equipos en España y fuera.", ca: "Rodatges de cinema, moda i música — de la primera localització a l'últim full de rodatge. Al costat de directors, fotògrafs i equips a Espanya i fora."
      }
    },
    {
      titulo: { en: "Music", fr: "Musique", es: "Música", ca: "Música" },
      texto: {
        en: "Listening as a craft: choosing, clearing and placing music in images — for series, films and fashion, with MONA Music Studio.",
        fr: "L'écoute comme métier : choisir, licencier et placer la musique dans l'image — pour des séries, des films et la mode, avec MONA Music Studio.",
        es: "La escucha como oficio: elegir, licenciar y situar la música en la imagen — para series, películas y moda, con MONA Music Studio.", ca: "L'escolta com a ofici: triar, llicenciar i situar la música en la imatge — per a sèries, pel·lícules i moda, amb MONA Music Studio."
      }
    },
    {
      titulo: { en: "Curatorship & representation", fr: "Curation & représentation", es: "Comisariado y representación", ca: "Comissariat i representació" },
      texto: {
        en: "Exhibitions, artists and photographers — the image as cultural document, from Fousion Gallery to album covers for Deutsche Grammophon and Hinds.",
        fr: "Expositions, artistes et photographes — l'image comme document culturel, de la Fousion Gallery aux pochettes pour Deutsche Grammophon et Hinds.",
        es: "Exposiciones, artistas y fotógrafos — la imagen como documento cultural, de Fousion Gallery a portadas para Deutsche Grammophon y Hinds.", ca: "Exposicions, artistes i fotògrafs — la imatge com a document cultural, de Fousion Gallery a portades per a Deutsche Grammophon i Hinds."
      }
    },
    {
      titulo: { en: "Table", fr: "Table", es: "Mesa", ca: "Taula" },
      texto: {
        en: "Cooking as ritual and gathering — from the kitchen of Les Cols to the long tables of Lovage.",
        fr: "La cuisine comme rituel et rassemblement — de la cuisine des Cols aux longues tables de Lovage.",
        es: "La cocina como ritual y reunión — de la cocina de Les Cols a las mesas largas de Lovage.", ca: "La cuina com a ritual i trobada — de la cuina de Les Cols a les taules llargues de Lovage."
      }
    }
  ],

  /* Atlas: lugares (fotos propias) — sección «Práctica» */
  localizaciones: [
    { img: "img/loc-cadaques-1.jpg", lugar: "Cadaqués · Costa Brava" },
    { img: "img/loc-garrotxa-1.jpg", lugar: "La Garrotxa" },
    { img: "img/loc-mallorca-1.jpg", lugar: "Mallorca" },
    { img: "img/loc-montserrat-1.jpg", lugar: "Montserrat" },
    { img: "img/loc-garrotxa-2.jpg", lugar: "La Garrotxa" },
    { img: "img/loc-mallorca-2.jpg", lugar: "Mallorca" },
    { img: "img/loc-cadaques-2.jpg", lugar: "Cadaqués · Costa Brava" },
    { img: "img/loc-pyrenees-1.jpg", lugar: "Pyrenees" },
    { img: "img/loc-garrotxa-3.jpg", lugar: "La Garrotxa" },
    { img: "img/loc-montseny-1.jpg", lugar: "Montseny" },
    { img: "img/loc-cadaques-3.jpg", lugar: "Cadaqués · Costa Brava" },
    { img: "img/loc-garrotxa-4.jpg", lugar: "La Garrotxa" },
    { img: "img/loc-mallorca-3.jpg", lugar: "Mallorca" },
    { img: "img/loc-pyrenees-2.jpg", lugar: "Pyrenees" }
  ],

  /* ---------------------------------------------------------------
     JOURNAL — textos propios (en su idioma original)
     --------------------------------------------------------------- */
  journal: [
    {
      titulo: "La Gioconda ausente",
      texto: "El pasado 20 de abril, @heroinas_de_la_cultura planteaba el dilema de la ocultación a través de la imagen de la ausencia de una imagen: la Gioconda robada en el Louvre a principios del siglo pasado.\nLa pared del museo desvela el negativo de lo que ha sido positivado por la iconología del arte retinal.\nMuchos, entre ellos Kafka, visitaron aquella ausencia.\nEl resultado, y no la acción, de la tarta-Gioconda es, intuyo, la representación abstracta que se queja ante la imagen que, en este caso, no se reduce a la ausencia sino más bien al grito de una gastada presencia.\nHoy, otros muchos han persistido en la anecdótica presencia.",
      url: "https://www.instagram.com/p/CeM2kfxDbOY/"
    },
    { titulo: "De los encuentros", texto: "De los encuentros\nla gramática broma,\nespecular,\ntodavía más humana.", url: "https://www.instagram.com/p/Cbhjbvyg1O0/" },
    { titulo: "En Madrid", texto: "En Madrid, pipas y aulagas.", url: "https://www.instagram.com/p/Ciupar6jnAa/" },
    { titulo: "Hacerse audible", texto: "Hacerse audible y moderno.", url: "https://www.instagram.com/p/CNKOFRxj7c3/" },
    { titulo: "Humear la sombra", texto: "Humear la sombra, salivar el brillo.", url: "https://www.instagram.com/p/CMCC2x6jZzl/" },
    { titulo: "AGAR-AGAR", texto: "Retama de mar, cantar salino, de sus nudos oriundo.", url: "https://www.instagram.com/p/CJbfmROjZHR/" }
  ],

  /* ---------------------------------------------------------------
     ABOUT
     --------------------------------------------------------------- */
  /* Texto de «Sobre mí» (el mismo que el CV). \n = salto de línea */
  sobreMi: {
    en: "Creative producer and music supervisor based in Barcelona. Productions for brands, agencies and platforms, from the first scout to the final cue: music search, rights negotiation and sync for film, series, fashion and advertising. Trained in anthropology and aesthetics.",
    es: "Productor creativo y supervisor musical en Barcelona. Producción para marcas, agencias y plataformas, de la primera localización a la última música: búsqueda, negociación de derechos y sincronización para cine, series, moda y publicidad. Formación en antropología y estética.",
    ca: "Productor creatiu i supervisor musical a Barcelona. Producció per a marques, agències i plataformes, de la primera localització a l'última música: cerca, negociació de drets i sincronització per a cinema, sèries, moda i publicitat. Formació en antropologia i estètica.",
    fr: "Producteur créatif et superviseur musical basé à Barcelone. Production pour des marques, des agences et des plateformes, du premier repérage à la dernière musique : recherche, négociation des droits et synchronisation pour le cinéma, les séries, la mode et la publicité. Formation en anthropologie et en esthétique."
  },

  experiencia: [
    { puesto: "Music Supervision", donde: "MONA Music Studio (Netflix — Clanes, Prime Video — Marfil, Fetico, Ordino Arcalís), Dichosa (Trafalgar; Fantàstix del Super3), Peter Doherty / The Libertines (Vida, FIB, Primavera Sound), Transversal (3Cat)", fechas: "2025 – Present" },
    { puesto: "Production Manager", donde: "El Prat Film Commission — Antivaho Cinematográfico", fechas: "" },
    { puesto: "Creative Producer", donde: "Hogarth (WPP) — Ordino Arcalís (Grandvalira Resorts), Voll-Damm × MIRA Festival 2025 (co-producer), Estrella Damm (La Mercè 2025)", fechas: "2025 – 2026" },
    { puesto: "Camera Department", donde: "Mrs. Davis (Peacock) — 'A' Camera Trainee; ColaCao (Calorro / Smile) — Steadicam Assistant", fechas: "2023" },
    { puesto: "Art Department", donde: "The Traitors España — Madrid", fechas: "2023" },
    { puesto: "Assistant Director (2nd & 3rd AD)", donde: "Zalando — For All Your Vibes (Diplomats / NEVADA), Canada, La Cosa, Mamma Team, Roma, 24/7, Western, Blur", fechas: "2018 – 2026" },
    { puesto: "Production Coordinator, Location Scout, Fixer", donde: "Dior, NIVEA (Casta Diva / La Cosa), Nike, Carolina Herrera (Stallion Leather Sirocco, 2026), Zalando, Cupra, Veuve Clicquot, Estrella Damm, Voll-Damm, 3Cat, Scuffers (guapo. ft. Arón Piper), BelleDeNuit", fechas: "2018 – 2026" },
    { puesto: "Photographers' Representative & Producer", donde: "Eliot Lee Hazel (Tale Of Us — ENDLESS, Deutsche Grammophon), Noah Pharrell (Hinds — VIVA HINDS), Suffo Moncloa, James Marcus Haney, Denisse Ariadna Pérez, Cameron Michel, Matthew Mills, Noemí Elias Bascuñana", fechas: "2016 – 2025" },
    { puesto: "Art Curator · Gallerist", donde: "Fousion Gallery, Rocío Santa Cruz", fechas: "2023 – 2024" },
    { puesto: "Creative Copywriter", donde: "ISEA2022 Barcelona, LOOP Barcelona (communications department), Insight Out", fechas: "2016 – 2023" },
    { puesto: "Project Manager · Creative Director", donde: "Geointeractiva, Edigol — map-based publishing product", fechas: "2017 – 2020 · 2026 – Present" },
    { puesto: "Creative Culinary Production & Chef", donde: "Les Cols (2 Michelin stars, Olot), Lovage, Talla, Hofmann", fechas: "2017 – 2026" }
  ],

  formacion: [
    { titulo: "MA Digital Art & New Media Curatorship", donde: "ESDi · Universitat Ramon Llull", fechas: "2022 – 2023" },
    { titulo: "Erasmus — Art, Aesthetics and Visual Culture", donde: "King's College London", fechas: "2014 – 2015" },
    { titulo: "BA Humanities — Aesthetics of Art", donde: "Universitat Pompeu Fabra", fechas: "2012 – 2016" },
    { titulo: "BA Social and Cultural Anthropology", donde: "Universitat de Barcelona", fechas: "2009 – 2012" },
    { titulo: "Culinary Arts and Management", donde: "Escuela Hofmann", fechas: "2018 – 2020" }
  ],

  idiomas: ["Catalan / native", "Spanish / native", "English / C2 Proficiency", "French / C2 DALF"]
};
