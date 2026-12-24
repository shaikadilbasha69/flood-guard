/* ============================================================
   DATA.JS
   Central demo/mock data for Varada Drishti.
   -----------------------------------------------------------
   IMPORTANT: This file is a STAND-IN for real data.
   Future architecture:
     Excel Dataset -> Backend -> Database -> API -> Frontend -> Risk Engine
   When the API is ready, replace the arrays/objects below with
   fetch() calls to the backend. Every page reads ONLY from the
   `DB` object below, so swapping the source later means editing
   this file only — page code will not need to change.
   ============================================================ */

const DB = {

  meta: {
    region: "Godavari River Basin, Bhadrachalam Division",
    dutyOfficer: { name: "Ravi Sankar", role: "Duty Officer", initials: "RS" },
    modelSyncedMinsAgo: 4,
  },

  // ---------------- VILLAGES ----------------
  villages: [
    { id:"kunavaram", name:"Kunavaram", mandal:"Kunavaram", population:4120, rainfall:138, riverLevel:55.4, elevation:48, dangerLevel:53.0, riskPct:92, riskLevel:"CRITICAL", lastUpdated:"3 min ago", aboveDanger:"2.4m above danger", coords:{x:245,y:120},
      factors:{ rainfall:88, riverLevel:95, elevation:72, drainage:60, historical:80 },
      history:{ rainfall:[62,74,80,95,110,126,138], riverLevel:[52.1,52.6,53.2,53.9,54.6,55.0,55.4], risk:[58,64,71,78,84,89,92] } },
    { id:"etapaka", name:"Etapaka", mandal:"Kunavaram", population:2860, rainfall:121, riverLevel:55.1, elevation:51, dangerLevel:53.0, riskPct:88, riskLevel:"CRITICAL", lastUpdated:"3 min ago", aboveDanger:"2.1m above danger", coords:{x:330,y:95},
      factors:{ rainfall:82, riverLevel:91, elevation:68, drainage:55, historical:75 },
      history:{ rainfall:[55,66,74,88,100,114,121], riverLevel:[51.8,52.3,52.9,53.5,54.2,54.7,55.1], risk:[52,58,66,73,79,84,88] } },
    { id:"chinturu", name:"Chinturu", mandal:"Chinturu", population:3340, rainfall:96, riverLevel:53.8, elevation:57, dangerLevel:53.0, riskPct:71, riskLevel:"HIGH", lastUpdated:"5 min ago", aboveDanger:"0.8m above danger", coords:{x:180,y:180},
      factors:{ rainfall:70, riverLevel:74, elevation:55, drainage:48, historical:62 },
      history:{ rainfall:[40,48,56,68,80,90,96], riverLevel:[51.0,51.4,51.9,52.4,53.0,53.5,53.8], risk:[38,44,52,58,64,68,71] } },
    { id:"vararamachandrapuram", name:"Vararamachandrapuram", mandal:"Chinturu", population:2510, rainfall:88, riverLevel:53.5, elevation:60, dangerLevel:53.0, riskPct:58, riskLevel:"HIGH", lastUpdated:"6 min ago", aboveDanger:"0.5m above danger", coords:{x:400,y:160},
      factors:{ rainfall:64, riverLevel:66, elevation:50, drainage:44, historical:56 },
      history:{ rainfall:[36,42,50,60,70,80,88], riverLevel:[50.8,51.2,51.7,52.2,52.8,53.2,53.5], risk:[30,36,42,48,53,56,58] } },
    { id:"vrpuram", name:"V.R. Puram", mandal:"V.R. Puram", population:5010, rainfall:84, riverLevel:53.4, elevation:59, dangerLevel:53.0, riskPct:66, riskLevel:"HIGH", lastUpdated:"4 min ago", aboveDanger:"0.6m above danger", coords:{x:220,y:220},
      factors:{ rainfall:66, riverLevel:70, elevation:52, drainage:46, historical:60 },
      history:{ rainfall:[34,40,48,58,68,78,84], riverLevel:[50.6,51.0,51.6,52.1,52.7,53.1,53.4], risk:[32,38,45,52,58,63,66] } },
    { id:"aswapuram", name:"Aswapuram", mandal:"Aswapuram", population:3980, rainfall:79, riverLevel:53.2, elevation:61, dangerLevel:53.0, riskPct:60, riskLevel:"HIGH", lastUpdated:"7 min ago", aboveDanger:"0.2m above danger", coords:{x:500,y:180},
      factors:{ rainfall:60, riverLevel:62, elevation:48, drainage:50, historical:54 },
      history:{ rainfall:[30,36,44,52,62,72,79], riverLevel:[50.4,50.8,51.3,51.9,52.4,52.9,53.2], risk:[28,34,40,46,52,57,60] } },
    { id:"burgampahad", name:"Burgampahad", mandal:"Burgampahad", population:6440, rainfall:52, riverLevel:52.3, elevation:66, dangerLevel:53.0, riskPct:44, riskLevel:"MODERATE", lastUpdated:"8 min ago", aboveDanger:"0.7m below danger", coords:{x:440,y:280},
      factors:{ rainfall:44, riverLevel:48, elevation:40, drainage:38, historical:42 },
      history:{ rainfall:[18,24,30,36,42,48,52], riverLevel:[49.8,50.2,50.6,51.1,51.6,52.0,52.3], risk:[18,22,28,33,38,41,44] } },
    { id:"cherla", name:"Cherla", mandal:"Cherla", population:5720, rainfall:46, riverLevel:52.0, elevation:69, dangerLevel:53.0, riskPct:35, riskLevel:"MODERATE", lastUpdated:"9 min ago", aboveDanger:"1.0m below danger", coords:{x:350,y:220},
      factors:{ rainfall:38, riverLevel:40, elevation:36, drainage:34, historical:36 },
      history:{ rainfall:[14,18,24,30,36,42,46], riverLevel:[49.5,49.8,50.2,50.7,51.2,51.7,52.0], risk:[14,18,22,26,30,33,35] } },
    { id:"yetapaka", name:"Yetapaka", mandal:"Yetapaka", population:3780, rainfall:38, riverLevel:51.6, elevation:71, dangerLevel:53.0, riskPct:48, riskLevel:"MODERATE", lastUpdated:"5 min ago", aboveDanger:"0.2m below danger", coords:{x:470,y:220},
      factors:{ rainfall:42, riverLevel:52, elevation:38, drainage:40, historical:44 },
      history:{ rainfall:[12,16,20,26,30,34,38], riverLevel:[49.0,49.4,49.9,50.4,50.9,51.3,51.6], risk:[20,26,32,37,42,45,48] } },
    { id:"pinapaka", name:"Pinapaka", mandal:"Pinapaka", population:4260, rainfall:22, riverLevel:50.8, elevation:74, dangerLevel:53.0, riskPct:28, riskLevel:"LOW", lastUpdated:"11 min ago", aboveDanger:"2.2m below danger", coords:{x:80,y:150},
      factors:{ rainfall:20, riverLevel:24, elevation:22, drainage:26, historical:24 },
      history:{ rainfall:[6,8,10,14,17,20,22], riverLevel:[48.6,48.8,49.1,49.5,50.0,50.4,50.8], risk:[10,12,16,19,22,25,28] } },
    { id:"dummugudem", name:"Dummugudem", mandal:"Dummugudem", population:5960, rainfall:16, riverLevel:50.2, elevation:77, dangerLevel:53.0, riskPct:22, riskLevel:"LOW", lastUpdated:"12 min ago", aboveDanger:"2.8m below danger", coords:{x:150,y:320},
      factors:{ rainfall:14, riverLevel:18, elevation:16, drainage:18, historical:20 },
      history:{ rainfall:[4,6,8,10,12,14,16], riverLevel:[48.2,48.4,48.7,49.0,49.4,49.8,50.2], risk:[8,10,12,15,17,19,22] } },
    { id:"manuguru", name:"Manuguru", mandal:"Manuguru", population:6220, rainfall:14, riverLevel:50.0, elevation:79, dangerLevel:53.0, riskPct:19, riskLevel:"LOW", lastUpdated:"10 min ago", aboveDanger:"within safe margin", coords:{x:300,y:280},
      factors:{ rainfall:12, riverLevel:15, elevation:14, drainage:16, historical:18 },
      history:{ rainfall:[3,5,7,9,11,12,14], riverLevel:[48.0,48.2,48.5,48.8,49.2,49.6,50.0], risk:[7,9,11,13,15,17,19] } },
    { id:"rekapalli", name:"Rekapalli", mandal:"Rekapalli", population:4590, rainfall:11, riverLevel:49.6, elevation:81, dangerLevel:53.0, riskPct:15, riskLevel:"LOW", lastUpdated:"13 min ago", aboveDanger:"within safe margin", coords:{x:120,y:260},
      factors:{ rainfall:10, riverLevel:12, elevation:10, drainage:12, historical:14 },
      history:{ rainfall:[2,4,5,7,8,10,11], riverLevel:[47.8,48.0,48.3,48.6,49.0,49.3,49.6], risk:[5,7,9,11,12,14,15] } },
    { id:"wazedu", name:"Wazedu", mandal:"Wazedu", population:3120, rainfall:9, riverLevel:49.2, elevation:83, dangerLevel:53.0, riskPct:12, riskLevel:"LOW", lastUpdated:"14 min ago", aboveDanger:"within safe margin", coords:{x:520,y:90},
      factors:{ rainfall:8, riverLevel:10, elevation:8, drainage:10, historical:12 },
      history:{ rainfall:[2,3,4,5,6,8,9], riverLevel:[47.5,47.7,47.9,48.2,48.6,48.9,49.2], risk:[4,5,7,8,10,11,12] } },
  ],

  // ---------------- ALERTS ----------------
  alerts: [
    { id:"AL-1042", status:"ACTIVE", riskLevel:"CRITICAL", riskPct:92, villageIds:["kunavaram","etapaka"],
      rainfall:"128 mm (24h)", riverLevel:"54.8 m", dangerLevel:"53.0 m", rateOfRise:"6 cm/hr",
      timeDetected:"Today, 06:20 IST", lastUpdated:"3 min ago",
      expectedImpact:"Low-lying settlements in Kunavaram and Etapaka mandals are at high risk of inundation within 6–10 hours if rainfall and river rise continue at the current rate.",
      recommendedAction:"Issue evacuation advisory to riverside hamlets, pre-position NDRF teams at Kunavaram relief camp, and open the Etapaka community shelter." },
    { id:"AL-1041", status:"ACTIVE", riskLevel:"HIGH", riskPct:71, villageIds:["chinturu","vararamachandrapuram"],
      rainfall:"96 mm (24h)", riverLevel:"53.8 m", dangerLevel:"53.0 m", rateOfRise:"3.5 cm/hr",
      timeDetected:"Today, 04:10 IST", lastUpdated:"6 min ago",
      expectedImpact:"River level has crossed the danger mark near Chinturu. Low-elevation fields and approach roads may be affected within 12 hours.",
      recommendedAction:"Alert village-level disaster committees, restrict crossing at the Chinturu ferry point, monitor hourly." },
    { id:"AL-1040", status:"ACTIVE", riskLevel:"HIGH", riskPct:66, villageIds:["vrpuram"],
      rainfall:"84 mm (24h)", riverLevel:"53.4 m", dangerLevel:"53.0 m", rateOfRise:"2.8 cm/hr",
      timeDetected:"Yesterday, 22:40 IST", lastUpdated:"14 min ago",
      expectedImpact:"V.R. Puram river-adjacent wards may see waterlogging if rainfall continues through tonight.",
      recommendedAction:"Keep sandbag stock ready at ward office, advise residents near the bank to move valuables to higher floors." },
    { id:"AL-1039", status:"ACKNOWLEDGED", riskLevel:"MODERATE", riskPct:48, villageIds:["yetapaka"],
      rainfall:"38 mm (24h)", riverLevel:"51.6 m", dangerLevel:"53.0 m", rateOfRise:"1.1 cm/hr",
      timeDetected:"Yesterday, 18:05 IST", lastUpdated:"1 hr ago",
      expectedImpact:"Minor waterlogging possible in low-lying agricultural land; no immediate threat to settlements.",
      recommendedAction:"Continue routine monitoring; no evacuation needed at this stage." },
    { id:"AL-1038", status:"RESOLVED", riskLevel:"MODERATE", riskPct:41, villageIds:["cherla","burgampahad"],
      rainfall:"29 mm (24h)", riverLevel:"50.9 m", dangerLevel:"53.0 m", rateOfRise:"0 cm/hr",
      timeDetected:"2 days ago, 09:15 IST", lastUpdated:"1 day ago",
      expectedImpact:"Rainfall subsided; river level returned to seasonal average.",
      recommendedAction:"No action required. Alert closed after 24-hour observation window." },
    { id:"AL-1037", status:"RESOLVED", riskLevel:"LOW", riskPct:18, villageIds:["manuguru","rekapalli"],
      rainfall:"12 mm (24h)", riverLevel:"49.8 m", dangerLevel:"53.0 m", rateOfRise:"0 cm/hr",
      timeDetected:"3 days ago, 13:30 IST", lastUpdated:"2 days ago",
      expectedImpact:"No significant impact expected.",
      recommendedAction:"Routine monitoring only." },
  ],

  // ---------------- WEATHER ----------------
  weather: {
    current:{ rainfall:128, temperature:26, humidity:88, windSpeed:14, rainProbability:92 },
    hourly:[ // next 12 hours, mm rainfall
      { hour:"Now", rain:8 }, { hour:"1h", rain:11 }, { hour:"2h", rain:14 }, { hour:"3h", rain:12 },
      { hour:"4h", rain:9 }, { hour:"5h", rain:7 }, { hour:"6h", rain:6 }, { hour:"7h", rain:5 },
      { hour:"8h", rain:4 }, { hour:"9h", rain:3 }, { hour:"10h", rain:3 }, { hour:"11h", rain:2 },
    ],
    daily24h:[18,34,22,45,60,88,128], // last 7 days trend, matches dashboard chart
    forecast5day:[
      { label:"Today", rain:42, risk:"CRITICAL" },
      { label:"Mon", rain:31, risk:"HIGH" },
      { label:"Tue", rain:24, risk:"HIGH" },
      { label:"Wed", rain:12, risk:"MODERATE" },
      { label:"Thu", rain:8, risk:"MODERATE" },
      { label:"Fri", rain:2, risk:"LOW" },
    ],
  },

  // ---------------- RIVER MONITORING LOCATIONS ----------------
  riverLocations: [
    { id:"godavari-bhadrachalam", name:"Godavari — Bhadrachalam", current:54.8, normal:47.0, warning:52.0, danger:53.0, rateOfRise:"+0.6 m / 6 hr", status:"DANGER",
      history:[51.2,51.6,51.9,52.4,53.1,53.9,54.8] },
    { id:"godavari-kunavaram", name:"Godavari — Kunavaram", current:55.4, normal:47.4, warning:52.2, danger:53.2, rateOfRise:"+0.7 m / 6 hr", status:"DANGER",
      history:[51.8,52.2,52.7,53.3,54.0,54.7,55.4] },
    { id:"sabari-chinturu", name:"Sabari — Chinturu", current:53.8, normal:46.6, warning:51.6, danger:53.0, rateOfRise:"+0.4 m / 6 hr", status:"DANGER",
      history:[50.6,51.0,51.5,52.1,52.7,53.3,53.8] },
    { id:"sabari-vrpuram", name:"Sabari — V.R. Puram", current:53.4, normal:46.2, warning:51.2, danger:53.0, rateOfRise:"+0.3 m / 6 hr", status:"WARNING",
      history:[50.2,50.6,51.1,51.7,52.3,52.9,53.4] },
    { id:"godavari-manuguru", name:"Godavari — Manuguru", current:50.0, normal:45.8, warning:50.5, danger:52.5, rateOfRise:"+0.05 m / 6 hr", status:"NORMAL",
      history:[48.2,48.5,48.8,49.2,49.5,49.8,50.0] },
  ],

  // ---------------- FORECAST PERIODS ----------------
  forecastPeriods: {
    "6h":{ rainfall:34, riverLevel:55.3, risk:79, confidence:91 },
    "12h":{ rainfall:58, riverLevel:56.1, risk:85, confidence:84 },
    "24h":{ rainfall:81, riverLevel:57.0, risk:90, confidence:73 },
  },
  forecastTimeline:[
    { time:"+1h", rain:8, level:54.9, risk:73, note:"River rising steadily near Kunavaram" },
    { time:"+3h", rain:19, level:55.1, risk:78, note:"Rainfall band moving over upper catchment" },
    { time:"+6h", rain:34, level:55.3, risk:79, note:"Peak inflow expected from upstream gauges" },
    { time:"+12h", rain:58, level:56.1, risk:85, note:"Sustained heavy rainfall likely to continue" },
    { time:"+24h", rain:81, level:57.0, risk:90, note:"Cumulative rainfall may cross IMD red-alert threshold" },
  ],

  // ---------------- ANALYTICS ----------------
  analytics:{
    riskDistribution:{ CRITICAL:2, HIGH:4, MODERATE:3, LOW:5 },
    rainfallTrend:[18,34,22,45,60,88,128],
    riverLevelTrend:[51.2,51.6,51.9,52.4,53.1,53.9,54.8],
    alertTrend:[2,1,3,4,2,5,6], // alerts raised per day, last 7 days
    villageRiskDistribution:[ // matches villages list risk%, top 8 for chart readability
      { name:"Kunavaram", pct:92 }, { name:"Etapaka", pct:88 }, { name:"Chinturu", pct:71 },
      { name:"V.R. Puram", pct:66 }, { name:"Aswapuram", pct:60 }, { name:"Burgampahad", pct:44 },
      { name:"Yetapaka", pct:48 }, { name:"Manuguru", pct:19 },
    ],
    historicalComparison:{ labels:["2022","2023","2024","2025","2026"], floodEvents:[3,5,2,6,4] },
  },

  settings: {
    profile:{ name:"Ravi Sankar", role:"Duty Officer", email:"ravi.sankar@vdews.gov.in", phone:"+91 98xxxxxx21" },
    notifications:{ pushEnabled:true, criticalOnly:false, emailAlerts:true, smsAlerts:false },
    display:{ darkMode:false, compactCards:false },
  },
};

// ---- Helper lookups (pure functions, no mutation of DB except where noted) ----
const DataHelpers = {
  getVillage(id){ return DB.villages.find(v => v.id === id); },
  getAlert(id){ return DB.alerts.find(a => a.id === id); },
  getRiverLocation(id){ return DB.riverLocations.find(r => r.id === id); },
  villagesByIds(ids){ return ids.map(id => DB.villages.find(v => v.id === id)).filter(Boolean); },
  riskColorVar(level){
    switch((level||"").toUpperCase()){
      case "CRITICAL": return "var(--critical)";
      case "HIGH": return "var(--high)";
      case "MODERATE": return "var(--moderate)";
      case "LOW": return "var(--low)";
      default: return "var(--text-muted)";
    }
  },
  riskSoftVar(level){
    switch((level||"").toUpperCase()){
      case "CRITICAL": return "var(--critical-soft)";
      case "HIGH": return "var(--high-soft)";
      case "MODERATE": return "var(--moderate-soft)";
      case "LOW": return "var(--low-soft)";
      default: return "var(--surface)";
    }
  },
};

module.exports = DB;
