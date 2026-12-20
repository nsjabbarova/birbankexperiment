/* Shared floating bottom bar: Main · Bir · Payments · History · More
   Usage: <script src="nav.js" data-tab="bir"></script> just before </body>. */
(function () {
  "use strict";

  // shared theme (set from the profile page toggle)
  try {
    var th = localStorage.getItem("birtheme");
    document.documentElement.setAttribute("data-theme", th || "dark");
  } catch (e) {}

  var tab = (document.currentScript && document.currentScript.getAttribute("data-tab")) || "";

  var ICON = {
    main:     '<rect x="3" y="6" width="18" height="12" rx="4"/><path d="M3 11h18"/>',
    bir:      '<path d="M12 2l7 7-7 13L5 9z"/><path d="M5 9h14M9.5 9L12 2l2.5 7"/>',
    payments: '<path d="M4 7a2 2 0 0 1 2-2h11v3"/><rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="16.5" cy="13.5" r="1.1"/>',
    history:  '<rect x="4" y="5" width="16" height="16" rx="3.5"/><path d="M8 3v4M16 3v4M4 10h16"/>',
    market:   '<path d="M3 4h2l2.4 10.2a2 2 0 0 0 2 1.6h7.2a2 2 0 0 0 2-1.5L20 8H6.2"/><circle cx="10" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>',
    more:     '<rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/>'
  };
  // prototype variant: "a" = Birmarket in the bar (no More), "b" = More stays, Birmarket lives in Main services
  var variant = "b";
  try {
    var q = /[?&]v=([ab])\b/.exec(location.search);
    if (q) localStorage.setItem("bvariant", q[1]);
    variant = localStorage.getItem("bvariant") || "b";
  } catch (e) {}
  var LAST = variant === "a"
    ? { id: "market", label: "Birmarket", href: "bm.html" }
    : { id: "more",   label: "More",      href: "profile.html" };
  var ITEMS = [
    { id: "main",     label: "Main",     href: "main.html" },
    { id: "bir",      label: "Bir",      demo: true },
    { id: "payments", label: "Payments", demo: true },
    { id: "history",  label: "History",  demo: true },
    LAST
  ];

  var css = '' +
    '.bnav{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);width:min(402px,calc(100% - 24px));z-index:20;display:flex;align-items:center;padding:6px;border-radius:30px;' +
    'background:var(--glass,rgba(38,38,40,.88));backdrop-filter:blur(18px) saturate(1.4);-webkit-backdrop-filter:blur(18px) saturate(1.4);border:1px solid var(--line,rgba(232,120,138,.16));box-shadow:0 14px 34px -12px rgba(150,60,80,.35)}' +
    '.bnav a,.bnav button{flex:1;border:0;background:none;display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 2px 7px;border-radius:24px;font:inherit;font-size:11px;font-weight:700;color:var(--ink,#fff);opacity:.85;cursor:pointer;text-decoration:none;transition:background .2s,color .2s,transform .15s}' +
    '.bnav a:active,.bnav button:active{transform:scale(.92)}' +
    '.bnav svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
    '.bnav .on{background:var(--navon,#3b3b3e);color:var(--brand,#e8283f);opacity:1}' +
    '.bnav .on svg{stroke:var(--brand,#e8283f)}' +
    '.bnav-toast{position:fixed;left:50%;bottom:96px;transform:translate(-50%,30px);background:#2b1a20;color:#fff;padding:10px 18px;border-radius:99px;font-size:13.5px;font-weight:600;opacity:0;transition:.25s;z-index:90;pointer-events:none;max-width:90%;text-align:center}' +
    '.bnav-toast.show{opacity:1;transform:translate(-50%,0)}' +
    '@media (prefers-reduced-motion:reduce){.bnav *,.bnav-toast{transition:none!important}}';
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var nav = document.createElement("nav");
  nav.className = "bnav";
  nav.setAttribute("aria-label", "Main");
  nav.innerHTML = ITEMS.map(function (it) {
    var svg = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[it.id] + "</svg>";
    var on = it.id === tab;
    if (it.href) {
      return '<a href="' + it.href + '"' + (on ? ' class="on" aria-current="page"' : "") + ">" + svg + it.label + "</a>";
    }
    return '<button type="button" data-demo="' + it.label + '"' + (on ? ' class="on"' : "") + ">" + svg + it.label + "</button>";
  }).join("");
  document.body.appendChild(nav);

  var toast = document.createElement("div");
  toast.className = "bnav-toast";
  toast.setAttribute("role", "status");
  document.body.appendChild(toast);

  nav.addEventListener("click", function (e) {
    var b = e.target.closest("[data-demo]");
    if (!b) return;
    toast.textContent = b.getAttribute("data-demo") + ": demo screen";
    toast.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { toast.classList.remove("show"); }, 1800);
  });
})();
