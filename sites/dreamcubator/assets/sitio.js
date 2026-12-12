{
const D = window.DREAM || {};
const CONEJO = `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#6A23C2"/><g fill="#FCFAFE"><path d="M23.5 31C18 22 17.5 8.5 22.5 7.5S30 18 30 29z"/><path d="M37 29c.5-10.5 4.5-22 9.5-21s1.5 14-5.5 22z"/><ellipse cx="32" cy="41" rx="13.5" ry="12"/></g><path d="M23.6 14.5c1.5 4 3 9 3.6 13" stroke="#E7D9FB" stroke-width="2.6" stroke-linecap="round" fill="none"/><circle cx="27.5" cy="39.5" r="1.9" fill="#120822"/><circle cx="36.5" cy="39.5" r="1.9" fill="#120822"/><path d="M30 45q2 1.8 4 0" stroke="#120822" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
const pagina = document.body.dataset.pagina || "";
const nav = [["index.html","Dreamcubator","inicio"],["suenos.html","sueñOS.io","suenos"],["aplicar.html","Aplica","aplicar"],["herramientas.html","Herramientas","herramientas"]];
const navEl = document.getElementById("nav");
if (navEl) navEl.outerHTML = `<header class="nav"><div class="wrap">
  <a class="logo" href="index.html">${CONEJO}<span>Dreamcubator <small class="by">by Happpy</small></span></a>
  <nav aria-label="Principal"><ul>${nav.map(([h,t,k])=>`<li><a href="${h}"${k===pagina?' aria-current="page"':''}>${t}</a></li>`).join("")}</ul></nav>
  <a class="btn chico" href="grand-opening.html">Grand Opening, 15 dic</a></div></header>`;
const pie = document.getElementById("pie");
if (pie) pie.outerHTML = `<footer><div class="wrap">
  <div><a class="logo" href="index.html" style="margin-bottom:12px">${CONEJO}<span style="color:#FCFBFE">Dreamcubator <small class="by">by Happpy</small></span></a>
  <p>Mi sueño es hacer el tuyo realidad. Sigue al conejo blanco y tómate la morada.</p></div>
  <div><h4>Dreamcubator</h4><ul><li><a href="index.html">La incubadora</a></li><li><a href="grand-opening.html">Grand Opening</a></li><li><a href="index.html#cohort">Cohort 01</a></li></ul></div>
  <div><h4>sueñOS.io</h4><ul><li><a href="suenos.html">El sistema operativo</a></li><li><a href="aplicar.html">Studio y Startup</a></li><li><a href="herramientas.html">Herramientas</a></li></ul></div>
  <div><h4>Happpy</h4><ul><li><a href="${D.comunidad}">Comunidad (Social)</a></li><li><a href="grand-opening.html">Clases gratis en vivo</a></li></ul></div>
  <p class="legal">Dreamcubator y sueñOS.io son de Happpy. Dreamcubator no promete ingresos ni resultados. Pagar desbloquea herramientas y acompañamiento; el trabajo y los resultados son tuyos. Precios en dólares (USD), cada 33 días. Dreamcubator no es un posgrado ni un programa con validez oficial. Para mayores de 18 años.</p>
</div></footer>`;
document.querySelectorAll(".conejo").forEach(el => el.innerHTML = CONEJO);

/* botón fijo en celular (palanca 4) */
const B = document.body.dataset;
if (B.ctaTexto) {
  const bar = document.createElement("div"); bar.className = "barra-cta";
  const a = document.createElement("a"); a.className = "btn"; a.textContent = B.ctaTexto;
  if (B.ctaLiga) { a.dataset.liga = B.ctaLiga; a.dataset.nota = "no"; } else a.href = B.ctaHref || "#";
  bar.appendChild(a); document.body.appendChild(bar);
  const hero = document.querySelector(".hero");
  if (hero && "IntersectionObserver" in window) new IntersectionObserver(([e]) => bar.classList.toggle("ver", !e.isIntersecting)).observe(hero);
  else bar.classList.add("ver");
}
/* medir en qué sección se va la gente: evento escena:cambio */
if ("IntersectionObserver" in window) {
  const vistas = new Set();
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const id = e.target.id || ("seccion-" + [...e.target.parentNode.children].indexOf(e.target));
    const det = { pagina, escena: id };
    window.dispatchEvent(new CustomEvent("escena:cambio", { detail: det }));
    if (vistas.has(id)) return; vistas.add(id);
    (window.dataLayer = window.dataLayer || []).push({ event: "escena_cambio", ...det });
    if (typeof window.fbq === "function") window.fbq("trackCustom", "EscenaVista", det);
  }), { threshold: .5 });
  document.querySelectorAll("main > section").forEach(s => io.observe(s));
}
/* ligas desde config */
document.querySelectorAll("[data-liga]").forEach(a => {
  const url = D[a.dataset.liga];
  if (url) { a.href = url; if (/^https?:/.test(url)) a.rel = "noopener"; }
  else {
    a.href = "#"; a.addEventListener("click", e => e.preventDefault());
    a.setAttribute("aria-disabled","true"); a.title = "Liga pendiente";
    if (!a.nextElementSibling || !a.nextElementSibling.classList.contains("pendiente")) {
      const s = document.createElement("p"); s.className = "pendiente"; s.textContent = a.dataset.liga === "aplicar" ? "Formulario pendiente" : "Liga de pago pendiente";
      if (a.dataset.nota !== "no") a.insertAdjacentElement("afterend", s);
    }
  }
});
/* conteo al Grand Opening */
const c = document.getElementById("conteo");
if (c && D.grandOpeningISO) {
  const meta = new Date(D.grandOpeningISO).getTime();
  const pinta = () => {
    let s = Math.max(0, Math.floor((meta - Date.now()) / 1000));
    if (s === 0) { c.innerHTML = '<div><b>En vivo</b><span>ya empezamos</span></div>'; return; }
    const d = Math.floor(s/86400); s%=86400; const h = Math.floor(s/3600); s%=3600; const m = Math.floor(s/60); s%=60;
    c.innerHTML = [[d,"días"],[h,"horas"],[m,"min"],[s,"seg"]].map(([n,t])=>`<div><b>${String(n).padStart(2,"0")}</b><span>${t}</span></div>`).join("");
  };
  pinta(); setInterval(pinta, 1000);
}
/* formulario de registro */
const f = document.getElementById("registro");
if (f) {
  if (D.formGHL) {
    const fr = document.createElement("iframe");
    fr.src = D.formGHL; fr.title = "Registro al Grand Opening"; fr.style.cssText = "width:100%;min-height:520px;border:0;border-radius:24px;background:#FCFBFE";
    f.replaceWith(fr);
  } else {
    f.addEventListener("submit", async e => {
      e.preventDefault();
      const ok = f.querySelector(".ok"), btn = f.querySelector("button");
      const v = n => (f.elements[n].value || "").trim();
      if (D.registroGrandOpening) { location.href = D.registroGrandOpening; return; }
      btn.disabled = true;
      let dev = ""; try { dev = localStorage.getItem("dc_device") || ""; if (!dev) { dev = "go-" + Math.random().toString(36).slice(2); localStorage.setItem("dc_device", dev); } } catch (_) { dev = "go-" + Date.now(); }
      try {
        const r = await fetch(D.leadEndpoint, { method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ herramienta: "grand-opening", nombre: v("nombre"), contacto: v("whatsapp") ? v("correo") + " · " + v("whatsapp") : v("correo"), device: dev }) });
        if (!r.ok) throw new Error(r.status);
        ok.textContent = "¡Listo, " + (v("nombre") || "Dreamer") + "! Tu lugar está apartado. Te llega el link de la clase a tu correo.";
        f.querySelectorAll("label").forEach(l => l.style.display = "none"); btn.style.display = "none";
        setTimeout(() => { location.href = "paquete.html"; }, 1200);
      } catch (_) {
        ok.textContent = "Vista previa: el registro todavía no está conectado, así que tus datos no se guardaron.";
        btn.disabled = false;
      }
      ok.style.display = "block";
    });
  }
}
}
