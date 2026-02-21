// Banner de cookies: desaparece al aceptar o automáticamente a los 5 segundos.
// (Cumple el requisito del enunciado de "click o auto 5 segundos".)

(function () {
  const banner = document.getElementById("cookie-banner");
  const btn = document.getElementById("cookie-accept");

  if (!banner || !btn) return;

  const hide = () => {
    banner.style.display = "none";
  };

  btn.addEventListener("click", hide);

  // Auto-hide a los 5s
  window.setTimeout(hide, 5000);
})();