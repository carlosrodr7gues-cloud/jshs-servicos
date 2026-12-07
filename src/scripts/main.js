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
      isOpen ? "Fechar menu" : "Abrir menu",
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

// ========================================
// ENVIO DE PEDIDOS PELO WHATSAPP
// ========================================

const contactForm = document.querySelector("#contact-form");
const whatsappButton = document.querySelector("#whatsapp-button");

if (contactForm && whatsappButton) {
  whatsappButton.addEventListener("click", () => {
    if (!contactForm.reportValidity()) {
      return;
    }

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const phone = document.querySelector("#phone").value.trim();
    const division = document.querySelector("#division");
    const message = document.querySelector("#message").value.trim();

    const divisionName = division.options[division.selectedIndex].text;

    const whatsappMessage = `
NOVO PEDIDO DE CONTACTO
JSHS SERVIÇOS, LDA.

Nome: ${name}
E-mail: ${email}
Telefone: ${phone || "Não informado"}
Área de interesse: ${divisionName}

Mensagem:
${message}
        `;

    const whatsappURL =
      "https://wa.me/244932423070?text=" + encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank");
  });
}
