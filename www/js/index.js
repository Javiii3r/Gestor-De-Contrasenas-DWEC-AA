// 1. REFERENCIAS AL DOM Y ESTADO GLOBAL
const btnCrearCategoria = document.getElementById("btn-crear-categoria");
const modalCategoria = document.getElementById("categoria-modal");
const inputNombre = document.getElementById("nombre-categoria");
const selectIcono = document.getElementById("icono-categoria");
const errorNombre = document.getElementById("error-nombre-categoria");
const btnCancelar = document.getElementById("btn-cancelar-categoria");
const btnGuardar = document.getElementById("btn-guardar-categoria");
const btnCrearSitio = document.getElementById("btn-crear-sitio");
const listaCategorias = document.getElementById("lista-categorias");
const listaWebs = document.getElementById("lista-webs");

let categoriaSeleccionadaId = null;

// 2. EVENTOS DE NAVEGACIÓN Y MODAL
btnCrearCategoria.addEventListener("click", () => {
  inputNombre.value = "";
  selectIcono.value = "📁";
  errorNombre.innerText = "";
  modalCategoria.classList.remove("oculto");
});

btnCancelar.addEventListener("click", () => {
  modalCategoria.classList.add("oculto");
});

btnCrearSitio.addEventListener("click", () => {
  if (!categoriaSeleccionadaId) {
    alert("Primero debes seleccionar una categoría de la lista.");
    return;
  }
  window.location.href = `site.html?categoryId=${categoriaSeleccionadaId}`;
});

// 3. CARGA Y BORRADO DE CATEGORÍAS
async function cargarCategorias() {
  try {
    const categorias = await api.getCategories();
    listaCategorias.innerHTML = "";
    const iconosGuardados =
      JSON.parse(localStorage.getItem("iconosCategorias")) || {};

    categorias.forEach((categoria) => {
      const li = document.createElement("li");

      const spanNombre = document.createElement("span");
      const icono = iconosGuardados[categoria.id] || "📁";
      spanNombre.dataset.nombre = categoria.name;
      spanNombre.innerText = `${icono} ${categoria.name}`;

      const btnEliminar = document.createElement("button");
      btnEliminar.innerText = "X";
      btnEliminar.type = "button";

      li.addEventListener("click", () => {
        categoriaSeleccionadaId = categoria.id;
        cargarSites(categoria.id);
      });

      btnEliminar.addEventListener("click", async (evento) => {
        evento.stopPropagation();
        try {
          await api.deleteCategory(categoria.id);

          delete iconosGuardados[categoria.id];
          localStorage.setItem(
            "iconosCategorias",
            JSON.stringify(iconosGuardados),
          );

          if (categoriaSeleccionadaId === categoria.id) {
            categoriaSeleccionadaId = null;
            listaWebs.innerHTML = "";
          }
          cargarCategorias();
        } catch (error) {
          console.error("Error al eliminar la categoría:", error);
        }
      });

      li.appendChild(spanNombre);
      li.appendChild(btnEliminar);
      listaCategorias.appendChild(li);
    });
  } catch (error) {
    console.error("Error al cargar las categorías:", error);
  }
}

// 4. LISTADO Y BORRADO DE SITIOS POR CATEGORÍA
async function cargarSites(categoriaId) {
  try {
    const categoriaDetalle = await api.getCategoryById(categoriaId);
    listaWebs.innerHTML = "";

    if (!categoriaDetalle.sites || categoriaDetalle.sites.length === 0) {
      const trVacio = document.createElement("tr");
      const tdVacio = document.createElement("td");
      tdVacio.colSpan = 4;
      tdVacio.innerText = "No hay sitios guardados en esta categoría.";
      trVacio.appendChild(tdVacio);
      listaWebs.appendChild(trVacio);
      return;
    }

    categoriaDetalle.sites.forEach((site) => {
      const tr = document.createElement("tr");

      const tdSitio = document.createElement("td");
      tdSitio.innerText = site.name;

      const tdUser = document.createElement("td");
      tdUser.innerText = site.user;

      const tdFecha = document.createElement("td");
      tdFecha.innerText = new Date(site.createdAt).toLocaleDateString();

      const tdAcciones = document.createElement("td");

      if (site.url) {
        const btnAbrir = document.createElement("button");
        btnAbrir.innerText = "Abrir URL";
        btnAbrir.type = "button";
        btnAbrir.addEventListener("click", () => {
          window.open(site.url, "_blank");
        });
        tdAcciones.appendChild(btnAbrir);
      }

      const btnEliminarSite = document.createElement("button");
      btnEliminarSite.innerText = "Eliminar";
      btnEliminarSite.type = "button";
      btnEliminarSite.addEventListener("click", async () => {
        try {
          await api.deleteSite(site.id);
          cargarSites(categoriaId);
        } catch (error) {
          console.error("Error al eliminar el sitio:", error);
        }
      });
      tdAcciones.appendChild(btnEliminarSite);

      tr.appendChild(tdSitio);
      tr.appendChild(tdUser);
      tr.appendChild(tdFecha);
      tr.appendChild(tdAcciones);
      listaWebs.appendChild(tr);
    });
  } catch (error) {
    console.error("Error al cargar los sites:", error);
  }
}

cargarCategorias();

// 5. VALIDACIÓN Y CREACIÓN DE CATEGORÍA
btnGuardar.addEventListener("click", async () => {
  const nombre = inputNombre.value.trim();

  if (nombre === "") {
    errorNombre.innerText = "El nombre de la categoría no puede estar vacío.";
    return;
  }

  const itemsActuales = Array.from(listaCategorias.querySelectorAll("li"));
  const yaExiste = itemsActuales.some(
    (li) =>
      li.querySelector("span").dataset.nombre.toLowerCase() ===
      nombre.toLowerCase(),
  );
  if (yaExiste) {
    errorNombre.innerText = "Ya existe una categoría con ese nombre.";
    return;
  }

  try {
    const nuevaCategoria = await api.createCategory(nombre);

    const iconosGuardados =
      JSON.parse(localStorage.getItem("iconosCategorias")) || {};
    iconosGuardados[nuevaCategoria.id] = selectIcono.value;
    localStorage.setItem("iconosCategorias", JSON.stringify(iconosGuardados));

    modalCategoria.classList.add("oculto");
    cargarCategorias();
  } catch (error) {
    console.error("Error al guardar la categoría:", error);
    errorNombre.innerText =
      "Error al guardar la categoría. Inténtalo de nuevo.";
  }
});
