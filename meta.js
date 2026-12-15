// Datos para el mapa y las tarjetas: categoría de cada lugar, si es
// imprescindible, y coordenadas de los que no estaban en geo.js.
// Las coordenadas son aproximadas: el botón "Cómo llegar" usa la búsqueda
// exacta de Google Maps.

Object.assign(window.GEO, {
  "Brussels Airport train station": [50.8985, 4.4831],
  "Brussels Airport": [50.9005, 4.4856],
  "Gent-Sint-Pieters station": [51.0357, 3.7106],
  "Visit Gent, Sint-Veerleplein 5, Gent": [51.0572, 3.7216],
  "Cathédrale des Saints-Michel-et-Gudule": [50.8479, 4.3602],
  "NTGent Schouwburg, Sint-Baafsplein, Gent": [51.0533, 3.7254],
  "Stadhuis Gent": [51.0546, 3.7257],
  "Sint-Niklaaskerk, Gent": [51.0539, 3.7225],
  "Oude Post, Korenmarkt, Gent": [51.0549, 3.7209],
  "Ghent Marriott Hotel, Korenlei, Gent": [51.0557, 3.7196],
  "Sint-Veerleplein, Gent": [51.057, 3.7213],
  "Belfort Brugge": [51.2079, 3.2246],
  "Basilica of the Holy Blood, Brugge": [51.2082, 3.2275],
  "Max Gent Goudenleeuwplein": [51.0543, 3.7243],
  "Tierenteyn-Verlent, Groentenmarkt, Gent": [51.0561, 3.7213],
  "Groot Vleeshuis, Gent": [51.0564, 3.7211],
  "Het Waterhuis aan de Bierkant, Gent": [51.0562, 3.7219],
  "Dulle Griet, Vrijdagmarkt, Gent": [51.0573, 3.7256],
  "De Halve Maan, Walplein, Brugge": [51.2027, 3.2246],
  "The Chocolate Line, Brugge": [51.2068, 3.2237],
  "'t Brugs Beertje, Brugge": [51.2073, 3.2214],
  "Cambrinus, Brugge": [51.2094, 3.2262],
  "Maison Dandoy, Rue au Beurre, Bruxelles": [50.8474, 4.3519],
  "Fritland, Bruxelles": [50.8477, 4.3507],
  "Noordzee Mer du Nord, Bruxelles": [50.8496, 4.348],
  "À la Mort Subite, Bruxelles": [50.8478, 4.3557],
  "Le Cirio, Bruxelles": [50.8481, 4.3505],
  "Delirium Café, Bruxelles": [50.8483, 4.3537],
});

// Categorías. group = filtro del mapa.
window.CATS = {
  plaza: { label: "Plaza", group: "visitar" },
  monumento: { label: "Monumento", group: "visitar" },
  iglesia: { label: "Iglesia", group: "visitar" },
  castillo: { label: "Castillo", group: "visitar" },
  mirador: { label: "Mirador", group: "visitar" },
  barrio: { label: "Barrio", group: "visitar" },
  canal: { label: "Canales", group: "visitar" },
  arte: { label: "Arte urbano", group: "visitar" },
  navidad: { label: "Mercado de Navidad", group: "navidad" },
  comer: { label: "Comer", group: "comer" },
  transporte: { label: "Transporte", group: "logistica" },
  hotel: { label: "Hotel", group: "logistica" },
};

// Por lugar del itinerario: [categoría, imprescindible]
window.META = {
  "d1-zav": ["transporte"], "d1-gsp": ["transporte"], "d1-hotel": ["hotel"],
  "d1-koren": ["navidad", true], "d1-michiel": ["mirador", true], "d1-gras": ["canal", true],
  "d1-groente": ["plaza"], "d1-castle": ["castillo", true], "d1-pater": ["barrio"], "d1-vrijdag": ["plaza"],
  "d2-spinola": ["canal"], "d2-burg2": ["plaza", true], "d2-ezel": ["monumento"], "d2-rozen2": ["canal", true], "d2-boni": ["mirador"], "d2-minne2": ["canal"],
  "d3-g66": ["arte"], "d3-g63": ["arte", true], "d3-g124": ["arte"], "d3-g62": ["arte"], "d3-g147": ["arte"], "d3-g146": ["arte"], "d3-g182": ["arte"], "d3-g59": ["arte"], "d3-g211": ["arte"], "d3-g34": ["arte"], "d3-g35": ["arte"], "d3-g33": ["arte"], "d3-g32": ["arte", true], "d3-g67": ["arte"],
  "d4-serclaes": ["monumento"], "d4-psablon": ["plaza"], "d4-mim": ["monumento"], "d4-neuhaus": ["comer"], "d4-gerbaud": ["comer", true], "d4-royale": ["plaza"], "d4-parc": ["plaza"], "d4-mary": ["comer"],
  "d4-congres": ["monumento"], "d4-galeries0": ["monumento"],
  "d1-braun": ["navidad"], "d1-baafs": ["navidad"],
  "d2-station": ["transporte"], "d2-markt": ["navidad", true], "d2-belfort": ["mirador"],
  "d2-burg": ["plaza"], "d2-blood": ["iglesia"], "d2-rozen": ["canal", true],
  "d2-olv": ["iglesia"], "d2-begijn": ["barrio", true], "d2-minne": ["canal"],
  "d2-stevin": ["navidad"], "d2-markt2": ["plaza"], "d2-eyck": ["canal"],
  "d3-baafs": ["iglesia", true], "d3-belfort": ["mirador"], "d3-graffiti": ["arte"],
  "d3-groenten": ["plaza"], "d3-vrijdag": ["plaza"], "d3-pater": ["barrio"],
  "d3-ntgent": ["monumento"], "d3-stadhuis": ["monumento", true], "d3-niklaas": ["iglesia", true],
  "d3-koren": ["navidad"], "d3-post": ["monumento"], "d3-michiel": ["mirador"], "d3-gras": ["canal"],
  "d3-marriott": ["monumento"], "d3-graven-out": ["castillo"], "d3-veerle": ["plaza"], "d3-frites": ["comer"],
  "d3-griet": ["monumento"], "d3-prinsenhof": ["monumento"], "d3-jacobs": ["iglesia"], "d3-vleeshuis": ["comer"],
  "d3-graven": ["castillo", true], "d3-motel": ["hotel"], "d3-galeries": ["monumento"],
  "d3-gp": ["navidad", true], "d3-bourse": ["navidad"], "d3-nicolas": ["iglesia"], "d3-gery": ["plaza"], "d3-cath": ["navidad"],
  "d4-stmichel": ["iglesia"], "d4-galeries": ["monumento", true], "d4-gp": ["plaza"],
  "d4-manneken": ["monumento"], "d4-tintin": ["arte", true], "d4-brouss": ["arte"],
  "d4-lucky": ["arte"], "d4-mont": ["mirador", true], "d4-sablon": ["barrio"],
  "d4-palais": ["monumento"], "d4-airport": ["transporte"],
};

// Foto de portada de cada ciudad y del viaje (artículos de Wikipedia)
window.COVERS = {
  trip: "Graslei",
  d1: "Graslei",
  d2: "Rozenhoedkaai",
  d3: "Gravensteen",
  d4: "Grand-Place",
};
