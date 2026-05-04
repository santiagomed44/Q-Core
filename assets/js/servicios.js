// ====== REQUISITO TAREA 3 (servicios.html) ======
// Seleccionar elementos con clase list-group-item, recorrer y modificar estilo + contenido
const items = document.getElementsByClassName("list-group-item");

// Tomar el color corporativo desde CSS variables (si existe)
const primary =
  getComputedStyle(document.documentElement).getPropertyValue("--qcore-primary").trim() || "#0B66C3";

for (let i = 0; i < items.length; i++) {
  items[i].style.color = primary;
  // Cambia el contenido (requisito): agrega prefijo "Servicio X —"
  items[i].textContent = "Servicio " + (i + 1) + " — " + items[i].textContent;
}

