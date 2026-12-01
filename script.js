document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();

  // Menu mobile accessible
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const opened = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!opened));
      toggle.setAttribute("aria-label", opened ? "Ouvrir le menu" : "Fermer le menu");
      nav.classList.toggle("is-open", !opened);
    });
    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Ouvrir le menu");
      });
    });
  }

  // Préselection du service lorsqu'on arrive depuis une carte tarif/service
  const params = new URLSearchParams(window.location.search);
  const serviceSelect = document.getElementById("service");
  const requestedService = params.get("service");
  if (serviceSelect && requestedService) {
    const option = Array.from(serviceSelect.options).find(opt => opt.text.toLowerCase() === requestedService.toLowerCase());
    if (option) serviceSelect.value = option.value;
  }

  const form = document.getElementById("quote-form");
  const status = document.getElementById("form-status");
  const emailAddress = "jeanelieyvankoffi@gmail.com";
  const whatsappNumber = "2550172258803";

  function getFormData() {
    if (!form) return null;
    if (!form.reportValidity()) return null;
    const data = new FormData(form);
    return {
      name: data.get("name").trim(),
      email: data.get("email").trim(),
      phone: (data.get("phone") || "Non renseigné").trim(),
      service: data.get("service"),
      budget: data.get("budget"),
      deadline: data.get("deadline"),
      message: data.get("message").trim()
    };
  }

  function makeMessage(d) {
    return [
      "Bonjour Jean Elie,",
      "",
      "Je souhaite demander un devis.",
      "Nom : " + d.name,
      "E-mail : " + d.email,
      "Téléphone : " + d.phone,
      "Service : " + d.service,
      "Budget : " + d.budget,
      "Délai : " + d.deadline,
      "",
      "Description du projet :",
      d.message
    ].join("\n");
  }

  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const data = getFormData();
      if (!data) return;
      const subject = encodeURIComponent("Demande de devis - " + data.service);
      const body = encodeURIComponent(makeMessage(data));
      if (status) status.textContent = "Votre application e-mail va s'ouvrir avec votre demande préremplie. Vérifiez puis envoyez le message.";
      window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
    });

    const whatsappButton = document.getElementById("send-whatsapp");
    if (whatsappButton) {
      whatsappButton.addEventListener("click", () => {
        const data = getFormData();
        if (!data) return;
        if (status) status.textContent = "WhatsApp va s'ouvrir avec votre demande préremplie. Vérifiez puis envoyez le message.";
        const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(makeMessage(data))}`;
        window.open(url, "_blank", "noopener,noreferrer");
      });
    }
  }

  // Copier le numéro Wave : le visiteur effectue ensuite lui-même le transfert dans Wave.
  document.querySelectorAll("[data-copy]").forEach(button => {
    button.addEventListener("click", async () => {
      const value = button.getAttribute("data-copy");
      try {
        await navigator.clipboard.writeText(value);
        button.textContent = "Numéro copié ✓";
      } catch {
        button.textContent = "Numéro : " + value;
      }
    });
  });
});
