class ApiService {
    constructor(baseUrl = "http://localhost:3000") {
        this.baseUrl = baseUrl;
    }

    // Get - Obtener todas las categorías
    async getCategories() {
        const respuesta = await fetch(`${this.baseUrl}/categories`);
        if (!respuesta.ok) {
            throw new Error("Error al obtener las categorías");
        }
        return await respuesta.json();
    }

    // Get - Obtener el detalle de una categoría junto con sus sitios
    async getCategoryById(id) {
        const respuesta = await fetch(`${this.baseUrl}/categories/${id}`);
        if (!respuesta.ok) {
            throw new Error("Error al obtener los detalles de la categoría");
        }
        return await respuesta.json();
    }

    // Post - Crear una nueva categoría
    async createCategory(name) {
        const respuesta = await fetch(`${this.baseUrl}/categories`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name })
        });
        if (!respuesta.ok) {
            throw new Error("Error al crear la categoría");
        }
        return await respuesta.json();
    }

    // Delete - Eliminar una categoría por ID
    async deleteCategory(id) {
        const respuesta = await fetch(`${this.baseUrl}/categories/${id}`, {
            method: "DELETE"
        });
        if (!respuesta.ok) {
            throw new Error("Error al eliminar la categoría");
        }
    }

    // Post - Crear un nuevo sitio dentro de una categoría
    async createSite(categoryId, siteData) {
        const respuesta = await fetch(`${this.baseUrl}/categories/${categoryId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(siteData)
        });
        if (!respuesta.ok) {
            throw new Error("Error al guardar el sitio");
        }
        return await respuesta.json();
    }

    // Delete - Eliminar un sitio por ID
    async deleteSite(id) {
        const respuesta = await fetch(`${this.baseUrl}/sites/${id}`, {
            method: "DELETE"
        });
        if (!respuesta.ok) {
            throw new Error("Error al eliminar el sitio");
        }
    }
}

// Instancia global lista para usar en index.js y site.js
const api = new ApiService();