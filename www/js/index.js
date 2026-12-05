// 1. REFERENCIAS AL DOM
const btnCrearCategoria = document.getElementById("btn-crear-categoria");
const modalCategoria = document.getElementById("categoria-modal");
const inputNombre = document.getElementById("nombre-categoria");
const errorNombre = document.getElementById("error-nombre-categoria");
const btnCancelar = document.getElementById("btn-cancelar-categoria");
const btnGuardar = document.getElementById("btn-guardar-categoria");
const listaCategorias = document.getElementById("lista-categorias");

// 2. EVENTOS DEL MODAL
btnCrearCategoria.addEventListener("click", () => {
    inputNombre.value = "";
    errorNombre.innerText = "";
    modalCategoria.classList.remove("oculto");
});

btnCancelar.addEventListener("click", () => {
    modalCategoria.classList.add("oculto");
});

// 3. CARGA INICIAL DE CATEGORÍAS
async function cargarCategorias() {
    try {
        const categorias = await api.getCategories();
        listaCategorias.innerHTML = "";

        categorias.forEach(categoria => {
            const li = document.createElement("li");
            li.innerText = categoria.name;
            listaCategorias.appendChild(li);
        });
    } catch (error) {
        console.error("Error al cargar las categorías:", error);
    }
}

cargarCategorias();

// 4. VALIDACIÓN Y CREACIÓN DE CATEGORÍA
btnGuardar.addEventListener("click", async () => {
    const nombre = inputNombre.value.trim();

    if (nombre === "") {
        errorNombre.innerText = "El nombre de la categoría no puede estar vacío.";
        return;
    }

    const itemsActuales = Array.from(listaCategorias.querySelectorAll("li"));
    const yaExiste = itemsActuales.some(li => li.innerText.toLowerCase() === nombre.toLowerCase());
    if (yaExiste) {
        errorNombre.innerText = "Ya existe una categoría con ese nombre.";
        return;
    }

    try {
        await api.createCategory(nombre);
        modalCategoria.classList.add("oculto");
        cargarCategorias();
    } catch (error) {
        console.error("Error al guardar la categoría:", error);
        errorNombre.innerText = "Error al guardar la categoría. Inténtalo de nuevo.";
    }
});