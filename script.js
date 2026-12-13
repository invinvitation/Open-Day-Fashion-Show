// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Countdown to the first day of the event (Alexandria local time, UTC+2).
const eventDate = new Date("2027-01-10T12:00:00+02:00").getTime();
const countdownElements = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};

function updateCountdown() {
  const distance = eventDate - Date.now();

  if (distance <= 0) {
    Object.values(countdownElements).forEach((element) => element.textContent = "00");
    document.querySelector(".countdown-section h2").innerHTML = "The event <em>is here.</em>";
    return;
  }

  countdownElements.days.textContent = String(Math.floor(distance / 86400000)).padStart(2, "0");
  countdownElements.hours.textContent = String(Math.floor((distance % 86400000) / 3600000)).padStart(2, "0");
  countdownElements.minutes.textContent = String(Math.floor((distance % 3600000) / 60000)).padStart(2, "0");
  countdownElements.seconds.textContent = String(Math.floor((distance % 60000) / 1000)).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// WhatsApp RSVP
const rsvpForm = document.getElementById("rsvpForm");
const formHint = document.getElementById("formHint");
const academyWhatsApp = "201110426173";

rsvpForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const guestName = document.getElementById("guestName").value.trim();
  const guestPhone = document.getElementById("guestPhone").value.trim();
  const attendanceDay = document.getElementById("attendanceDay").value;

  if (!guestName || !attendanceDay) {
    formHint.textContent = "Please enter your name and select an attendance date.";
    return;
  }

  const message = [
    "Hello AS Fashion Academy!",
    "I'd like to confirm my attendance at the Open Day & Fashion Show.",
    `Name: ${guestName}`,
    guestPhone ? `Phone: ${guestPhone}` : "",
    `Attendance: ${attendanceDay}`,
    "Thank you!"
  ].filter(Boolean).join("\n");

  const whatsappUrl = `https://wa.me/${academyWhatsApp}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  formHint.textContent = "WhatsApp opened. Please send the message to complete your RSVP.";
});

// Reveal sections as they enter the viewport
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}
