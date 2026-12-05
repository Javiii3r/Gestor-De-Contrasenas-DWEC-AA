// 1. PARÁMETROS DE URL Y REFERENCIAS AL DOM
const params = new URLSearchParams(window.location.search);
const categoryId = params.get("categoryId");

const formSite = document.getElementById("form-site");
const inputName = document.getElementById("site-name");
const inputUrl = document.getElementById("site-url");
const inputUser = document.getElementById("site-user");
const inputPassword = document.getElementById("site-password");
const inputDescription = document.getElementById("site-description");
const errorSite = document.getElementById("error-site");
const btnCancelar = document.getElementById("btn-cancelar-site");
const btnGenerarPass = document.getElementById("btn-generar-pass");
const btnVerPass = document.getElementById("btn-ver-pass");

if (!categoryId) {
  window.location.href = "index.html";
}

// 2. GENERADOR DE CONTRASEÑA SEGURA Y VISIBILIDAD
function generarPasswordSegura(longitud = 12) {
  const mayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const minusculas = "abcdefghijklmnopqrstuvwxyz";
  const numeros = "0123456789";
  const simbolos = "!@#$%&*_-+=?";
  const todos = mayusculas + minusculas + numeros + simbolos;

  let passwordArray = [
    mayusculas[Math.floor(Math.random() * mayusculas.length)],
    minusculas[Math.floor(Math.random() * minusculas.length)],
    numeros[Math.floor(Math.random() * numeros.length)],
    simbolos[Math.floor(Math.random() * simbolos.length)],
  ];

  for (let i = passwordArray.length; i < longitud; i++) {
    passwordArray.push(todos[Math.floor(Math.random() * todos.length)]);
  }

  passwordArray.sort(() => Math.random() - 0.5);

  return passwordArray.join("");
}

btnGenerarPass.addEventListener("click", () => {
  inputPassword.value = generarPasswordSegura(12);
  inputPassword.type = "text";
  btnVerPass.innerText = "Ocultar";
});

btnVerPass.addEventListener("click", () => {
  if (inputPassword.type === "password") {
    inputPassword.type = "text";
    btnVerPass.innerText = "Ocultar";
  } else {
    inputPassword.type = "password";
    btnVerPass.innerText = "Mostrar";
  }
});

// 3. EVENTOS DEL FORMULARIO (CANCELAR Y GUARDAR)
btnCancelar.addEventListener("click", () => {
  window.location.href = "index.html";
});

formSite.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const name = inputName.value.trim();
  const url = inputUrl.value.trim();
  const user = inputUser.value.trim();
  const password = inputPassword.value.trim();
  const description = inputDescription.value.trim();

  if (name === "" || user === "" || password === "") {
    errorSite.innerText =
      "Los campos Nombre, User y Password son obligatorios.";
    return;
  }

  try {
    await api.createSite(categoryId, {
      name,
      url,
      user,
      password,
      description,
    });
    window.location.href = "index.html";
  } catch (error) {
    console.error("Error:", error);
    errorSite.innerText =
      "No se pudo guardar el sitio. Revisa la conexión con el servidor.";
  }
});
