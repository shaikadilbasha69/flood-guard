/* ============================================================
   APP.JS — Varada Drishti frontend logic (vanilla JS, no framework)
   Sections:
     1. Icons & small helpers
     2. Global state
     3. Router
     4. Shell (sidebar / topbar / mobile nav / notifications / profile)
     5. Modal + Toast system
     6. Chart registry
     7. Page renderers (Dashboard, Map, Villages, Village Detail,
        Alerts, Alert Detail, Weather, River, Forecast, Analytics, Settings)
     8. Boot
   ============================================================ */

/* ---------------- 1. ICONS ---------------- */
const ICONS = {
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
  close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
  chevronRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
  chevronLeft:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
  mapPin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',
  minus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg>',
  eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  arrowRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
  alertTriangle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>',
  map:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 20l-5.5-2V4L9 6M9 20l6-2M9 20V6M15 18l5.5 2V4L15 6M15 18V6M9 6l6-2"/></svg>',
  villages:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6"/></svg>',
  bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  settings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06A1.65 1.65 0 004.6 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06A1.65 1.65 0 009 4.6a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06A1.65 1.65 0 0019.4 9c.13.36.47.6.85.6H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>',
  logout:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
  layers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 17l9 5 9-5"/></svg>',
  inbox:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z"/></svg>',
};
function riskBadgeClass(level){ return "badge badge-" + (level||"").toLowerCase(); }

/* ---------------- 2. STATE ---------------- */
const State = {
  route: { name:"dashboard", param:null, sub:null },
  notifOpen:false,
  profileOpen:false,
  moreOpen:false,
  villageFilter: { search:"", risk:"all", mandal:"all", sort:"risk-desc", forceIds:null, forceLabel:"" },
  alertFilter: { status:"all", search:"", date:"all", risk:"all", forceVillageId:null },
  mapState: { zoom:1, search:"", risk:"all", focusIds:null },
  riverSelected: DB.riverLocations[0].id,
  forecastPeriod: "6h",
  analyticsRange: "7d",
  settings: JSON.parse(JSON.stringify(DB.settings)),
};

let notifications = [
  { id:1, text:"Kunavaram river level crossed danger mark (+2.4m).", time:"3 min ago", level:"CRITICAL", read:false },
  { id:2, text:"New CRITICAL alert issued for Etapaka.", time:"12 min ago", level:"CRITICAL", read:false },
  { id:3, text:"Rainfall forecast upgraded to IMD orange alert.", time:"45 min ago", level:"HIGH", read:false },
  { id:4, text:"AI risk model resynced with latest sensor data.", time:"4 min ago", level:"INFO", read:true },
];

