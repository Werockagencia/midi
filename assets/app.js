/* MIDI · app */
(function () {
  "use strict";
  const D = window.MIDI;
  const KEY = "midi.v1";
  const $ = (s, el = document) => el.querySelector(s);
  const app = $("#app");
  const PLAN_DAYS = D.semanas.length * 7;
  const DIAS = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
  const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  const CAL_EMO = ["😵", "😬", "😐", "🙂", "😌"];
  const CAL_TXT = ["Muy acelerada", "Inquieta", "Normal", "Tranquila", "Zen"];

  /* ---------- estado ---------- */
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
  S.start = S.start || D.inicio; S.days = S.days || {}; S.skills = S.skills || {}; S.tricks = S.tricks || {};
  S.frisbee = S.frisbee || 0;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  /* ---------- fechas ---------- */
  const parse = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
  const key = (dt) => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
  const dateOf = (n) => { const d = parse(S.start); d.setDate(d.getDate() + n - 1); return d; };
  const fmt = (d, long) => long ? `${DIAS[d.getDay()]} ${d.getDate()} ${MESES[d.getMonth()]}` : `${d.getDate()} ${MESES[d.getMonth()]}`;
  const todayN = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return Math.round((t - parse(S.start)) / 864e5) + 1; };

  const planDay = (n) => {
    if (n < 1 || n > PLAN_DAYS) return null;
    const w = D.semanas[Math.ceil(n / 7) - 1];
    return { w, d: w.dias[(n - 1) % 7] };
  };
  const rec = (n) => { const k = key(dateOf(n)); return (S.days[k] = S.days[k] || { r: {}, e: {}, i: {}, calma: 0, nota: "" }); };
  const peek = (n) => S.days[key(dateOf(n))];
  const pct = (n) => {
    const r = peek(n); if (!r) return 0;
    const p = planDay(n); const ex = p ? p.d.e : [];
    const tot = D.rutina.length + ex.length;
    const done = D.rutina.filter((x) => r.r[x.id]).length + ex.filter((x) => r.e[x]).length;
    return tot ? done / tot : 0;
  };
  const incTotal = (n) => { const r = peek(n); return r ? Object.values(r.i).reduce((a, b) => a + b, 0) : 0; };
  const streak = () => {
    let n = todayN(), s = 0;
    if (pct(n) < 0.75) n--;
    while (n >= 1 && pct(n) >= 0.75) { s++; n--; }
    return s;
  };

  const toast = (m) => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 1800); };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- hero ---------- */
  function hero() {
    const n = todayN();
    const p = planDay(n);
    const st = [
      n < 1 ? [`${1 - n}`, "días para empezar"] : n <= PLAN_DAYS ? [`${n}/${PLAN_DAYS}`, "día del plan"] : ["Fase 2", "obediencia básica"],
      [p ? `S${p.w.n}` : n > PLAN_DAYS ? "✓" : "—", p ? p.w.t : "4 semanas"],
      [`${streak()}`, "días de racha (≥75%)"],
      [`${Math.round(pct(Math.max(1, n)) * 100)}%`, "rutina de hoy"]
    ];
    $("#heroStats").innerHTML = st.map(([b, s]) => `<div class="stat"><b>${b}</b><small>${s}</small></div>`).join("");
  }

  /* ---------- vistas ---------- */
  let sel = null;
  const V = {};

  V.hoy = () => {
    const tn = todayN();
    if (sel == null) sel = Math.min(Math.max(tn, 1), Math.max(PLAN_DAYS, tn));
    const n = sel, dt = dateOf(n), p = planDay(n), r = rec(n);
    const max = Math.max(PLAN_DAYS, tn);
    const ex = p ? p.d.e : [];
    const exHTML = ex.map((id) => {
      const e = D.ejercicios[id];
      return `<details class="ex"><summary>
        <input type="checkbox" class="chk" data-e="${id}" ${r.e[id] ? "checked" : ""} aria-label="Hecho: ${esc(e.n)}" onclick="event.stopPropagation()">
        <span class="nm">${e.n}</span><span class="pill">${e.tag}</span><span class="chev">▾</span></summary>
        <div class="body"><p style="margin:0">${e.obj}</p><ol>${e.pasos.map((x) => `<li>${x}</li>`).join("")}</ol>
        <div class="ok-line"><b>✅ Listo cuando:</b><span>${e.exito}</span></div>
        <div class="ok-line"><b>⛔ Ojo:</b><span>${e.error}</span></div></div></details>`;
    }).join("");
    const done = D.rutina.filter((x) => r.r[x.id]).length;

    app.innerHTML = `
    <div class="daybar">
      <div class="daynav"><button data-nav="-1" ${n <= 1 ? "disabled" : ""} aria-label="Día anterior">‹</button>
      <strong>Día ${n}</strong><button data-nav="1" ${n >= max ? "disabled" : ""} aria-label="Día siguiente">›</button></div>
      <span class="daydate">${fmt(dt, true)}${n === tn ? " · <b>hoy</b>" : ""}</span>
      ${n !== tn && tn >= 1 && tn <= max ? `<button class="btn ghost sm" data-go="${tn}">Ir a hoy</button>` : ""}
    </div>

    <div class="card focus">
      <div class="wk">${p ? `Semana ${p.w.n} · ${p.w.t}${p.d.eval ? " · día de evaluación" : ""}` : n > PLAN_DAYS ? "Fase 2 · obediencia básica" : "Antes del inicio"}</div>
      <p>${p ? p.d.foco : "Sigue con la rutina diaria y trabaja las órdenes de la pestaña Obediencia (2 sesiones de 5 min). Los protocolos siguen aplicando igual."}</p>
      ${p && p.d.eval ? `<div class="meta"><b>Metas de la semana — ¿se cumplieron?</b><ul>${p.w.meta.map((m) => `<li>${m}</li>`).join("")}</ul></div>` : ""}
    </div>

    <div class="today-grid">
      <div class="card">
        <h3>Ejercicios de hoy</h3>
        ${ex.length ? `<p class="daydate" style="margin:0">Toca un ejercicio para ver el paso a paso. Márcalo cuando lo hagas en las dos sesiones de 5 min.</p>${exHTML}` : `<p class="daydate">Hoy no hay ejercicios nuevos. <a href="#obediencia">Abre Obediencia</a> y practica 2 órdenes.</p>`}
        <div class="sub">Rutina diaria · ${done}/${D.rutina.length}</div>
        <div class="progress"><i style="width:${(done / D.rutina.length) * 100}%"></i></div>
        ${D.rutina.map((x) => `<label class="rut"><input type="checkbox" class="chk" data-r="${x.id}" ${r.r[x.id] ? "checked" : ""}>
          <span class="tx"><b>${x.t}</b><small>${x.d}</small></span><span class="h">${x.h}</span></label>`).join("")}
      </div>

      <div class="grid">
        <div class="card">
          <h3>¿Qué pasó hoy?</h3>
          <p class="daydate" style="margin:0 0 6px">Cuenta cada vez que pase. Toca el nombre para ver cómo reaccionar.</p>
          ${D.incidentes.map((x) => { const v = r.i[x.id] || 0; return `<div class="inc ${x.alerta ? "alert" : ""}">
            <span class="tx">${x.t}<a href="#protocolos/${x.p}">Cómo reaccionar →</a></span>
            <div class="ctr ${v ? "has" : ""}"><button data-i="${x.id}" data-d="-1" aria-label="Menos">−</button><span>${v}</span><button data-i="${x.id}" data-d="1" aria-label="Más">+</button></div></div>`; }).join("")}
        </div>
        <div class="card">
          <h3>Nivel de calma del día</h3>
          <div class="calma">${CAL_EMO.map((e, i) => `<button data-calma="${i + 1}" class="${r.calma === i + 1 ? "on" : ""}" title="${CAL_TXT[i]}" aria-label="${CAL_TXT[i]}">${e}</button>`).join("")}</div>
          <div class="calma-lbl"><span>Muy acelerada</span><span>Zen</span></div>
          <div class="sub">Notas</div>
          <textarea id="nota" placeholder="¿Qué funcionó? ¿Qué pasó justo antes de algún incidente? ¿Quién estaba?">${esc(r.nota || "")}</textarea>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
            <button class="btn tan sm" id="share">Compartir el día por WhatsApp</button>
          </div>
        </div>
        <div class="card">
          <h3>Atajos: si pasa…</h3>
          <div class="quick">${D.protocolos.map((x) => `<a href="#protocolos/${x.id}">${x.ico} ${x.t}</a>`).join("")}</div>
        </div>
      </div>
    </div>`;

    app.onclick = (ev) => {
      const b = ev.target.closest("button,[data-go]"); if (!b) return;
      if (b.dataset.nav) { sel = n + Number(b.dataset.nav); render(); }
      else if (b.dataset.go) { sel = Number(b.dataset.go); render(); }
      else if (b.dataset.i) { const v = Math.max(0, (r.i[b.dataset.i] || 0) + Number(b.dataset.d)); r.i[b.dataset.i] = v; save(); render(true);
        if (b.dataset.i === "mordida" && b.dataset.d === "1") toast("Anótalo en las notas: quién, dónde y qué pasó antes."); }
      else if (b.dataset.calma) { const c = Number(b.dataset.calma); r.calma = r.calma === c ? 0 : c; save(); render(true); }
      else if (b.id === "share") shareDay(n);
    };
    app.onchange = (ev) => {
      const t = ev.target;
      if (t.dataset.r) { r.r[t.dataset.r] = t.checked; save(); render(true); if (pct(n) === 1) toast("¡Día completo! 🐾"); }
      if (t.dataset.e) { r.e[t.dataset.e] = t.checked; save(); hero(); }
    };
    $("#nota").oninput = (ev) => { r.nota = ev.target.value; save(); };
  };

  function shareDay(n) {
    const r = rec(n), p = planDay(n);
    const lines = [`🐾 *Midi · Día ${n}* (${fmt(dateOf(n), true)})`];
    if (p) lines.push(`Semana ${p.w.n}: ${p.w.t}`);
    lines.push(`Rutina: ${Math.round(pct(n) * 100)}%`);
    if (p) lines.push("Ejercicios: " + p.d.e.map((id) => `${r.e[id] ? "✅" : "⬜"} ${D.ejercicios[id].n}`).join(" · "));
    const inc = D.incidentes.filter((x) => r.i[x.id]).map((x) => `${x.t}: ${r.i[x.id]}`);
    lines.push(inc.length ? "Incidentes: " + inc.join(", ") : "Incidentes: ninguno 🎉");
    if (r.calma) lines.push(`Calma: ${CAL_EMO[r.calma - 1]} ${CAL_TXT[r.calma - 1]}`);
    if (r.nota) lines.push(`Notas: ${r.nota}`);
    window.open("https://wa.me/?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
  }

  V.calendario = () => {
    const tn = todayN();
    let cal = "";
    D.semanas.forEach((w) => {
      cal += `<div class="wl"><i style="background:var(--${w.c === "tan" ? "tan" : w.c})"></i>S${w.n}</div>`;
      for (let j = 1; j <= 7; j++) {
        const n = (w.n - 1) * 7 + j, r = peek(n), pc = pct(n);
        const dot = r && r.i.mordida ? "dot" : r && (r.i["gruñido"] || r.i.sola) ? "dot amb" : "";
        cal += `<button class="cell ${n === tn ? "today" : ""} ${n > tn ? "future" : ""}" data-day="${n}" aria-label="Día ${n}">
          ${dot ? `<span class="${dot}"></span>` : ""}<div><div class="dn">${n}</div><div class="dd">${fmt(dateOf(n))}</div></div>
          <div class="bar"><i style="width:${pc * 100}%"></i></div></button>`;
      }
    });

    // gráfico de incidentes + calma
    const W = 700, H = 200, pad = 28, bw = (W - pad * 2) / PLAN_DAYS;
    const vals = Array.from({ length: PLAN_DAYS }, (_, i) => incTotal(i + 1));
    const mx = Math.max(4, ...vals);
    let bars = "", pts = [];
    vals.forEach((v, i) => {
      const n = i + 1, h = (v / mx) * (H - pad * 2), x = pad + i * bw + 2, r = peek(n);
      bars += `<rect x="${x}" y="${H - pad - h}" width="${bw - 4}" height="${h}" rx="3" fill="${r && r.i.mordida ? "#B5412F" : "#7895AC"}"><title>Día ${n}: ${v} incidentes</title></rect>`;
      if (r && r.calma) pts.push(`${x + (bw - 4) / 2},${H - pad - ((r.calma - 1) / 4) * (H - pad * 2)}`);
    });
    let grid = "";
    for (let w = 0; w <= 4; w++) { const x = pad + w * 7 * bw; grid += `<line x1="${x}" x2="${x}" y1="${pad - 10}" y2="${H - pad}" stroke="#E6E0D6"/>${w < 4 ? `<text x="${x + 3.5 * bw}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#5E6E7B">Semana ${w + 1}</text>` : ""}`; }
    const svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Incidentes por día y nivel de calma">
      <line x1="${pad}" x2="${W - pad}" y1="${H - pad}" y2="${H - pad}" stroke="#C9C1B4"/>${grid}${bars}
      ${pts.length > 1 ? `<polyline points="${pts.join(" ")}" fill="none" stroke="#D9833F" stroke-width="2.5" stroke-linejoin="round"/>` : ""}
      ${pts.map((p) => `<circle cx="${p.split(",")[0]}" cy="${p.split(",")[1]}" r="3.5" fill="#D9833F"/>`).join("")}</svg>`;

    // resumen semanal
    const rows = D.semanas.map((w) => {
      const ns = Array.from({ length: 7 }, (_, j) => (w.n - 1) * 7 + j + 1);
      const avg = Math.round((ns.reduce((a, n) => a + pct(n), 0) / 7) * 100);
      const cs = ns.map((n) => peek(n)?.calma).filter(Boolean);
      return `<tr><td><b>S${w.n}</b> ${w.t}</td><td>${avg}%</td>${D.incidentes.map((x) => { const t = ns.reduce((a, n) => a + ((peek(n)?.i[x.id]) || 0), 0); return `<td style="${t && x.alerta ? "color:var(--red);font-weight:700" : ""}">${t || "·"}</td>`; }).join("")}
        <td>${cs.length ? CAL_EMO[Math.round(cs.reduce((a, b) => a + b, 0) / cs.length) - 1] : "·"}</td></tr>`;
    }).join("");

    app.innerHTML = `
    <div class="sec-head"><div><span class="kicker">Seguimiento</span><h2>Así va Midi</h2>
      <p>Cada casilla es un día. La barra verde muestra cuánto de la rutina y de los ejercicios se cumplió. Toca un día para abrirlo.</p></div></div>
    <div class="card"><div class="cal">${cal}</div>
      <div class="legend"><span><i style="background:var(--green)"></i>Rutina cumplida</span><span><i style="background:var(--amber)"></i>Gruñó o tuvo crisis estando sola</span><span><i style="background:var(--red)"></i>Se lanzó a morder</span><span><i style="background:none;outline:2px solid var(--tan)"></i>Hoy</span></div></div>
    <div class="grid g2" style="margin-top:16px">
      <div class="card chart"><h3>Incidentes por día</h3><p class="daydate" style="margin:0 0 8px">Barras = incidentes (rojo si hubo mordida). Línea naranja = nivel de calma. Lo ideal: barras bajando y línea subiendo.</p>${svg}</div>
      <div class="card"><h3>Resumen por semana</h3><div class="tblwrap"><table class="wsum"><thead><tr><th>Semana</th><th>Rutina</th>${D.incidentes.map((x) => `<th title="${x.t}">${x.t.split(" ").slice(0, 2).join(" ")}</th>`).join("")}<th>Calma</th></tr></thead><tbody>${rows}</tbody></table></div></div>
    </div>`;
    app.onclick = (ev) => { const c = ev.target.closest("[data-day]"); if (c) { sel = Number(c.dataset.day); location.hash = "#hoy"; } };
    app.onchange = null;
  };

  V.protocolos = (sub) => {
    const lv = { frecuente: ["Frecuente", ""], aviso: ["Aviso", "amber"], alerta: ["Alerta", "red"] };
    app.innerHTML = `
    <div class="sec-head"><div><span class="kicker">Reacciones</span><h2>Si pasa… haz esto</h2>
      <p>Estas no son sesiones de entrenamiento: son las reacciones en el momento. Todos en la casa reaccionan igual. Los pasos van en orden.</p></div>
      <div class="filters" id="flt"><button class="on" data-f="">Todos</button><button data-f="frecuente">Frecuentes</button><button data-f="aviso">Avisos</button><button data-f="alerta">Alertas</button></div></div>
    <div class="grid g2" id="plist">${D.protocolos.map((x) => `
      <article class="card proto ${x.nivel}" id="p-${x.id}" data-n="${x.nivel}">
        <div class="top"><span class="ico">${x.ico}</span><div><h3>${x.t}</h3><span class="pill ${lv[x.nivel][1]}">${lv[x.nivel][0]}</span></div></div>
        <ol class="haz">${x.haz.map((h) => `<li>${h}</li>`).join("")}</ol>
        <div class="no"><b>No hagas</b>${x.no.join(" · ")}</div>
        <p class="pq">Por qué: ${x.porque}</p></article>`).join("")}</div>
    <div class="card" style="margin-top:16px;border-left:6px solid var(--red)"><h3>🚨 Cuándo llamar a un profesional ya</h3><ul class="alerts">${D.alertas.map((a) => `<li>${a}</li>`).join("")}</ul></div>`;
    $("#flt").onclick = (ev) => {
      const b = ev.target.closest("button"); if (!b) return;
      [...$("#flt").children].forEach((c) => c.classList.toggle("on", c === b));
      document.querySelectorAll(".proto").forEach((p) => { p.style.display = !b.dataset.f || p.dataset.n === b.dataset.f ? "" : "none"; });
    };
    app.onclick = app.onchange = null;
    jump("p-" + sub);
  };

  V.plan = () => {
    app.innerHTML = `
    <div class="sec-head"><div><span class="kicker">Fase 1 · 28 días</span><h2>Plan de 4 semanas</h2>
      <p>Cada día tiene un foco. Todos los días van 2 sesiones de 5 minutos + la rutina diaria. No pases a la siguiente semana si no se cumplen las metas: repetir una semana es normal.</p></div></div>
    <div class="grid">${D.semanas.map((w) => `
      <section class="week w-${w.c}">
        <div class="week-h"><span class="num">0${w.n}</span><div><h3>${w.t}</h3><p>${w.resumen}</p></div></div>
        <div class="week-b">${w.dias.map((d, j) => { const n = (w.n - 1) * 7 + j + 1; return `
          <div class="dayrow"><div class="dl"><b>${n}</b>${fmt(dateOf(n))}</div><div><p>${d.foco}${d.eval ? '<span class="eval">Evaluación</span>' : ""}</p>
          <div class="tags">${d.e.map((id) => `<a href="#ejercicios/${id}">${D.ejercicios[id].n}</a>`).join("")}</div></div></div>`; }).join("")}
          <div class="meta"><b>Metas para pasar de semana</b><ul>${w.meta.map((m) => `<li>${m}</li>`).join("")}</ul></div>
        </div></section>`).join("")}</div>`;
    app.onclick = app.onchange = null;
  };

  V.ejercicios = (sub) => {
    const card = (id) => { const e = D.ejercicios[id]; return `
      <article class="card excard" id="e-${id}"><h3>${e.n} <span class="pill ${e.tag === "Truco" || e.tag === "Frisbee" ? "tan" : ""}">${e.tag}</span></h3>
      <p class="obj">${e.obj}</p><ol>${e.pasos.map((p) => `<li>${p}</li>`).join("")}</ol>
      <div class="okbox"><div class="y"><b>Listo cuando:</b> ${e.exito}</div><div class="n"><b>Ojo:</b> ${e.error}</div></div></article>`; };
    const ids = Object.keys(D.ejercicios);
    const base = ids.filter((i) => !["Truco", "Frisbee"].includes(D.ejercicios[i].tag));
    const tr = ids.filter((i) => ["Truco", "Frisbee"].includes(D.ejercicios[i].tag));
    app.innerHTML = `
    <div class="sec-head"><div><span class="kicker">Biblioteca</span><h2>Ejercicios paso a paso</h2>
      <p>Las sesiones duran 5 minutos y siempre terminan con un acierto. Premios pequeños, del tamaño de una lenteja: puede ser su propio concentrado.</p></div></div>
    <div class="grid g2">${base.map(card).join("")}</div>
    <div class="sec-head" style="margin-top:36px"><div><span class="kicker">Nivel pro</span><h2>Trucos y frisbee</h2></div></div>
    <div class="grid g2">${tr.map(card).join("")}</div>`;
    app.onclick = app.onchange = null;
    jump("e-" + sub);
  };

  function levelRow(id, store, labels, link) {
    const e = D.ejercicios[id], v = store[id] || 0;
    return `<div class="skill"><div class="nm">${e.n}<a href="#ejercicios/${id}">cómo →</a></div>
      <div class="lv">${labels.map((l, i) => `<button data-s="${id}" data-v="${i + 1}" class="${v > i ? "on" : ""}">${l}</button>`).join("")}</div></div>`;
  }
  function levelClick(store) {
    return (ev) => {
      const b = ev.target.closest("[data-s]"); if (!b) return;
      const v = Number(b.dataset.v); store[b.dataset.s] = store[b.dataset.s] === v ? v - 1 : v; save(); render(true);
    };
  }

  V.obediencia = () => {
    const O = D.obediencia;
    const tot = O.items.length * O.niveles.length, got = O.items.reduce((a, i) => a + (S.skills[i] || 0), 0);
    app.innerHTML = `
    <div class="sec-head"><div><span class="kicker">${O.sub}</span><h2>${O.t}</h2><p>${O.intro}</p></div>
      <div class="stat" style="background:var(--ink);border:0"><b>${Math.round((got / tot) * 100)}%</b><small>dominado</small></div></div>
    <div class="grid g2" style="align-items:start">
      <div class="card"><h3>Seguimiento de órdenes</h3>${O.items.map((i) => levelRow(i, S.skills, O.niveles)).join("")}</div>
      <div class="grid">
        <div class="card"><h3>Cómo se entrena en esta fase</h3><ul>
          <li>2–3 sesiones de 5 minutos al día. Cada sesión trabaja 2 órdenes.</li>
          <li>Se sube de nivel cuando la hace 8 de cada 10 veces en el nivel actual.</li>
          <li>Al cambiar de lugar, baja la dificultad: menos tiempo y menos distancia.</li>
          <li>Premios: en casa, su concentrado. En la calle, algo mejor (pollo o salchicha para perro).</li>
          <li>Poco a poco, el premio no llega siempre: 1 de cada 2, luego 1 de cada 3. Las felicitaciones sí siempre.</li></ul></div>
        <div class="card"><h3>Semana a semana</h3>
          <p class="sub">Semana 5</p><p style="margin:0">«Échate» y «Quieto» (duración). «Ven» en casa (ping-pong).</p>
          <p class="sub">Semana 6</p><p style="margin:0">Todo lo aprendido, ahora en el patio. «Quieto» con distancia. «Junto» en la cuadra.</p>
          <p class="sub">Semana 7</p><p style="margin:0">En la calle: «Ven» con correa larga, «Sienta» y «Mírame» en esquinas tranquilas.</p>
          <p class="sub">Semana 8</p><p style="margin:0">Distracciones: parque, gente, otros perros a distancia. Evaluación para pasar a la Fase 3.</p></div>
      </div></div>`;
    app.onclick = levelClick(S.skills); app.onchange = null;
  };

  V.pro = () => {
    const P = D.pro;
    app.innerHTML = `
    <div class="sec-head"><div><span class="kicker">${P.sub}</span><h2>${P.t}: frisbee y trucos</h2>
      <p>Al Heeler le encanta trabajar: los trucos le cansan la cabeza y fortalecen la relación contigo. Pocos trucos, pero bien hechos.</p></div></div>
    <div class="grid g2" style="align-items:start">
      <div class="card"><h3>🥏 Ruta del frisbee</h3><p class="daydate" style="margin:0 0 10px">Toca la etapa en la que van. Las etapas 4 y 5 dependen de la edad para cuidar sus articulaciones.</p>
        <div class="frisbee">${P.frisbee.map((f) => `<button class="fz ${S.frisbee >= f.n ? "on" : ""} ${f.n >= 4 ? "lock" : ""}" data-fz="${f.n}">
          <span class="n">${f.n}</span><span><h4>${f.t} <span class="pill ${f.n >= 4 ? "red" : f.n === 3 ? "amber" : "green"}">${f.edad}</span></h4><p>${f.d}</p></span></button>`).join("")}</div>
        <div class="meta"><b>Reglas del frisbee</b><ul>${P.reglasFrisbee.map((r) => `<li>${r}</li>`).join("")}</ul></div></div>
      <div class="card"><h3>✨ Trucos</h3><p class="daydate" style="margin:0 0 4px">Orden sugerido: «Toca» primero, porque es la base de los demás.</p>
        ${P.trucos.map((i) => levelRow(i, S.tricks, P.nivelesTruco)).join("")}
        <div class="meta"><b>Para que salga cool</b><ul><li>Un truco nuevo a la vez. Cuando llegue a «con palabra», empiezas el siguiente.</li><li>Sesiones de 3–5 min, siempre terminando con un truco que ya sabe.</li><li>Grábala en cada nivel: material para tus redes.</li></ul></div></div>
    </div>`;
    app.onclick = (ev) => {
      const f = ev.target.closest("[data-fz]");
      if (f) { const v = Number(f.dataset.fz); S.frisbee = S.frisbee === v ? v - 1 : v; save(); render(true); return; }
      levelClick(S.tricks)(ev);
    };
    app.onchange = null;
  };

  V.reglas = () => {
    app.innerHTML = `
    <div class="sec-head"><div><span class="kicker">Para todos en la casa</span><h2>Reglas de Midi</h2>
      <p>Para la nevera. Si todos reaccionan igual, ella aprende el doble de rápido.</p></div>
      <button class="btn noprint" onclick="window.print()">🖨️ Imprimir</button></div>
    <div class="rules">${D.reglas.map(([a, b]) => `<div class="rule"><div><b>${a}</b><small>${b}</small></div></div>`).join("")}</div>
    <div class="sec-head" style="margin-top:32px"><div><h2 style="font-size:28px">Glosario · mismas palabras para todos</h2></div></div>
    <div class="glos">${D.glosario.map(([a, b]) => `<div><b>${a}</b><small>${b}</small></div>`).join("")}</div>
    <div class="card" style="margin-top:20px;border-left:6px solid var(--red)"><h3>🚨 Llamar a un profesional si…</h3><ul class="alerts">${D.alertas.map((a) => `<li>${a}</li>`).join("")}</ul></div>`;
    app.onclick = app.onchange = null;
  };

  function jump(id) {
    const el = id && document.getElementById(id);
    if (el) { setTimeout(() => { el.scrollIntoView({ behavior: "smooth", block: "start" }); el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 1700); }, 30); }
    else window.scrollTo({ top: Math.min(window.scrollY, $(".tabs").offsetTop), behavior: "instant" });
  }

  /* ---------- router ---------- */
  function render(keep) {
    const [route, sub] = (location.hash.slice(1) || "hoy").split("/");
    const v = V[route] ? route : "hoy";
    const y = window.scrollY;
    V[v](sub);
    document.querySelectorAll(".tabs a").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + v));
    const on = $(".tabs a.on"), tb = $(".tabs");
    if (on && !keep) tb.scrollTo({ left: on.offsetLeft - tb.clientWidth / 2 + on.offsetWidth / 2 });
    if (keep) window.scrollTo(0, y);
    hero();
  }
  window.addEventListener("hashchange", () => render());

  /* ---------- respaldo ---------- */
  $("#btnExport").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: "application/json" }));
    a.download = `midi-respaldo-${key(new Date())}.json`; a.click();
  };
  $("#fileImport").onchange = (ev) => {
    const f = ev.target.files[0]; if (!f) return;
    f.text().then((t) => {
      try { const d = JSON.parse(t); if (!d.days) throw 0; if (!confirm("¿Reemplazar el progreso de este navegador con el respaldo?")) return;
        S = Object.assign({ skills: {}, tricks: {}, frisbee: 0 }, d); save(); render(); toast("Respaldo restaurado"); }
      catch (e) { toast("El archivo no es un respaldo válido"); }
    });
  };
  $("#btnStart").onclick = () => {
    const v = prompt("Fecha de inicio del plan (AAAA-MM-DD):", S.start);
    if (v && /^\d{4}-\d{2}-\d{2}$/.test(v)) { S.start = v; sel = null; save(); render(); toast("Fecha de inicio actualizada"); }
  };

  render();
})();
