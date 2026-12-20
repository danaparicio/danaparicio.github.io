/* Medición propia de danaparicio.com — anónima y sin cookies.
   Envía contadores a m.danaparicio.com/e (Worker panel-danaparicio).
   No guarda nada en el dispositivo (ni cookies ni localStorage) y no envía
   identificadores: solo la página, de dónde se llega y el tramo de pantalla. */
(function () {
  "use strict";
  var DESTINO = "https://m.danaparicio.com/e";
  if (navigator.doNotTrack === "1" || window.doNotTrack === "1") return;
  if (!/(^|\.)danaparicio\.com$/.test(location.hostname)) return; // nada en local ni en pages.dev

  function enviar(ev) {
    var cuerpo = JSON.stringify(ev);
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(DESTINO, new Blob([cuerpo], { type: "text/plain" }))) return;
    } catch (_) {}
    try { fetch(DESTINO, { method: "POST", body: cuerpo, keepalive: true, mode: "cors", headers: { "content-type": "text/plain" } }); } catch (_) {}
  }

  var p = location.pathname;

  // Tramo de pantalla: 0 móvil · 1 móvil grande · 2 tableta · 3 portátil · 4 escritorio · 5 pantalla grande
  var ancho = window.innerWidth || screen.width || 0;
  var w = ancho < 400 ? 0 : ancho < 600 ? 1 : ancho < 1024 ? 2 : ancho < 1440 ? 3 : ancho < 1920 ? 4 : 5;

  // Página anterior de la propia web (f) o web de origen (r: solo el dominio).
  var vista = { t: "view", p: p, w: w };
  try {
    if (document.referrer) {
      var ref = new URL(document.referrer);
      if (ref.hostname === location.hostname) vista.f = ref.pathname;
      else vista.r = ref.hostname;
    }
  } catch (_) {}

  // Parámetros de campaña (utm), si los hay.
  try {
    var q = new URLSearchParams(location.search);
    if (q.get("utm_source") || q.get("utm_campaign")) {
      vista.u = { s: q.get("utm_source") || "", m: q.get("utm_medium") || "", c: q.get("utm_campaign") || "" };
    }
  } catch (_) {}

  enviar(vista);

  // Tiempo con la página visible (se envía una vez, al salir u ocultarla).
  var visible = document.visibilityState === "visible" ? Date.now() : 0;
  var acumulado = 0, enviado = false;
  function pausar() { if (visible) { acumulado += Date.now() - visible; visible = 0; } }
  function cerrar() {
    pausar();
    if (enviado) return;
    var s = Math.round(acumulado / 1000);
    if (s > 0) { enviado = true; enviar({ t: "time", p: p, s: s }); }
  }
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") { if (!visible) visible = Date.now(); }
    else cerrar();
  });
  window.addEventListener("pagehide", cerrar);

  // Clics: CV, contacto y botones (filtros, idioma). Los enlaces internos ya cuentan como vista.
  document.addEventListener("click", function (e) {
    var el = e.target && e.target.closest ? e.target.closest("a, button") : null;
    if (!el) return;
    var href = el.getAttribute("href") || "";
    if (/\/cv\/CV_DanAparicio_[A-Z]{2}\.pdf/i.test(href)) return enviar({ t: "cv", p: p });
    if (/^mailto:/i.test(href)) return enviar({ t: "contact", p: p, k: "email" });
    if (/^tel:/i.test(href)) return enviar({ t: "contact", p: p, k: "tel" });
    if (/instagram\.com\/_+danaparicio/i.test(href)) return enviar({ t: "contact", p: p, k: "instagram" });
    if (/linkedin\.com/i.test(href)) return enviar({ t: "contact", p: p, k: "linkedin" });
    var externo = false;
    try { externo = el.tagName === "A" && new URL(href, location.href).hostname !== location.hostname; } catch (_) {}
    if (el.tagName === "BUTTON" || externo) {
      var texto = (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60);
      if (texto) enviar({ t: "click", p: p, l: texto });
    }
  }, true);
})();
