// ==========================================================================
// CONFIGURACIÓN GLOBAL DE VERSIÓN
// ==========================================================================
const version = {
    version: 0,
    subversion: 4,
    subsubversion: 0 // Cambia esto a > 0 (ej. 4) para que aparezca como v0.2.4
};

function actualizarVersionWeb() {
    // Construye la base (ej. "v0.2")
    let textoVersion = `v${version.version}.${version.subversion}`;

    // Si subsubversion es mayor a 0, lo añade al final (ej. "v0.2.4")
    if (version.subsubversion > 0) {
        textoVersion += `.${version.subsubversion}`;
    }

    // Busca todos los elementos con la clase .header-version y actualiza su texto
    const elementosVersion = document.querySelectorAll('.header-version');
    elementosVersion.forEach(el => {
        el.textContent = textoVersion;
    });
}

// Ejecutar automáticamente cuando el HTML termine de cargar
document.addEventListener('DOMContentLoaded', () => {
    actualizarVersionWeb();
});

// ==========================================================================
// DATOS DE PERSONAJES (Tu código existente)
// ==========================================================================
const datosPersonajes = {
    rob: {
        nombre: "Rob",
        rol: "Protagonista",
        descripcion: "Información detallada, biografía, habilidades y trasfondo de Rob..."
    },
    km: {
        nombre: "K.M.",
        rol: "Protagonista",
        descripcion: "Información detallada, biografía, habilidades y trasfondo de K.M..."
    }
};

function cargarLore(personajeKey) {
    const personaje = datosPersonajes[personajeKey];
    alert(`Cargando expediente de ${personaje.nombre}:\n${personaje.descripcion}`);
    // Aquí luego podemos hacer que despliegue un modal o cambie la vista
}