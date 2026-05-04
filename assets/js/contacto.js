function validar() {
  // Variable con getElementById (requisito de la tarea)
  let nombre = document.getElementById("nombre").value;

  // Condicional if/else (requisito de la tarea)
  if (nombre.trim() === "") {
    alert("Error: el campo nombre está vacío.");
    return false;
  } else {
    alert("Hola " + nombre + ", tu mensaje fue enviado.");
    return true;
  }
}

const form = document.getElementById("form-contacto");
const btnEnviar = document.getElementById("btnEnviar");
const alertOk = document.getElementById("alert-ok");

// Conectar con addEventListener("click", ...) (requisito de la tarea)
if (btnEnviar) {
  btnEnviar.addEventListener("click", function (event) {
    event.preventDefault();

    // Activa mensajes de validación Bootstrap (por campo)
    if (form) form.classList.add("was-validated");

    const okNombre = validar();
    const okFormulario = form ? form.checkValidity() : false;

    // Si todo está bien, mostramos confirmación
    if (okNombre && okFormulario) {
      if (alertOk) alertOk.classList.remove("d-none");

      // Opcional: limpiar el formulario
      if (form) form.reset();
      if (form) form.classList.remove("was-validated");
    }
  });
}

// Modal confirmar cita
const btnConfirmarCita = document.getElementById("btnConfirmarCita");
if (btnConfirmarCita) {
  btnConfirmarCita.addEventListener("click", () => {
    alert("Cita solicitada. Te contactaremos para confirmar.");
  });
}

// Toast informativo
document.addEventListener("DOMContentLoaded", () => {
  const toastEl = document.getElementById("toastInfo");
  if (toastEl) {
    const t = new bootstrap.Toast(toastEl, { delay: 5000 });
    t.show();
  }
});