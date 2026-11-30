// Bandeau « Site de démonstration » (version GitHub Pages du projet SAÉ 301).
(function () {
  var es = (document.documentElement.lang || "fr").slice(0, 2) === "es";
  var texte = es ? "Sitio de demostración · datos ficticios" : "Site de démonstration · données fictives";
  var detail = es ? "Proyecto de estudiantes (SAÉ 301, BUT MMI). Lo que escribe se queda en este navegador."
                  : "Projet étudiant (SAÉ 301, BUT MMI). Ce que vous saisissez reste dans ce navigateur.";
  var plein = /(^|\/)(pitch|direct)\.html$/.test(location.pathname);
  var b = document.createElement("div");
  b.className = "bandeau-demo";
  b.setAttribute("role", "note");
  b.innerHTML = "<strong>" + texte + "</strong><span> — " + detail + "</span>";
  var css = "font:600 13px/1.4 'Atkinson Hyperlegible',Arial,sans-serif;color:#F3EDE0;background:#1F4D3A;z-index:9999;";
  b.style.cssText = plein
    ? css + "position:fixed;left:12px;bottom:12px;padding:6px 12px;border-radius:999px;opacity:.85;pointer-events:none;max-width:calc(100vw - 24px);"
    : css + "padding:6px 16px;text-align:center;";
  if (plein) b.querySelector("span").remove();
  function poser() { plein ? document.body.appendChild(b) : document.body.prepend(b); }
  document.body ? poser() : document.addEventListener("DOMContentLoaded", poser);
})();
