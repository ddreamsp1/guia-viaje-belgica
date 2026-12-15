(function () {
  const T = window.TRIP;
  const X = window.EXPLORE || {};
  const KEY = "belgica-navidad-checks-v1";
  let checks = {};
  try {
    checks = JSON.parse(localStorage.getItem(KEY) || "{}") || {};
  } catch (e) {}
  const save = () => localStorage.setItem(KEY, JSON.stringify(checks));

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- Google Maps ----------
  const placeUrl = (q) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);

  // Google Maps admite pocas paradas intermedias en el móvil: partimos la ruta
  // en tramos de hasta 5 puntos (origen + 3 intermedias + destino).
  function routeLinks(route) {
    const s = route.stops;
    const maxPts = route.mode === "transit" ? 2 : 5;
    const out = [];
    for (let i = 0; i < s.length - 1; i += maxPts - 1) {
      const seg = s.slice(i, i + maxPts);
      if (seg.length < 2) break;
      const p = new URLSearchParams({
        api: "1",
        origin: seg[0],
        destination: seg[seg.length - 1],
        travelmode: route.mode,
      });
      if (seg.length > 2) p.set("waypoints", seg.slice(1, -1).join("|"));
      out.push("https://www.google.com/maps/dir/?" + p.toString().replace(/\+/g, "%20"));
    }
    return out;
  }

  // ---------- Fecha y hora "ahora" ----------
  // Para probar otro momento del viaje: añade ?hoy=AAAA-MM-DDTHH:MM a la URL.
  function now() {
    const m = location.search.match(/[?&]hoy=([^&]+)/);
    const d = m ? new Date(decodeURIComponent(m[1])) : new Date();
    return isNaN(d) ? new Date() : d;
  }
  const ymd = (d) =>
    d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");

  // Paso actual del día de hoy (índice) o -1 si aún no ha empezado.
  // Un paso "Antes 10:30" empieza cuando acaba el anterior.
  function currentStep(day, n) {
    const mins = n.getHours() * 60 + n.getMinutes();
    let idx = -1;
    let start = 0;
    day.steps.forEach((s, i) => {
      const m = s.time.match(/(\d{1,2}):(\d{2})/);
      if (m && !/^antes/i.test(s.time)) start = +m[1] * 60 + +m[2];
      if (start <= mins) idx = i;
    });
    return idx;
  }

  const todayDay = () => T.days.find((d) => d.date === ymd(now()));

  // ---------- Piezas ----------
  const PIN =
    '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';
  const CHEV = '<svg class="chev" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" d="M9 6l6 6-6 6"/></svg>';

  const META = window.META || {};
  const CATS = window.CATS || {};
  const COVERS = window.COVERS || {};
  const ICON = {
    pin: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
    cal: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/></svg>',
    map: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/></svg>',
    list: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg>',
    locate: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M21 3L3 10.5l7.5 3L13.5 21z"/></svg>',
  };
  const tagsFor = (id) => {
    const m = META[id];
    if (!m) return "";
    const c = CATS[m[0]];
    return `<span class="tags">${c ? `<i class="tag">${esc(c.label)}</i>` : ""}${m[1] ? '<i class="tag pick">Imprescindible</i>' : ""}</span>`;
  };

  const ext = (href, cls, text) => `<a class="${cls}" href="${href}" target="_blank" rel="noopener">${text}</a>`;

  function checkRow(id, name, q, orig) {
    const card = !!META[id] || !!q;
    if (!card)
      return `<div class="check ${checks[id] ? "done" : ""}">
      <label><input type="checkbox" data-id="${id}" ${checks[id] ? "checked" : ""}/><span>${esc(name)}${
        orig ? ` <small class="orig">(${esc(orig)})</small>` : ""
      }</span></label>
      ${q ? `<a class="pin" href="${placeUrl(q)}" target="_blank" rel="noopener" aria-label="Ver ${esc(name)} en el mapa">${PIN}</a>` : ""}
    </div>`;
    return `<div class="check pcard ${checks[id] ? "done" : ""}">
      <div class="prow">${
        q ? `<span class="thumbbox"><img class="thumb" ${photoAttrs(q)} alt="" hidden /></span>` : `<span class="thumbbox"></span>`
      }<span class="pbody"><span class="pname">${esc(name)}${
        orig ? ` <small class="orig">(${esc(orig)})</small>` : ""
      }</span>${tagsFor(id)}${WHY[id] ? `<small class="why"><b>Por qué:</b> ${esc(WHY[id])}</small>` : ""}<label class="seen"><input type="checkbox" data-id="${id}" ${
        checks[id] ? "checked" : ""
      }/> Visitado</label></span></div>
      ${q ? `<a class="pin" href="${placeUrl(q)}" target="_blank" rel="noopener" aria-label="Ver ${esc(name)} en el mapa">${PIN}</a>` : ""}
    </div>`;
  }

  // Botones de una ruta (uno por tramo)
  // Nombres en español de cada punto de ruta, para etiquetar los tramos
  const NAMES = {
    "Gent-Sint-Pieters station": "Estación de Gante",
    "Brugge station": "Estación de Brujas",
    "Bruxelles-Central station": "Estación Central",
    "Brussels Airport train station": "Aeropuerto",
    "Korenmarkt, Gent": "Plaza del Trigo",
    "Korenlei, Gent": "Muelle del Grano",
    "Prinsenhof, Gent": "Palacio de Carlos V",
    "Dulle Griet kanon, Gent": "Cañón Margarita la Loca",
    "Sint-Jacobskerk, Gent": "Iglesia de Santiago",
    "Blinde-Ezelstraat, Brugge": "Calle del Asno Ciego",
    "Vismarkt, Brugge": "Mercado del Pescado",
    "Spiegelrei, Brugge": "Canal Spiegelrei",
    "Jeruzalemkerk, Brugge": "Iglesia de Jerusalén",
    "Sint-Janshuismolen, Brugge": "Molinos",
    "Langerei, Brugge": "Canal Langerei",
    "Place Royale, Bruxelles": "Plaza Real",
    "Place du Grand Sablon, Bruxelles": "Sablón",
    "Square du Petit Sablon, Bruxelles": "Jardín del Pequeño Sablón",
    "Place Poelaert, Bruxelles": "Mirador del Palacio de Justicia",
    "Place du Jeu de Balle, Bruxelles": "Mercadillo de las Marolles",
    "Rue des Bouchers, Bruxelles": "Rue des Bouchers",
  };
  T.days.forEach((d) =>
    d.steps.forEach((st) =>
      st.places.forEach((p) => {
        if (!NAMES[p.q]) NAMES[p.q] = p.name.split(/ [·(]/)[0];
      })
    )
  );
  const stopName = (q) => (q === "Gent-Sint-Pieters station" || q === "Place du Congrès, Bruxelles" ? "Hotel" : NAMES[q] || q.split(",")[0]);

  // ---------- Distancia y tiempo a pie (estimados, sin conexión) ----------
  // Línea recta entre puntos × 1,2 por las calles; paso tranquilo de 4,5 km/h.
  const GEO = window.GEO || {};
  const ICON_TRANSPORT = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l-2-4M15 21l2-4M9 14h.01M15 14h.01"/></svg>';
  const ICON_WALK = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4" r="2"/><path d="M9 20l2-6 3 3v4M7 12l3-4 4 1 2 3M11 14l-1-4"/></svg>';
  function walkInfo(stops) {
    let km = 0;
    for (let i = 0; i < stops.length - 1; i++) {
      const a = GEO[stops[i]], b = GEO[stops[i + 1]];
      if (!a || !b) return "";
      const R = 6371, rad = Math.PI / 180;
      const dLat = (b[0] - a[0]) * rad, dLon = (b[1] - a[1]) * rad;
      const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLon / 2) ** 2;
      km += 2 * R * Math.asin(Math.sqrt(h)) * 1.2;
    }
    const min = Math.max(5, Math.round((km / 4.5) * 60 / 5) * 5);
    const dist = km < 1 ? Math.max(100, Math.round(km * 10) * 100) + " m" : km.toFixed(1).replace(".", ",") + " km";
    return `≈ ${dist} · ${min} min a pie`;
  }

  // Botones de una ruta. Si Maps obliga a partirla, cada tramo dice de dónde a dónde.
  function routeButtons(r, primary) {
    const links = routeLinks(r);
    const cls = primary ? "btn" : "btn ghost";
    const walk = r.mode === "walking";
    if (links.length === 1) {
      const info = walk ? walkInfo(r.stops) : "";
      return `<div class="route1">${ext(links[0], cls, esc(r.label) + " ›")}${info ? `<p class="dist">${info}</p>` : ""}</div>`;
    }
    const step = r.mode === "transit" ? 1 : 4;
    return `<div class="legs"><p class="sub">${esc(r.label)} <small>· en ${links.length} tramos: abrid el 1 y, al llegar, el 2${walk && walkInfo(r.stops) ? ` · total ${walkInfo(r.stops).replace(" a pie", "")}` : ""}</small></p>${links
      .map((u, i) => {
        const a = stopName(r.stops[i * step]);
        const b = stopName(r.stops[Math.min((i + 1) * step, r.stops.length - 1)]);
        const info = walk ? walkInfo(r.stops.slice(i * step, (i + 1) * step + 1)) : "";
        return ext(u, cls + " leg", `<b>${i + 1}</b><span>${esc(a)} → ${esc(b)}${info ? `<small>${info}</small>` : ""}</span>`);
      })
      .join("")}</div>`;
  }

  const countDone = (ids) => ids.filter((id) => checks[id]).length;
  const stepIds = (s) => s.places.map((p) => p.id);

  // ---------- Tiempo (Open-Meteo, sin clave; se guarda para usar sin conexión) ----------
  const CITIES = window.CITIES || {};
  const WXKEY = "belgica-navidad-tiempo";
  let wx = null;
  try { wx = JSON.parse(localStorage.getItem(WXKEY) || "null"); } catch (e) {}

  const CODES = [
    [0, "despejado"], [1, "casi despejado"], [2, "nubes y claros"], [3, "nublado"], [48, "niebla"],
    [57, "llovizna"], [67, "lluvia"], [77, "nieve"], [82, "chubascos"], [86, "chubascos de nieve"], [99, "tormenta"],
  ];
  const codeText = (c) => (CODES.find(([max]) => c <= max) || [0, ""])[1];

  function wxDay(city, date) {
    if (!wx || !wx.data || !wx.data[city]) return null;
    const d = wx.data[city];
    const i = d.daily.time.indexOf(date);
    if (i < 0) return null;
    const hrs = d.hourly.time
      .map((t, k) => ({ t, p: d.hourly.precipitation_probability[k] }))
      .filter((h) => h.t.startsWith(date) && +h.t.slice(11, 13) >= 8 && +h.t.slice(11, 13) <= 22 && h.p >= 50)
      .map((h) => +h.t.slice(11, 13));
    return {
      min: Math.round(d.daily.temperature_2m_min[i]),
      max: Math.round(d.daily.temperature_2m_max[i]),
      rain: d.daily.precipitation_probability_max[i],
      wind: Math.round(d.daily.wind_speed_10m_max[i]),
      gust: Math.round(d.daily.wind_gusts_10m_max[i]),
      sky: codeText(d.daily.weather_code[i]),
      wetFrom: hrs.length ? Math.min(...hrs) : null,
      wetTo: hrs.length ? Math.max(...hrs) + 1 : null,
    };
  }

  // Línea corta para arriba del todo
  function wxStrip(w) {
    return `<b>${w.min}° / ${w.max}°</b> · ${w.sky} · ${w.rain} % prob. de lluvia · viento ${w.wind} km/h`;
  }

  // Resumen breve del día
  function wxSummary(w) {
    const out = [`Entre ${w.min} y ${w.max} °C, ${w.sky}.`];
    if (w.rain >= 50)
      out.push(`Lluvia probable (${w.rain} %)${w.wetFrom !== null ? `, sobre todo de ${w.wetFrom} a ${w.wetTo} h` : ""}: llevad paraguas.`);
    else if (w.rain >= 25) out.push(`Puede llover (${w.rain} %): mejor llevar paraguas.`);
    else out.push("Poca probabilidad de lluvia.");
    if (w.gust >= 50) out.push(`Viento fuerte, rachas de ${w.gust} km/h.`);
    else if (w.wind >= 25) out.push(`Algo de viento (${w.wind} km/h).`);
    if (w.max <= 3) out.push("Mucho frío: gorro y guantes.");
    return out.join(" ");
  }

  function wxStamp() {
    if (!wx || !wx.t) return "";
    const h = Math.round((Date.now() - wx.t) / 36e5);
    return h < 1 ? "actualizado ahora" : `actualizado hace ${h} h`;
  }

  function fillWeather() {
    $$("[data-wx]").forEach((el) => {
      const [city, date, mode] = el.dataset.wx.split("|");
      const w = wxDay(city, date);
      const name = CITIES[city] ? CITIES[city].name : city;
      if (!w) {
        el.innerHTML = `<span class="wx-k">${esc(name)}</span> ${navigator.onLine ? "Cargando previsión…" : "Sin conexión: la previsión aparecerá al conectaros."}`;
        return;
      }
      el.innerHTML =
        mode === "strip"
          ? `<span class="wx-k">${esc(el.dataset.label || name)}</span> ${wxStrip(w)} <small>${wxStamp()}</small>`
          : `<span class="wx-k">${esc(el.dataset.label || "Tiempo en " + name)}</span> ${esc(wxSummary(w))}`;
    });
  }

  function loadWeather() {
    if (wx && Date.now() - wx.t < 3 * 36e5) return;
    const keys = Object.keys(CITIES);
    if (!keys.length) return;
    const first = T.days[0].date, last = T.days[T.days.length - 1].date;
    const url =
      "https://api.open-meteo.com/v1/forecast?timezone=Europe%2FBrussels" +
      "&latitude=" + keys.map((k) => CITIES[k].lat).join(",") +
      "&longitude=" + keys.map((k) => CITIES[k].lon).join(",") +
      "&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,wind_gusts_10m_max,weather_code" +
      "&hourly=precipitation_probability&start_date=" + first + "&end_date=" + last;
    fetch(url)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j) => {
        const arr = Array.isArray(j) ? j : [j];
        const data = {};
        keys.forEach((k, i) => (data[k] = arr[i]));
        wx = { t: Date.now(), data };
        localStorage.setItem(WXKEY, JSON.stringify(wx));
        fillWeather();
      })
      .catch(() => fillWeather());
  }

  // ---------- Fotos (miniaturas de Wikipedia, se cargan al abrir un paso) ----------
  const WIKI = window.WIKI || {};
  const WHY = window.WHY || {};
  const PKEY = "belgica-navidad-fotos-v2";
  localStorage.removeItem("belgica-navidad-fotos");
  let photos = {};
  try { photos = JSON.parse(localStorage.getItem(PKEY) || "{}") || {}; } catch (e) {}

  const photoAttrs = (q) => `data-wiki="${esc(WIKI[q] || "")}" data-q="${esc(q)}"`;
  function wikiPhoto(t) {
    return fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(t.replace(/ /g, "_")))
      .then((r) => (r.ok ? r.json() : {}))
      .then((j) => (j.thumbnail && j.thumbnail.source) || "");
  }
  // Si Wikipedia no tiene foto, buscar una en Wikimedia Commons con el nombre del lugar
  function commonsPhoto(q) {
    const s = q.replace(/,/g, " ").replace(/\bBruxelles\b/, "Brussels").replace(/\bstation\b/, "railway station");
    const u =
      "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=5" +
      "&gsrsearch=" + encodeURIComponent(s + " filetype:bitmap") + "&prop=imageinfo&iiprop=url&iiurlwidth=400";
    return fetch(u)
      .then((r) => (r.ok ? r.json() : {}))
      .then((j) => {
        const ps = Object.values((j.query && j.query.pages) || {}).sort((a, b) => a.index - b.index);
        const p = ps.find((x) => x.imageinfo && x.imageinfo[0] && x.imageinfo[0].thumburl);
        return p ? p.imageinfo[0].thumburl : "";
      });
  }
  // Trenes en directo (iRail: datos en tiempo real de la SNCB)
  const hm = (unix) => { const d = new Date(unix * 1000); return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); };
  function loadLive(btn) {
    const box = btn.nextElementSibling;
    box.innerHTML = '<p class="note">Cargando…</p>';
    const u = "https://api.irail.be/v1/connections/?format=json&lang=en&results=6&from=" + encodeURIComponent(btn.dataset.from) + "&to=" + encodeURIComponent(btn.dataset.to);
    fetch(u)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((j) => {
        const cs = j.connection || [];
        if (!cs.length) throw 0;
        box.innerHTML = `<ul class="livelist">${cs
          .map((c) => {
            const dep = c.departure, arr = c.arrival;
            const late = Math.round((+dep.delay || 0) / 60);
            const cancel = +dep.canceled === 1;
            const vias = (c.vias && +c.vias.number) || 0;
            return `<li class="${cancel ? "cancel" : late ? "late" : ""}">
              <b>${hm(+dep.time)}</b>${late ? ` <span class="delay">+${late}'</span>` : ""}
              <span>→ ${hm(+arr.time + (+arr.delay || 0))}</span>
              <span class="plat">${cancel ? "Cancelado" : dep.platform ? "Andén " + esc(dep.platform) : ""}</span>
              <i class="tag ${vias ? "" : "pick"}">${vias ? vias + " cambio" + (vias > 1 ? "s" : "") : "Directo"}</i>
            </li>`;
          })
          .join("")}</ul><p class="hint">Hora de salida, retraso y hora real de llegada. Actualizado a las ${hm(Date.now() / 1000)}.</p>`;
      })
      .catch(() => {
        box.innerHTML = '<p class="note">No se han podido cargar los trenes. Miradlo en la app SNCB o en las pantallas de la estación.</p>';
      });
  }
  document.addEventListener("click", (e) => { const b = e.target.closest("button.live"); if (b) loadLive(b); });

  function loadPhotos(root) {
    $$("img[data-wiki]", root).forEach((img) => {
      const t = img.dataset.wiki;
      const size = img.dataset.size;
      const show = (u) => {
        if (!u) return;
        img.src = size ? u.replace(/\/(\d+)px-/, "/" + size + "px-") : u;
        img.hidden = false;
      };
      const q = img.dataset.q || "";
      const key = t || (q && "q:" + q);
      if (!key) return;
      if (key in photos) return show(photos[key]);
      (t ? wikiPhoto(t) : Promise.resolve(""))
        .then((u) => u || (q ? commonsPhoto(q) : ""))
        .then((u) => {
          photos[key] = u || "";
          localStorage.setItem(PKEY, JSON.stringify(photos));
          show(u);
        })
        .catch(() => {});
    });
  }
  // Al abrir un paso o una sección plegada, cargar sus fotos
  // Galería: varias fotos de Wikimedia Commons para una búsqueda
  function galleryList(q) {
    const key = "g:" + q;
    if (Array.isArray(photos[key]) && photos[key].length) return Promise.resolve(photos[key]);
    const u =
      "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=8" +
      "&gsrsearch=" + encodeURIComponent(q + " filetype:bitmap") + "&prop=imageinfo&iiprop=url&iiurlwidth=480";
    return fetch(u)
      .then((r) => (r.ok ? r.json() : {}))
      .then((j) => {
        const list = Object.values((j.query && j.query.pages) || {})
          .sort((a, b) => a.index - b.index)
          .filter((p) => p.imageinfo && p.imageinfo[0] && p.imageinfo[0].thumburl)
          .map((p) => [p.imageinfo[0].thumburl, p.imageinfo[0].descriptionurl || p.imageinfo[0].url]);
        if (list.length) { photos[key] = list; localStorage.setItem(PKEY, JSON.stringify(photos)); }
        return list;
      });
  }
  function loadGalleries(root) {
    $$(".gallery[data-gq]:not(.ready)", root).forEach((g) => {
      if (g.closest("details:not([open])")) return;
      g.classList.add("ready");
      g.innerHTML = '<p class="hint">Cargando fotos…</p>';
      galleryList(g.dataset.gq)
        .then((list) => {
          g.innerHTML = list.length
            ? '<div class="strip">' + list.map(([src, href]) => `<a href="${esc(href)}" target="_blank" rel="noopener"><img src="${esc(src)}" alt="" loading="lazy" /></a>`).join("") +
              `</div><p class="credit">${list.length} fotos · desliza para ver más · Wikimedia Commons</p>`
            : '<p class="hint">No he encontrado fotos de este sitio.</p>';
        })
        .catch(() => { g.classList.remove("ready"); g.innerHTML = '<p class="hint">Las fotos necesitan conexión (o descargadlas en «Sin internet»).</p>'; });
    });
  }
  document.addEventListener("toggle", (e) => { if (e.target.open) { loadPhotos(e.target); loadGalleries(e.target); } }, true);

  // ---------- Pantallas ----------
  function renderHome() {
    const n = now();
    const today = todayDay();
    let hero = "";

    if (today) {
      const i = currentStep(today, n);
      const cur = today.steps[i];
      const next = today.steps[i + 1];
      hero = `<a class="hero" href="#/dia/${today.id}">
        <span class="hero-k">Hoy · ${esc(today.long)}</span>
        <span class="hero-city">${esc(today.city)}</span>
        ${cur ? `<span class="hero-row"><b>Ahora</b> ${esc(cur.time)} · ${esc(cur.title)}</span>` : ""}
        ${next ? `<span class="hero-row"><b>Después</b> ${esc(next.time)} · ${esc(next.title)}</span>` : ""}
        <span class="btn">Abrir el plan de hoy ›</span>
      </a>`;
    } else if (ymd(n) < T.days[0].date) {
      const start = new Date(T.days[0].date + "T00:00");
      const days = Math.ceil((start - new Date(ymd(n) + "T00:00")) / 864e5);
      const done = countDone(T.todo.map((t) => t.id));
      hero = `<a class="hero" href="#/antes">
        <span class="hero-k">${days === 1 ? "Falta 1 día" : `Faltan ${days} días`}</span>
        <span class="hero-city">Antes de salir</span>
        <span class="hero-row">${done} de ${T.todo.length} preparativos hechos</span>
        <span class="btn">Ver lo que falta ›</span>
      </a>`;
    }

    return `
      <header class="cover">
        <img class="cover-img" data-wiki="${esc(COVERS.trip || "")}" data-size="960" alt="" hidden />
        <div class="cover-txt">
          <h1 class="display">${esc(T.title)}</h1>
          <p class="meta">${ICON.pin} ${esc(T.subtitle)}</p>
          <p class="meta">${ICON.cal} ${esc(T.dates)} · 2 personas</p>
        </div>
      </header>
      <div class="seg">
        <a class="seg-a on" href="#dias">${ICON.list}<span>Itinerario</span></a>
        <a class="seg-a" href="#/mapa">${ICON.map}<span>Mapa</span></a>
      </div>
      ${(() => {
        const d = today || T.days[0];
        const city = d.wx[d.wx.length > 1 && today && n.getHours() >= 17 ? 1 : 0];
        const label = today ? `Hoy en ${CITIES[city].name}` : `${d.short} en ${CITIES[city].name}`;
        return `<a class="wx strip" href="#/dia/${d.id}" data-wx="${city}|${d.date}|strip" data-label="${esc(label)}"></a>`;
      })()}
      ${hero}
      <h2 class="sec" id="dias">Los 4 días</h2>
      <ul class="days">
        ${T.days
          .map((d) => {
            const [wd, num] = d.short.split(" ");
            const isToday = today && today.id === d.id;
            return `<li><a class="daycard ${isToday ? "today" : ""}" href="#/dia/${d.id}">
              <span class="dphoto"><img data-wiki="${esc(COVERS[d.id] || "")}" alt="" hidden /><span class="date"><small>${esc(wd)}</small>${esc(num)}</span></span>
              <span class="dtxt"><strong>${esc(d.city)}${isToday ? ' <em class="pill">Hoy</em>' : ""}</strong><span>${esc(d.line)}</span>
              <span class="tags"><i class="tag">${d.steps.length} pasos</i><i class="tag">${d.steps.flatMap(stepIds).length} lugares</i></span></span>
              ${CHEV}
            </a></li>`;
          })
          .join("")}
      </ul>
      <h2 class="sec">Para explorar</h2>
      <ul class="more">
        ${Object.keys(X)
          .map((k) => `<li><a href="#/explorar/${k}"><span>${esc(X[k].menu)}</span>${CHEV}</a></li>`)
          .join("")}
      </ul>
      <h2 class="sec">Más</h2>
      <ul class="more">
        <li><a href="#/trenes"><span>Trenes y billetes</span>${CHEV}</a></li>
        <li><a href="#/info"><span>Hoteles, vuelos y emergencias</span>${CHEV}</a></li>
        <li><a href="#/offline"><span>Sin internet y PDF</span>${CHEV}</a></li>
        <li><a href="#/antes"><span>Antes de salir <small>${countDone(T.todo.map((t) => t.id))}/${T.todo.length}</small></span>${CHEV}</a></li>
      </ul>`;
  }

  function renderDay(d) {
    const n = now();
    const isToday = ymd(n) === d.date;
    const cur = isToday ? currentStep(d, n) : -1;
    const ids = d.steps.flatMap(stepIds);
    const idx = T.days.indexOf(d);
    const nextDay = T.days[idx + 1];

    return `
      <header class="cover small">
        <img class="cover-img" data-wiki="${esc(COVERS[d.id] || "")}" data-size="960" alt="" hidden />
        <div class="cover-txt">
          <p class="meta">${ICON.cal} ${esc(d.long)}${isToday ? ' · <span class="pill">Hoy</span>' : ""}</p>
          <h1 class="display">${esc(d.city)}</h1>
        </div>
      </header>
      <header class="page-head">
        <div class="wx day">${d.wx
          .map((c, i) => {
            const label = d.wx.length > 1 ? `${CITIES[c].name} ${i === 0 ? "(de día)" : "(de noche)"}` : `Tiempo en ${CITIES[c].name}`;
            return `<p data-wx="${c}|${d.date}|day" data-label="${esc(label)}"></p>`;
          })
          .join("")}</div>
        <p class="hint">Toca un paso para ver detalles y mapa.</p>
      </header>
      <ol class="steps">
        ${d.steps
          .map((s, i) => {
            const sids = stepIds(s);
            const complete = sids.length && countDone(sids) === sids.length;
            const logi = s.routes.filter((r) => !r.tour && !r.back);
            const back = s.routes.filter((r) => !r.tour && r.back);
            const tours = s.routes.filter((r) => r.tour);
            const hasLogi = !!(s.how || logi.length);
            const hasBack = !!(s.howBack || back.length);
            // Si el paso tiene un paseo: ida, paseo y vuelta van en tarjetas separadas
            const split = tours.length > 0;
            const splitLogi = split && hasLogi;
            const logiBlock = (how, rs) =>
              `${how ? `<ol class="how">${how.map((h) => `<li>${esc(h)}</li>`).join("")}</ol>` : ""}${
                rs.length ? `<div class="actions">${rs.map((r, j) => routeButtons(r, j === 0)).join("")}</div>` : ""
              }`;
            const logiHtml = hasLogi ? logiBlock(s.how, logi) : "";
            const logiCardFor = (title, sub, html) => `<li><details class="step logi-step">
              <summary>
                <span class="time ico">${ICON_TRANSPORT}</span>
                <span class="title">${esc(title)}<small>${esc(sub)}</small></span>
                ${CHEV}
              </summary>
              <div class="body">${html}</div>
            </details></li>`;
            const body = [
              s.note ? `<p class="note">${esc(s.note)}</p>` : "",
              hasLogi && !splitLogi ? `<section class="logi"><p class="sub">Cómo llegar</p>${logiHtml}</section>` : "",
              hasBack && !split ? `<section class="logi"><p class="sub">Vuelta</p>${logiBlock(s.howBack, back)}</section>` : "",
              s.options ? `<p class="sub">Opciones</p><ul class="opts">${s.options
                .map((o) => `<li><div><b>${esc(o.name)}</b><p class="note">${esc(o.text)}</p></div>${
                  o.q ? `<a class="pin" href="${placeUrl(o.q)}" target="_blank" rel="noopener" aria-label="Ver ${esc(o.name)} en el mapa">${PIN}</a>` : ""
                }</li>`)
                .join("")}</ul>` : "",
              s.search ? `<div class="actions">${ext(placeUrl(s.search.q), s.options ? "btn ghost" : "btn", esc(s.search.label) + " ›")}</div>` : "",
              s.guide ? `<div class="actions"><a class="btn" href="${s.guide.href}">${esc(s.guide.label)} ›</a></div>` : "",
              // Recorrido turístico a pie, con nombre propio
              tours
                .map(
                  (r) => `<section class="tourw"><p class="kicker-s">Recorrido a pie</p><h3>${esc(r.label)}</h3>${
                    r.desc ? `<p class="note">${esc(r.desc)}</p>` : ""
                  }<div class="actions">${routeButtons({ ...r, label: "Abrir recorrido" }, true)}</div></section>`
                )
                .join(""),
              s.places.length
                ? `<p class="sub">Lugares <small>(marca los que veáis)</small></p>${s.places
                    .map((p) => checkRow(p.id, p.name, p.q, p.orig))
                    .join("")}`
                : "",
            ].join("");
            const sub = tours.length > 1
              ? `<small class="ssub">${ICON_WALK} ${tours.length} recorridos a elegir: ${tours.map((r) => walkInfo(r.stops).split(" · ")[0]).join(", ")}</small>`
              : tours.length
              ? `<small class="ssub">${ICON_WALK} ${esc(tours[0].label)}${walkInfo(tours[0].stops) ? " · " + walkInfo(tours[0].stops) : ""}</small>`
              : "";
            const logiCard = splitLogi ? logiCardFor("Cómo llegar", logi.length ? logi.map((r) => r.label).join(" · ") : "Paso a paso", logiHtml) : "";
            const backCard = split && hasBack ? logiCardFor("Vuelta al hotel", s.backSub || "Paso a paso", logiBlock(s.howBack, back)) : "";
            return `${logiCard}<li><details class="step ${i === cur ? "now" : ""} ${complete ? "complete" : ""}" data-ids="${sids.join(" ")}" ${
              i === cur ? "open" : ""
            }>
              <summary>
                <span class="time">${esc(s.time)}</span>
                <span class="title">${i === cur ? '<em class="pill">Ahora</em> ' : ""}${esc(s.title)}${sub}</span>
                <span class="tick" aria-label="Hecho">✓</span>
                ${CHEV}
              </summary>
              <div class="body">${body || '<p class="note">Sin más detalles.</p>'}</div>
            </details></li>${backCard}`;
          })
          .join("")}
      </ol>
      ${ids.length ? `<p class="progress" data-progress="${ids.join(" ")}"></p>` : ""}
      <div class="foot">
        ${
          nextDay
            ? `<a class="btn ghost big" href="#/dia/${nextDay.id}">Día siguiente: ${esc(nextDay.short)} ›</a>`
            : ""
        }
        <a class="btn ghost big" href="#/">‹ Volver al inicio</a>
      </div>`;
  }

  function renderTrains() {
    return `
      <header class="page-head">
        <p class="kicker">Billetes SNCB</p>
        <h1>Trenes</h1>
        <p class="lead">${esc(T.trainsIntro)}</p>
      </header>
      <ol class="steps">
        ${T.trains
          .map((t) => {
            const u = routeLinks({ mode: "transit", stops: [t.from, t.to] })[0];
            return `<li><details class="step ${checks[t.id] ? "complete" : ""}" data-ids="${t.id}">
              <summary>
                <span class="time">${esc(t.day)}</span>
                <span class="title">${esc(t.title)}<small>${esc(t.time)}</small></span>
                <span class="tick" aria-label="Billete comprado">✓</span>
                ${CHEV}
              </summary>
              <div class="body">
                <p class="note"><b>${esc(t.stations)}</b><br><small class="orig">En el billete: ${esc(t.orig)}</small></p>
                <p class="note">${esc(t.when)}</p>
                ${t.price ? `<p class="price"><b>Precio</b> ${esc(t.price)}</p>` : ""}
                ${t.direct ? `<section class="logi"><p class="sub">Horarios previstos</p><p class="note"><i class="tag pick">Directo</i> ${esc(t.direct)}</p>${
                  t.sched ? `<ul class="sched">${t.sched.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""
                }</section>` : ""}
                <p class="note">${esc(t.notes)}</p>
                ${t.live ? `<button type="button" class="btn live" data-from="${t.live[0]}" data-to="${t.live[1]}">Trenes en directo (retrasos y andén)</button><div class="livebox" aria-live="polite"></div>` : ""}
                <div class="actions">
                  ${ext(u, "btn ghost", "Ver horarios en Maps ›")}
                  ${ext("https://www.belgiantrain.be/es", "btn ghost", "Web SNCB ›")}
                </div>
                ${checkRow(t.id, "Billete comprado")}
              </div>
            </details></li>`;
          })
          .join("")}
      </ol>
      <details class="step plain">
        <summary><span class="title">Retrasos: ¿qué app uso?</span>${CHEV}</summary>
        <div class="body">${T.apps.map((x) => `<p class="note">${esc(x)}</p>`).join("")}</div>
      </details>
      <details class="step plain">
        <summary><span class="title">¿Qué billete compra cada viajero?</span>${CHEV}</summary>
        <div class="body">${T.whoBuys.map((x) => `<p class="note">${esc(x)}</p>`).join("")}</div>
      </details>
      <details class="step plain">
        <summary><span class="title">Tranvía en Gante: ¿cómo pago?</span>${CHEV}</summary>
        <div class="body">${T.tram.map((x) => `<p class="note">${esc(x)}</p>`).join("")}</div>
      </details>
      <details class="step plain">
        <summary><span class="title">¿Qué es la hora valle?</span>${CHEV}</summary>
        <div class="body"><p class="note">${esc(T.offPeak)}</p></div>
      </details>
      <div class="foot"><a class="btn ghost big" href="#/">‹ Volver al inicio</a></div>`;
  }

  function renderGuide(g) {
    return `
      <header class="page-head">
        <p class="kicker">${esc(g.kicker)}</p>
        <h1>${esc(g.title)}</h1>
        <p class="hint">${esc(g.intro)}</p>
      </header>
      ${g.tips ? `<section class="tourw"><p class="kicker-s">Antes de empezar</p><ul class="sched">${g.tips.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></section>` : ""}
      ${g.stations ? `<ol class="stations">${g.stations
        .map((st, i) => `<li class="card station"><span class="num">${i + 1}</span><div><h3>${esc(st.name)}</h3><p class="note">${esc(st.text)}</p>${checkRow(st.id, "Visto")}</div></li>`)
        .join("")}</ol><p class="progress" data-progress="${g.stations.map((x) => x.id).join(" ")}"></p>` : ""}
      ${(g.groups || [])
        .map(
          (grp) => `<details class="step group">
        <summary><span class="title">${esc(grp.title)}</span>${CHEV}</summary>
        <div class="body">${grp.items
          .map(
            (it) => `<div class="item">
            ${
              it.photo || it.photoQ
                ? `<img class="photo" data-wiki="${esc(it.photo || "")}" data-q="${esc(it.photoQ || "")}" alt="" hidden />`
                : it.q && !it.gallery ? `<img class="photo" ${photoAttrs(it.q)} alt="" hidden />` : ""
            }
            <h3>${esc(it.name)}</h3>
            ${it.gallery ? `<div class="gallery" data-gq="${esc(it.gallery)}"></div>` : ""}
            <p class="note">${esc(it.text)}</p>
            ${it.why ? `<p class="why-box"><b>Por qué hacerlo:</b> ${esc(it.why)}</p>` : ""}
            ${it.route ? `<div class="actions">${routeButtons(it.route, true)}</div>` : ""}
            ${it.q && !it.route ? ext(placeUrl(it.q), "maplink", PIN + " Ver en el mapa") : ""}
            ${it.url ? ext(it.url, "maplink", "Ver la web ›") : ""}
            ${it.href ? `<a class="maplink" href="${it.href}">Abrir la ruta ›</a>` : ""}
            ${it.where ? `<details class="where"><summary>Dónde comerlo bien <small>(${it.where.length})</small>${CHEV}</summary><ul>${it.where
              .map((w) => `<li><div><b>${esc(w.name)}</b> <i class="tag">${esc(w.city)}</i><p class="note">${esc(w.text)}</p></div>${
                w.q ? `<a class="pin" href="${placeUrl(w.q)}" target="_blank" rel="noopener" aria-label="Ver ${esc(w.name)} en el mapa">${PIN}</a>` : ""
              }</li>`)
              .join("")}</ul></details>` : ""}
          </div>`
          )
          .join("")}</div>
      </details>`
        )
        .join("")}
      <div class="foot"><a class="btn ghost big" href="#/">‹ Volver al inicio</a></div>`;
  }

  // ---------- Mapa (Leaflet + mapa base claro de CARTO/OpenStreetMap) ----------
  const GROUPS = [
    ["todo", "Todo"],
    ["visitar", "Visitar"],
    ["navidad", "Navidad"],
    ["comer", "Comer"],
    ["logistica", "Hotel y transporte"],
  ];
  const CITY_OF = { d1: "gante", d2: "brujas", d3: "gante", d4: "bruselas" };

  // Todos los puntos con coordenadas: lugares del itinerario + sitios para comer
  function mapPoints() {
    const pts = [];
    const seen = new Set();
    T.days.forEach((d) =>
      d.steps.forEach((st) =>
        st.places.forEach((p) => {
          const ll = GEO[p.q];
          const m = META[p.id];
          if (!ll || !m || seen.has(p.q)) return;
          seen.add(p.q);
          pts.push({ id: p.id, name: p.name, q: p.q, ll, cat: m[0], pick: !!m[1], why: WHY[p.id], day: d });
        })
      )
    );
    if (X.comer)
      X.comer.groups.forEach((g) =>
        g.items.forEach((it, i) => {
          const ll = it.q && GEO[it.q];
          if (!ll) return;
          pts.push({ id: "", name: it.name, q: it.q, ll, cat: "comer", pick: false, why: it.text });
        })
      );
    pts.forEach((p) => {
      const c = Object.keys(CITIES).map((k) => [k, (CITIES[k].lat - p.ll[0]) ** 2 + (CITIES[k].lon - p.ll[1]) ** 2]);
      p.city = c.sort((a, b) => a[1] - b[1])[0][0];
      p.group = (CATS[p.cat] || {}).group || "visitar";
    });
    return pts;
  }

  function renderMap(city) {
    return `<div class="mapwrap">
      <div id="map"></div>
      <div class="mapchips">
        <div class="chips">${Object.keys(CITIES)
          .map((k) => `<button type="button" class="chip city ${k === city ? "on" : ""}" data-city="${k}">${esc(CITIES[k].name)}</button>`)
          .join("")}</div>
        <div class="chips">${GROUPS.map(
          ([k, l]) => `<button type="button" class="chip grp ${k === "todo" ? "on" : ""}" data-grp="${k}"><i class="dot g-${k}"></i>${esc(l)}</button>`
        ).join("")}</div>
      </div>
      <button type="button" class="locate" id="locate" aria-label="Mi ubicación">${ICON.locate}</button>
      <div class="sheet" id="sheet" hidden></div>
    </div>`;
  }

  let map = null;
  function initMap(city) {
    if (!window.L) {
      $("#map").innerHTML = '<p class="note" style="padding:20px">El mapa necesita conexión la primera vez.</p>';
      return;
    }
    const pts = mapPoints();
    map = L.map("map", { zoomControl: false, attributionControl: true });
    map.attributionControl.setPrefix("Leaflet");
    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      maxZoom: 19,
      attribution: "© OpenStreetMap · © CARTO",
    }).addTo(map);
    const layer = L.layerGroup().addTo(map);
    let grp = "todo";
    let cur = city;

    const draw = (fit) => {
      layer.clearLayers();
      const shown = pts.filter((p) => p.city === cur && (grp === "todo" || p.group === grp));
      shown.forEach((p) => {
        const icon = L.divIcon({
          className: "",
          html: `<span class="mk g-${p.group} ${p.pick ? "pick" : ""} ${p.id && checks[p.id] ? "done" : ""}"></span>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
        });
        L.marker(p.ll, { icon }).addTo(layer).on("click", () => openSheet(p));
      });
      if (fit && shown.length) map.fitBounds(L.latLngBounds(shown.map((p) => p.ll)), { padding: [40, 40], maxZoom: 16 });
    };

    const openSheet = (p) => {
      const sh = $("#sheet");
      const cat = CATS[p.cat] ? CATS[p.cat].label : "";
      const dir =
        "https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=" + encodeURIComponent(p.q);
      sh.innerHTML = `<button type="button" class="sheet-x" aria-label="Cerrar">×</button>
        <div class="sheet-in">
          <span class="thumbbox big"><img class="thumb" ${photoAttrs(p.q)} alt="" hidden /></span>
          <div class="pbody">
            <span class="pname">${esc(p.name)}</span>
            <span class="tags"><i class="tag">${esc(cat)}</i>${p.pick ? '<i class="tag pick">Imprescindible</i>' : ""}${
              p.day ? `<i class="tag">${esc(p.day.short)}</i>` : ""
            }</span>
            ${p.why ? `<small class="why">${esc(p.why)}</small>` : ""}
          </div>
        </div>
        <div class="btnrow">
          ${ext(dir, "btn", "Cómo llegar ›")}
          ${p.day ? `<a class="btn ghost" href="#/dia/${p.day.id}">Ver el día ›</a>` : ""}
        </div>
        ${p.id ? `<label class="seen"><input type="checkbox" data-id="${p.id}" ${checks[p.id] ? "checked" : ""}/> Visitado</label>` : ""}`;
      sh.hidden = false;
      loadPhotos(sh);
      $(".sheet-x", sh).onclick = () => (sh.hidden = true);
      map.panTo(p.ll);
    };

    $(".mapwrap").addEventListener("click", (e) => {
      const c = e.target.closest(".chip");
      if (!c) return;
      if (c.dataset.city) {
        cur = c.dataset.city;
        $$(".chip.city").forEach((b) => b.classList.toggle("on", b === c));
        $("#sheet").hidden = true;
        draw(true);
      } else {
        grp = c.dataset.grp;
        $$(".chip.grp").forEach((b) => b.classList.toggle("on", b === c));
        draw(true);
      }
    });
    $("#locate").onclick = () => map.locate({ setView: true, maxZoom: 16 });
    map.on("locationfound", (e) => L.circleMarker(e.latlng, { radius: 8, color: "#fff", weight: 3, fillColor: "#1a73e8", fillOpacity: 1 }).addTo(map));
    map.on("click", () => ($("#sheet").hidden = true));
    draw(true);
  }

  // ---------- Preparar la app para usarla sin conexión ----------
  const OKEY = "belgica-navidad-offline";
  function renderOffline() {
    const last = localStorage.getItem(OKEY);
    return `
      <header class="page-head">
        <p class="kicker">Antes de salir, con wifi</p>
        <h1>Usar sin internet</h1>
        <p class="lead">El itinerario, los trenes, los lugares y las guías ya funcionan sin conexión. Con este botón se descargan también las fotos y el mapa de las tres ciudades.</p>
      </header>
      <section class="card">
        <h2>1. Descargar fotos y mapa</h2>
        <p class="note">Unos 10-20 MB. Hacedlo con wifi, en cada móvil.</p>
        <button type="button" class="btn big" id="dl-offline">Descargar para usar sin internet</button>
        <p class="note" id="dl-status">${last ? "Última descarga: " + esc(last) + "." : "Aún no se ha descargado."}</p>
      </section>
      <section class="card">
        <h2>2. Resumen de transportes en PDF</h2>
        <p class="note">Estaciones, qué buscar en las pantallas, tranvías y autobuses, hoteles y horas límite. Guardadlo en el móvil: se abre sin conexión.</p>
        <a class="btn" href="resumen-transportes.pdf" download>Descargar el PDF</a>
      </section>
      <section class="card">
        <h2>3. Google Maps sin conexión</h2>
        <p class="note">Los botones de ruta abren Google Maps, que sin datos no calcula rutas. En la app de Google Maps: foto de perfil → «Mapas sin conexión» → «Selecciona tu propio mapa» y descargad Gante, Brujas y Bruselas.</p>
      </section>
      <section class="card">
        <h2>Qué necesita conexión</h2>
        <p class="note">«Trenes en directo», la previsión del tiempo actualizada (se ve la última descargada) y las rutas de Google Maps sin mapas descargados.</p>
      </section>
      <div class="foot"><a class="btn ghost big" href="#/">‹ Volver al inicio</a></div>`;
  }

  // Todas las fotos que usa la app: [título de Wikipedia, búsqueda, tamaño]
  function allPhotos() {
    const out = [];
    const X = window.EXPLORE || {};
    T.days.forEach((d) => d.steps.forEach((s) => s.places.forEach((p) => p.q && out.push([WIKI[p.q] || "", p.q]))));
    Object.values(X).forEach((g) =>
      (g.groups || []).forEach((grp) =>
        grp.items.forEach((it) => {
          if (it.photo || it.photoQ) out.push([it.photo || "", it.photoQ || ""]);
          else if (it.q) out.push([WIKI[it.q] || "", it.q]);
        })
      )
    );
    Object.values(COVERS).forEach((t) => { out.push([t, ""]); out.push([t, "", 960]); });
    return out;
  }
  function photoUrl(t, q) {
    const key = t || (q && "q:" + q);
    if (!key) return Promise.resolve("");
    if (key in photos) return Promise.resolve(photos[key]);
    return (t ? wikiPhoto(t) : Promise.resolve(""))
      .then((u) => u || (q ? commonsPhoto(q) : ""))
      .then((u) => { photos[key] = u || ""; localStorage.setItem(PKEY, JSON.stringify(photos)); return u; })
      .catch(() => "");
  }
  // Trozos del mapa (CARTO) del centro de cada ciudad, zoom 13 a 16
  function allTiles() {
    const urls = [];
    const r = window.devicePixelRatio > 1 ? "@2x" : "";
    const lon2x = (lon, z) => Math.floor(((lon + 180) / 360) * 2 ** z);
    const lat2y = (lat, z) => Math.floor(((1 - Math.log(Math.tan((lat * Math.PI) / 180) + 1 / Math.cos((lat * Math.PI) / 180)) / Math.PI) / 2) * 2 ** z);
    Object.values(CITIES).forEach((c) => {
      for (let z = 13; z <= 16; z++) {
        const x0 = lon2x(c.lon - 0.03, z), x1 = lon2x(c.lon + 0.03, z);
        const y0 = lat2y(c.lat + 0.018, z), y1 = lat2y(c.lat - 0.018, z);
        for (let x = x0; x <= x1; x++)
          for (let y = y0; y <= y1; y++) {
            const s = "abc"[Math.abs(x + y) % 3];
            urls.push(`https://${s}.basemaps.cartocdn.com/light_all/${z}/${x}/${y}${r}.png`);
          }
      }
    });
    return urls;
  }
  function downloadOffline(btn) {
    const st = $("#dl-status");
    btn.disabled = true;
    let done = 0, fail = 0, total = 0;
    const tick = () => { st.textContent = `Descargando… ${done} de ${total}`; };
    // Va de 6 en 6 para no saturar la conexión
    const run = (jobs) => {
      let i = 0;
      const next = () => {
        if (i >= jobs.length) return Promise.resolve();
        const job = jobs[i++];
        return job().then(() => { done++; tick(); }, () => { done++; fail++; tick(); }).then(next);
      };
      return Promise.all(Array.from({ length: 6 }, next));
    };
    const ps = allPhotos();
    st.textContent = "Buscando las fotos…";
    const gq = [];
    Object.values(window.EXPLORE || {}).forEach((g) => (g.groups || []).forEach((grp) => grp.items.forEach((it) => it.gallery && gq.push(it.gallery))));
    run([...ps.map(([t, q]) => () => photoUrl(t, q)), ...gq.map((q) => () => galleryList(q))])
      .then(() => {
        const urls = new Set();
        gq.forEach((q) => (photos["g:" + q] || []).forEach(([src]) => urls.add(src)));
        ps.forEach(([t, q, size]) => {
          const u = photos[t || (q && "q:" + q)];
          if (u) urls.add(size ? u.replace(/\/(\d+)px-/, "/" + size + "px-") : u);
        });
        const all = [...urls, ...allTiles()];
        done = 0; fail = 0; total = all.length; tick();
        return run(all.map((u) => () => fetch(u, { mode: "cors", credentials: "omit" }).then((r) => { if (!r.ok) throw 0; })));
      })
      .then(() => {
        const when = new Date().toLocaleString("es-ES", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
        localStorage.setItem(OKEY, when);
        st.textContent = fail ? `Listo, con ${fail} fallos de ${total}. Podéis repetirlo más tarde.` : `Listo: ${total} fotos y trozos de mapa guardados (${when}).`;
        btn.disabled = false;
      });
  }
  document.addEventListener("click", (e) => { const b = e.target.closest("#dl-offline"); if (b) downloadOffline(b); });

  function renderInfo() {
    return `
      <header class="page-head">
        <p class="kicker">Datos útiles</p>
        <h1>Hoteles y vuelos</h1>
      </header>
      <section class="card">
        <h2>Vuelos</h2>
        ${T.flights.map((f) => `<p class="kv"><span>${esc(f.label)}</span><b>${esc(f.text)}</b></p>`).join("")}
      </section>
      ${T.hotels
        .map(
          (h) => `<section class="card">
        <h2>${esc(h.name)}</h2>
        <p class="kv"><span>${esc(h.city)}</span><b>${esc(h.text)}</b></p>
        ${ext(placeUrl(h.q), "btn ghost", "Ver en el mapa ›")}
      </section>`
        )
        .join("")}
      ${T.extra
        .map(
          (x) => `<section class="card">
        <h2>${esc(x.label)}</h2>
        ${x.tel ? `<a class="btn" href="tel:${x.tel}">Llamar al ${esc(x.text)}</a>` : `<p class="kv"><b>${esc(x.text)}</b></p>`}
      </section>`
        )
        .join("")}
      <div class="foot"><a class="btn ghost big" href="#/">‹ Volver al inicio</a></div>`;
  }

  function renderTodo() {
    const ids = T.todo.map((t) => t.id);
    return `
      <header class="page-head">
        <p class="kicker">Preparativos</p>
        <h1>Antes de salir</h1>
      </header>
      <section class="card list">${T.todo.map((t) => checkRow(t.id, t.name)).join("")}</section>
      <p class="progress" data-progress="${ids.join(" ")}" data-word="hechos"></p>
      <div class="foot">
        <a class="btn ghost big" href="#/">‹ Volver al inicio</a>
        <button class="reset" id="reset" type="button">Borrar todas las marcas</button>
      </div>`;
  }

  // ---------- Marcas (sin re-render, para no cerrar los pasos abiertos) ----------
  function refreshMarks() {
    $$("[data-ids]").forEach((el) => {
      const ids = el.dataset.ids.split(" ").filter(Boolean);
      el.classList.toggle("complete", ids.length > 0 && countDone(ids) === ids.length);
    });
    $$("[data-progress]").forEach((el) => {
      const ids = el.dataset.progress.split(" ");
      el.textContent = `${countDone(ids)} de ${ids.length} ${el.dataset.word || "lugares visitados"}`;
    });
  }

  // ---------- Router (#/ · #/dia/d2 · #/trenes · #/info · #/antes) ----------
  let mapCity = null;
  function route() {
    if (map) { map.remove(); map = null; }
    mapCity = null;
    const h = location.hash.replace(/^#\/?/, "");
    const main = $("#main");
    const bar = $("#bar");
    let html, title = "";
    const m = h.match(/^dia\/(\w+)/);
    const d = m && T.days.find((x) => x.id === m[1]);
    if (d) {
      html = renderDay(d);
      title = d.short + " · " + d.city;
    } else if (h.startsWith("explorar/") && X[h.slice(9)]) {
      html = renderGuide(X[h.slice(9)]);
      title = X[h.slice(9)].menu;
    } else if (h === "mapa" || h.startsWith("mapa/")) {
      mapCity = h.split("/")[1] || (todayDay() ? CITY_OF[todayDay().id] : "gante");
      html = renderMap(mapCity);
      title = "Mapa";
    } else if (h === "trenes") {
      html = renderTrains();
      title = "Trenes";
    } else if (h === "info") {
      html = renderInfo();
      title = "Hoteles y vuelos";
    } else if (h === "offline") {
      html = renderOffline();
      title = "Sin internet";
    } else if (h === "antes") {
      html = renderTodo();
      title = "Antes de salir";
    } else {
      html = renderHome();
    }
    main.innerHTML = html;
    document.body.classList.toggle("is-map", !!mapCity);
    if (mapCity) initMap(mapCity);
    // Botón flotante "Mapa" en el resto de pantallas
    const dayM = h.match(/^dia\/(\w+)/);
    $("#fab").hidden = !!mapCity;
    $("#fab").href = "#/mapa" + (dayM && CITY_OF[dayM[1]] ? "/" + CITY_OF[dayM[1]] : "");
    bar.hidden = !title;
    $("#bar-title").textContent = title;
    document.title = (title ? title + " · " : "") + T.title;
    refreshMarks();
    fillWeather();
    $$("img[data-wiki]", main)
      .filter((img) => { const d = img.closest("details"); return !d || d.open; })
      .forEach((img) => loadPhotos(img.parentNode));
    loadGalleries(main);
    window.scrollTo(0, 0);
  }

  $("#back").addEventListener("click", () => {
    // Si venimos de dentro de la app, volver atrás; si no, ir al inicio
    if (history.length > 1 && sessionStorage.getItem("bn-inapp")) history.back();
    else location.hash = "#/";
  });

  $("#main").addEventListener("change", (e) => {
    const id = e.target.dataset && e.target.dataset.id;
    if (!id) return;
    if (e.target.checked) checks[id] = Date.now();
    else delete checks[id];
    save();
    const row = e.target.closest(".check");
    if (row) row.classList.toggle("done", e.target.checked);
    refreshMarks();
  });

  $("#main").addEventListener("click", (e) => {
    if (e.target.id === "reset" && confirm("¿Borrar todas las marcas (lugares, billetes y preparativos)?")) {
      Object.keys(checks).forEach((k) => delete checks[k]);
      save();
      route();
    }
  });

  let first = true;
  window.addEventListener("hashchange", () => {
    if (!first) sessionStorage.setItem("bn-inapp", "1");
    route();
  });
  sessionStorage.removeItem("bn-inapp");
  route();
  first = false;

  // Abrir los enlaces de Google Maps en la app de Google Maps (no en el navegador)
  const UA = navigator.userAgent;
  const isAndroid = /Android/i.test(UA);
  const isIOS = /iPhone|iPad|iPod/i.test(UA) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href^="https://www.google.com/maps"]');
    if (!a || (!isAndroid && !isIOS)) return;
    e.preventDefault();
    const url = a.href;
    const rest = url.replace(/^https:\/\//, "");
    if (isAndroid) {
      location.href =
        "intent://" + rest + "#Intent;scheme=https;package=com.google.android.apps.maps;S.browser_fallback_url=" +
        encodeURIComponent(url) + ";end";
    } else {
      // iOS: si la app no está instalada, a los 1,5 s se abre en el navegador
      const t = setTimeout(() => { if (!document.hidden) window.open(url, "_blank"); }, 1500);
      document.addEventListener("visibilitychange", () => document.hidden && clearTimeout(t), { once: true });
      location.href = "comgooglemapsurl://" + rest;
    }
  });

  loadWeather();
  window.addEventListener("online", loadWeather);

  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
})();
