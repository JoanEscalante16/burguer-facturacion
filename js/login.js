// HU-03: validación de credenciales del login
// Usuarios de demostración (en un sistema real esto vendría de un servidor)
const USUARIOS = [
  { usuario: "admin", clave: "1234", nombre: "Administrador" },
  { usuario: "cajero", clave: "2026", nombre: "Cajero" }
];

const form = document.getElementById("loginForm");
const inputUsuario = document.getElementById("usuario");
const inputClave = document.getElementById("clave");
const mensajeError = document.getElementById("mensajeError");

function mostrarError(texto, campos) {
  mensajeError.textContent = texto;
  inputUsuario.classList.remove("invalido");
  inputClave.classList.remove("invalido");
  campos.forEach(function (campo) {
    campo.classList.add("invalido");
  });
}

form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const usuario = inputUsuario.value.trim();
  const clave = inputClave.value;

  // Campos vacíos
  if (usuario === "" || clave === "") {
    const vacios = [];
    if (usuario === "") vacios.push(inputUsuario);
    if (clave === "") vacios.push(inputClave);
    mostrarError("Por favor completa todos los campos.", vacios);
    return;
  }

  // Credenciales
  const encontrado = USUARIOS.find(function (u) {
    return u.usuario === usuario && u.clave === clave;
  });

  if (!encontrado) {
    mostrarError("Usuario o contraseña incorrectos.", [inputUsuario, inputClave]);
    return;
  }

  // Éxito: guardar sesión y redirigir a la pantalla de inicio
  sessionStorage.setItem("sesionNombre", encontrado.nombre);
  window.location.href = "inicio.html";
});
