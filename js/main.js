// MAISON SOLEIL interactions
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  document.querySelectorAll("[data-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  const dateInput = document.querySelector('input[name="date"]');
  if (dateInput) {
    const today = new Date();
    const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
    dateInput.min = localToday;
  }

  const reservationForm = document.querySelector("#reservation-form");
  if (reservationForm) {
    reservationForm.addEventListener("submit", event => {
      event.preventDefault();
      if (!reservationForm.reportValidity()) return;
      const data = new FormData(reservationForm);
      const guestName = data.get("name").trim();
      const success = reservationForm.querySelector(".form-success");
      success.textContent = `Thank you, ${guestName}. Your reservation request has been prepared. This demo does not send bookings yet — connect a form backend to receive it.`;
      reservationForm.reset();
      if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];
    });
  }
});
