const $ = (selector) => document.querySelector(selector);
const shots = {
  produccion: ["Producción", $("#display").alt, $("#summary").textContent],
  lista: [
    "Vista de lista",
    "Tareas por etapa, prioridad, responsable y fecha",
    "La misma información en filas. Es más fácil comparar fechas y responsables sin abrir cada tarjeta.",
  ],
  seguimiento: [
    "Seguimiento comercial",
    "Lista de interesados junto al historial de un contacto",
    "La ficha mantiene la conversación junto al próximo contacto. Cuando se concreta una venta, el equipo puede crear la tarea desde aquí.",
  ],
  revision: [
    "Entrega",
    "Vista de revisión con opciones para aprobar o pedir cambios",
    "El cliente recibe un enlace a la versión publicada. Puede pedir cambios sin ver comentarios internos ni acceder al tablero.",
  ],
  movil: ["Producción en móvil", "Kanban en pantalla táctil"],
  aprobada: ["Vista del cliente", "Confirmación de la entrega en el móvil"],
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let current = "produccion";
const path = (id) => "assets/" + id + ".webp";
const steps = [...document.querySelectorAll(".steps button")];
function choose(step) {
  if (current === step.dataset.img) return;
  current = step.dataset.img;
  steps.forEach((el) => el.setAttribute("aria-pressed", el === step));
  const img = $("#display");
  img.src = path(current);
  img.alt = shots[current][1];
  $(".screen").href = img.src;
  $("#summary").textContent = shots[current][2];
  if (!reduced.matches)
    img.animate(
      [
        { opacity: 0.4, transform: "translateY(4px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 260, easing: "ease-out" },
    );
}
steps.forEach((step, i) => {
  step.onclick = () => choose(step);
  step.onkeydown = (e) => {
    const direction = {
      ArrowRight: 1,
      ArrowDown: 1,
      ArrowLeft: -1,
      ArrowUp: -1,
    }[e.key];
    if (!direction) return;
    e.preventDefault();
    const next = steps[(i + direction + steps.length) % steps.length];
    next.focus();
    choose(next);
  };
});
const choices = [...document.querySelectorAll("[data-choice]")];
function preview(btn) {
  choices.forEach((el) => el.setAttribute("aria-pressed", el === btn));
  $("#reset").disabled = !btn;
  $("#stage").textContent = btn
    ? "Resultado de la comparación"
    : "Versión inicial";
  $("#result").textContent = btn
    ? btn.lastChild.textContent.trim()
    : "Portada de invierno";
  $("#note").textContent = btn
    ? "Incluir el logotipo en la esquina superior."
    : "Preparar la portada para el canal.";
  $("#why").textContent = btn
    ? "Se conserva la indicación del equipo."
    : "Solo el título está en conflicto.";
  if (!reduced.matches)
    $(".out").animate([{ opacity: 0.35 }, { opacity: 1 }], 250);
}
choices.forEach((el) => (el.onclick = () => preview(el)));
$("#reset").onclick = () => {
  preview(null);
  choices[0].focus();
};
const modal = $("dialog");
function openMedia(id, video = false) {
  const media = document.createElement(video ? "video" : "img");
  if (video) {
    media.src = "assets/" + id + ".mp4";
    media.playsInline = true;
    media.controls = true;
    media.muted = true;
    media.poster = path(id === "edicion" ? "produccion" : "cliente");
    $("#caption").textContent =
      id === "edicion" ? "Edición simultánea" : "Aprobación móvil";
    media.setAttribute(
      "aria-label",
      $("#caption").textContent + ", vídeo sin sonido",
    );
  } else {
    media.src = path(id);
    media.alt = shots[id][1];
    $("#caption").textContent = shots[id][0];
  }
  $("#original").href = media.src;
  $("#viewer").replaceChildren(media);
  modal.showModal();
  $("#close").focus();
  if (video) media.play().catch(() => {});
}
document
  .querySelectorAll("[data-video]")
  .forEach((el) => (el.onclick = () => openMedia(el.dataset.video, true)));
document
  .querySelectorAll("[data-shot]")
  .forEach((el) => (el.onclick = () => openMedia(el.dataset.shot)));
$(".screen").onclick = $("#enlarge").onclick = (e) => {
  e.preventDefault();
  openMedia(current);
};
$("#close").onclick = () => modal.close();
modal.onclick = (e) => {
  if (e.target === modal) modal.close();
};
modal.onclose = () => {
  $("#viewer video")?.pause();
  $("#viewer").replaceChildren();
};