/* ---------------- 3. ROUTER ---------------- */
function parseHash(){
  let h = location.hash.replace(/^#\/?/, "");
  if(!h) h = "dashboard";
  const parts = h.split("/").map(decodeURIComponent);
  return { name: parts[0] || "dashboard", param: parts[1] || null, sub: parts[2] || null };
}
function go(path){
  const target = "#/" + path;
  if(location.hash === target){ render(); } else { location.hash = target; }
  closeAllPanels();
}
window.addEventListener("hashchange", render);

const PAGE_META = {
  dashboard:{ title:"Dashboard" },
  map:{ title:"Live Map" },
  villages:{ title:"Villages" },
  village:{ title:"Village Profile" },
  alerts:{ title:"Alerts" },
  alert:{ title:"Alert Details" },
  weather:{ title:"Weather" },
  river:{ title:"River Levels" },
  forecast:{ title:"Forecast" },
  analytics:{ title:"Analytics" },
  settings:{ title:"Settings" },
};

function render(){
  destroyChartsExcept();
  State.route = parseHash();
  const content = document.getElementById("pageContent");

  // brief simulated loading state for polish
  content.innerHTML = `<div class="state-box" style="padding:100px 20px;"><div class="spinner"></div><div class="state-desc">Loading…</div></div>`;
  updateShellActiveNav();
  updateTopbarTitle();
  window.scrollTo(0,0);

  setTimeout(() => {
    // route may have changed again during the timeout — guard against stale render
    if(parseHash().name !== State.route.name || parseHash().param !== State.route.param) return;
    try{
      content.innerHTML = getPageHTML();
      afterPageRender();
    }catch(err){
      console.error(err);
      content.innerHTML = `<div class="state-box"><div class="state-title">Something went wrong</div><div class="state-desc">This page hit an unexpected error. Try going back to the Dashboard.</div><button class="btn btn-primary" onclick="go('dashboard')">Back to Dashboard</button></div>`;
    }
  }, 180);
}

function getPageHTML(){
  const r = State.route;
  switch(r.name){
    case "dashboard": return pageDashboard();
    case "map": return pageMap();
    case "villages": return pageVillages();
    case "village": return pageVillageDetail(r.param);
    case "alerts": return pageAlerts();
    case "alert": return pageAlertDetail(r.param);
    case "weather": return pageWeather();
    case "river": return pageRiver();
    case "forecast": return pageForecast();
    case "analytics": return pageAnalytics();
    case "settings": return pageSettings();
    default: return pageNotFound();
  }
}

function afterPageRender(){
  const r = State.route;
  if(r.name === "dashboard") afterDashboard();
  else if(r.name === "map") afterMap();
  else if(r.name === "villages") afterVillages();
  else if(r.name === "village") afterVillageDetail(r.param);
  else if(r.name === "alerts") afterAlerts();
  else if(r.name === "alert") afterAlertDetail(r.param);
  else if(r.name === "weather") afterWeather();
  else if(r.name === "river") afterRiver();
  else if(r.name === "forecast") afterForecast();
  else if(r.name === "analytics") afterAnalytics();
  else if(r.name === "settings") afterSettings();
}

function pageNotFound(){
  return `<div class="state-box"><div class="state-title">Page not found</div><div class="state-desc">That section doesn't exist yet.</div><button class="btn btn-primary" onclick="go('dashboard')">Back to Dashboard</button></div>`;
}

/* ---------------- 4. SHELL ---------------- */
function updateShellActiveNav(){
  const routeToNavKey = {
    dashboard:"dashboard", map:"map", villages:"villages", village:"villages",
    alerts:"alerts", alert:"alerts", weather:"weather", river:"river",
    forecast:"forecast", analytics:"analytics", settings:"settings",
  };
  const activeKey = routeToNavKey[State.route.name] || "dashboard";
  document.querySelectorAll(".nav-item[data-route]").forEach(el=>{
    el.classList.toggle("active", el.getAttribute("data-route") === activeKey);
  });
  document.querySelectorAll(".mnav-item[data-route]").forEach(el=>{
    el.classList.toggle("active", el.getAttribute("data-route") === activeKey);
  });
}
function updateTopbarTitle(){
  const meta = PAGE_META[State.route.name] || { title:"Dashboard" };
  let title = meta.title;
  if(State.route.name === "village"){
    const v = DataHelpers.getVillage(State.route.param);
    title = v ? v.name : "Village Profile";
  }
  if(State.route.name === "alert"){
    title = "Alert " + (State.route.param || "");
  }
  document.getElementById("pageTitle").textContent = title;
  document.getElementById("pageLoc").querySelector("span").textContent = DB.meta.region;
}

function closeAllPanels(){
  State.notifOpen = false; State.profileOpen = false; State.moreOpen = false;
  const np = document.getElementById("notifPanel"); if(np) np.classList.remove("open");
  const pp = document.getElementById("profilePanel"); if(pp) pp.classList.remove("open");
  const mp = document.getElementById("morePanel"); if(mp) mp.classList.remove("open");
}
function toggleNotifPanel(e){
  e.stopPropagation();
  State.notifOpen = !State.notifOpen; State.profileOpen = false;
  document.getElementById("notifPanel").classList.toggle("open", State.notifOpen);
  document.getElementById("profilePanel").classList.remove("open");
  if(State.notifOpen){ notifications.forEach(n=>n.read = true); renderNotifBadge(); renderNotifList(); }
}
function toggleProfilePanel(e){
  e.stopPropagation();
  State.profileOpen = !State.profileOpen; State.notifOpen = false;
  document.getElementById("profilePanel").classList.toggle("open", State.profileOpen);
  document.getElementById("notifPanel").classList.remove("open");
}
function toggleMorePanel(e){
  e.stopPropagation();
  State.moreOpen = !State.moreOpen;
  document.getElementById("morePanel").classList.toggle("open", State.moreOpen);
}
document.addEventListener("click", (e)=>{
  if(!e.target.closest(".topbar-right")) { State.notifOpen=false; State.profileOpen=false;
    const np=document.getElementById("notifPanel"); if(np) np.classList.remove("open");
    const pp=document.getElementById("profilePanel"); if(pp) pp.classList.remove("open");
  }
  if(!e.target.closest(".mnav-more-wrap")){ State.moreOpen=false; const mp=document.getElementById("morePanel"); if(mp) mp.classList.remove("open"); }
});
function renderNotifBadge(){
  const unread = notifications.filter(n=>!n.read).length;
  const ping = document.getElementById("notifPing");
  if(ping) ping.style.display = unread > 0 ? "block" : "none";
}
function renderNotifList(){
  const list = document.getElementById("notifList");
  if(!list) return;
  if(notifications.length === 0){
    list.innerHTML = `<div class="state-box" style="padding:30px 16px;">${ICONS.inbox}<div class="state-desc">No notifications</div></div>`;
    return;
  }
  list.innerHTML = notifications.map(n => `
    <div class="notif-item">
      <span class="notif-dot" style="background:${DataHelpers.riskColorVar(n.level==='INFO'?'':n.level)}${n.level==='INFO'?';background:var(--cyan)':''}"></span>
      <div>
        <div class="notif-text">${n.text}</div>
        <div class="notif-time">${n.time}</div>
      </div>
    </div>`).join("");
}

/* ---------------- 5. MODAL + TOAST ---------------- */
function openModal(titleHTML, bodyHTML, footerHTML){
  const overlay = document.getElementById("modalOverlay");
  document.getElementById("modalTitle").innerHTML = titleHTML;
  document.getElementById("modalBody").innerHTML = bodyHTML;
  document.getElementById("modalFooter").innerHTML = footerHTML || "";
  overlay.classList.add("open");
}
function closeModal(){ document.getElementById("modalOverlay").classList.remove("open"); }
document.addEventListener("keydown", (e)=>{ if(e.key === "Escape") closeModal(); });

let toastTimer = 0;
function showToast(message){
  const stack = document.getElementById("toastStack");
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = `${ICONS.check}<span>${message}</span>`;
  stack.appendChild(el);
  setTimeout(()=>{ el.style.opacity="0"; el.style.transform="translateY(6px)"; el.style.transition="all .2s"; setTimeout(()=>el.remove(), 200); }, 2600);
}

/* ---------------- 6. CHART REGISTRY ---------------- */
let CHARTS = {};
function makeChart(canvasId, config){
  const ctx = document.getElementById(canvasId);
  if(!ctx) return null;
  if(typeof Chart === "undefined"){
    if(ctx.parentNode) ctx.parentNode.innerHTML = '<div class="state-desc" style="padding:40px 10px;text-align:center">Chart library could not load. Check your internet connection and refresh.</div>';
    return null;
  }
  if(CHARTS[canvasId]){ CHARTS[canvasId].destroy(); delete CHARTS[canvasId]; }
  if(!ctx.parentNode.classList.contains("chart-box")){
    const box = document.createElement("div");
    box.className = "chart-box";
    box.style.height = (canvasId==="chartRiskDist" ? 260 : 220) + "px";
    ctx.parentNode.insertBefore(box, ctx);
    box.appendChild(ctx);
  }
  CHARTS[canvasId] = new Chart(ctx, config);
  return CHARTS[canvasId];
}
function destroyChartsExcept(){ Object.keys(CHARTS).forEach(k=>{ try{CHARTS[k].destroy();}catch(e){} }); CHARTS = {}; }

const CHART_FONT = { family:"Inter", size:10.5 };
const CHART_MONO = { family:"JetBrains Mono", size:10 };
function baseLineOptions(extra){
  return Object.assign({
    responsive:true, maintainAspectRatio:false,
    interaction:{mode:"index", intersect:false},
    plugins:{ legend:{display:false}, tooltip:{backgroundColor:"#0A1628", padding:10, cornerRadius:8, titleFont:{family:"Inter"}, bodyFont:{family:"Inter"}} },
    scales:{
      x:{ grid:{display:false}, ticks:{font:CHART_FONT, color:"#64748B"} },
      y:{ grid:{color:"#EEF1F5"}, ticks:{font:CHART_MONO, color:"#64748B"} },
    }
  }, extra||{});
}

/* ============================================================
   7. PAGE RENDERERS
   ============================================================ */

/* ---------- DASHBOARD ---------- */
function pageDashboard(){
  const critAlert = DB.alerts.find(a=>a.riskLevel==="CRITICAL" && a.status!=="RESOLVED") || DB.alerts[0];
  const affected = DataHelpers.villagesByIds(critAlert.villageIds).map(v=>v.name).join(" & ");
  const topVillages = [...DB.villages].sort((a,b)=>b.riskPct-a.riskPct).slice(0,6);
  const overallRisk = Math.round(DB.villages.reduce((s,v)=>s+v.riskPct,0)/DB.villages.length);
  const atRisk = DB.villages.filter(v=>v.riskPct>=40).length;
  const critCount = DB.villages.filter(v=>v.riskLevel==="CRITICAL").length;
  const highCount = DB.villages.filter(v=>v.riskLevel==="HIGH").length;

  return `
  <div class="alert-banner">
    <div class="aicon">${ICONS.alertTriangle}</div>
    <div class="alert-body">
      <div class="alert-title">${affected} <span class="tag-critical">${critAlert.riskLevel}</span></div>
      <div class="alert-desc">River level ${(critAlert.riverLevel)} — ${critAlert.rateOfRise} rise — evacuation advisory active for ${critAlert.villageIds.length} villages.</div>
    </div>
    <button class="alert-cta" onclick="go('alert/${critAlert.id}')">View Advisory ${ICONS.arrowRight}</button>
  </div>

  <section class="stats-row">
    <div class="card stat-card">
      <div class="stat-top"><span class="stat-label">Overall Flood Risk</span>
        <div class="stat-icon" style="background:var(--high-soft); color:var(--high);">${ICONS.arrowRight}</div></div>
      <div class="stat-value">${overallRisk}<span class="unit">% HIGH</span></div>
      <div class="stat-delta up">+12% since yesterday</div>
    </div>
    <div class="card stat-card" style="cursor:pointer" onclick="go('villages')">
      <div class="stat-top"><span class="stat-label">Villages At Risk</span>
        <div class="stat-icon" style="background:var(--critical-soft); color:var(--critical);">${ICONS.villages}</div></div>
      <div class="stat-value">${atRisk}<span class="unit">of ${DB.villages.length}</span></div>
      <div class="stat-delta up">${critCount} critical, ${highCount} high</div>
    </div>
    <div class="card stat-card" style="cursor:pointer" onclick="go('weather')">
      <div class="stat-top"><span class="stat-label">Rainfall (24h)</span>
        <div class="stat-icon" style="background:var(--cyan-soft); color:var(--cyan);">${ICONS.info}</div></div>
      <div class="stat-value">128<span class="unit">mm</span></div>
      <div class="stat-delta up">Heavy — IMD orange alert</div>
    </div>
    <div class="card stat-card" style="cursor:pointer" onclick="go('river')">
      <div class="stat-top"><span class="stat-label">River Level — Godavari</span>
        <div class="stat-icon" style="background:var(--moderate-soft); color:var(--moderate);">${ICONS.layers}</div></div>
      <div class="stat-value">54.8<span class="unit">m</span></div>
      <div class="stat-delta up">+0.6m — danger mark 53.0m</div>
    </div>
  </section>

  <section class="grid-2col">
    <div class="card map-card">
      <div class="panel-head">
        <div><div class="panel-title">Live Flood Risk Map</div><div class="panel-sub">Bhadrachalam Division · ${DB.villages.length} monitored villages</div></div>
        <button class="panel-action" onclick="go('map')">Open full map ${ICONS.chevronRight}</button>
      </div>
      <div class="map-wrap">${miniMapSVG()}
        <div class="map-legend">
          <div class="legend-item"><span class="legend-dot" style="background:var(--critical)"></span>Critical</div>
          <div class="legend-item"><span class="legend-dot" style="background:var(--high)"></span>High</div>
          <div class="legend-item"><span class="legend-dot" style="background:var(--moderate)"></span>Moderate</div>
          <div class="legend-item"><span class="legend-dot" style="background:var(--low)"></span>Low</div>
        </div>
      </div>
    </div>
    <div class="card" style="padding:0;">
      <div class="panel-head"><div><div class="panel-title">High-Risk Villages</div><div class="panel-sub">Sorted by risk score</div></div></div>
      <div class="village-list">
        ${topVillages.map(v=>`
        <div class="village-row" onclick="go('village/${v.id}')">
          <span class="risk-chip" style="background:${DataHelpers.riskColorVar(v.riskLevel)}"></span>
          <div class="village-info"><div class="village-name">${v.name}</div><div class="village-meta">Pop. ${v.population.toLocaleString()} · ${v.aboveDanger}</div></div>
          <div><div class="village-pct" style="color:${DataHelpers.riskColorVar(v.riskLevel)}">${v.riskPct}%</div><div class="village-status" style="color:${DataHelpers.riskColorVar(v.riskLevel)}">${v.riskLevel}</div></div>
        </div>`).join("")}
      </div>
    </div>
  </section>

  <section class="grid-2col" style="grid-template-columns:0.85fr 2fr;">
    <div class="card gauge-card">
      <div class="panel-title" style="align-self:flex-start;">Regional Risk Index</div>
      <div class="gauge-wrap">
        <svg viewBox="0 0 172 172">
          <circle cx="86" cy="86" r="72" fill="none" stroke="#EEF1F5" stroke-width="14"/>
          <circle cx="86" cy="86" r="72" fill="none" stroke="#EA580C" stroke-width="14" stroke-linecap="round"
            stroke-dasharray="452.4" stroke-dashoffset="${452.4 - (452.4*overallRisk/100)}"/>
        </svg>
        <div class="gauge-center"><div class="gauge-value">${overallRisk}%</div><div class="gauge-label">Flood Risk</div></div>
      </div>
      <div class="gauge-status">HIGH RISK</div>
    </div>
    <div class="card chart-card">
      <div class="panel-title">Rainfall &amp; River Level Trend</div>
      <div class="panel-sub" style="margin-bottom:6px;">Last 7 days</div>
      <canvas id="trendChart" height="140"></canvas>
      <div class="chart-stats">
        <div class="chart-stat"><span class="v">128 mm</span><span class="l">Peak daily rainfall</span></div>
        <div class="chart-stat"><span class="v">54.8 m</span><span class="l">Current river level</span></div>
        <div class="chart-stat"><span class="v">53.0 m</span><span class="l">Danger mark</span></div>
      </div>
    </div>
  </section>

  <section>
    <div class="section-title" style="margin-bottom:10px;">5-Day Forecast <button class="panel-action" onclick="go('forecast')">Full forecast ${ICONS.chevronRight}</button></div>
    <div class="forecast-strip">
      ${DB.weather.forecast5day.map(d=>`
      <div class="forecast-day" onclick="go('forecast')">
        <div class="fd-label">${d.label}</div>
        <div class="fd-icon" style="color:${DataHelpers.riskColorVar(d.risk)}">${ICONS.info}</div>
        <div class="fd-rain">${d.rain} mm</div>
        <div class="fd-risk" style="background:${DataHelpers.riskSoftVar(d.risk)}; color:${DataHelpers.riskColorVar(d.risk)};">${d.risk}</div>
      </div>`).join("")}
    </div>
  </section>`;
}
function miniMapSVG(){
  return `<svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice">
    <rect width="600" height="360" fill="#DCE7EC"/>
    <path d="M0 40 L60 30 L120 55 L200 35 L280 60 L360 30 L440 50 L520 25 L600 45 L600 0 L0 0 Z" fill="#CFE0E6"/>
    <path d="M-20 90 C 80 60, 150 140, 260 110 S 420 60, 520 130 S 650 180, 700 150" stroke="#8FC4D6" stroke-width="22" fill="none" opacity="0.9"/>
    <g>
    ${DB.villages.map(v=>`
      <g class="village-marker" onclick="go('village/${v.id}')">
        ${v.riskLevel==="CRITICAL" ? `<circle cx="${v.coords.x}" cy="${v.coords.y}" r="16" fill="${DataHelpers.riskColorVar(v.riskLevel)}" opacity="0.18"/>` : ""}
        <circle cx="${v.coords.x}" cy="${v.coords.y}" r="${v.riskLevel==="CRITICAL"?7:6}" fill="${DataHelpers.riskColorVar(v.riskLevel)}" stroke="#fff" stroke-width="2"/>
        <text x="${v.coords.x+13}" y="${v.coords.y+4}" font-family="Inter" font-size="11" font-weight="600" fill="#0F1B2D">${v.name}</text>
      </g>`).join("")}
    </g>
  </svg>`;
}
function afterDashboard(){
  makeChart("trendChart", {
    data:{ labels:["Mon","Tue","Wed","Thu","Fri","Sat","Today"],
      datasets:[
        { type:"bar", label:"Rainfall (mm)", data: DB.weather.daily24h, backgroundColor:"#BEE6EF", borderRadius:4, yAxisID:"y", order:2, barThickness:20 },
        { type:"line", label:"River Level (m)", data: DB.riverLocations[0].history, borderColor:"#EA580C", backgroundColor:"#EA580C", borderWidth:2.5, tension:.35, pointRadius:3, pointBackgroundColor:"#EA580C", yAxisID:"y1", order:1 },
      ] },
    options:{ responsive:true, maintainAspectRatio:false, interaction:{mode:"index", intersect:false},
      plugins:{ legend:{display:true, position:"top", align:"end", labels:{boxWidth:10, font:{size:10.5, family:"Inter"}, usePointStyle:true}},
        tooltip:{backgroundColor:"#0A1628", padding:10, cornerRadius:8, titleFont:{family:"Inter"}, bodyFont:{family:"Inter"}} },
      scales:{ x:{grid:{display:false}, ticks:{font:{size:10.5, family:"Inter"}, color:"#64748B"}},
        y:{position:"left", grid:{color:"#EEF1F5"}, ticks:{font:{size:10, family:"JetBrains Mono"}, color:"#64748B"}},
        y1:{position:"right", grid:{display:false}, ticks:{font:{size:10, family:"JetBrains Mono"}, color:"#64748B"}, min:50, max:56} }
    }
  });
}

/* ---------- LIVE MAP ---------- */
function pageMap(){
  return `
  <div class="toolbar">
    <div class="search-box" style="max-width:280px;">${ICONS.search}<input id="mapSearchInput" type="text" placeholder="Search village…" value="${State.mapState.search}"></div>
    <button class="filter-chip ${State.mapState.risk==='all'?'active':''}" data-risk="all">All</button>
    <button class="filter-chip risk-critical ${State.mapState.risk==='CRITICAL'?'active':''}" data-risk="CRITICAL">Critical</button>
    <button class="filter-chip risk-high ${State.mapState.risk==='HIGH'?'active':''}" data-risk="HIGH">High</button>
    <button class="filter-chip risk-moderate ${State.mapState.risk==='MODERATE'?'active':''}" data-risk="MODERATE">Moderate</button>
    <button class="filter-chip risk-low ${State.mapState.risk==='LOW'?'active':''}" data-risk="LOW">Low</button>
  </div>
  <div class="card" style="padding:0;">
    <div class="map-page-wrap" id="mapPageWrap">
      <div id="mapSvgHolder" style="width:100%; height:100%; transform:scale(${State.mapState.zoom}); transition:transform .2s; transform-origin:center;">${miniMapSVG()}</div>
      <div class="map-controls">
        <button class="map-zoom-btn" id="zoomIn">${ICONS.plus}</button>
        <button class="map-zoom-btn" id="zoomOut">${ICONS.minus}</button>
      </div>
      <div class="map-legend">
        <div class="legend-item"><span class="legend-dot" style="background:var(--critical)"></span>Critical</div>
        <div class="legend-item"><span class="legend-dot" style="background:var(--high)"></span>High</div>
        <div class="legend-item"><span class="legend-dot" style="background:var(--moderate)"></span>Moderate</div>
        <div class="legend-item"><span class="legend-dot" style="background:var(--low)"></span>Low</div>
      </div>
    </div>
  </div>
  <div class="panel-sub">Tap a marker to see live readings for that village. ${DB.villages.length} villages monitored across Bhadrachalam Division.</div>`;
}
function afterMap(){
  wireMapMarkers();
  document.getElementById("mapSearchInput").addEventListener("input", (e)=>{
    State.mapState.search = e.target.value.toLowerCase();
    filterMapMarkers();
  });
  document.querySelectorAll(".filter-chip[data-risk]").forEach(btn=>{
    btn.addEventListener("click", ()=>{ State.mapState.risk = btn.getAttribute("data-risk"); render(); });
  });
  document.getElementById("zoomIn").addEventListener("click", ()=>{ State.mapState.zoom = Math.min(2, State.mapState.zoom+0.2); document.getElementById("mapSvgHolder").style.transform = `scale(${State.mapState.zoom})`; });
  document.getElementById("zoomOut").addEventListener("click", ()=>{ State.mapState.zoom = Math.max(0.6, State.mapState.zoom-0.2); document.getElementById("mapSvgHolder").style.transform = `scale(${State.mapState.zoom})`; });
  filterMapMarkers();
}
function wireMapMarkers(){
  document.querySelectorAll("#mapSvgHolder .village-marker").forEach(g=>{
    g.removeAttribute("onclick");
    g.addEventListener("click", ()=>{
      const name = g.querySelector("text").textContent;
      const v = DB.villages.find(vv=>vv.name===name);
      if(v) openVillageMapPopup(v);
    });
  });
}
function filterMapMarkers(){
  document.querySelectorAll("#mapSvgHolder .village-marker").forEach(g=>{
    const name = g.querySelector("text").textContent;
    const v = DB.villages.find(vv=>vv.name===name);
    if(!v) return;
    const matchesRisk = State.mapState.risk === "all" || v.riskLevel === State.mapState.risk;
    const matchesSearch = !State.mapState.search || v.name.toLowerCase().includes(State.mapState.search);
    g.style.opacity = (matchesRisk && matchesSearch) ? "1" : "0.15";
  });
}
function openVillageMapPopup(v){
  openModal(
    `${v.name} <span class="${riskBadgeClass(v.riskLevel)}" style="margin-left:8px;">${v.riskLevel}</span>`,
    `<div class="info-grid">
      <div class="info-item"><span class="info-label">Risk</span><span class="info-value" style="color:${DataHelpers.riskColorVar(v.riskLevel)}">${v.riskPct}%</span></div>
      <div class="info-item"><span class="info-label">Rainfall (24h)</span><span class="info-value mono">${v.rainfall} mm</span></div>
      <div class="info-item"><span class="info-label">River Level</span><span class="info-value mono">${v.riverLevel} m</span></div>
      <div class="info-item"><span class="info-label">Population</span><span class="info-value">${v.population.toLocaleString()}</span></div>
    </div>`,
    `<button class="btn btn-primary btn-block" onclick="closeModal(); go('village/${v.id}')">View Village Details ${ICONS.arrowRight}</button>`
  );
}

/* ---------- VILLAGES LIST ---------- */
function pageVillages(){
  const mandals = [...new Set(DB.villages.map(v=>v.mandal))].sort();
  const f = State.villageFilter;
  return `
  ${f.forceIds ? `<div class="card" style="display:flex; align-items:center; justify-content:space-between; gap:12px; background:var(--cyan-soft); border-color:var(--cyan);">
    <div style="font-size:12.5px; font-weight:600; color:var(--text);">${ICONS.info} Showing villages affected by <strong>${f.forceLabel}</strong></div>
    <button class="btn btn-sm" onclick="clearVillageForceFilter()">Clear filter</button>
  </div>` : ""}
  <div class="toolbar">
    <div class="search-box">${ICONS.search}<input id="villageSearchInput" type="text" placeholder="Search village…" value="${f.search}"></div>
    <button class="filter-chip ${f.risk==='all'?'active':''}" data-risk="all">All</button>
    <button class="filter-chip risk-critical ${f.risk==='CRITICAL'?'active':''}" data-risk="CRITICAL">Critical</button>
    <button class="filter-chip risk-high ${f.risk==='HIGH'?'active':''}" data-risk="HIGH">High</button>
    <button class="filter-chip risk-moderate ${f.risk==='MODERATE'?'active':''}" data-risk="MODERATE">Moderate</button>
    <button class="filter-chip risk-low ${f.risk==='LOW'?'active':''}" data-risk="LOW">Low</button>
    <div class="toolbar-spacer"></div>
    <select class="select-control" id="mandalFilter">
      <option value="all">All Mandals</option>
      ${mandals.map(m=>`<option value="${m}" ${f.mandal===m?"selected":""}>${m}</option>`).join("")}
    </select>
    <select class="select-control" id="sortControl">
      <option value="risk-desc" ${f.sort==="risk-desc"?"selected":""}>Risk: High to Low</option>
      <option value="risk-asc" ${f.sort==="risk-asc"?"selected":""}>Risk: Low to High</option>
      <option value="name-asc" ${f.sort==="name-asc"?"selected":""}>Name: A–Z</option>
      <option value="pop-desc" ${f.sort==="pop-desc"?"selected":""}>Population: High to Low</option>
    </select>
  </div>
  <div class="card" style="padding:0;">
    <div class="table-wrap" id="villagesTableWrap"></div>
  </div>`;
}
function computeVillageList(){
  const f = State.villageFilter;
  let list = DB.villages.slice();
  if(f.forceIds) list = list.filter(v=>f.forceIds.includes(v.id));
  if(f.search) list = list.filter(v=>v.name.toLowerCase().includes(f.search.toLowerCase()));
  if(f.risk !== "all") list = list.filter(v=>v.riskLevel === f.risk);
  if(f.mandal !== "all") list = list.filter(v=>v.mandal === f.mandal);
  switch(f.sort){
    case "risk-desc": list.sort((a,b)=>b.riskPct-a.riskPct); break;
    case "risk-asc": list.sort((a,b)=>a.riskPct-b.riskPct); break;
    case "name-asc": list.sort((a,b)=>a.name.localeCompare(b.name)); break;
    case "pop-desc": list.sort((a,b)=>b.population-a.population); break;
  }
  return list;
}
function renderVillagesTable(){
  const wrap = document.getElementById("villagesTableWrap");
  if(!wrap) return;
  const list = computeVillageList();
  if(list.length === 0){
    wrap.innerHTML = `<div class="state-box">${ICONS.search}<div class="state-title">No villages match</div><div class="state-desc">Try clearing filters or searching a different name.</div></div>`;
    return;
  }
  wrap.innerHTML = `<table class="data-table">
    <thead><tr><th>Village</th><th>Mandal</th><th>Population</th><th>Rainfall</th><th>River Level</th><th>Elevation</th><th>Risk %</th><th>Risk Level</th><th>Last Updated</th><th>Action</th></tr></thead>
    <tbody>
      ${list.map(v=>`
      <tr onclick="go('village/${v.id}')">
        <td data-label="Village" class="cell-strong">${v.name}</td>
        <td data-label="Mandal" class="cell-muted">${v.mandal}</td>
        <td data-label="Population" class="cell-mono">${v.population.toLocaleString()}</td>
        <td data-label="Rainfall" class="cell-mono">${v.rainfall} mm</td>
        <td data-label="River Level" class="cell-mono">${v.riverLevel} m</td>
        <td data-label="Elevation" class="cell-mono">${v.elevation} m</td>
        <td data-label="Risk %" class="cell-mono" style="color:${DataHelpers.riskColorVar(v.riskLevel)}; font-weight:700;">${v.riskPct}%</td>
        <td data-label="Risk Level"><span class="${riskBadgeClass(v.riskLevel)}">${v.riskLevel}</span></td>
        <td data-label="Last Updated" class="cell-muted">${v.lastUpdated}</td>
        <td data-label="Action"><button class="btn btn-sm" onclick="event.stopPropagation(); go('village/${v.id}')">View ${ICONS.chevronRight}</button></td>
      </tr>`).join("")}
    </tbody>
  </table>`;
}
function clearVillageForceFilter(){ State.villageFilter.forceIds = null; State.villageFilter.forceLabel=""; render(); }
function afterVillages(){
  renderVillagesTable();
  document.getElementById("villageSearchInput").addEventListener("input", (e)=>{ State.villageFilter.search = e.target.value; renderVillagesTable(); });
  document.getElementById("mandalFilter").addEventListener("change", (e)=>{ State.villageFilter.mandal = e.target.value; renderVillagesTable(); });
  document.getElementById("sortControl").addEventListener("change", (e)=>{ State.villageFilter.sort = e.target.value; renderVillagesTable(); });
  document.querySelectorAll(".filter-chip[data-risk]").forEach(btn=>{
    btn.addEventListener("click", ()=>{ State.villageFilter.risk = btn.getAttribute("data-risk"); render(); });
  });
}

/* ---------- VILLAGE DETAIL ---------- */
function pageVillageDetail(id){
  const v = DataHelpers.getVillage(id);
  if(!v) return `<div class="state-box">${ICONS.villages}<div class="state-title">Village not found</div><button class="btn btn-primary" onclick="go('villages')">Back to Villages</button></div>`;
  const factorLabels = { rainfall:"Rainfall", riverLevel:"River Level", elevation:"Elevation (inverse)", drainage:"Drainage Capacity (inverse)", historical:"Historical Flood Risk" };
  return `
  <button class="back-link" onclick="go('villages')">${ICONS.chevronLeft} Back to Villages</button>
  <div class="card" style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:14px; align-items:flex-start;">
    <div>
      <div class="section-title">${v.name} <span class="${riskBadgeClass(v.riskLevel)}">${v.riskLevel}</span></div>
      <div class="panel-sub" style="margin-top:4px;">${v.mandal} Mandal · Bhadrachalam Division · Coordinates approx. ${v.coords.x/10}, ${v.coords.y/10} (map units)</div>
    </div>
    <div class="btn-group">
      <button class="btn" onclick="go('map'); setTimeout(()=>{State.mapState.search='${v.name.toLowerCase()}'; render();},250)">${ICONS.mapPin} View on Map</button>
      <button class="btn" onclick="viewAlertsForVillage('${v.id}')">${ICONS.alertTriangle} View Alerts</button>
    </div>
  </div>

  <div class="info-grid card">
    <div class="info-item"><span class="info-label">Population</span><span class="info-value">${v.population.toLocaleString()}</span></div>
    <div class="info-item"><span class="info-label">Elevation</span><span class="info-value mono">${v.elevation} m</span></div>
    <div class="info-item"><span class="info-label">Current Rainfall</span><span class="info-value mono">${v.rainfall} mm</span></div>
    <div class="info-item"><span class="info-label">24h Rainfall</span><span class="info-value mono">${v.history.rainfall[v.history.rainfall.length-1]} mm</span></div>
    <div class="info-item"><span class="info-label">River Level</span><span class="info-value mono">${v.riverLevel} m</span></div>
    <div class="info-item"><span class="info-label">Danger Level</span><span class="info-value mono">${v.dangerLevel} m</span></div>
    <div class="info-item"><span class="info-label">Flood Risk</span><span class="info-value" style="color:${DataHelpers.riskColorVar(v.riskLevel)}">${v.riskPct}%</span></div>
    <div class="info-item"><span class="info-label">Last Updated</span><span class="info-value">${v.lastUpdated}</span></div>
  </div>

  <section class="grid-2col" style="grid-template-columns:1fr 1fr;">
    <div class="card">
      <div class="panel-title">Why Is This Village At Risk?</div>
      <div class="panel-sub" style="margin-bottom:14px;">Contributing risk factors</div>
      <div class="factor-list">
        ${Object.entries(v.factors).map(([k,val])=>`
        <div class="factor-row">
          <div class="factor-top"><span>${factorLabels[k]||k}</span><span>${val}%</span></div>
          <div class="factor-track"><div class="factor-fill" style="width:${val}%; background:${val>=70?"var(--critical)":val>=50?"var(--high)":val>=30?"var(--moderate)":"var(--low)"}"></div></div>
        </div>`).join("")}
      </div>
    </div>
    <div class="card">
      <div class="panel-title">Flood-Risk Trend</div>
      <div class="panel-sub" style="margin-bottom:6px;">Last 7 days</div>
      <canvas id="vChartRisk" height="140"></canvas>
    </div>
  </section>

  <section class="grid-2col" style="grid-template-columns:1fr 1fr;">
    <div class="card"><div class="panel-title">Rainfall History</div><div class="panel-sub" style="margin-bottom:6px;">Last 7 days, mm</div><canvas id="vChartRainfall" height="140"></canvas></div>
    <div class="card"><div class="panel-title">River Level History</div><div class="panel-sub" style="margin-bottom:6px;">Last 7 days, m</div><canvas id="vChartRiver" height="140"></canvas></div>
  </section>`;
}
function afterVillageDetail(id){
  const v = DataHelpers.getVillage(id);
  if(!v) return;
  const days = ["6d ago","5d ago","4d ago","3d ago","2d ago","Yesterday","Today"];
  makeChart("vChartRisk", { type:"line", data:{ labels:days, datasets:[{ data:v.history.risk, borderColor:"#DC2626", backgroundColor:"rgba(220,38,38,.08)", fill:true, tension:.35, pointRadius:2 }] }, options: baseLineOptions() });
  makeChart("vChartRainfall", { type:"bar", data:{ labels:days, datasets:[{ data:v.history.rainfall, backgroundColor:"#BEE6EF", borderRadius:4 }] }, options: baseLineOptions() });
  makeChart("vChartRiver", { type:"line", data:{ labels:days, datasets:[{ data:v.history.riverLevel, borderColor:"#0EA5C4", backgroundColor:"rgba(14,165,196,.08)", fill:true, tension:.35, pointRadius:2 }] }, options: baseLineOptions() });
}
function viewAlertsForVillage(id){
  State.alertFilter.forceVillageId = id;
  go("alerts");
}

/* ---------- ALERTS LIST ---------- */
function pageAlerts(){
  const f = State.alertFilter;
  return `
  ${f.forceVillageId ? `<div class="card" style="display:flex; align-items:center; justify-content:space-between; gap:12px; background:var(--cyan-soft); border-color:var(--cyan);">
    <div style="font-size:12.5px; font-weight:600;">${ICONS.info} Showing alerts affecting <strong>${DataHelpers.getVillage(f.forceVillageId)?.name||""}</strong></div>
    <button class="btn btn-sm" onclick="State.alertFilter.forceVillageId=null; render();">Clear filter</button>
  </div>` : ""}
  <div class="toolbar">
    <button class="filter-chip ${f.risk==='all'&&f.status==='all'?'active':''}" data-quick="all">All</button>
    <button class="filter-chip risk-critical ${f.risk==='CRITICAL'?'active':''}" data-quick="CRITICAL">Critical</button>
    <button class="filter-chip risk-high ${f.risk==='HIGH'?'active':''}" data-quick="HIGH">High</button>
    <button class="filter-chip risk-moderate ${f.risk==='MODERATE'?'active':''}" data-quick="MODERATE">Moderate</button>
    <button class="filter-chip ${f.status==='RESOLVED'?'active':''}" data-quick="RESOLVED">Resolved</button>
  </div>
  <div class="toolbar">
    <div class="search-box">${ICONS.search}<input id="alertSearchInput" type="text" placeholder="Search alert ID or village…" value="${f.search}"></div>
    <select class="select-control" id="dateFilter">
      <option value="all" ${f.date==="all"?"selected":""}>Any time</option>
      <option value="today" ${f.date==="today"?"selected":""}>Today</option>
      <option value="week" ${f.date==="week"?"selected":""}>Last 7 days</option>
    </select>
    <select class="select-control" id="statusFilter">
      <option value="all" ${f.status==="all"?"selected":""}>All statuses</option>
      <option value="ACTIVE" ${f.status==="ACTIVE"?"selected":""}>Active</option>
      <option value="ACKNOWLEDGED" ${f.status==="ACKNOWLEDGED"?"selected":""}>Acknowledged</option>
      <option value="RESOLVED" ${f.status==="RESOLVED"?"selected":""}>Resolved</option>
    </select>
  </div>
  <div id="alertsListWrap" style="display:flex; flex-direction:column; gap:12px;"></div>`;
}
function computeAlertList(){
  const f = State.alertFilter;
  let list = DB.alerts.slice();
  if(f.forceVillageId) list = list.filter(a=>a.villageIds.includes(f.forceVillageId));
  if(f.risk !== "all") list = list.filter(a=>a.riskLevel === f.risk);
  if(f.status !== "all") list = list.filter(a=>a.status === f.status);
  if(f.search) list = list.filter(a=> a.id.toLowerCase().includes(f.search.toLowerCase()) ||
    DataHelpers.villagesByIds(a.villageIds).some(v=>v.name.toLowerCase().includes(f.search.toLowerCase())));
  if(f.date === "today") list = list.filter(a=>a.timeDetected.startsWith("Today"));
  if(f.date === "week") list = list.filter(a=>!a.timeDetected.includes("days ago") || parseInt(a.timeDetected)<=7);
  return list;
}
function renderAlertsList(){
  const wrap = document.getElementById("alertsListWrap");
  if(!wrap) return;
  const list = computeAlertList();
  if(list.length===0){
    wrap.innerHTML = `<div class="state-box card">${ICONS.inbox}<div class="state-title">No alerts match your filters</div><div class="state-desc">Try a different status, risk level, or search term.</div></div>`;
    return;
  }
  wrap.innerHTML = list.map(a=>{
    const villages = DataHelpers.villagesByIds(a.villageIds).map(v=>v.name).join(", ");
    return `
    <div class="card" style="display:flex; flex-wrap:wrap; gap:14px; align-items:center; cursor:pointer;" onclick="go('alert/${a.id}')">
      <div style="width:6px; align-self:stretch; border-radius:4px; background:${DataHelpers.riskColorVar(a.riskLevel)}; min-height:44px;"></div>
      <div style="flex:1; min-width:220px;">
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <span class="cell-strong">${a.id}</span>
          <span class="${riskBadgeClass(a.riskLevel)}">${a.riskLevel}</span>
          <span class="badge badge-neutral">${a.status}</span>
        </div>
        <div style="font-size:13px; font-weight:600; margin-top:4px;">${villages}</div>
        <div class="panel-sub" style="margin-top:2px;">${a.expectedImpact.slice(0,90)}${a.expectedImpact.length>90?"…":""}</div>
        <div class="panel-sub" style="margin-top:4px;">Detected ${a.timeDetected} · Updated ${a.lastUpdated}</div>
      </div>
      <div class="btn-group" onclick="event.stopPropagation()">
        ${a.status!=="ACKNOWLEDGED" && a.status!=="RESOLVED" ? `<button class="btn btn-sm" onclick="acknowledgeAlert('${a.id}')">${ICONS.check} Acknowledge</button>` : ""}
        ${a.status!=="RESOLVED" ? `<button class="btn btn-sm btn-low" onclick="resolveAlert('${a.id}')">Resolve</button>` : ""}
        <button class="btn btn-sm btn-primary" onclick="go('alert/${a.id}')">View Details</button>
      </div>
    </div>`;
  }).join("");
}
async function updateAlertStatus(id,status){
  const a = DataHelpers.getAlert(id); if(!a) return;
  try{
    const res = await fetch(`/api/alerts/${encodeURIComponent(id)}`, {method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status})});
    if(!res.ok) throw new Error("Request failed");
    const updated = await res.json();
    Object.assign(a, updated);
    showToast(`Alert ${id} ${status.toLowerCase()}`);
    if(State.route.name==="alert") render(); else renderAlertsList();
  }catch(err){ showToast("Could not update alert"); console.error(err); }
}
function acknowledgeAlert(id){ return updateAlertStatus(id,"ACKNOWLEDGED"); }
function resolveAlert(id){ return updateAlertStatus(id,"RESOLVED"); }
function afterAlerts(){
  renderAlertsList();
  document.getElementById("alertSearchInput").addEventListener("input",(e)=>{ State.alertFilter.search=e.target.value; renderAlertsList(); });
  document.getElementById("dateFilter").addEventListener("change",(e)=>{ State.alertFilter.date=e.target.value; renderAlertsList(); });
  document.getElementById("statusFilter").addEventListener("change",(e)=>{ State.alertFilter.status=e.target.value; renderAlertsList(); });
  document.querySelectorAll(".filter-chip[data-quick]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const q = btn.getAttribute("data-quick");
      if(q==="all"){ State.alertFilter.risk="all"; State.alertFilter.status="all"; }
      else if(q==="RESOLVED"){ State.alertFilter.status="RESOLVED"; State.alertFilter.risk="all"; }
      else { State.alertFilter.risk=q; State.alertFilter.status="all"; }
      render();
    });
  });
}

