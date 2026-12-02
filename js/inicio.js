// HU-05: saludo con el nombre del usuario y cierre de sesión
const nombre = sessionStorage.getItem("sesionNombre");

// Si no hay sesión activa, se vuelve al login
if (!nombre) {
  window.location.href = "login.html";
}

document.getElementById("saludo").textContent = "Hola, " + nombre;

document.getElementById("btnSalir").addEventListener("click", function () {
  sessionStorage.removeItem("sesionNombre");
  window.location.href = "login.html";
});
