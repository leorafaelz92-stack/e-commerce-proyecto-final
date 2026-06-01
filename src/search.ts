// ============================================
// FUNCIONALIDAD DEL BUSCADOR
// ============================================

interface SearchHandler {
  handleSearch(): void;
}

document.addEventListener("DOMContentLoaded", (): void => {
  const buscador = document.getElementById(
    "buscador",
  ) as HTMLInputElement | null;

  if (buscador) {
    // Redirigir a productos cuando se presione Enter en el buscador del header
    buscador.addEventListener("keypress", (e: KeyboardEvent): void => {
      if (e.key === "Enter") {
        e.preventDefault();
        const searchQuery: string = buscador.value.trim();

        if (searchQuery) {
          window.location.href = `/Home/Productos?search=${encodeURIComponent(searchQuery)}`;
        } else {
          window.location.href = "/Home/Productos";
        }
      }
    });
  }

  console.log("✓ Funcionalidad de búsqueda inicializada");
});