/* ---------- ALERT DETAIL ---------- */
function pageAlertDetail(id){
  const a = DataHelpers.getAlert(id);
  if(!a) return `<div class="state-box">${ICONS.alertTriangle}<div class="state-title">Alert not found</div><button class="btn btn-primary" onclick="go('alerts')">Back to Alerts</button></div>`;
  const villages = DataHelpers.villagesByIds(a.villageIds);
  return `
  <button class="back-link" onclick="go('alerts')">${ICONS.chevronLeft} Back to Alerts</button>
  <div class="card">
    <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:12px; align-items:flex-start;">
      <div>
        <div class="section-title">${a.id} <span class="${riskBadgeClass(a.riskLevel)}">${a.riskLevel}</span> <span class="badge badge-neutral">${a.status}</span></div>
        <div class="panel-sub" style="margin-top:4px;">Affects: ${villages.map(v=>v.name).join(", ")}</div>
      </div>
      <div class="demo-tag">${ICONS.info} Demo data — for evaluation only</div>
    </div>

    <div class="info-grid" style="margin-top:18px;">
      <div class="info-item"><span class="info-label">Risk Percentage</span><span class="info-value" style="color:${DataHelpers.riskColorVar(a.riskLevel)}">${a.riskPct}%</span></div>
      <div class="info-item"><span class="info-label">Rainfall</span><span class="info-value mono">${a.rainfall}</span></div>
      <div class="info-item"><span class="info-label">River Level</span><span class="info-value mono">${a.riverLevel}</span></div>
      <div class="info-item"><span class="info-label">Danger Level</span><span class="info-value mono">${a.dangerLevel}</span></div>
      <div class="info-item"><span class="info-label">Rate of Rise</span><span class="info-value mono">${a.rateOfRise}</span></div>
      <div class="info-item"><span class="info-label">Time Detected</span><span class="info-value">${a.timeDetected}</span></div>
      <div class="info-item"><span class="info-label">Last Updated</span><span class="info-value">${a.lastUpdated}</span></div>
      <div class="info-item"><span class="info-label">Affected Villages</span><span class="info-value">${villages.length}</span></div>
    </div>
  </div>

  <div class="card">
    <div class="panel-title">Expected Impact</div>
    <p style="font-size:13px; margin-top:8px; color:var(--text);">${a.expectedImpact}</p>
  </div>
  <div class="card">
    <div class="panel-title">Recommended Action</div>
    <p style="font-size:13px; margin-top:8px; color:var(--text);">${a.recommendedAction}</p>
  </div>

  <div class="card">
    <div class="panel-title" style="margin-bottom:12px;">Actions</div>
    <div class="btn-group">
      <button class="btn ${a.status==="ACKNOWLEDGED"||a.status==="RESOLVED"?"":"btn-primary"}" id="ackBtn" ${a.status==="ACKNOWLEDGED"||a.status==="RESOLVED"?"disabled":""}>${ICONS.check} ${a.status==="ACKNOWLEDGED"?"Acknowledged":"Acknowledge Alert"}</button>
      <button class="btn" onclick="viewAffectedVillages('${a.id}')">${ICONS.villages} View Affected Villages</button>
      <button class="btn" onclick="viewAlertOnMap('${a.id}')">${ICONS.mapPin} View on Map</button>
      <button class="btn btn-critical" id="closeAlertBtn" ${a.status==="RESOLVED"?"disabled":""}>${ICONS.x} Close Alert</button>
    </div>
  </div>`;
}
function afterAlertDetail(id){
  const a = DataHelpers.getAlert(id); if(!a) return;
  const ackBtn = document.getElementById("ackBtn");
  if(ackBtn) ackBtn.addEventListener("click", ()=>{ acknowledgeAlert(id); });
  const closeBtn = document.getElementById("closeAlertBtn");
  if(closeBtn) closeBtn.addEventListener("click", ()=>{ resolveAlert(id); showToast(`Alert ${id} closed`); });
}
function viewAffectedVillages(alertId){
  const a = DataHelpers.getAlert(alertId); if(!a) return;
  State.villageFilter.forceIds = a.villageIds;
  State.villageFilter.forceLabel = alertId;
  go("villages");
}
function viewAlertOnMap(alertId){
  const a = DataHelpers.getAlert(alertId); if(!a) return;
  const firstVillage = DataHelpers.villagesByIds(a.villageIds)[0];
  go("map");
  setTimeout(()=>{ if(firstVillage){ State.mapState.search = firstVillage.name.toLowerCase(); render(); } }, 260);
}

