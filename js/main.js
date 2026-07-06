/* =========================================================
   FREYA — main.js
   WhatsApp routing + selector de colores + interacciones UI
   ========================================================= */

(function () {
  "use strict";

  /* ---------------------------------------------------------
     1) CONFIG — EDITA AQUÍ el número de WhatsApp y mensajes
     --------------------------------------------------------- */
  const WHATSAPP_NUMBER = "51993003788"; // TODO: confirmar número definitivo (código de país + número, sin +, sin espacios)

  const WA_MESSAGES = {
    tejedora:
      "¡Hola FREYA! 🧶 Me encantaría sumarme al equipo como tejedora. " +
      "Quiero contarles sobre mi experiencia con el crochet y cómo puedo aportar.",
    b2c:
      "¡Hola! 🛍️ Estoy interesada/o en adquirir una pieza FREYA{PRODUCTO}. " +
      "¿Me podrían dar más información sobre disponibilidad, colores y precio?",
    b2b:
      "¡Hola! 🏢 Represento a una empresa y me gustaría conversar sobre llevar " +
      "productos FREYA a nuestra organización (ferias, regalos corporativos, Día de la Madre, activaciones, etc.). " +
      "¿Podemos coordinar una llamada?",
  };

  function buildWhatsAppLink(flow, productName) {
    let text = WA_MESSAGES[flow] || WA_MESSAGES.b2c;
    const productoTxt = productName ? ` (${productName})` : "";
    text = text.replace("{PRODUCTO}", productoTxt);
    const encoded = encodeURIComponent(text);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  }

  /* ---------------------------------------------------------
     2) Botones / enlaces que disparan WhatsApp
     --------------------------------------------------------- */
  document.querySelectorAll(".wa-trigger").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const flow = el.getAttribute("data-wa") || "b2c";
      const productName = el.getAttribute("data-product-name") || "";
      const url = buildWhatsAppLink(flow, productName);
      window.open(url, "_blank", "noopener");
    });
  });

  /* ---------------------------------------------------------
     3) Botón flotante de WhatsApp: abrir/cerrar menú
     --------------------------------------------------------- */
  const waFab = document.getElementById("waFab");
  const waToggle = document.getElementById("waToggle");

  if (waFab && waToggle) {
    waToggle.addEventListener("click", () => {
      waFab.classList.toggle("open");
    });

    document.addEventListener("click", (e) => {
      if (!waFab.contains(e.target)) waFab.classList.remove("open");
    });
  }

  /* ---------------------------------------------------------
     4) Selector de color (círculos) por producto
     --------------------------------------------------------- */
  document.querySelectorAll("[data-product]").forEach((card) => {
    const img = card.querySelector("[data-role='product-image']");
    const swatchWrap = card.querySelector("[data-swatches]");
    const label = card.querySelector("[data-color-name]");
    if (!img || !swatchWrap) return;

    swatchWrap.querySelectorAll(".swatch").forEach((swatch) => {
      swatch.addEventListener("click", () => {
        // estado activo
        swatchWrap.querySelectorAll(".swatch").forEach((s) => s.classList.remove("active"));
        swatch.classList.add("active");

        // imagen + filtro (para colores simulados sin foto real aún)
        const newImg = swatch.getAttribute("data-img");
        const filter = swatch.getAttribute("data-filter") || "none";
        const colorName = swatch.getAttribute("aria-label")?.replace("Color ", "") || "";

        if (newImg && img.getAttribute("src") !== newImg) {
          img.style.opacity = "0";
          setTimeout(() => {
            img.setAttribute("src", newImg);
            img.style.filter = filter;
            img.style.opacity = "1";
          }, 120);
        } else {
          img.style.filter = filter;
        }

        if (label) label.textContent = colorName;
      });
    });
  });

  /* ---------------------------------------------------------
     5) Header: sombra al hacer scroll
     --------------------------------------------------------- */
  const header = document.getElementById("siteHeader");
  const onScroll = () => {
    if (window.scrollY > 24) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  };
  window.addEventListener("scroll", onScroll);
  onScroll();

  /* ---------------------------------------------------------
     6) Menú móvil
     --------------------------------------------------------- */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      navToggle.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
    });
    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.textContent = "☰";
      })
    );
  }

  /* ---------------------------------------------------------
     7) Reveal on scroll (animación de entrada)
     --------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  /* ---------------------------------------------------------
     8) Año dinámico en footer
     --------------------------------------------------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
