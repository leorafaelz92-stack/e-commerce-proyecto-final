"use strict";
// ============================================
// FUNCIONALIDAD DEL BUSCADOR
// ============================================
document.addEventListener("DOMContentLoaded", () => {
    const buscador = document.getElementById("buscador");
    if (buscador) {
        // Redirigir a productos cuando se presione Enter en el buscador del header
        buscador.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                const searchQuery = buscador.value.trim();
                if (searchQuery) {
                    window.location.href = `/Home/Productos?search=${encodeURIComponent(searchQuery)}`;
                }
                else {
                    window.location.href = "/Home/Productos";
                }
            }
        });
    }
    console.log("✓ Funcionalidad de búsqueda inicializada");
});
//# sourceMappingURL=search.js.map