/* ---------- WEATHER ---------- */
function pageWeather(){
  const w = DB.weather.current;
  return `
  <div class="demo-tag">${ICONS.info} Demo data — API integration pending</div>
  <div class="card weather-hero">
    <div class="weather-temp">${w.temperature}°C</div>
    <div style="flex:1; min-width:220px;">
      <div class="section-title">Bhadrachalam Division</div>
      <div class="panel-sub">Heavy rain · IMD orange alert in effect</div>
    </div>
    <div class="wx-grid" style="flex:2; min-width:260px;">
      <div class="wx-tile"><span class="wl">Rainfall (24h)</span><span class="wv">${w.rainfall} mm</span></div>
      <div class="wx-tile"><span class="wl">Humidity</span><span class="wv">${w.humidity}%</span></div>
      <div class="wx-tile"><span class="wl">Wind Speed</span><span class="wv">${w.windSpeed} km/h</span></div>
      <div class="wx-tile"><span class="wl">Rain Probability</span><span class="wv">${w.rainProbability}%</span></div>
    </div>
  </div>

  <div class="card">
    <div class="panel-title">Hourly Rainfall</div>
    <div class="panel-sub" style="margin-bottom:6px;">Next 12 hours</div>
    <canvas id="weatherHourlyChart" height="140"></canvas>
  </div>

  <section class="grid-2col" style="grid-template-columns:1fr 1fr;">
    <div class="card">
      <div class="panel-title">24-Hour Rainfall Trend</div>
      <div class="panel-sub" style="margin-bottom:6px;">Last 7 days, mm</div>
      <canvas id="weatherDailyChart" height="140"></canvas>
    </div>
    <div class="card" style="padding:0;">
      <div class="panel-head"><div><div class="panel-title">5-Day Forecast</div></div></div>
      <div class="village-list">
        ${DB.weather.forecast5day.map(d=>`
        <div class="village-row" style="cursor:default;">
          <span class="risk-chip" style="background:${DataHelpers.riskColorVar(d.risk)}"></span>
          <div class="village-info"><div class="village-name">${d.label}</div><div class="village-meta">${d.rain} mm expected</div></div>
          <span class="${riskBadgeClass(d.risk)}">${d.risk}</span>
        </div>`).join("")}
      </div>
    </div>
  </section>`;
}
function afterWeather(){
  makeChart("weatherHourlyChart", { type:"bar", data:{ labels: DB.weather.hourly.map(h=>h.hour), datasets:[{ data: DB.weather.hourly.map(h=>h.rain), backgroundColor:"#BEE6EF", borderRadius:4 }] }, options: baseLineOptions() });
  makeChart("weatherDailyChart", { type:"line", data:{ labels:["Mon","Tue","Wed","Thu","Fri","Sat","Today"], datasets:[{ data: DB.weather.daily24h, borderColor:"#0EA5C4", backgroundColor:"rgba(14,165,196,.1)", fill:true, tension:.35, pointRadius:2 }] }, options: baseLineOptions() });
}

