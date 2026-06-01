"use strict";
// ============================================
// SISTEMA DE MODO OSCURO
// ============================================
document.addEventListener("DOMContentLoaded", () => {
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    const html = document.documentElement;
    // Detectar tema guardado o preferencia del sistema
    const initializeTheme = () => {
        const savedTheme = localStorage.getItem("theme");
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        // Si hay tema guardado, usarlo; si no, usar preferencia del sistema
        const isDarkMode = savedTheme === "dark" || (savedTheme === null && prefersDark);
        if (isDarkMode) {
            enableDarkMode();
        }
        else {
            disableDarkMode();
        }
    };
    // Activar modo oscuro
    const enableDarkMode = () => {
        html.classList.add("transitioning");
        html.classList.add("dark-mode");
        if (themeToggle) {
            themeToggle.classList.add("dark-mode");
        }
        if (themeIcon) {
            themeIcon.src = themeIcon.src.replace("icons8-sun-50.png", "icons8-luna-creciente-96.png");
            themeIcon.alt = "Cambiar a modo claro";
        }
        localStorage.setItem("theme", "dark");
        console.log("✓ Modo oscuro activado - LocalStorage guardado");
        setTimeout(() => {
            html.classList.remove("transitioning");
        }, 300);
    };
    // Desactivar modo oscuro
    const disableDarkMode = () => {
        html.classList.add("transitioning");
        html.classList.remove("dark-mode");
        if (themeToggle) {
            themeToggle.classList.remove("dark-mode");
        }
        if (themeIcon) {
            themeIcon.src = themeIcon.src.replace("icons8-luna-creciente-96.png", "icons8-sun-50.png");
            themeIcon.alt = "Cambiar a modo oscuro";
        }
        localStorage.setItem("theme", "light");
        console.log("✓ Modo claro activado - LocalStorage guardado");
        setTimeout(() => {
            html.classList.remove("transitioning");
        }, 300);
    };
    // Alternar tema
    const toggleTheme = () => {
        if (html.classList.contains("dark-mode")) {
            disableDarkMode();
        }
        else {
            enableDarkMode();
        }
    };
    // Event listeners
    if (themeToggle) {
        themeToggle.addEventListener("click", toggleTheme);
        themeToggle.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleTheme();
            }
        });
    }
    // Detectar cambios en preferencia del sistema
    window
        .matchMedia("(prefers-color-scheme: dark)")
        .addEventListener("change", (e) => {
        if (!localStorage.getItem("theme")) {
            if (e.matches) {
                enableDarkMode();
            }
            else {
                disableDarkMode();
            }
        }
    });
    // Inicializar el tema
    initializeTheme();
    // Verificar estado actual
    console.log("LocalStorage - Tema actual:", localStorage.getItem("theme") ||
        "no establecido (usa preferencia del sistema)");
});
//# sourceMappingURL=dark-mode.js.map