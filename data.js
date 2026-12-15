// Todo el contenido del viaje. Edita aquí horas, notas y lugares.
//
// Día:   { id, date, short, long, city, line, steps: [...] }
// Paso:  { time, title, note, places, routes, search? }
//        - title: corto (es lo único que se ve con el paso cerrado)
//        - note: detalle, solo se ve al abrir el paso
//        - search: { label, q } botón de búsqueda en Google Maps (p. ej. desayuno)
// Lugar: { id, name, orig?, q }
//        - id guarda el check · name en español · orig = nombre original (letra pequeña)
//        - q = búsqueda en Google Maps (nombre original, no se muestra)
// Ruta:  { label, mode: walking|transit, stops: [búsquedas en orden] }
//        - la primera ruta de un paso es el botón principal
//
// Textos visibles en español; los nombres originales solo entre paréntesis
// cuando hacen falta para reconocer un cartel o un billete.

const HOTEL_GENT = "Gent-Sint-Pieters station"; // hotel junto a la estación (genérico)
const HOTEL_BXL = "Place du Congrès, Bruxelles"; // hotel en el centro (genérico)

window.TRIP = {
  title: "Bélgica en Navidad",
  subtitle: "Gante · Brujas · Bruselas",
  dates: "4 días en diciembre",

  days: [
    {
      id: "d1",
      wx: ["gante"],
      date: "",
      short: "Día 1",
      long: "Día 1 · viernes",
      city: "Gante",
      line: "Llegada, tren a Gante y mercado de noche",
      steps: [
        {
          time: "~16:30",
          title: "Llegada al aeropuerto de Bruselas",
          note: "Vuelo de llegada a media tarde. Si hay mucho retraso, avisad al hotel de la hora del check-in. El billete de tren vale para cualquier tren del día: no hay prisa.",
          places: [],
          routes: [],
        },
        {
          time: "~17:30",
          title: "Tren a Gante",
          note:
            "La estación de tren está en la planta -1 del aeropuerto. Tren hasta la estación de Gante (Gent-Sint-Pieters), unos 55-60 min. Si el billete es de hora valle, coged un tren que salga después de las 18:00.",
          how: [
            "En el aeropuerto, seguid los carteles «Train» hasta la planta -1.",
            "En las pantallas, buscad un tren que pare en «Gent-Sint-Pieters». El cartel muestra el destino final (por ejemplo Oostende o Brugge): comprobad que Gent-Sint-Pieters está en la lista de paradas.",
            "Si no sale un directo pronto, coged uno a «Bruxelles-Midi / Brussel-Zuid» y cambiad allí.",
            "Bajad en «Gent-Sint-Pieters» (55-60 min).",
            "Salid a la plaza principal de la estación: el hotel está a pocos minutos a pie.",
          ],
          places: [
            { id: "d1-zav", name: "Estación del Aeropuerto de Bruselas", orig: "Brussels Airport", q: "Brussels Airport train station" },
            { id: "d1-gsp", name: "Estación de Gante", orig: "Gent-Sint-Pieters", q: "Gent-Sint-Pieters station" },
          ],
          routes: [{ label: "Horarios y ruta al hotel", mode: "transit", stops: ["Brussels Airport train station", HOTEL_GENT] }],
        },
        {
          time: "~19:15",
          title: "Check-in en el hotel",
          note: "A 3 minutos andando de la estación.",
          places: [{ id: "d1-hotel", name: "Hotel junto a la estación de Gante", q: HOTEL_GENT }],
          routes: [],
        },
        {
          time: "20:00",
          title: "Mercado de Navidad y muelles iluminados",
          note:
            "Primera noche: Gante iluminado y sus mercados de Navidad. Gante tiene un plan de iluminación que enciende fachadas, torres y puentes al anochecer: de noche es cuando más luce. La mejor foto, desde el puente de San Miguel. Si os cansáis, desde la plaza de San Bavón estáis a 5 min de la Plaza del Trigo para coger el tranvía.",
          how: [
            "Parada de tranvía «Gent Sint-Pieters Station», en la plaza delante de la estación, junto al hotel.",
            "Tranvía hacia el centro (normalmente la línea 1). Hay obras en Gante y alguna línea puede cambiar: el botón «Tranvía al centro» os da la línea de ese momento.",
            "Pagad al subir con tarjeta o móvil sin contacto en el terminal blanco, cada uno con la suya.",
            "Bajad en «Korenmarkt» (10-15 min).",
          ],
          backSub: "En tranvía desde la Plaza del Trigo",
          howBack: [
            "Misma parada «Korenmarkt»: tranvía en dirección «Sint-Pieters Station».",
            "Pagad otra vez al subir, cada uno con su tarjeta o móvil.",
            "Bajad en «Gent Sint-Pieters Station»: el hotel está al lado.",
          ],
          places: [
            { id: "d1-koren", name: "Plaza del Trigo · mercado de Navidad", orig: "Korenmarkt", q: "Korenmarkt, Gent" },
            { id: "d1-michiel", name: "Puente de San Miguel", q: "Sint-Michielsbrug, Gent" },
            { id: "d1-gras", name: "Muelles de las Hierbas y del Grano iluminados", q: "Graslei, Gent" },
            { id: "d1-groente", name: "Mercado de las Verduras y Gran Carnicería", orig: "Groentenmarkt", q: "Groentenmarkt, Gent" },
            { id: "d1-castle", name: "Castillo de los Condes iluminado (por fuera)", q: "Gravensteen, Gent" },
            { id: "d1-pater", name: "Callejuelas de Patershol", q: "Patershol, Gent" },
            { id: "d1-vrijdag", name: "Plaza del Mercado del Viernes", orig: "Vrijdagmarkt", q: "Vrijdagmarkt, Gent" },
            { id: "d1-braun", name: "Plaza Emile Braun (mercado)", q: "Emile Braunplein, Gent" },
            { id: "d1-baafs", name: "Plaza de San Bavón (mercado y noria)", q: "Sint-Baafsplein, Gent" },
          ],
          routes: [
            { label: "Tranvía al centro", mode: "transit", stops: [HOTEL_GENT, "Korenmarkt, Gent"] },
            {
              label: "Luces de Navidad junto al río",
              tour: true,
              desc: "Vuelta completa al Gante iluminado: mercado de la Plaza del Trigo, puente de San Miguel, los dos muelles, el castillo iluminado, las callejuelas de Patershol, la Plaza del Mercado del Viernes y los mercados de Emile Braun y San Bavón. Acaba otra vez en la Plaza del Trigo, junto al tranvía.",
              mode: "walking",
              stops: ["Korenmarkt, Gent", "Sint-Michielsbrug, Gent", "Korenlei, Gent", "Graslei, Gent", "Groentenmarkt, Gent", "Gravensteen, Gent", "Patershol, Gent", "Vrijdagmarkt, Gent", "Emile Braunplein, Gent", "Sint-Baafsplein, Gent", "Korenmarkt, Gent"],
            },
            { label: "Vuelta al hotel", back: true, mode: "transit", stops: ["Korenmarkt, Gent", HOTEL_GENT] },
          ],
        },
      ],
    },

    {
      id: "d2",
      wx: ["brujas"],
      date: "",
      short: "Día 2",
      long: "Día 2 · sábado",
      city: "Brujas",
      line: "Excursión a Brujas · free tour por la mañana",
      steps: [
        {
          time: "8:30",
          title: "Desayuno",
          note: "El hotel no incluye desayuno. Desayunad pronto: hoy el viaje a Brujas es en autobús y tarda más. Mejor cerca de la estación, antes del tren. Mirad el horario en Maps antes de ir.",
          options: [
            { name: "Koeketiene", text: "Brunch casero junto a la estación: huevos Benedict, tostadas y opción vegana. Abre de jueves a domingo.", q: "Koeketiene, Gent" },
            { name: "Bodega", text: "Desayunos a pocos minutos a pie de la estación: torrijas, huevos Benedict y café.", q: "Bodega, Gent Sint-Pieters" },
            { name: "En la propia estación", text: "Si vais justos: panaderías y cafeterías dentro de la estación de Gante, abiertas desde primera hora.", q: "Gent-Sint-Pieters station" },
          ],
          places: [],
          routes: [],
          search: { label: "Buscar desayuno cerca", q: "desayuno cerca de Gent-Sint-Pieters" },
        },
        {
          time: "9:30",
          title: "Autobús a Brujas (no hay trenes por obras)",
          note:
            "Ejemplo real del viaje: ese fin de semana no circulaban trenes entre Gante y Brujas por obras y la SNCB puso autobuses. Contad ≈ 1 h de viaje más 30 min de margen por retrasos. Estad en la estación a las 9:30 y coged el primer autobús rápido: así llegáis a Brujas hacia las 11:00. El tour empieza a media mañana: id directas a la Plaza del Mercado en el autobús «Centrum» (10 min). Si podéis coger un autobús antes de las 9:30, mejor. Si vais con retraso, avisad a Civitatis o al guía (el contacto está en el bono).",
          how: [
            "Antes de salir, mirad en la app SNCB el trayecto Gent-Sint-Pieters → Brugge de hoy: os dirá si va en autobús o si hay algún tren directo desviado (≈ 20 min más).",
            "El autobús sale de la parte de atrás de la estación de Gante (lado Voskenslaan). Seguid los carteles de autobús de sustitución («vervangbus»).",
            "Coged el autobús rápido («snelbus»): solo para en Gante, Aalter y Brujas. El otro para en todos los pueblos y tarda más.",
            "El billete de tren vale en el autobús: compradlo igual en la app (Gent-Sint-Pieters → Brugge).",
            "Hoy vais justos: al bajar, cualquier bus de De Lijn que indique «Centrum» os deja en la Plaza del Mercado (parada «Markt») en unos 10 min. Pago sin contacto o con el bono de 10 viajes. A pie son 20-25 min.",
          ],
          places: [{ id: "d2-station", name: "Estación de Brujas", orig: "Brugge", q: "Brugge station" }],
          routes: [
            { label: "Horarios del tren", mode: "transit", stops: ["Gent-Sint-Pieters station", "Brugge station"] },
            { label: "Bus al tour: estación → Plaza del Mercado", mode: "transit", stops: ["Brugge station", "Markt, Brugge"] },
          ],
        },
        {
          time: "10:30",
          title: "Gofre recién hecho antes del tour",
          note: "Llegando a Brujas hacia las 10:00, tenéis tiempo de sobra. A esta hora muchos sitios aún no han abierto: mirad en Maps si pone «Abierto». Estad en el punto del tour a las 11:20.",
          options: [
            { name: "House of Waffles", text: "Wollestraat 31, a 3 min del campanario. Abre a las 10:30 según su web: el más seguro a esta hora.", q: "The House of Waffles, Wollestraat 31, Brugge" },
            { name: "Fred's", text: "Eiermarkt 20, a 2 min de la Plaza del Mercado. Todo hecho allí, gofres al momento. Desde las 11:00; cierra los miércoles.", q: "Fred's Belgian Waffles, Eiermarkt 20, Brugge" },
            { name: "Lizzie's", text: "Sint-Jakobsstraat 16, a 4 min. Gofres gigantes recién hechos. Desde las 11:00.", q: "Lizzie's Wafels, Sint-Jakobsstraat 16, Brugge" },
            { name: "Waffle Bar Brugge", text: "Braambergstraat 4, a 6 min. Los hacen delante de ti. El horario cambia según el día.", q: "Waffle Bar Brugge, Braambergstraat 4, Brugge" },
            { name: "Puestos del mercado de Navidad", text: "En la misma Plaza del Mercado; suelen abrir hacia las 11:00.", q: "Markt, Brugge" },
            { name: "Para después del tour: Chez Albert", text: "Breidelstraat 16, entre la Plaza del Mercado y la del Burgo. De los más recomendados; según algunas listas abre a las 13:00.", q: "Chez Albert, Breidelstraat 16, Brugge" },
          ],
          places: [],
          routes: [],
        },
        {
          time: "11:00",
          title: "Free tour en español",
          note:
            "Unas 2 h. Punto de encuentro: Plaza del Mercado, delante del campanario (la torre Belfort). Estad 10 min antes y confirmad el punto en vuestra reserva.",
          places: [
            { id: "d2-markt", name: "Plaza del Mercado · mercado de Navidad y pista de hielo", orig: "Markt", q: "Markt, Brugge" },
            { id: "d2-burg", name: "Plaza del Burgo y Ayuntamiento", q: "Burg, Brugge" },
            { id: "d2-blood", name: "Basílica de la Santa Sangre", q: "Basilica of the Holy Blood, Brugge" },
          ],
          routes: [],
        },
        {
          time: "13:30",
          title: "Tiempo libre",
          note:
            "Para comer algo y, si os apetece, subir al campanario o dar un paseo en barca por los canales (salen de los embarcaderos junto al Muelle del Rosario; en invierno, si no hiela).",
          places: [{ id: "d2-belfort", name: "Campanario (366 escalones, opcional)", q: "Belfort Brugge" }],
          routes: [],
        },
        {
          time: "14:30",
          title: "Canales, Madonna de Miguel Ángel, beaterio y Lago del Amor",
          note:
            "La Brujas de postal, al sur de la Plaza del Mercado. Unos 2 km con calma. El beaterio cierra a las 18:30 y la iglesia de Nuestra Señora hacia las 17:00: id ahora, con luz de día. Acabáis cerca de la plaza Simon Stevin, donde empieza el paseo de las luces.",
          places: [
                        { id: "d2-rozen", name: "Muelle del Rosario", orig: "Rozenhoedkaai", q: "Rozenhoedkaai, Brugge" },
            { id: "d2-olv", name: "Iglesia de Nuestra Señora (Madonna de Miguel Ángel)", q: "Onze-Lieve-Vrouwekerk Brugge" },
            { id: "d2-begijn", name: "Beaterio", q: "Begijnhof Brugge" },
            { id: "d2-minne", name: "Lago del Amor", q: "Minnewater, Brugge" },
          ],
          routes: [
            {
              label: "Brujas de postal: del Muelle del Rosario al Lago del Amor",
              tour: true,
              desc: "De la Plaza del Mercado al muelle más fotografiado, la Madonna de Miguel Ángel, el beaterio y el Lago del Amor.",
              mode: "walking",
              stops: ["Markt, Brugge", "Rozenhoedkaai, Brugge", "Onze-Lieve-Vrouwekerk Brugge", "Begijnhof Brugge", "Minnewater, Brugge"],
            },
          ],
        },
        {
          time: "16:30",
          title: "Ruta de luces: lo más bonito de Brujas de noche",
          note: "Empieza en los muelles del norte y acaba en la estación, a tiempo para el autobús de vuelta. ≈ 3,2 km llanos (45 min a pie): con paradas, 1 h 15 - 1 h 30. Salid como tarde a las 17:15. El beaterio cierra sus puertas a las 18:30: si llegáis más tarde, se ve desde el puente de fuera.",
          places: [
            { id: "d2-spinola", name: "Muelle Spiegelrei", q: "Spiegelrei, Brugge" },
            { id: "d2-eyck", name: "Plaza Jan van Eyck y canales de noche", q: "Jan van Eyckplein, Brugge" },
            { id: "d2-markt2", name: "Plaza del Mercado: mercado, pista de hielo y campanario iluminado", q: "Markt, Brugge" },
            { id: "d2-burg2", name: "Plaza del Burgo y Ayuntamiento iluminados", q: "Burg, Brugge" },
            { id: "d2-ezel", name: "Callejón del Asno Ciego", orig: "Blinde-Ezelstraat", q: "Blinde-Ezelstraat, Brugge" },
            { id: "d2-rozen2", name: "Muelle del Rosario de noche", q: "Rozenhoedkaai, Brugge" },
            { id: "d2-stevin", name: "Plaza Simon Stevin (mercado)", q: "Simon Stevinplein, Brugge" },
            { id: "d2-boni", name: "Puente de San Bonifacio", q: "Bonifaciusbrug, Brugge" },
            { id: "d2-minne2", name: "Beaterio y Lago del Amor de noche", q: "Minnewater, Brugge" },
          ],
          routes: [
            {
              label: "Brujas iluminada: de los muelles del norte al Lago del Amor",
              tour: true,
              desc: "Muelles tranquilos del norte, la Plaza del Mercado con su mercado y el campanario iluminado, el Burgo, el callejón del Asno Ciego, el Muelle del Rosario (la foto de noche), el mercado de Simon Stevin, el puente de San Bonifacio y el Lago del Amor, hasta la estación.",
              mode: "walking",
              stops: ["Jan van Eyckplein, Brugge", "Markt, Brugge", "Burg, Brugge", "Blinde-Ezelstraat, Brugge", "Rozenhoedkaai, Brugge", "Simon Stevinplein, Brugge", "Bonifaciusbrug, Brugge", "Begijnhof Brugge", "Minnewater, Brugge", "Brugge station"],
            },
          ],
        },
        {
          time: "19:00",
          title: "Autobús de vuelta a Gante",
          note:
            "También en autobús por las obras. Salid de Brujas entre las 19:00 y las 20:00 y no apuréis al último: ≈ 1 h de viaje más margen. Desde la estación de Gante, 3 min a pie al hotel.",
          how: [
            "Mirad en la app SNCB el trayecto Brugge → Gent-Sint-Pieters: os dirá la hora del próximo autobús o tren.",
            "El autobús de sustitución sale junto a la estación de Brujas: seguid los carteles «vervangbus». Mejor el rápido («snelbus»).",
            "Os deja en la estación de Gante (Gent-Sint-Pieters), a 3 min del hotel.",
            "Desde la estación, 3 min a pie al hotel.",
          ],
          places: [],
          routes: [
            { label: "A pie a la estación", mode: "walking", stops: ["Jan van Eyckplein, Brugge", "Brugge station"] },
            { label: "Horarios del tren", mode: "transit", stops: ["Brugge station", "Gent-Sint-Pieters station"] },
          ],
        },
      ],
    },

    {
      id: "d3",
      wx: ["gante", "bruselas"],
      date: "",
      short: "Día 3",
      long: "Día 3 · domingo",
      city: "Gante → Bruselas",
      line: "Free tour, castillo y Bruselas de noche",
      steps: [
        {
          time: "9:00",
          title: "Desayuno",
          note: "El hotel no incluye desayuno. Cerca del hotel, para tener tiempo de hacer el check-out antes del tour. Mirad el horario en Maps antes de ir.",
          options: [
            { name: "Koeketiene", text: "Brunch casero junto a la estación: huevos Benedict, tostadas y opción vegana. Abre de jueves a domingo.", q: "Koeketiene, Gent" },
            { name: "Bodega", text: "Desayunos a pocos minutos a pie de la estación: torrijas, huevos Benedict y café.", q: "Bodega, Gent Sint-Pieters" },
            { name: "En la propia estación", text: "Si vais justos: panaderías y cafeterías dentro de la estación de Gante, abiertas desde primera hora.", q: "Gent-Sint-Pieters station" },
          ],
          places: [],
          routes: [],
          search: { label: "Buscar desayuno cerca", q: "desayuno cerca de Gent-Sint-Pieters station" },
        },
        {
          time: "9:45",
          title: "Check-out y maleta en consigna",
          note: "Haced el check-out y dejad la maleta en la consigna del hotel. Salid del hotel como tarde a las 9:30: tranvía y paseo hasta la catedral son unos 20 min.",
          places: [],
          routes: [],
        },
        {
          time: "10:00",
          title: "Free tour en español",
          note:
            "Unas 2 h. Estad 10 min antes. Punto de encuentro frente a la catedral de San Bavón; termina en la Plaza de Santa Faraílda, junto al castillo. Recorre la catedral, el campanario, el ayuntamiento, San Nicolás, la Plaza del Trigo, el puente de San Miguel, los muelles y el castillo por fuera. Confirmad el punto exacto en vuestra reserva.",
          how: [
            "Tranvía desde la parada «Gent Sint-Pieters Station» (delante del hotel) hasta «Korenmarkt».",
            "Desde Korenmarkt, 5 min a pie hasta la catedral de San Bavón.",
          ],
          places: [
            { id: "d3-baafs", name: "Catedral de San Bavón (Cordero Místico)", q: "Sint-Baafskathedraal, Gent" },
            { id: "d3-ntgent", name: "Teatro Real Neerlandés", orig: "NTGent Schouwburg", q: "NTGent Schouwburg, Sint-Baafsplein, Gent" },
            { id: "d3-belfort", name: "Campanario de Gante", q: "Belfort van Gent" },
            { id: "d3-stadhuis", name: "Ayuntamiento", orig: "Stadhuis", q: "Stadhuis Gent" },
            { id: "d3-niklaas", name: "Iglesia de San Nicolás", q: "Sint-Niklaaskerk, Gent" },
            { id: "d3-koren", name: "Plaza del Trigo · mercado de Navidad", orig: "Korenmarkt", q: "Korenmarkt, Gent" },
            { id: "d3-post", name: "Antiguo Edificio de Correos", orig: "Oude Post", q: "Oude Post, Korenmarkt, Gent" },
            { id: "d3-michiel", name: "Puente de San Miguel (de día)", q: "Sint-Michielsbrug, Gent" },
            { id: "d3-gras", name: "Muelles de las Hierbas y del Grano", orig: "Graslei y Korenlei", q: "Graslei, Gent" },
            { id: "d3-marriott", name: "Fachada del Hotel Marriott", q: "Ghent Marriott Hotel, Korenlei, Gent" },
            { id: "d3-graven-out", name: "Castillo de los Condes (por fuera)", q: "Gravensteen, Gent" },
            { id: "d3-veerle", name: "Plaza de Santa Faraílda", orig: "Sint-Veerleplein", q: "Sint-Veerleplein, Gent" },
            { id: "d3-frites", name: "Frites Atelier (patatas fritas)", q: "Frites Atelier Gent" },
          ],
          routes: [{ label: "Cómo llegar (tranvía)", mode: "transit", stops: [HOTEL_GENT, "Sint-Baafskathedraal, Gent"] }],
        },
        {
          time: "13:00",
          title: "Lo que el tour no enseña en Gante",
          note: "El tour acaba junto al castillo. Desde allí, una vuelta por lo que no se ve en el tour: el palacio donde nació Carlos V, el barrio medieval, la plaza del Mercado del Viernes con su cañón, la iglesia de Santiago y el callejón del grafiti. Acabáis en el Mercado de las Verduras, junto al castillo, a tiempo para la entrada de las 16:00. Es domingo: muchas tiendas cierran, pero los mercados de Navidad abren.",
          places: [
            { id: "d3-prinsenhof", name: "Puerta del Palacio de Carlos V", orig: "Prinsenhof", q: "Prinsenhof, Gent" },
            { id: "d3-pater", name: "Barrio medieval de Patershol", q: "Patershol, Gent" },
            { id: "d3-vrijdag", name: "Plaza del Mercado del Viernes", q: "Vrijdagmarkt, Gent" },
            { id: "d3-griet", name: "Cañón Margarita la Loca", orig: "Dulle Griet", q: "Dulle Griet kanon, Gent" },
            { id: "d3-jacobs", name: "Iglesia de Santiago", orig: "Sint-Jacobskerk", q: "Sint-Jacobskerk, Gent" },
            { id: "d3-graffiti", name: "Callejón del grafiti", q: "Werregarenstraat, Gent" },
            { id: "d3-groenten", name: "Mercado de las Verduras", q: "Groentenmarkt, Gent" },
            { id: "d3-vleeshuis", name: "Gran Carnicería (productos de Flandes)", orig: "Groot Vleeshuis", q: "Groot Vleeshuis, Gent" },
          ],
          routes: [
            {
              label: "Gante sin guía: Carlos V, Patershol, cañón y grafiti",
              tour: true,
              desc: "Del final del tour al palacio de Carlos V, el barrio de Patershol, el Mercado del Viernes con su cañón gigante, la iglesia de Santiago, el callejón del grafiti y el Mercado de las Verduras, a un paso del castillo.",
              mode: "walking",
              stops: ["Sint-Veerleplein, Gent", "Prinsenhof, Gent", "Patershol, Gent", "Vrijdagmarkt, Gent", "Sint-Jacobskerk, Gent", "Werregarenstraat, Gent", "Groentenmarkt, Gent"],
            },
          ],
        },
        {
          time: "13:00",
          title: "Alternativa: rutas de grafitis (1, 2, 3 o 4 km)",
          note: "En lugar de «Lo que el tour no enseña», si os apetece más el arte urbano. Elegid una de las cuatro según las ganas: 1, 2, 3 km o la ruta A completa del mapa oficial «Sorry, Not Sorry» (edición 2025). Todas salen de la oficina de turismo, donde acaba el tour, y acaban junto al castillo. Calculad el doble del tiempo a pie para fotos y paradas. El número de cada obra es el del mapa en papel; alguna puede haber cambiado desde 2025.",
          places: [
            { id: "d3-g66", name: "66 · Steve Locatelli, junto a la oficina de turismo (abajo)", q: "Sint-Veerleplein 5, Gent" },
            { id: "d3-g63", name: "63 y 77 · Callejón del grafiti y Giftshop", q: "Werregarenstraat, Gent" },
            { id: "d3-g124", name: "124 · Klaas Van Der Linden", q: "Erpelsteeg, Gent" },
            { id: "d3-g62", name: "62 · Hyuro", q: "Bij Sint-Jacobs, Gent" },
            { id: "d3-g147", name: "147 · Le Mur", q: "Oude Beestenmarkt, Gent" },
            { id: "d3-g146", name: "146 · Xuas & Markoner", q: "Koning Willem I-kaai, Gent" },
            { id: "d3-g182", name: "182 · Dansku", q: "Beverhoutplein, Gent" },
            { id: "d3-g59", name: "59 · Klaas Van Der Linden", q: "Rembert Dodoensdreef, Gent" },
            { id: "d3-g211", name: "211 y 40 · Lindert Steegen y Sam Scarpulla", q: "Nieuwland, Gent" },
            { id: "d3-g34", name: "34 y 208 · A Squid Called Sebastian & Violant, Jango Jim", q: "Sleepstraat, Gent" },
            { id: "d3-g35", name: "35 · Resto", q: "Willem de Beersteeg, Gent" },
            { id: "d3-g33", name: "33 · Bue", q: "Achterleie, Gent" },
            { id: "d3-g32", name: "32 · ROA", q: "Tempelhof, Gent" },
            { id: "d3-g67", name: "67 y 133 · Cee Pil y Strook", q: "Prinsenhof, Gent" },
          ],
          routes: [
            {
              label: "Grafitis 1 km: el callejón y Sint-Jacobs",
              tour: true,
              desc: "Lo imprescindible en 30-40 min con fotos: Steve Locatelli junto a la oficina de turismo, el callejón del grafiti y Giftshop, Klaas Van Der Linden en Erpelsteeg y Hyuro en Sint-Jacobs. Acaba en el Mercado del Viernes, a 5 min del castillo.",
              mode: "walking",
              stops: ["Sint-Veerleplein, Gent", "Werregarenstraat, Gent", "Erpelsteeg, Gent", "Bij Sint-Jacobs, Gent", "Vrijdagmarkt, Gent"],
            },
            {
              label: "Grafitis 2 km: hasta el Oude Beestenmarkt",
              tour: true,
              desc: "Lo de la ruta de 1 km más Le Mur en el Oude Beestenmarkt (un muro que cambia de artista cada pocos meses) y Dansku en Beverhoutplein. Vuelta a la oficina de turismo. ≈ 1 h - 1 h 15 con fotos.",
              mode: "walking",
              stops: ["Sint-Veerleplein, Gent", "Werregarenstraat, Gent", "Erpelsteeg, Gent", "Oude Beestenmarkt, Gent", "Beverhoutplein, Gent", "Bij Sint-Jacobs, Gent", "Sint-Veerleplein, Gent"],
            },
            {
              label: "Grafitis 3 km: con el ROA de Tempelhof",
              tour: true,
              desc: "Lo de la ruta de 2 km más Bue en los muelles del Achterleie, el animal gigante de ROA en Tempelhof (el artista más famoso de Gante) y Cee Pil y Strook en el Prinsenhof. ≈ 1 h 30 con fotos.",
              mode: "walking",
              stops: ["Sint-Veerleplein, Gent", "Werregarenstraat, Gent", "Erpelsteeg, Gent", "Oude Beestenmarkt, Gent", "Beverhoutplein, Gent", "Achterleie, Gent", "Tempelhof, Gent", "Prinsenhof, Gent", "Sint-Veerleplein, Gent"],
            },
            {
              label: "Ruta A completa del mapa oficial (≈ 4 km)",
              tour: true,
              desc: "Todas las obras de la ruta A: añade Xuas & Markoner, Klaas Van Der Linden en el parque Baudelo, Nieuwland, Sleepstraat y Resto. ≈ 2 h con fotos.",
              mode: "walking",
              stops: ["Sint-Veerleplein, Gent", "Werregarenstraat, Gent", "Bij Sint-Jacobs, Gent", "Oude Beestenmarkt, Gent", "Beverhoutplein, Gent", "Nieuwland, Gent", "Sleepstraat, Gent", "Achterleie, Gent", "Tempelhof, Gent", "Prinsenhof, Gent", "Sint-Veerleplein, Gent"],
            },
          ],
        },
        {
          time: "16:00",
          title: "Castillo de los Condes",
          guide: { label: "Visita autoguiada del castillo", href: "#/explorar/castillo" },
          note: "Entrada con hora reservada por la tarde. Calculad 1 h. Al salir, directos al hotel a por la maleta: esa noche dormís en Bruselas. En la entrada pone «Gravensteen».",
          places: [{ id: "d3-graven", name: "Castillo de los Condes", orig: "Gravensteen", q: "Gravensteen, Gent" }],
          routes: [],
        },
        {
          time: "~17:15",
          title: "Maleta y tren a Bruselas",
          note:
            "Tranvía al hotel, recoger la maleta y tren hacia las 17:45 desde la estación de Gante (35-40 min). Gante de noche ya lo visteis el viernes. Bajad en la Estación Central de Bruselas (Bruxelles-Central): la de Congreso (Congrès) cierra el fin de semana.",
          how: [
            "Del castillo a la parada «Korenmarkt», 5 min a pie. Tranvía dirección «Sint-Pieters Station». Bajad en la última parada antes de la estación, «Gent Sint-Pieters Station»; el hotel está al lado.",
            "Con la maleta, a la estación de Gante (Gent-Sint-Pieters). En las pantallas, un tren que pare en «Bruxelles-Central / Brussel-Centraal».",
            "En Bruselas el tren para primero en «Bruxelles-Midi / Brussel-Zuid»: NO bajéis. Bajad en la siguiente, «Bruxelles-Central / Brussel-Centraal» (35-40 min en total).",
            "En Bruselas todo tiene dos nombres, en francés y en flamenco: es la misma estación.",
            "Al hotel: a pie 10-12 min cuesta arriba (por la catedral), o en metro 1 o 5 desde «Gare Centrale» una parada hasta «Parc» y 5 min a pie por la Rue Royale. El metro también acepta tarjeta sin contacto en las puertas.",
          ],
          places: [],
          routes: [
            { label: "Tranvía al hotel", mode: "transit", stops: ["Gravensteen, Gent", HOTEL_GENT] },
            { label: "Horarios del tren", mode: "transit", stops: ["Gent-Sint-Pieters station", "Bruxelles-Central station"] },
            { label: "A pie: estación → hotel", mode: "walking", stops: ["Bruxelles-Central station", HOTEL_BXL] },
          ],
        },
        {
          time: "~19:00",
          title: "Bruselas de noche",
          note:
            "Vuestra única noche en Bruselas. Check-in rápido y salid enseguida: el videomapping «Birth» de la Gran Plaza (dura unos 3 min y se repite) y el mercado de Navidad terminan a las 22:00.",
          backSub: "A pie (20 min) o en metro",
          howBack: [
            "A pie: unos 20 min hasta el hotel.",
            "O en metro (línea 1 o 5) desde «De Brouckère» hasta «Parc», 2 paradas; desde Parc, 5 min a pie.",
          ],
          places: [
            { id: "d3-motel", name: "Hotel en el centro de Bruselas", q: HOTEL_BXL },
            { id: "d3-galeries", name: "Galerías de San Huberto iluminadas", q: "Galeries Royales Saint-Hubert" },
            { id: "d3-gp", name: "Gran Plaza: árbol de Navidad y videomapping", orig: "Grand-Place", q: "Grand-Place, Bruxelles" },
            { id: "d3-nicolas", name: "Iglesia de San Nicolás", orig: "Saint-Nicolas", q: "Église Saint-Nicolas, Bruxelles" },
            { id: "d3-bourse", name: "La Bolsa (mercado de Navidad)", orig: "Bourse", q: "Place de la Bourse, Bruxelles" },
            { id: "d3-gery", name: "Mercado cubierto de Saint-Géry", orig: "Halles Saint-Géry", q: "Halles Saint-Géry, Bruxelles" },
            { id: "d3-cath", name: "Plaza de Santa Catalina y Mercado del Pescado", q: "Place Sainte-Catherine, Bruxelles" },
          ],
          routes: [
            {
              label: "Bruselas de Navidad: de la Gran Plaza a Santa Catalina",
              tour: true,
              desc: "Galerías de San Huberto iluminadas, árbol y videomapping en la Gran Plaza, la pequeña iglesia de San Nicolás, el mercado de la Bolsa, el ambiente de Saint-Géry y las casetas de Santa Catalina, buen sitio para cenar algo.",
              mode: "walking",
              stops: [HOTEL_BXL, "Galeries Royales Saint-Hubert", "Grand-Place, Bruxelles", "Église Saint-Nicolas, Bruxelles", "Place de la Bourse, Bruxelles", "Halles Saint-Géry, Bruxelles", "Place Sainte-Catherine, Bruxelles"],
            },
            { label: "Vuelta al hotel", back: true, mode: "walking", stops: ["Place Sainte-Catherine, Bruxelles", HOTEL_BXL] },
          ],
        },
      ],
    },

    {
      id: "d4",
      wx: ["bruselas"],
      date: "",
      short: "Día 4",
      long: "Día 4 · lunes",
      city: "Bruselas",
      line: "Free tour, chocolate y vuelta a casa",
      steps: [
        {
          time: "8:00",
          title: "Check-out y maleta en consigna",
          note: "Aunque el check-out sea más tarde, mejor dejarlo hecho antes de desayunar: a las 9:00 sale el paseo y ya no volvéis hasta las 14:15.",
          places: [],
          routes: [],
        },
        {
          time: "8:15",
          title: "Desayuno cerca del hotel",
          note: "El hotel no incluye desayuno. Terminad antes de las 9:00 para hacer el paseo hasta la Gran Plaza. Si preferís las Galerías de San Huberto (Mokafé, Dandoy), están a 10 min: id a las 8:00 y volved al hotel, o desayunad más ligero y tomad un gofre al pasar por allí a las 9:40.",
          options: [
            { name: "Mokafé", text: "Café clásico bajo la cubierta de cristal de las galerías, abierto desde primera hora. Famoso por sus gofres.", q: "Mokafé, Galerie du Roi, Bruxelles" },
            { name: "Maison Dandoy (Galerías)", text: "Salón de té de la casa de galletas más antigua de Bruselas: gofres y speculoos.", q: "Maison Dandoy, Galerie du Roi, Bruxelles" },
          ],
          places: [],
          routes: [],
          search: { label: "Buscar desayuno cerca", q: "desayuno cerca de Place du Congrès, Bruxelles" },
        },
        {
          time: "9:00",
          title: "Paseo de 9 a 10: del hotel a la Gran Plaza por el barrio real",
          note: "Lo que el tour no ve, de camino al punto de encuentro. ≈ 2,5 km, casi todo cuesta abajo: 35 min a pie, así que paradas cortas. A las 9:40 tenéis que estar en las Galerías; a las 9:55, en la Gran Plaza. Las chocolaterías aún estarán cerradas: os las apunto para la vuelta, a las 12:30.",
          places: [
            { id: "d4-congres", name: "Columna del Congreso", orig: "Colonne du Congrès", q: "Colonne du Congrès, Bruxelles" },
            { id: "d4-parc", name: "Parque de Bruselas", orig: "Parc de Bruxelles", q: "Parc de Bruxelles" },
            { id: "d4-palais", name: "Palacio Real (por fuera)", q: "Palais Royal de Bruxelles" },
            { id: "d4-royale", name: "Plaza Real", orig: "Place Royale", q: "Place Royale, Bruxelles" },
            { id: "d4-galeries0", name: "Galerías Reales de San Huberto", q: "Galeries Royales Saint-Hubert" },
          ],
          routes: [
            {
              label: "Barrio real: Congreso, parque y palacio",
              tour: true,
              desc: "De la Columna del Congreso, junto al hotel, al Parque de Bruselas, el Palacio Real y la Plaza Real; bajada por la Rue Ravenstein a las Galerías de San Huberto y la Gran Plaza.",
              mode: "walking",
              stops: [HOTEL_BXL, "Colonne du Congrès, Bruxelles", "Parc de Bruxelles", "Palais Royal de Bruxelles", "Place Royale, Bruxelles", "Galeries Royales Saint-Hubert", "Grand-Place, Bruxelles"],
            },
          ],
        },
        {
          time: "10:00",
          title: "Free tour en español",
          note: "Unas 2-2,5 h. Punto de encuentro: la Gran Plaza; estad 5 min antes. Recorre la Gran Plaza, el monumento a Everard t'Serclaes (tocadlo: da suerte), el mural de Tintín, el Manneken Pis, el Sablón, el Monte de las Artes y la catedral, y acaba en las Galerías de San Huberto, a 10 min del hotel.",
          how: [
            "A pie desde el hotel: bajad por la Rue Royale y girad hacia la catedral (5 min).",
            "De la catedral a la Gran Plaza, pasando por las Galerías de San Huberto: 10 min.",
          ],
          places: [
            { id: "d4-gp", name: "Gran Plaza de día", orig: "Grand-Place", q: "Grand-Place, Bruxelles" },
            { id: "d4-serclaes", name: "Monumento a Everard t'Serclaes", q: "Everard 't Serclaes monument, Bruxelles" },
            { id: "d4-tintin", name: "Mural de Tintín", q: "Tintin mural, Rue de l'Étuve, Bruxelles" },
            { id: "d4-manneken", name: "Manneken Pis", q: "Manneken Pis" },
            { id: "d4-sablon", name: "Iglesia de Nuestra Señora del Sablón", orig: "Notre-Dame du Sablon", q: "Église Notre-Dame du Sablon" },
            { id: "d4-psablon", name: "Jardín del Petit Sablon", q: "Square du Petit Sablon, Bruxelles" },
            { id: "d4-mim", name: "Museo de Instrumentos Musicales (fachada modernista)", orig: "MIM", q: "Musical Instruments Museum, Bruxelles" },
            { id: "d4-mont", name: "Monte de las Artes y su reloj carillón", orig: "Mont des Arts", q: "Mont des Arts, Bruxelles" },
            { id: "d4-stmichel", name: "Catedral de San Miguel y Santa Gúdula", q: "Cathédrale des Saints-Michel-et-Gudule" },
            { id: "d4-galeries", name: "Galerías Reales de San Huberto", q: "Galeries Royales Saint-Hubert" },
          ],
          routes: [
            {
              label: "A pie: hotel → Gran Plaza (por la catedral)",
              mode: "walking",
              stops: [HOTEL_BXL, "Cathédrale des Saints-Michel-et-Gudule", "Galeries Royales Saint-Hubert", "Grand-Place, Bruxelles"],
            },
          ],
        },
        {
          time: "12:30",
          title: "Chocolateros premiados, de vuelta al hotel",
          note: "El tour acaba en las Galerías de San Huberto. De ahí, tres chocolaterías de camino al hotel para la maleta de las 14:15. Mirad el horario del lunes en Maps antes de ir. Los lunes cierran casi todos los museos: es buen momento para compras.",
          options: [
            { name: "Neuhaus (Galerías)", text: "En las mismas Galerías donde acaba el tour, en la tienda original de 1857: la casa que inventó el bombón belga (1912).", q: "Neuhaus, Galerie de la Reine 25, Bruxelles" },
            { name: "Laurent Gerbaud", text: "Rue Ravenstein 2D, junto al Monte de las Artes, de camino al hotel. Chocolatero del año de Bruselas para Gault&Millau. Chocolate poco dulce con frutas y especias. Mi recomendación principal.", q: "Laurent Gerbaud Chocolatier, Rue Ravenstein 2D, Bruxelles" },
            { name: "Mary", text: "Rue Royale 73, cerca del hotel. Chocolatera de la Casa Real desde 1942; cajas preciosas para regalar.", q: "Mary Chocolatier, Rue Royale 73, Bruxelles" },
            { name: "Pierre Marcolini (Sablón)", text: "De los más famosos. El tour pasa por el Sablón hacia las 11:00, pero no da tiempo a comprar: si queréis ir, son 10 min desde las Galerías y luego subís al hotel por la Plaza Real.", q: "Pierre Marcolini, Rue des Minimes 1, Bruxelles" },
            { name: "Frédéric Blondeel", text: "También chocolatero del año de Bruselas para Gault&Millau, pero su tienda queda a trasmano, por Santa Catalina.", q: "Frederic Blondeel, Quai aux Briques 24, Bruxelles" },
          ],
          places: [
            { id: "d4-neuhaus", name: "Neuhaus, tienda original", q: "Neuhaus, Galerie de la Reine 25, Bruxelles" },
            { id: "d4-gerbaud", name: "Laurent Gerbaud", q: "Laurent Gerbaud Chocolatier, Rue Ravenstein 2D, Bruxelles" },
            { id: "d4-mary", name: "Mary, chocolatera de la Casa Real", q: "Mary Chocolatier, Rue Royale 73, Bruxelles" },
          ],
          routes: [
            {
              label: "Ruta del chocolate, de vuelta al hotel",
              tour: true,
              desc: "De Neuhaus en las Galerías a Laurent Gerbaud y Mary, y al hotel a por la maleta.",
              mode: "walking",
              stops: ["Galeries Royales Saint-Hubert", "Laurent Gerbaud Chocolatier, Rue Ravenstein 2D, Bruxelles", "Mary Chocolatier, Rue Royale 73, Bruxelles", HOTEL_BXL],
            },
          ],
        },
        {
          time: "14:15",
          title: "Maleta y tren al aeropuerto",
          note:
            "Recoged la maleta y andad a la Estación Central (Bruxelles-Central), unos 12 min. Tren hacia las 14:40: llegáis al aeropuerto hacia las 15:00. Así, aunque el tren vaya 30 min tarde, os sobra tiempo para el vuelo de media tarde. Si el tren se retrasa mucho, coged cualquier otro que vaya al aeropuerto: el billete vale para todos.",
          how: [
            "A pie del hotel a la Estación Central, cuesta abajo, unos 10 min.",
            "En las pantallas, buscad un tren a «Brussels Airport - Zaventem». Salen varios por hora y tardan 17-20 min.",
            "Bajad en la última parada, el aeropuerto: subid a Salidas por las escaleras mecánicas.",
          ],
          places: [{ id: "d4-airport", name: "Aeropuerto de Bruselas", q: "Brussels Airport" }],
          routes: [
            { label: "A pie: hotel → Estación Central", mode: "walking", stops: [HOTEL_BXL, "Bruxelles-Central station"] },
            { label: "Horarios del tren", mode: "transit", stops: ["Bruxelles-Central station", "Brussels Airport train station"] },
          ],
        },
        {
          time: "~17:00",
          title: "Vuelo de vuelta",
          note: "Vuelo a media tarde. El plan deja más de 2 h en el aeropuerto.",
          places: [],
          routes: [],
        },
      ],
    },
  ],

  // Pantalla "Trenes"
  trainsIntro: "Cada billete vale para cualquier tren de ese día y trayecto: si perdéis uno, coged el siguiente. Los trenes belgas se retrasan a menudo: el plan ya cuenta con 30 min de margen. Antes de cada viaje, mirad «Trenes en directo» o la app SNCB. Precios aproximados por persona, en 2ª clase: el exacto os lo da la app al comprar. En total, ≈ 56 € cada una sin descuento y ≈ 39 € con descuento.",
  whoBuys: [
    "Adulto: compra Train+ (6 €/mes) en la app SNCB. Da un 40 % de descuento en hora valle y ningún trayecto pasa de 14 €. Con vuestros 5 trayectos se paga sola. Desactivad la renovación automática al volver.",
    "Mayor de 65 años: ya tiene un 40 % de descuento en billete sénior, sin tarjeta y a cualquier hora. Train+ sénior (4 €/mes) solo limita cada trayecto a 5,50 €: con estos trayectos el ahorro ronda lo que cuesta la tarjeta. Al comprar, comparad en la app el precio con y sin Train+ y quedaos el más barato.",
    "El suplemento de aeropuerto (Diabolo) lo pagan todos igual: no tiene descuento.",
  ],
  apps: [
    "App SNCB (oficial, gratis): horarios en tiempo real, retrasos, cambios de andén, trenes cancelados y autobuses de sustitución. Comprad ahí los billetes y guardad los trayectos para recibir avisos.",
    "En la estación: las pantallas amarillas («Vertrek / Départ») muestran el retraso («+10'») y el andén. Si cambia el andén, también lo anuncian por megafonía.",
    "En esta app: botón «Trenes en directo» en cada trayecto, con los próximos trenes, su retraso y el andén.",
    "Tranvía y autobús de Gante y Brujas: app De Lijn. Metro de Bruselas: app STIB-MIVB.",
  ],
  tram: [
    "Lo más barato para dos personas: un bono de 10 viajes compartido (≈ 22 €, 2,20 € por viaje). Sirve en tranvías y autobuses de De Lijn de toda Flandes, también el bus de la estación de Brujas al centro (no en el metro de Bruselas).",
    "Se compra en la app De Lijn (en inglés). Para usarlo entre dos, activad 2 viajes a la vez antes de subir (en la tarjeta física: validarla una vez por persona, seguido, en menos de 2 minutos).",
    "Viajes previstos para dos personas: día 1 hotel ↔ centro (4), día 3 hotel → tour y centro → hotel (4), y quizá el bus de Brujas (hasta 4). Entre 8 y 12: con un bono os sobra o casi.",
    "Sin bono: tarjeta bancaria sin contacto o móvil en el terminal blanco al subir (≈ 3 € por viaje, 60 min de transbordo). Cada una necesita su propia tarjeta o móvil.",
  ],
  offPeak: "El billete de hora valle solo vale antes de las 6:00, de 9:00 a 16:00, después de las 18:00 y todo el fin de semana.",
  trains: [
    {
      id: "t1",
      day: "Día 1",
      time: "≈18:00",
      title: "Aeropuerto → Gante",
      stations: "Aeropuerto de Bruselas → Estación de Gante",
      orig: "Brussels Airport → Gent-Sint-Pieters",
      when: "Después de recoger la maleta (≈17:30). Si el billete es de hora valle, salida a partir de las 18:00.",
      notes: "El billete lleva incluido el suplemento de aeropuerto (Diabolo).",
      price: "≈ 20 € por persona (incluye ≈ 6,90 € de suplemento de aeropuerto). Con Train+ o billete sénior, ≈ 14-15 €.",
      direct: "1 tren directo por hora (IC con destino De Panne o Gante), unos 55-60 min.",
      sched: ["Sin directo a mano: cualquier tren a Bruselas-Norte o Bruselas-Central (cada pocos minutos) y allí un tren a Gante (varios por hora). Unos 70-75 min en total.", "Hay trenes hasta pasadas las 22:00."],
      live: ["BE.NMBS.008819406", "BE.NMBS.008892007"],
      from: "Brussels Airport train station",
      to: "Gent-Sint-Pieters station",
    },
    {
      id: "t2",
      day: "Día 2",
      time: "9:30 (autobús)",
      title: "Gante → Brujas",
      stations: "Estación de Gante → Estación de Brujas",
      orig: "Gent-Sint-Pieters → Brugge",
      when: "⚠️ Ejemplo real del viaje: obras de fin de semana entre Gante y Brujas, con autobuses de sustitución. Estad en la estación a las 9:30 (≈ 1 h de viaje + 30 min de margen) para el free tour de la mañana (y de ahí, bus «Centrum» directo a la Plaza del Mercado).",
      notes: "En fin de semana todo el día es hora valle (billete más barato).",
      price: "≈ 7,20 € por persona. Con Train+ o billete sénior, ≈ 4,30 €.",
      direct: "Normalmente, varios directos por hora (≈ 25 min). Con obras: autobús rápido («snelbus») Gante → Aalter → Brujas, ≈ 1 h.",
      sched: ["Sale de la parte de atrás de la estación de Gante (lado Voskenslaan): seguid los carteles «vervangbus».", "El billete de tren vale en el autobús.", "Puede que algún tren directo vaya desviado (≈ 20 min más): miradlo en la app SNCB esa mañana.", "Un día normal hay ≈ 4 directos por hora (22-28 min). Desde el lunes 14 vuelven los trenes."],
      live: ["BE.NMBS.008892007", "BE.NMBS.008891009"],
      from: "Gent-Sint-Pieters station",
      to: "Brugge station",
    },
    {
      id: "t3",
      day: "Día 2",
      time: "19:00–20:00 (autobús)",
      title: "Brujas → Gante",
      stations: "Estación de Brujas → Estación de Gante",
      orig: "Brugge → Gent-Sint-Pieters",
      when: "⚠️ También en autobús de sustitución por las obras. Salid entre las 19:00 y las 20:00, sin apurar al último.",
      notes: "El último tren sale hacia las 23:20.",
      price: "≈ 7,20 € por persona. Con Train+ o billete sénior, ≈ 4,30 €.",
      direct: "Normalmente, varios directos por hora (≈ 25 min). Con obras: autobús rápido («snelbus») Brujas → Aalter → Gante, ≈ 1 h.",
      sched: ["Sale junto a la estación de Brujas: seguid los carteles «vervangbus».", "Mirad en la app SNCB la hora del próximo autobús o tren antes de ir a la estación."],
      live: ["BE.NMBS.008891009", "BE.NMBS.008892007"],
      from: "Brugge station",
      to: "Gent-Sint-Pieters station",
    },
    {
      id: "t4",
      day: "Día 3",
      time: "≈17:45",
      title: "Gante → Bruselas",
      stations: "Estación de Gante → Estación Central de Bruselas",
      orig: "Gent-Sint-Pieters → Bruxelles-Central / Brussel-Centraal",
      when: "Hacia las 17:45, justo después del castillo y de recoger la maleta. Así llegáis a Bruselas con tiempo para el mapping y el mercado (hasta las 22:00).",
      notes: "Unos 35-40 min. Bajad en la Estación Central (la de Congreso, «Congrès», cierra el fin de semana).",
      price: "≈ 11-12 € por persona. Con Train+ o billete sénior, ≈ 7 €.",
      direct: "Directos (IC) unas 3 veces por hora, 32-40 min hasta la Estación Central.",
      sched: ["Destinos en la pantalla: Eupen, Genk, Landen o Bruselas-Aeropuerto: todos paran en Bruxelles-Central.", "A mediados de diciembre cambia el horario anual de trenes: los minutos pueden variar. Miradlo en la app ese mismo día."],
      live: ["BE.NMBS.008892007", "BE.NMBS.008813003"],
      from: "Gent-Sint-Pieters station",
      to: "Bruxelles-Central station",
    },
    {
      id: "t5",
      day: "Día 4",
      time: "≈14:40",
      title: "Bruselas → Aeropuerto",
      stations: "Estación Central de Bruselas → Aeropuerto de Bruselas",
      orig: "Bruxelles-Central → Brussels Airport",
      when: "Hacia las 14:40 para estar en el aeropuerto a las 15:00 (vuelo a media tarde): así tenéis 30 min de margen por si el tren se retrasa.",
      notes: "Unos 20 min. Lleva suplemento de aeropuerto (Diabolo). Es hora valle si sale antes de las 16:00.",
      price: "≈ 10-11 € por persona (casi todo es el suplemento de aeropuerto, sin descuento). Con Train+ o billete sénior, ≈ 9 €.",
      direct: "Directos unas 4 veces por hora, 17-20 min.",
      sched: ["En la pantalla: «Brussels Airport - Zaventem» o «Leuven/Landen» vía aeropuerto."],
      live: ["BE.NMBS.008813003", "BE.NMBS.008819406"],
      from: "Bruxelles-Central station",
      to: "Brussels Airport train station",
    },
  ],

  // Pantalla "Antes de salir": checklist de preparativos
  todo: [
    { id: "p-trainplus", name: "Train+ para adultos (6 €/mes) · mayores de 65: comparad con y sin Train+ en la app" },
    { id: "p-tickets", name: "Comprar los billetes de tren en la app SNCB (ida y vuelta a Brujas incluida)" },
    { id: "p-tour-bru", name: "Reservar free tour en español · Brujas (día 2, mañana)" },
    { id: "p-tour-gent", name: "Reservar free tour en español · Gante (día 3, mañana)" },
    { id: "p-tour-bxl", name: "Reservar free tour en español · Bruselas (día 4, mañana)" },
    { id: "p-castle", name: "Reservar entrada con hora al Castillo de los Condes (día 3, tarde)" },
    { id: "p-desayunos", name: "Desayunos: no están incluidos en los hoteles (cada día hay un botón para buscar sitio cerca)" },
    { id: "p-app", name: "Instalar la app SNCB y guardar los trayectos: avisa de retrasos, cambios de andén y autobuses" },
    { id: "p-paraguas", name: "Paraguas, calzado cómodo y abrigo" },
  ],

  // Pantalla "Hoteles y vuelos"
  flights: [
    { label: "Ida · día 1", text: "Llegada al aeropuerto de Bruselas a media tarde" },
    { label: "Vuelta · día 4", text: "Salida desde Bruselas a media tarde" },
  ],
  hotels: [
    { name: "Hotel junto a la estación", city: "Gante · noches 1 y 2", text: "Sin desayuno · consigna para la maleta el día 3", q: HOTEL_GENT },
    { name: "Hotel en el centro", city: "Bruselas · noche 3", text: "Sin desayuno · consigna para la maleta el día 4", q: HOTEL_BXL },
  ],
  extra: [
    { label: "Emergencias", text: "112", tel: "112" },
    { label: "Anochecer", text: "Hacia las 16:40. Luces y mappings, mejor a partir de las 17:00." },
  ],
};

// Demo: las fechas son relativas al día de hoy (el día 1 es el viernes más cercano),
// así la app siempre muestra la previsión del tiempo y el modo «Hoy».
(function () {
  const m = location.search.match(/[?&]hoy=([^&]+)/);
  const n = m && !isNaN(new Date(decodeURIComponent(m[1]))) ? new Date(decodeURIComponent(m[1])) : new Date();
  const back = { 5: 0, 6: 1, 0: 2, 1: 3 };
  const wd = n.getDay();
  const off = wd in back ? -back[wd] : 5 - wd;
  window.TRIP.days.forEach((d, i) => {
    const x = new Date(n.getFullYear(), n.getMonth(), n.getDate() + off + i);
    d.date = x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0");
  });
})();