/* ---------- RIVER LEVELS ---------- */
function pageRiver(){
  const loc = DataHelpers.getRiverLocation(State.riverSelected) || DB.riverLocations[0];
  const statusClass = loc.status==="DANGER" ? "critical" : loc.status==="WARNING" ? "moderate" : "low";
  return `
  <div class="toolbar">
    <select class="select-control" id="riverLocationSelect" style="min-width:240px;">
      ${DB.riverLocations.map(r=>`<option value="${r.id}" ${r.id===loc.id?"selected":""}>${r.name}</option>`).join("")}
    </select>
    <span class="badge badge-${statusClass}">${loc.status}</span>
  </div>
  <div class="stats-row">
    <div class="card stat-card"><span class="stat-label">Current Level</span><div class="stat-value">${loc.current}<span class="unit">m</span></div></div>
    <div class="card stat-card"><span class="stat-label">Normal Level</span><div class="stat-value">${loc.normal}<span class="unit">m</span></div></div>
    <div class="card stat-card"><span class="stat-label">Warning Level</span><div class="stat-value">${loc.warning}<span class="unit">m</span></div></div>
    <div class="card stat-card"><span class="stat-label">Danger Level</span><div class="stat-value">${loc.danger}<span class="unit">m</span></div></div>
  </div>
  <div class="card">
    <div class="panel-title">River Level Trend</div>
    <div class="panel-sub" style="margin-bottom:6px;">Last 7 days · Rate of rise: ${loc.rateOfRise}</div>
    <canvas id="riverChart" height="140"></canvas>
  </div>`;
}
function afterRiver(){
  const loc = DataHelpers.getRiverLocation(State.riverSelected) || DB.riverLocations[0];
  document.getElementById("riverLocationSelect").addEventListener("change",(e)=>{ State.riverSelected = e.target.value; render(); });
  makeChart("riverChart", {
    type:"line",
    data:{ labels:["6d ago","5d ago","4d ago","3d ago","2d ago","Yesterday","Today"],
      datasets:[
        { label:"River Level", data: loc.history, borderColor:"#0EA5C4", backgroundColor:"rgba(14,165,196,.1)", fill:true, tension:.35, pointRadius:2 },
        { label:"Danger Mark", data: loc.history.map(()=>loc.danger), borderColor:"#DC2626", borderDash:[6,4], pointRadius:0, borderWidth:1.5 },
        { label:"Warning Mark", data: loc.history.map(()=>loc.warning), borderColor:"#D97706", borderDash:[6,4], pointRadius:0, borderWidth:1.5 },
      ] },
    options: baseLineOptions({ plugins:{ legend:{display:true, position:"top", align:"end", labels:{boxWidth:10, font:{size:10.5, family:"Inter"}, usePointStyle:true}}, tooltip:{backgroundColor:"#0A1628", padding:10, cornerRadius:8} } })
  });
}

