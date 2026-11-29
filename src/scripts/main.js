
// ========================================
// MENU DE NAVEGAÇÃO PARA TELEMÓVEIS
// ========================================

const menuButton = document.querySelector(".mobile-menu-button");
const mainNavigation = document.querySelector(".main-nav");

if (menuButton && mainNavigation) {

    menuButton.addEventListener("click", () => {

        const isOpen = mainNavigation.classList.toggle("is-open");

        menuButton.setAttribute("aria-expanded", String(isOpen));

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Fechar menu" : "Abrir menu"
        );

    });

    // Fechar o menu depois de seleccionar uma ligação
    mainNavigation.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            mainNavigation.classList.remove("is-open");

            menuButton.setAttribute("aria-expanded", "false");

            menuButton.setAttribute("aria-label", "Abrir menu");

        });

    });

}