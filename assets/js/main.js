// Año dinámico
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Cookies (simple)
const banner = document.getElementById("cookieBanner");
const btnOk = document.getElementById("btnCookiesAceptar");
const btnNo = document.getElementById("btnCookiesRechazar");

function ocultarBanner(){
  if (banner) banner.style.display = "none";
}

if (btnOk) btnOk.addEventListener("click", ocultarBanner);
if (btnNo) btnNo.addEventListener("click", ocultarBanner);