/* ---------- FORECAST ---------- */
function pageForecast(){
  const p = DB.forecastPeriods[State.forecastPeriod];
  return `
  <div class="toolbar">
    <button class="filter-chip ${State.forecastPeriod==='6h'?'active':''}" data-period="6h">6-Hour</button>
    <button class="filter-chip ${State.forecastPeriod==='12h'?'active':''}" data-period="12h">12-Hour</button>
    <button class="filter-chip ${State.forecastPeriod==='24h'?'active':''}" data-period="24h">24-Hour</button>
  </div>
  <div class="stats-row">
    <div class="card stat-card"><span class="stat-label">Predicted Rainfall</span><div class="stat-value">${p.rainfall}<span class="unit">mm</span></div></div>
    <div class="card stat-card"><span class="stat-label">Predicted River Level</span><div class="stat-value">${p.riverLevel}<span class="unit">m</span></div></div>
    <div class="card stat-card"><span class="stat-label">Predicted Risk</span><div class="stat-value" style="color:${DataHelpers.riskColorVar(p.risk>=80?'CRITICAL':p.risk>=55?'HIGH':p.risk>=30?'MODERATE':'LOW')}">${p.risk}<span class="unit">%</span></div></div>
    <div class="card stat-card"><span class="stat-label">Model Confidence</span><div class="stat-value">${p.confidence}<span class="unit">%</span></div></div>
  </div>
  <div class="card">
    <div class="panel-title">Forecast Timeline</div>
    <div class="panel-sub" style="margin-bottom:8px;">AI-projected conditions over the next 24 hours</div>
    <div class="timeline">
      ${DB.forecastTimeline.map((t,i)=>{
        const level = t.risk>=80?"CRITICAL":t.risk>=55?"HIGH":t.risk>=30?"MODERATE":"LOW";
        return `<div class="tl-row">
        <div class="tl-marker"><span class="tl-dot" style="background:${DataHelpers.riskColorVar(level)}"></span>${i<DB.forecastTimeline.length-1?'<span class="tl-line"></span>':''}</div>
        <div class="tl-time">${t.time}</div>
        <div class="tl-content">
          <span class="badge ${riskBadgeClass(level).split(' ')[1]}">${level}</span>
          <span class="cell-mono">${t.rain} mm</span>
          <span class="cell-mono">${t.level} m</span>
          <span class="panel-sub" style="margin:0;">${t.note}</span>
        </div>
      </div>`;}).join("")}
    </div>
  </div>
  <div class="card"><div class="panel-title">Projected River Level</div><div class="panel-sub" style="margin-bottom:6px;">Next 24 hours</div><canvas id="forecastChart" height="140"></canvas></div>`;
}
function afterForecast(){
  document.querySelectorAll(".filter-chip[data-period]").forEach(btn=>{
    btn.addEventListener("click", ()=>{ State.forecastPeriod = btn.getAttribute("data-period"); render(); });
  });
  makeChart("forecastChart", { type:"line", data:{ labels: DB.forecastTimeline.map(t=>t.time), datasets:[{ data: DB.forecastTimeline.map(t=>t.level), borderColor:"#EA580C", backgroundColor:"rgba(234,88,12,.1)", fill:true, tension:.35, pointRadius:3 }] }, options: baseLineOptions() });
}

