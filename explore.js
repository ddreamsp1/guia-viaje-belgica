// Secciones "Para explorar": curiosear, comer, paseos opcionales y horarios.
// Pantalla: { title, kicker, intro, groups: [{ title, items: [...] }] }
// Item:     { name, text, q? (lugar en Maps), route? ({ label, mode, stops }) }

window.EXPLORE = {
  curiosear: {
    menu: "Curiosear",
    kicker: "Para leer sin prisa",
    title: "Curiosidades",
    intro: "Historias y detalles para entender lo que estáis viendo.",
    groups: [
      {
        title: "Gante",
        items: [
          { name: "El Cordero Místico", text: "El retablo de los hermanos Van Eyck (1432), en la catedral de San Bavón, es una de las obras de arte más robadas de la historia. El panel de «Los Jueces Justos» desapareció en 1934 y nunca se ha encontrado: el que se ve es una copia.", q: "Sint-Baafskathedraal, Gent" },
          { name: "Los «portadores de la soga»", text: "Carlos V nació en Gante en 1500. En 1540 castigó a la ciudad, que se había rebelado, obligando a sus notables a desfilar descalzos y con una soga al cuello. Desde entonces a los ganteses se les llama «stroppendragers», y lo llevan con orgullo." },
          { name: "Un castillo para todo", text: "El Castillo de los Condes (1180) fue residencia de los condes de Flandes, y después tribunal, prisión, casa de la moneda y hasta fábrica de algodón.", q: "Gravensteen, Gent" },
          { name: "El dragón del campanario", text: "En lo alto del campanario, un dragón dorado vigila la ciudad desde la Edad Media. Abajo, en el campanario se guardaban los privilegios de la ciudad.", q: "Belfort van Gent" },
          { name: "Grafiti legal", text: "En el callejón Werregarenstraat se puede pintar libremente, así que nunca está igual dos veces.", q: "Werregarenstraat, Gent" },
          { name: "Margarita la Loca", text: "Junto a la Plaza del Mercado del Viernes hay un enorme cañón rojo del siglo XV, «Dulle Griet». Pesa unas 12 toneladas.", q: "Dulle Griet kanon, Gent" },
          { name: "Una ciudad que se enciende", text: "Gante tiene un «plan de luz»: cada noche ilumina fachadas, torres y canales con una luz cálida pensada para no deslumbrar. Por eso de noche es tan bonita." },
        ],
      },
      {
        title: "Brujas",
        items: [
          { name: "La ciudad que se quedó dormida", text: "Brujas fue uno de los grandes puertos comerciales de Europa hasta que su salida al mar se llenó de arena en el siglo XV. Se empobreció y no cambió en siglos: por eso hoy se conserva casi intacta. Es Patrimonio de la Humanidad." },
          { name: "Un Miguel Ángel fuera de Italia", text: "La Virgen con el Niño de la Iglesia de Nuestra Señora fue la única escultura de Miguel Ángel que salió de Italia en vida del artista.", q: "Onze-Lieve-Vrouwekerk Brugge" },
          { name: "La Santa Sangre", text: "La basílica de la Plaza del Burgo guarda un relicario que, según la tradición, contiene sangre de Cristo, llegado a Brujas en el siglo XII.", q: "Basilica of the Holy Blood, Brugge" },
          { name: "Los cisnes, un castigo", text: "Cuenta la leyenda que, en 1488, los brujenses ejecutaron a un consejero de Maximiliano de Austria apellidado Lanchals («cuello largo»). Como castigo, la ciudad debía mantener cisnes en sus canales para siempre." },
          { name: "El campanario", text: "Mide 83 m y tiene 366 escalones. Arriba hay un carillón de 47 campanas que todavía se toca a mano.", q: "Belfort Brugge" },
          { name: "Escondidos en Brujas", text: "Si os suena la ciudad, quizá es por la película «Escondidos en Brujas» (2008), rodada en estas calles." },
        ],
      },
      {
        title: "Bruselas",
        items: [
          { name: "Dos nombres para todo", text: "Bruselas es oficialmente bilingüe: cada calle y estación tiene nombre en francés y en flamenco. «Bruxelles-Central» y «Brussel-Centraal» son la misma estación." },
          { name: "Una plaza reconstruida", text: "En 1695 las tropas francesas bombardearon la Gran Plaza. Los gremios la reconstruyeron en pocos años, y cada casa lleva el emblema de su gremio: panaderos, cerveceros, carpinteros…", q: "Grand-Place, Bruxelles" },
          { name: "La torre «torcida»", text: "La torre del Ayuntamiento (96 m) no está centrada en la fachada. Hay una leyenda de que el arquitecto se suicidó al verlo, pero es falsa. Arriba, San Miguel vence al dragón." },
          { name: "El armario del Manneken Pis", text: "La estatuilla tiene más de 1.000 trajes, regalados por todo el mundo, y se viste según el calendario. Tiene una «hermana», la Jeanneke Pis, y un perro, el Zinneke.", q: "Manneken Pis" },
          { name: "Capital del cómic", text: "Tintín, los Pitufos y Lucky Luke son belgas. La ciudad tiene más de 50 murales de cómic en las fachadas." },
          { name: "Galerías pioneras", text: "Las Galerías Reales de San Huberto (1847) fueron de las primeras galerías comerciales cubiertas de Europa.", q: "Galeries Royales Saint-Hubert" },
        ],
      },
    ],
  },

  comer: {
    menu: "Comer",
    kicker: "Para decidir sobre la marcha",
    title: "Comer",
    intro: "Qué probar y dónde lo hacen especialmente bien. Toca «Dónde comerlo bien» en cada plato. Mirad el horario en Maps antes de ir.",
    groups: [
      {
        title: "Qué probar",
        items: [
          { name: "Patatas fritas", photo: "French fries", text: "En cucurucho y con salsa (mayonesa, andaluza, samurái…), en un «frietkot» (puesto callejero). Se fríen dos veces: por eso son tan crujientes.",
            where: [
              { name: "Puestos del Markt", city: "Brujas", text: "Los dos puestos al pie del campanario son toda una tradición.", q: "Markt, Brugge" },
              { name: "Frites Atelier", city: "Gante", text: "Patatas «de autor» del chef Sergio Herman; el free tour para aquí.", q: "Frites Atelier Gent" },
              { name: "Fritland", city: "Bruselas", text: "Junto a la Bolsa, abierto hasta tarde.", q: "Fritland, Bruxelles" },
            ] },
          { name: "Gofres", photo: "Belgian waffle", text: "El de Bruselas es rectangular, ligero y crujiente. El de Lieja es más denso, irregular y caramelizado. Mejor sin cobertura para probarlos de verdad.",
            where: [
              { name: "Max", city: "Gante", text: "Gofres desde 1839, de la familia que dice haberlos traído a Bélgica.", q: "Max Gent Goudenleeuwplein" },
              { name: "Chez Albert", city: "Brujas", text: "Puesto muy popular junto a la Plaza del Mercado; suele haber cola.", q: "Chez Albert, Brugge" },
              { name: "House of Waffles", city: "Brujas", text: "Wollestraat 31, a 3 min del campanario; abre a las 10:30.", q: "The House of Waffles, Wollestraat 31, Brugge" },
              { name: "Fred's", city: "Brujas", text: "Eiermarkt 20, junto a la Plaza del Mercado; gofres al momento. Cierra los miércoles.", q: "Fred's Belgian Waffles, Eiermarkt 20, Brugge" },
              { name: "Lizzie's", city: "Brujas", text: "Sint-Jakobsstraat 16; gofres gigantes recién hechos.", q: "Lizzie's Wafels, Sint-Jakobsstraat 16, Brugge" },
              { name: "Waffle Bar Brugge", city: "Brujas", text: "Braambergstraat 4; los hacen delante de ti.", q: "Waffle Bar Brugge, Braambergstraat 4, Brugge" },
              { name: "Maison Dandoy", city: "Bruselas", text: "Desde 1829, a dos pasos de la Gran Plaza.", q: "Maison Dandoy, Rue au Beurre, Bruxelles" },
              { name: "Mokafé", city: "Bruselas", text: "Café clásico de las Galerías de San Huberto, con gofres servidos en plato.", q: "Mokafé, Galerie du Roi, Bruxelles" },
            ] },
          { name: "Mejillones con patatas", photo: "Moules-frites", text: "El plato belga por excelencia, en cazuela, con vino blanco o al natural.",
            where: [
              { name: "Poules Moules", city: "Brujas", text: "Especialistas en mejillones, en la plaza Simon Stevin, junto al mercado de Navidad.", q: "Poules Moules, Simon Stevinplein, Brugge" },
              { name: "Chez Léon", city: "Bruselas", text: "Casa clásica de mejillones desde 1893.", q: "Chez Léon, Bruxelles" },
              { name: "Au Vieux Bruxelles", city: "Bruselas", text: "Brasería tradicional con fama por sus mejillones.", q: "Au Vieux Bruxelles, Rue Saint-Boniface, Ixelles" },
            ] },
          { name: "Estofado de ternera a la cerveza", photo: "Carbonade flamande", text: "«Carbonade flamande» o «stoverij»: ternera guisada horas con cebolla, casi siempre con patatas fritas.",
            where: [
              { name: "De Rechters", city: "Gante", text: "Junto a la catedral; de los más recomendados para cocina flamenca clásica.", q: "De Rechters, Gent" },
              { name: "'t Klokhuys", city: "Gante", text: "En el barrio de Patershol; buenas críticas por su estofado y su waterzooi.", q: "'t Klokhuys, Gent" },
              { name: "De Koetse", city: "Brujas", text: "Restaurante flamenco de toda la vida, cerca del Burg.", q: "De Koetse, Oude Burg, Brugge" },
              { name: "Brasserie Ommegang", city: "Bruselas", text: "Premiado como el mejor estofado de Bruselas en un concurso local, en la Gran Plaza.", q: "Brasserie Ommegang, Grand-Place, Bruxelles" },
              { name: "Nüetnigenough", city: "Bruselas", text: "Pequeño y muy popular por sus platos belgas; suele llenarse.", q: "Nüetnigenough, Bruxelles" },
            ] },
          { name: "Waterzooi", photo: "Waterzooi", text: "El guiso típico de Gante: cremoso, de pollo o de pescado, con verduras.",
            where: [
              { name: "De Rechters", city: "Gante", text: "La recomendación más repetida para el waterzooi.", q: "De Rechters, Gent" },
              { name: "Chez Leontine", city: "Gante", text: "Sencillo y clásico, con un waterzooi tradicional.", q: "Chez Leontine, Gent" },
              { name: "Gran Carnicería", city: "Gante", text: "Platos sencillos de la región en la antigua carnicería medieval.", q: "Groot Vleeshuis, Gent" },
              { name: "De Raadkamer", city: "Gante", text: "Premiado por su waterzooi de pescado.", q: "De Raadkamer, Gent" },
            ] },
          { name: "Croquetas de gamba", photoQ: "garnaalkroketten", text: "De gamba gris del Mar del Norte. Un clásico de entrante.",
            where: [
              { name: "Poules Moules", city: "Brujas", text: "Croquetas de entrante antes de los mejillones.", q: "Poules Moules, Simon Stevinplein, Brugge" },
              { name: "Bistro Christophe", city: "Brujas", text: "Bistró acogedor, popular entre la gente de la ciudad.", q: "Bistro Christophe, Brugge" },
              { name: "Breydel - De Coninc", city: "Brujas", text: "Elogiado por sus croquetas y sus mejillones.", q: "Breydel De Coninc, Brugge" },
              { name: "Noordzee / Mer du Nord", city: "Bruselas", text: "Puesto de pescado para comer de pie en Santa Catalina.", q: "Noordzee Mer du Nord, Bruxelles" },
            ] },
          { name: "Narices de Gante", photo: "Cuberdon", text: "«Cuberdons»: caramelos morados en forma de cono, blandos por dentro. Producto típico reconocido de Gante.",
            where: [
              { name: "Puestos del Mercado de las Verduras", city: "Gante", text: "Los carritos de «neuzen» de la plaza.", q: "Groentenmarkt, Gent" },
              { name: "Confiserie Temmerman", city: "Gante", text: "Confitería antigua que hace sus propios cuberdons.", q: "Confiserie Temmerman, Gent" },
            ] },
          { name: "Chocolate y pralinés", photo: "Belgian chocolate", text: "El praliné relleno se inventó en Bruselas.",
            where: [
              { name: "The Chocolate Line", city: "Brujas", text: "Bombones creativos en la plaza Simon Stevin.", q: "The Chocolate Line, Brugge" },
              { name: "Neuhaus", city: "Bruselas", text: "La casa que inventó el praliné, en las Galerías de San Huberto.", q: "Neuhaus, Galerie de la Reine, Bruxelles" },
              { name: "Pierre Marcolini y Wittamer", city: "Bruselas", text: "Los grandes del chocolate, en la plaza del Sablón.", q: "Place du Grand Sablon, Bruxelles" },
            ] },
          { name: "Speculoos", photo: "Speculaas", text: "Galletas especiadas de canela, típicas de diciembre.",
            where: [{ name: "Maison Dandoy", city: "Bruselas", text: "La referencia desde 1829.", q: "Maison Dandoy, Rue au Beurre, Bruxelles" }] },
          { name: "En los mercados de Navidad", photoQ: "croustillons", text: "Buñuelos («croustillons») con azúcar y, en Santa Catalina (Bruselas), ostras y sopa de pescado." },
        ],
      },
      {
        title: "Gante",
        items: [
          { name: "Max", text: "Gofres desde 1839.", q: "Max Gent Goudenleeuwplein" },
          { name: "Gran Carnicería", text: "Antigua carnicería medieval con techo de madera: productos de la región y platos sencillos.", q: "Groot Vleeshuis, Gent" },
          { name: "Tierenteyn-Verlent", text: "Mostaza artesanal servida de barril, en una tienda de 1790.", q: "Tierenteyn-Verlent, Groentenmarkt, Gent" },
          { name: "De Rechters", text: "Cocina flamenca clásica junto a la catedral: waterzooi y estofado.", q: "De Rechters, Gent" },
        ],
      },
      {
        title: "Brujas",
        items: [
          { name: "Poules Moules", text: "Mejillones y croquetas de gamba junto al mercado de la plaza Simon Stevin.", q: "Poules Moules, Simon Stevinplein, Brugge" },
          { name: "The Chocolate Line", text: "Bombones creativos en la plaza Simon Stevin.", q: "The Chocolate Line, Brugge" },
          { name: "De Koetse", text: "Cocina flamenca tradicional cerca del Burg.", q: "De Koetse, Oude Burg, Brugge" },
          { name: "Puestos de patatas del Markt", text: "Los dos puestos al pie del campanario son toda una tradición.", q: "Markt, Brugge" },
        ],
      },
      {
        title: "Bruselas",
        items: [
          { name: "Maison Dandoy", text: "Galletas speculoos y gofres desde 1829, a dos pasos de la Gran Plaza.", q: "Maison Dandoy, Rue au Beurre, Bruxelles" },
          { name: "Fritland", text: "Patatas fritas junto a la Bolsa, abierto hasta tarde.", q: "Fritland, Bruxelles" },
          { name: "Noordzee / Mer du Nord", text: "Pescado y marisco para comer de pie en la plaza de Santa Catalina. Muy popular a mediodía.", q: "Noordzee Mer du Nord, Bruxelles" },
          { name: "Chocolate en el Sablón", text: "Pierre Marcolini y Wittamer, en la plaza del Sablón. Neuhaus, inventor del praliné, en las Galerías de San Huberto.", q: "Place du Grand Sablon, Bruxelles" },
          { name: "Consejo", text: "La Rue des Bouchers está llena de restaurantes con camareros captando clientes en la puerta: suele ser caro y turístico." },
        ],
      },
    ],
  },

  paseos: {
    menu: "Paseos opcionales",
    kicker: "Si os sobra tiempo",
    title: "Paseos opcionales",
    intro: "Un paseo corto y otro largo por ciudad. Debajo de cada botón, la distancia y el tiempo solo andando; con paradas para mirar y hacer fotos, unos 30 min o 1 h.",
    groups: [
      {
        title: "Gante",
        items: [
          {
            name: "Corto (≈30 min con paradas) · Las tres torres y los muelles",
            why: "En media hora veis la imagen más famosa de Gante y el castillo, sin desviaros del centro.",
            text: "Lo esencial de Gante: el puente con las tres torres alineadas, los muelles de los gremios y el castillo.",
            route: { label: "Abrir recorrido", mode: "walking", stops: ["Korenmarkt, Gent", "Sint-Michielsbrug, Gent", "Graslei, Gent", "Groentenmarkt, Gent", "Gravensteen, Gent"] },
          },
          {
            name: "Largo (≈1 h con paradas) · Gante medieval y tranquilo",
            why: "Descubre la Gante donde viven los ganteses, lejos de las plazas llenas, con historia de Carlos V.",
            text: "Callejuelas del Patershol, el palacio donde nació Carlos V, el cañón Dulle Griet y vuelta por el campanario hasta la catedral.",
            route: { label: "Abrir recorrido", mode: "walking", stops: ["Gravensteen, Gent", "Patershol, Gent", "Prinsenhof, Gent", "Vrijdagmarkt, Gent", "Dulle Griet kanon, Gent", "Sint-Jacobskerk, Gent", "Belfort van Gent", "Sint-Baafskathedraal, Gent"] },
          },
        ],
      },
      {
        title: "Brujas",
        items: [
          {
            name: "Corto (≈30 min con paradas) · El corazón de Brujas",
            why: "Concentra en pocos metros los rincones más bonitos: ideal si solo tenéis un rato entre dos planes.",
            text: "De la Plaza del Mercado al Burgo, por la Calle del Asno Ciego hasta el Mercado del Pescado y el muelle más fotografiado.",
            route: { label: "Abrir recorrido", mode: "walking", stops: ["Markt, Brugge", "Burg, Brugge", "Blinde-Ezelstraat, Brugge", "Vismarkt, Brugge", "Rozenhoedkaai, Brugge"] },
          },
          {
            name: "Largo (≈1 h con paradas) · Canales del norte y molinos",
            why: "La Brujas sin turistas: canales en silencio y los molinos de viento sobre la antigua muralla.",
            text: "La Brujas sin turistas: canales tranquilos, la Iglesia de Jerusalén y los molinos de la antigua muralla.",
            route: { label: "Abrir recorrido", mode: "walking", stops: ["Markt, Brugge", "Jan van Eyckplein, Brugge", "Spiegelrei, Brugge", "Jeruzalemkerk, Brugge", "Sint-Janshuismolen, Brugge", "Langerei, Brugge", "Markt, Brugge"] },
          },
        ],
      },
      {
        title: "Bruselas",
        items: [
          {
            name: "Corto (≈30 min con paradas) · Alrededor de la Gran Plaza",
            why: "Lo imprescindible de Bruselas en un paseo corto, perfecto si os sobra tiempo antes del tren.",
            text: "Galerías de San Huberto, la Bolsa y el Manneken Pis, y vuelta a la plaza.",
            route: { label: "Abrir recorrido", mode: "walking", stops: ["Grand-Place, Bruxelles", "Galeries Royales Saint-Hubert", "Place de la Bourse, Bruxelles", "Manneken Pis", "Grand-Place, Bruxelles"] },
          },
          {
            name: "Largo (≈1 h con paradas) · Barrio alto: arte y vistas",
            why: "Las mejores vistas de la ciudad desde el mirador del Palacio de Justicia y el barrio popular de las Marolles.",
            text: "Monte de las Artes, Sablón y el jardín del Pequeño Sablón, el mirador del Palacio de Justicia y bajada en ascensor al barrio de las Marolles.",
            route: { label: "Abrir recorrido", mode: "walking", stops: ["Mont des Arts, Bruxelles", "Place du Grand Sablon, Bruxelles", "Square du Petit Sablon, Bruxelles", "Place Poelaert, Bruxelles", "Place du Jeu de Balle, Bruxelles"] },
          },
        ],
      },
    ],
  },

  castillo: {
    menu: "Castillo: visita autoguiada",
    kicker: "Gante · día 3, por la tarde",
    title: "Castillo de los Condes",
    intro: "Una visita para seguir paso a paso, en el orden habitual del recorrido. Dentro hay números en las salas: si el orden cambia, seguid los del castillo. Calculad 1 h.",
    tips: [
      "La audioguía va incluida en la entrada: pedidla al entrar. Hay una versión histórica (≈ 60 min) y otra cómica (≈ 45 min). Preguntad si la hay en castellano.",
      "Las escaleras de caracol son empinadas y estrechas, sobre todo para subir al torreón. Es opcional: quien no quiera subir puede esperar en el patio.",
      "Al salir id directas a por la maleta: el tren a Bruselas sale hacia las 17:45.",
    ],
    stations: [
      { id: "cas-1", name: "Foso y puerta de entrada", text: "El conde Felipe de Alsacia lo construyó en 1180, al volver de las Cruzadas, inspirado en los castillos que vio allí. Más que defenderse de enemigos, quería impresionar a los ricos y rebeldes habitantes de Gante." },
      { id: "cas-2", name: "Patio interior", text: "Desde aquí veis el conjunto: la muralla con sus torrecillas y, en medio, el torreón de piedra, la parte más antigua. Mirad las almenas: por ahí pasaréis luego." },
      { id: "cas-3", name: "Caballerizas", text: "Donde se guardaban los caballos de los condes y su séquito." },
      { id: "cas-4", name: "Residencia de los condes y gran salón", text: "Aquí vivían y celebraban banquetes los condes de Flandes. Imaginadlo con chimeneas encendidas y tapices en las paredes." },
      { id: "cas-5", name: "Colección de armas", text: "Espadas, ballestas, armaduras y armas de fuego de distintas épocas. Fijaos en lo que pesaban las armaduras." },
      { id: "cas-6", name: "Gabinete del verdugo", text: "Instrumentos de tortura y de justicia de los antiguos tribunales, que funcionaron en el castillo durante siglos. Hay una guillotina. Si os impresiona, podéis pasar rápido." },
      { id: "cas-7", name: "Mazmorra", text: "Un agujero en el suelo donde se dejaba a los presos para que los «olvidaran». El castillo fue cárcel hasta el siglo XVIII." },
      { id: "cas-8", name: "Torreón", text: "El corazón del castillo, de unos 30 m de alto. Subid por la escalera de caracol hasta arriba." },
      { id: "cas-9", name: "Azotea del torreón", text: "La mejor vista de Gante: el campanario, las torres de San Nicolás y San Bavón y los tejados del barrio de Patershol. ¡Momento foto!" },
      { id: "cas-10", name: "Camino de ronda", text: "El paseo por lo alto de la muralla, entre las almenas, con el canal a vuestros pies." },
      { id: "cas-11", name: "Curiosidades para la salida", text: "En el siglo XIX el castillo fue una fábrica de algodón y casi lo derriban; la ciudad lo compró y lo restauró a finales de ese siglo. Y en 1949 unos estudiantes lo ocuparon durante unas horas en protesta por la subida del precio de la cerveza." },
    ],
  },

  arte: {
    menu: "Arte urbano",
    kicker: "Murales y grafiti cerca del centro",
    title: "Arte urbano",
    intro: "Abrid cada ciudad para ver fotos reales de los murales (de Wikimedia Commons; tocad una para verla grande). Lo mejor del arte callejero sin alejarse del centro. Gante es la ciudad del grafiti; Bruselas, la de los murales de cómic. Brujas protege su casco medieval y casi no tiene.",
    groups: [
      {
        title: "Gante",
        items: [
          { name: "Callejón del grafiti", gallery: "Werregarenstraat Gent graffiti", text: "Werregarenstraat: el único sitio del centro donde pintar es legal desde 1995. Las obras cambian casi cada semana. A 3 min de la Plaza del Trigo; lo pisáis el domingo por la tarde.", q: "Werregarenstraat, Gent" },
          { name: "Mapa oficial de murales «Sorry, Not Sorry»", gallery: "Gent mural street art", text: "Gante organiza un festival de arte urbano y tiene un mapa con todos sus murales y dos rutas a pie. Se descarga en la web de la ciudad o se pide en papel en la oficina de turismo.", url: "https://cultuur.stad.gent/en/street-art" },
          { name: "Rutas de grafitis del centro (en la app)", text: "Cuatro rutas a elegir, de 1, 2, 3 y 4 km, sacadas del mapa oficial. Las tenéis en el día 3, como alternativa a las 13:00, con cada obra para marcar.", href: "#/dia/d3" },
          { name: "Ruta de grafiti de Visit Gent", gallery: "ROA Gent mural", text: "Paseo de unos 2,5 km por el centro con obras de artistas como ROA, famoso por sus animales gigantes en blanco y negro.", url: "https://visit.gent.be/en/see-do/ghent-street-art-youngsters" },
          { name: "Oficina de turismo de Gante", text: "Para pedir el mapa de arte urbano en papel. Está en el Antiguo Mercado del Pescado, junto al castillo.", q: "Visit Gent, Sint-Veerleplein 5, Gent" },
        ],
      },
      {
        title: "Bruselas",
        items: [
          { name: "Ruta del cómic", gallery: "Brussels comic strip route mural", text: "Más de 50 fachadas pintadas con personajes de cómic belga, casi todas en el centro. El día 4 pasáis por Tintín, Broussaille y Lucky Luke.", q: "Tintin mural, Rue de l'Étuve, Bruxelles" },
          { name: "Broussaille", gallery: "Broussaille mural Brussels", text: "Uno de los murales más fotografiados, en la calle del Marché au Charbon, a 3 min de la Gran Plaza.", q: "Broussaille mural, Rue du Marché au Charbon, Bruxelles" },
          { name: "Néron", gallery: "Néron mural Saint-Géry Brussels", text: "Mural de cómic en la plaza Saint-Géry, junto al mercado cubierto: os queda de camino la noche del día 3.", q: "Néron mural, Place Saint-Géry, Bruxelles" },
          { name: "Ruta oficial de arte urbano", gallery: "Marolles street art mural Brussels", text: "La ciudad tiene un mapa con frescos y murales y paseos descargables: uno de 40 min alrededor de la Gran Plaza y otro de 2 h por el barrio de las Marolles.", url: "https://parcoursstreetart.brussels/en/routes/" },
        ],
      },
      {
        title: "Brujas",
        items: [
          { name: "Casi sin arte urbano", text: "El centro es Patrimonio de la Humanidad y está muy protegido. Lo más cercano: las obras de arte contemporáneo de la Trienal, repartidas por la ciudad cuando se celebra." },
        ],
      },
    ],
  },

  conciertos: {
    menu: "Conciertos gratis",
    kicker: "Coros y música de Navidad",
    title: "Conciertos gratis",
    intro: "En Adviento hay coros y conciertos gratuitos en iglesias y plazas, pero el programa cambia cada año. Dónde mirarlo y lo que hay todas las noches.",
    groups: [
      {
        title: "Todas las noches",
        items: [
          { name: "Gran Plaza de Bruselas", text: "Videomapping con música de 18:00 a 22:00, gratis, y animación en el mercado de Navidad (Winter Wonders).", q: "Grand-Place, Bruxelles" },
          { name: "Mercados de Navidad de Gante", text: "Actuaciones gratuitas itinerantes y un escenario libre en la Plaza del Trigo y la plaza de San Bavón.", q: "Korenmarkt, Gent", url: "https://gentsewinterfeesten.be/programma" },
        ],
      },
      {
        title: "Dónde buscar el programa",
        items: [
          { name: "Agenda Oazis", text: "Agenda gratuita de conciertos y coros en Bélgica: filtrad por ciudad y fecha el día antes.", url: "https://oazis.app/en/whats-on/bruxelles/choir" },
          { name: "Iglesias con coros en Adviento", text: "La catedral de San Miguel y Santa Gúdula (Bruselas) y la iglesia de Santiago (Gante) suelen acoger coros con entrada libre.", q: "Cathédrale des Saints-Michel-et-Gudule" },
        ],
      },
    ],
  },

  horarios: {
    menu: "Horarios",
    kicker: "Para no llegar tarde",
    title: "Horarios",
    intro: "Horarios de la temporada de Navidad según las webs oficiales y la prensa. Lo marcado con ≈ es aproximado: confirmadlo allí.",
    groups: [
      {
        title: "Luces y videomapping",
        items: [
          { name: "Gran Plaza de Bruselas · videomapping «Birth»", text: "Todas las noches de 18:00 a 22:00, en la torre del Ayuntamiento. Dura unos 3 min y se repite. No hay el 24 ni el 31 de diciembre.", q: "Grand-Place, Bruxelles" },
          { name: "Gante · iluminación nocturna", text: "Desde que anochece (≈16:40). Lo mejor: los muelles desde el puente de San Miguel.", q: "Sint-Michielsbrug, Gent" },
          { name: "Brujas · luces de Navidad (Wintergloed)", text: "Desde que anochece (≈16:40), por el centro." },
          { name: "Luz del día", text: "Amanece ≈8:40 y anochece ≈16:40." },
        ],
      },
      {
        title: "Mercados de Navidad",
        items: [
          { name: "Bruselas", text: "Todos los días de 12:00 a 22:00, de la Bolsa a Santa Catalina, con la Gran Plaza y el Monte de las Artes. La entrada es libre; la pista de hielo, la noria y las atracciones se pagan aparte.", q: "Place Sainte-Catherine, Bruxelles" },
          { name: "Brujas", text: "≈ de domingo a jueves de 10:00 a 22:00; viernes y sábado de 10:30 a 23:00. En la Plaza del Mercado (con pista de hielo) y la plaza Simon Stevin.", q: "Markt, Brugge" },
          { name: "Gante", text: "≈ desde mediodía hasta las 22:00, más tarde viernes y sábado. La ciudad no ha publicado el horario exacto. En Korenmarkt, Sint-Baafsplein y Emile Braunplein.", q: "Sint-Baafsplein, Gent" },
          { name: "Domingo", text: "Muchas tiendas cierran, pero los mercados de Navidad abren." },
        ],
      },
      {
        title: "Tranvías, buses y metro",
        items: [
          { name: "Tranvía de Gante (De Lijn)", text: "≈ de 6:00 a 0:00. De día pasa un tranvía cada 7-10 min. Hay obras y algunas líneas cambian: mirad la línea en el botón de Maps de cada paso." },
          { name: "Bus de Brujas (De Lijn)", text: "Muchos buses de la estación al centro («Centrum»). Pago sin contacto al subir." },
          { name: "Metro de Bruselas (STIB)", text: "≈ de 5:30 a 0:30. Se paga con tarjeta o móvil sin contacto en las puertas de acceso." },
          { name: "Cómo pagar", text: "Tarjeta o móvil sin contacto, cada uno con la suya. ≈3 € por viaje." },
        ],
      },
      {
        title: "Trenes",
        items: [
          { name: "Aeropuerto → Gante", text: "★ Directo ≈ 1 por hora (55-60 min). Si no, cambio en Bruselas-Norte o Central (≈ 70-75 min). Hasta pasadas las 22:00." },
          { name: "Gante ↔ Brujas", text: "★ Directos ≈ 4 por hora, 22-28 min. De Gante, hacia los minutos :00, :11, :22 y :39 (≈). El último de Brujas a Gante sale ≈ 23:20." },
          { name: "Gante → Bruselas", text: "★ Directos ≈ 3 por hora, 32-40 min hasta Bruxelles-Central." },
          { name: "Bruselas Central → Aeropuerto", text: "★ Directos ≈ 4 por hora, 17-20 min." },
          { name: "Billetes", text: "Valen para cualquier tren de ese día y trayecto. Los de hora valle: antes de las 6:00, de 9:00 a 16:00, después de las 18:00 y todo el fin de semana." },
        ],
      },
    ],
  },
};
