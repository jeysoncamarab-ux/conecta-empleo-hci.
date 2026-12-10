const screens = {
  student: { title: "¡Hola, estudiante!", subtitle: "Encuentra prácticas y tu primera oportunidad laboral." },
  professional: { title: "Oportunidades profesionales", subtitle: "Compara condiciones y elige tu siguiente paso." },
  career: { title: "Descubre tu potencial", subtitle: "Identifica tus habilidades y explora nuevos sectores." }
};

const navButtons = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".screen");
const title = document.querySelector("#page-title");
const subtitle = document.querySelector("#page-subtitle");
const toast = document.querySelector("#toast");

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(notify.timer);
  notify.timer = window.setTimeout(() => toast.classList.remove("show"), 2400);
}

function showScreen(name) {
  sections.forEach(section => section.classList.toggle("active", section.id === name + "-screen"));
  navButtons.forEach(button => {
    const active = button.dataset.screen === name;
    button.classList.toggle("active", active);
    button.setAttribute("aria-current", active ? "page" : "false");
  });
  title.textContent = screens[name].title;
  subtitle.textContent = screens[name].subtitle;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navButtons.forEach(button => button.addEventListener("click", () => showScreen(button.dataset.screen)));

document.querySelectorAll(".save-btn").forEach(button => {
  button.addEventListener("click", () => {
    button.classList.toggle("saved");
    button.textContent = button.classList.contains("saved") ? "♥" : "♡";
    notify(button.classList.contains("saved") ? "Oferta guardada en tus favoritos." : "Oferta eliminada de tus favoritos.");
  });
});

document.querySelectorAll(".apply-btn").forEach(button => {
  button.addEventListener("click", () => notify(button.textContent.trim() === "Postular" ? "¡Tu postulación está lista para continuar!" : "Se abrió el detalle de la oferta (demostración)."));
});

document.querySelector("#student-ai").addEventListener("click", () => {
  document.querySelector("#student-ai-result").textContent = "Te recomendamos Desarrollo web y Soporte TI según tu perfil.";
});

document.querySelector("#compare-ai").addEventListener("click", () => {
  document.querySelector("#compare-result").textContent = "La oferta B ofrece S/ 500 más al mes y modalidad remota. La decisión final depende de tus prioridades.";
});

document.querySelectorAll(".choose-offer").forEach(button => {
  button.addEventListener("click", () => notify(button.textContent.includes("A") ? "Seleccionaste la oferta A." : "Seleccionaste la oferta B."));
});

document.querySelector("#career-ai").addEventListener("click", () => {
  document.querySelector("#career-ai-result").textContent = "Siguiente paso sugerido: fortalecer programación con un curso inicial y crear un proyecto práctico.";
});

document.querySelector("#course-btn").addEventListener("click", () => notify("Curso seleccionado: Fundamentos de programación."));
document.querySelector("#edit-skills").addEventListener("click", () => notify("Edición de habilidades: función demostrativa."));

const searchInput = document.querySelector("#student-search");
const filterSelect = document.querySelector("#student-filter");
function filterJobs() {
  const term = searchInput.value.toLocaleLowerCase("es");
  const category = filterSelect.value;
  document.querySelectorAll("#student-jobs .job-card").forEach(card => {
    const text = card.textContent.toLocaleLowerCase("es");
    const matchesText = text.includes(term);
    const matchesCategory = category === "all" || text.includes(category.toLocaleLowerCase("es"));
    card.hidden = !(matchesText && matchesCategory);
  });
}
searchInput.addEventListener("input", filterJobs);
filterSelect.addEventListener("change", filterJobs);
