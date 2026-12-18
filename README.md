# Bélgica en Navidad · guía de viaje para el móvil

Web app (PWA) con un itinerario de 4 días por Gante, Brujas y Bruselas en temporada de mercados de Navidad.
Muestra el plan del día, rutas a pie que se abren en Google Maps, trenes con datos en directo, la previsión del tiempo y una lista de sitios para marcar.
Funciona sin conexión.

> **Caso de estudio de producto con IA.** La app nació de un viaje real de dos personas y se construyó en conversación con un asistente de IA (Claude Code), iterando con el feedback de los viajeros antes y durante el viaje.
> Para publicarla se han anonimizado los datos personales: hoteles, vuelos, reservas, fechas y perfiles de los viajeros.

**Demo:** [guia-viaje-belgica.vercel.app](https://guia-viaje-belgica.vercel.app/). Ábrela en el móvil y usa *Compartir → Añadir a pantalla de inicio*.
Las fechas son relativas al día de hoy: el día 1 es el viernes más cercano, así que siempre verás la previsión del tiempo y el modo «Hoy».
Para ver otro momento del viaje, añade `?hoy=AAAA-MM-DDTHH:MM` a la URL.

---

## 1. Problema

Organizar un viaje corto por tres ciudades en temporada alta genera mucha información dispersa: reservas, trenes, horarios de mercados, rutas a pie, desayunos, imprevistos.
Las guías tradicionales tienen demasiado texto y los PDF no se adaptan al momento.
Durante el viaje, la pregunta que importa es **«¿qué toca ahora y cómo llego?»**.

## 2. Usuarios y contexto

- **Dos viajeros adultos** con perfiles distintos (por ejemplo, uno con tarifa sénior). Comparten un solo plan, pero cada uno con su móvil.
- **Uso en la calle:** con frío, con prisas, a veces con mala cobertura y sin datos en el extranjero.
- **Prefieren el castellano** y no leen neerlandés. En cambio, necesitan reconocer los carteles, que están en neerlandés o francés.
- **Restricciones reales:** retrasos habituales de los trenes belgas, obras que cortaron una línea en mitad del viaje, maletas que hay que dejar en consigna y horarios de reservas que no se pueden perder.

## 3. Principios de producto

1. **Un punto de entrada claro.** La portada responde a «¿qué toca?». Antes del viaje muestra la cuenta atrás y la lista de preparativos; durante el viaje, *Hoy* con el paso actual y el siguiente.
2. **Información mínima a primera vista.** Cada paso muestra solo la hora y el título; el resto se pliega. Nada de «Lonely Planet a primera vista».
3. **Separar logística y experiencia.** Para cada salida hay tres tarjetas en orden: *Cómo llegar* → *Recorrido a pie* → *Vuelta al hotel*.
4. **Acciones de un toque.** Cada ruta abre la app de Google Maps con las paradas ya puestas. Cada lugar se marca como visitado.
5. **Planificar con margen.** El plan incluye 30 minutos de margen en los trenes, un aviso de cuál es el último tren y alternativas si algo falla.
6. **Funcionar sin conexión.** El itinerario, las fotos, el mapa y el PDF de transportes quedan guardados en el móvil.

## 4. Iteraciones guiadas por el feedback

| Feedback de los viajeros | Cambio |
|---|---|
| «Es demasiado oscuro, no sé por dónde empezar» | Tema claro de alto contraste, portada con un solo punto de entrada y la información extra plegada |
| «No voy a hablar en flamenco» | Todo en castellano; el nombre original solo en pequeño, para reconocer carteles |
| «Quiero la logística en una pastilla y la ruta en otra» | La logística y el paseo pasan a ser tarjetas separadas, en el orden de la jornada |
| «Las rutas se abren en el navegador» | Los enlaces abren directamente la app de Google Maps en Android e iOS |
| «Los trenes llegan con 30 min de retraso» | Margen de seguridad en todo el plan y trenes en directo (iRail) dentro de la app |
| Obras imprevistas en la línea Gante–Brujas | El plan se rehízo con el autobús de sustitución y nuevas horas límite |
| «¿Cuánto se tarda andando?» | Distancia y tiempo estimados en cada tramo, calculados sin conexión |
| «¿Qué tiempo hará?» | Franja del tiempo en la portada y un resumen breve cada día (Open-Meteo) |
| «Fotos reales para decidir si compensa ir» | Galerías de Wikimedia Commons en arte urbano y fotos en cada lugar |
| «Necesito algo que funcione sin internet» | Descarga de fotos y mapa para usarlos sin conexión, y PDF imprimible de transportes |
| Peticiones sobre la marcha (gofres antes del tour, ruta de luces desde donde estamos, grafitis de 1, 2 y 3 km, chocolateros premiados) | Contenido añadido en minutos y publicado al momento |
| «Lo quiero en mi portfolio» | Anonimización de los datos personales y fechas relativas para la demo |

## 5. Funcionalidades

- **Inicio:** cuenta atrás o *Hoy*, el tiempo, los 4 días como tarjetas y accesos a trenes, hoteles y PDF.
- **Día:** pasos con hora y tarjetas plegables. Cada paso tiene sus lugares con foto, el motivo para visitarlos y una casilla de «visitado».
- **Mapa:** lugares por ciudad y por tipo, con una ficha y el botón *Cómo llegar* (Leaflet con mapa de CARTO).
- **Trenes:** precios aproximados, horarios previstos con los directos destacados, salidas en directo y qué billete le conviene a cada viajero (Train+, sénior, bono de tranvía compartido).
- **Para explorar:** curiosidades, comida (con un desplegable *Dónde comerlo bien*), paseos opcionales, arte urbano, conciertos, horarios y una visita autoguiada del castillo.
- **Sin conexión:** service worker, caché de fotos y del mapa, y un PDF con estaciones, andenes, direcciones de cada línea y horas límite.

## 6. Decisiones técnicas

- **Web estática sin paso de compilación** (HTML, CSS y JS): se despliega en Vercel con solo subir los cambios.
- **Todo el contenido en archivos de datos** (`data.js`, `explore.js`), separados de la interfaz: cambiar el plan es editar un texto.
- **Sin backend ni cuentas de usuario.** Los checks se guardan en el propio móvil (`localStorage`).
- **APIs públicas sin clave:** Open-Meteo (tiempo), iRail (trenes SNCB en directo) y Wikipedia y Wikimedia Commons (fotos).
- **Distancias estimadas sin conexión:** línea recta × 1,2 por las calles, a paso tranquilo de 4,5 km/h.

## 7. Cómo trabajé con la IA

- **Yo:** definí los objetivos, las restricciones y los criterios de calidad: menos carga cognitiva, castellano y fiabilidad en los transportes. Validé cada versión en el móvil.
- **El asistente:** investigó fuentes (SNCB, De Lijn, mercados, obras, tarifas), propuso el contenido, programó y probó cada cambio en un navegador simulado, y publicó.
- **Reglas de trabajo:**
  - Citar las fuentes.
  - Marcar con «≈» lo que no está confirmado.
  - Preguntar cuando faltaba información antes que inventar.
- **Lo que aprendí:**
  - El feedback concreto («quiero tres pastillas, no dos») vale más que el genérico.
  - Los datos del mundo real cambian (obras, horarios): el producto tiene que poder actualizarse en minutos durante el viaje.
  - El contenido verificable (fuentes, «≈») genera más confianza que un texto pulido.

## Privacidad

Esta versión no contiene datos personales:
- **Hoteles:** «hotel junto a la estación» y «hotel en el centro».
- **Vuelos:** sin origen ni horas.
- **Reservas:** sin plataforma ni hora.
- **Fechas:** relativas al día de hoy.
- **Viajeros:** perfiles genéricos.

La app original, con los datos reales, sigue en un repositorio privado.

## Licencia

El código está bajo licencia [MIT](./LICENSE).

Componentes y datos de terceros, con sus propias licencias:

- **Leaflet** (`vendor/`): licencia BSD-2-Clause, indicada en la cabecera de sus archivos.
- **Textos e imágenes de Wikipedia y Wikimedia Commons**: se cargan en directo y mantienen la licencia y la autoría de su fuente.
- **Previsión del tiempo** (Open-Meteo) y **trenes** (iRail): datos consultados en directo según las condiciones de cada servicio.
