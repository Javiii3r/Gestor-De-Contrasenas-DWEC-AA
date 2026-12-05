// 1. PARÁMETROS DE URL Y REFERENCIAS AL DOM
const params = new URLSearchParams(window.location.search);
const categoryId = params.get("categoryId");

const formSite = document.getElementById("form-site");
const inputName = document.getElementById("site-name");
const inputUrl = document.getElementById("site-url");
const inputUser = document.getElementById("site-user");
const inputPassword = document.getElementById("site-password");
const errorSite = document.getElementById("error-site");
const btnCancelar = document.getElementById("btn-cancelar-site");

if (!categoryId) {
  window.location.href = "index.html";
}

// 2. EVENTOS DEL FORMULARIO (CANCELAR Y GUARDAR)
btnCancelar.addEventListener("click", () => {
  window.location.href = "index.html";
});

formSite.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const name = inputName.value.trim();
  const url = inputUrl.value.trim();
  const user = inputUser.value.trim();
  const password = inputPassword.value.trim();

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
    });
    window.location.href = "index.html";
  } catch (error) {
    console.error("Error:", error);
    errorSite.innerText =
      "No se pudo guardar el sitio. Revisa la conexión con el servidor.";
  }
});