/* ---------- ANALYTICS ---------- */
function pageAnalytics(){
  return `
  <div class="toolbar">
    <select class="select-control" id="analyticsRange">
      <option value="7d" ${State.analyticsRange==="7d"?"selected":""}>Last 7 Days</option>
      <option value="30d" ${State.analyticsRange==="30d"?"selected":""}>Last 30 Days</option>
      <option value="90d" ${State.analyticsRange==="90d"?"selected":""}>Last 90 Days</option>
    </select>
    <span class="panel-sub" id="analyticsRangeLabel"></span>
  </div>
  <div class="analytics-grid">
    <div class="card"><div class="panel-title">Flood Risk Distribution</div><div class="panel-sub" style="margin-bottom:6px;">By village count</div><canvas id="chartRiskDist" height="140"></canvas></div>
    <div class="card"><div class="panel-title">Village Risk Distribution</div><div class="panel-sub" style="margin-bottom:6px;">Top monitored villages</div><canvas id="chartVillageRisk" height="140"></canvas></div>
    <div class="card"><div class="panel-title">Rainfall Trend</div><div class="panel-sub" style="margin-bottom:6px;">mm / day</div><canvas id="chartRainfallTrend" height="140"></canvas></div>
    <div class="card"><div class="panel-title">River Level Trend</div><div class="panel-sub" style="margin-bottom:6px;">Godavari — Bhadrachalam, meters</div><canvas id="chartRiverTrend" height="140"></canvas></div>
    <div class="card"><div class="panel-title">Alert Trend</div><div class="panel-sub" style="margin-bottom:6px;">Alerts raised per day</div><canvas id="chartAlertTrend" height="140"></canvas></div>
    <div class="card"><div class="panel-title">Historical Comparison</div><div class="panel-sub" style="margin-bottom:6px;">Flood events by year</div><canvas id="chartHistorical" height="140"></canvas></div>
  </div>`;
}
function scaleSeries(base, range){
  const factor = range==="30d" ? 1.35 : range==="90d" ? 1.7 : 1;
  const count = range==="30d" ? 14 : range==="90d" ? 20 : base.length;
  const out = [];
  for(let i=0;i<count;i++){
    const b = base[i % base.length];
    out.push(Math.round(b * factor * (0.9 + (i%5)*0.03) * 10)/10);
  }
  return out;
}
function afterAnalytics(){
  document.getElementById("analyticsRange").addEventListener("change",(e)=>{ State.analyticsRange = e.target.value; renderAnalyticsCharts(); });
  renderAnalyticsCharts();
}
function renderAnalyticsCharts(){
  const range = State.analyticsRange;
  const rangeLabel = range==="7d"?"Last 7 days":range==="30d"?"Last 30 days":"Last 90 days";
  const lbl = document.getElementById("analyticsRangeLabel"); if(lbl) lbl.textContent = rangeLabel;

  const dist = DB.analytics.riskDistribution;
  makeChart("chartRiskDist", { type:"doughnut", data:{ labels:Object.keys(dist), datasets:[{ data:Object.values(dist), backgroundColor:["#DC2626","#EA580C","#D97706","#16A34A"], borderWidth:0 }] },
    options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{position:"bottom", labels:{boxWidth:10, font:{size:10.5, family:"Inter"}}} } } });

  const vr = DB.analytics.villageRiskDistribution;
  makeChart("chartVillageRisk", { type:"bar", data:{ labels:vr.map(v=>v.name), datasets:[{ data:vr.map(v=>v.pct), backgroundColor: vr.map(v=>v.pct>=80?"#DC2626":v.pct>=55?"#EA580C":v.pct>=30?"#D97706":"#16A34A"), borderRadius:4 }] },
    options: baseLineOptions({ indexAxis:"y" }) });

  const rainfall = scaleSeries(DB.analytics.rainfallTrend, range);
  makeChart("chartRainfallTrend", { type:"line", data:{ labels: rainfall.map((_,i)=>"D"+(i+1)), datasets:[{ data:rainfall, borderColor:"#0EA5C4", backgroundColor:"rgba(14,165,196,.1)", fill:true, tension:.35, pointRadius:0 }] }, options: baseLineOptions() });

  const river = scaleSeries(DB.analytics.riverLevelTrend, range);
  makeChart("chartRiverTrend", { type:"line", data:{ labels: river.map((_,i)=>"D"+(i+1)), datasets:[{ data:river, borderColor:"#EA580C", backgroundColor:"rgba(234,88,12,.1)", fill:true, tension:.35, pointRadius:0 }] }, options: baseLineOptions() });

  const alertT = scaleSeries(DB.analytics.alertTrend, range);
  makeChart("chartAlertTrend", { type:"bar", data:{ labels: alertT.map((_,i)=>"D"+(i+1)), datasets:[{ data:alertT, backgroundColor:"#F3B9B9", borderRadius:4 }] }, options: baseLineOptions() });

  const hist = DB.analytics.historicalComparison;
  makeChart("chartHistorical", { type:"bar", data:{ labels: hist.labels, datasets:[{ data:hist.floodEvents, backgroundColor:"#16233d", borderRadius:4 }] }, options: baseLineOptions() });
}

/* ---------- SETTINGS ---------- */
function pageSettings(){
  const s = State.settings;
  return `
  <section class="grid-2col" style="grid-template-columns:1fr 1fr;">
    <div class="card">
      <div class="panel-title" style="margin-bottom:10px;">Profile</div>
      <div class="info-grid">
        <div class="info-item"><span class="info-label">Name</span><span class="info-value">${s.profile.name}</span></div>
        <div class="info-item"><span class="info-label">Role</span><span class="info-value">${s.profile.role}</span></div>
        <div class="info-item"><span class="info-label">Email</span><span class="info-value" style="font-size:12.5px;">${s.profile.email}</span></div>
        <div class="info-item"><span class="info-label">Phone</span><span class="info-value" style="font-size:12.5px;">${s.profile.phone}</span></div>
      </div>
    </div>
    <div class="card">
      <div class="panel-title" style="margin-bottom:6px;">System Information</div>
      <div class="info-grid">
        <div class="info-item"><span class="info-label">Region</span><span class="info-value" style="font-size:12.5px;">${DB.meta.region}</span></div>
        <div class="info-item"><span class="info-label">Villages Monitored</span><span class="info-value">${DB.villages.length}</span></div>
        <div class="info-item"><span class="info-label">Model Synced</span><span class="info-value">${DB.meta.modelSyncedMinsAgo} min ago</span></div>
        <div class="info-item"><span class="info-label">Data Source</span><span class="info-value" style="font-size:12.5px;">Demo dataset</span></div>
      </div>
    </div>
  </section>

  <div class="card">
    <div class="panel-title" style="margin-bottom:6px;">Notifications</div>
    <div class="settings-section">
      <div class="settings-row"><div><div class="settings-label">Push notifications</div><div class="settings-desc">Get notified in-app about risk changes</div></div>
        <button class="toggle ${s.notifications.pushEnabled?'on':''}" data-toggle="pushEnabled"></button></div>
      <div class="settings-row"><div><div class="settings-label">Critical alerts only</div><div class="settings-desc">Mute Moderate and Low risk notifications</div></div>
        <button class="toggle ${s.notifications.criticalOnly?'on':''}" data-toggle="criticalOnly"></button></div>
      <div class="settings-row"><div><div class="settings-label">Email alerts</div><div class="settings-desc">Not yet connected — will require backend email service</div></div>
        <button class="toggle ${s.notifications.emailAlerts?'on':''}" data-toggle="emailAlerts"></button></div>
      <div class="settings-row"><div><div class="settings-label">SMS alerts</div><div class="settings-desc">Not yet connected — will require backend SMS gateway</div></div>
        <button class="toggle ${s.notifications.smsAlerts?'on':''}" data-toggle="smsAlerts"></button></div>
    </div>
  </div>

  <div class="card">
    <div class="panel-title" style="margin-bottom:6px;">Display</div>
    <div class="settings-section">
      <div class="settings-row"><div><div class="settings-label">Compact cards</div><div class="settings-desc">Reduce card padding for denser layouts</div></div>
        <button class="toggle ${s.display.compactCards?'on':''}" data-toggle="compactCards"></button></div>
    </div>
  </div>
  <div class="demo-tag">${ICONS.info} Toggles update instantly in this session. Email/SMS delivery is not implemented — pending backend integration.</div>`;
}
function afterSettings(){
  document.querySelectorAll(".toggle[data-toggle]").forEach(btn=>{
    btn.addEventListener("click", async ()=>{
      const key = btn.getAttribute("data-toggle");
      const group = ["pushEnabled","criticalOnly","emailAlerts","smsAlerts"].includes(key) ? "notifications" : "display";
      const next = !State.settings[group][key];
      try{
        const res = await fetch("/api/settings", {method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({group,key,value:next})});
        if(!res.ok) throw new Error("Request failed");
        State.settings = await res.json();
        btn.classList.toggle("on", next);
        showToast(`${key.replace(/([A-Z])/g," $1").trim()} ${next?"enabled":"disabled"}`);
      }catch(err){ showToast("Could not save setting"); console.error(err); }
    });
  });
}

/* ---------------- 8. BOOT ---------------- */
function tickClock(){
  const now = new Date();
  const t = document.getElementById("clockTime"); const d = document.getElementById("clockDate");
  if(t) t.textContent = now.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit",second:"2-digit"});
  if(d) d.textContent = now.toLocaleDateString("en-IN",{weekday:"short", day:"numeric", month:"short"});
}
function initShellEvents(){
  document.getElementById("notifBtn").addEventListener("click", toggleNotifPanel);
  document.getElementById("profileBtn").addEventListener("click", toggleProfilePanel);
  document.getElementById("modalOverlay").addEventListener("click", (e)=>{ if(e.target.id==="modalOverlay") closeModal(); });
  document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
  document.querySelectorAll(".nav-item[data-route]").forEach(el=>{
    el.addEventListener("click",(e)=>{ e.preventDefault(); go(el.getAttribute("data-route")); });
  });
  document.querySelectorAll(".mnav-item[data-route]").forEach(el=>{
    el.addEventListener("click",(e)=>{ e.preventDefault(); go(el.getAttribute("data-route")); });
  });
  document.getElementById("mnavMoreBtn").addEventListener("click", toggleMorePanel);
  document.querySelectorAll("#morePanel [data-route]").forEach(el=>{
    el.addEventListener("click",(e)=>{ e.preventDefault(); go(el.getAttribute("data-route")); });
  });
  document.getElementById("brandLink").addEventListener("click", ()=>go("dashboard"));
  document.getElementById("sysPill").addEventListener("click", ()=>{
    openModal("System Status", `<div class="info-grid">
      <div class="info-item"><span class="info-label">Sensors</span><span class="info-value" style="color:var(--low)">All online</span></div>
      <div class="info-item"><span class="info-label">AI Model</span><span class="info-value">Synced ${DB.meta.modelSyncedMinsAgo} min ago</span></div>
      <div class="info-item"><span class="info-label">Data Feed</span><span class="info-value" style="color:var(--cyan)">Demo mode</span></div>
    </div>`, `<button class="btn btn-primary btn-block" onclick="closeModal()">Close</button>`);
  });
  document.querySelectorAll(".profile-menu-item[data-action]").forEach(el=>{
    el.addEventListener("click", ()=>{
      const action = el.getAttribute("data-action");
      if(action==="settings") go("settings");
      if(action==="logout") showToast("Sign-out is not connected to a backend yet");
      closeAllPanels();
    });
  });
}
async function loadBackendData(){
  try{
    const res = await fetch("/api/bootstrap");
    if(!res.ok) throw new Error("Backend unavailable");
    const remote = await res.json();
    Object.keys(remote).forEach(k=>{ DB[k] = remote[k]; });
    State.settings = JSON.parse(JSON.stringify(DB.settings));
    return true;
  }catch(err){
    console.warn("Backend unavailable; using local demo data.", err);
    return false;
  }
}

document.addEventListener("DOMContentLoaded", async ()=>{
  initShellEvents();
  tickClock(); setInterval(tickClock, 1000);
  renderNotifBadge();
  await loadBackendData();
  render();
});
