const intro = document.getElementById("intro");
const messageContainer = document.getElementById("message-container");
const closing = document.getElementById("closing");
const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const dynamicText = document.getElementById("dynamic-text");
const progress = document.getElementById("progress");
const music = document.getElementById("music");

// Todos los mensajes adaptados, terminando en "..." para ese efecto de pausa profunda.
const storyLines = [
  "Sé que te decepcioné. Y sé que no tengo cómo decir eso sin que duela, porque lo que viste fue real y estuvo mal...",
  "No quiero adornarlo ni esconderme detrás de palabras bonitas... Quiero asumirlo como lo que es: una falta mía...",
  "Me pesa haber sido yo quien te hizo sentir así... Me pesa de verdad, porque tú no merecías eso de mi parte...",
  "No te pido que olvides rápido, ni que sientas menos de un momento a otro...",
  "Solo quería que supieras que no estoy indiferente, ni cómodo con lo que hice...",
  "Estás demasiado dentro de mi vida como para tratar esto con ligereza...",
  "Por eso te hablo así, con el corazón algo roto y la cabeza en su lugar, intentando no fallarte otra vez...",
  "Descansa Sharon...",
  "Descansa de este mal rato y de la decepción que yo mismo provoqué...",
  "Recuerda que siempre te quise demasiado...",
  "Y que ese cariño no cambia por un error, aunque hoy me duela haberlo manchado...",
  "Mi cariño por ti es inmenso... tan inmenso que todavía me importa más tu paz que mi orgullo...",
  "Si todavía me escuchas, solo quiero que te quedes con esto...",
  "No estoy buscando excusas, estoy buscando ser mejor de verdad..."
];

let currentIndex = 0;

function switchPanel(hidePanel, showPanel) {
  hidePanel.classList.remove("active");
  setTimeout(() => {
    hidePanel.classList.add("hidden");
    showPanel.classList.remove("hidden");
    setTimeout(() => showPanel.classList.add("active"), 50);
  }, 800);
}

function showNextLine() {
  if (currentIndex >= storyLines.length) {
    switchPanel(messageContainer, closing);
    return;
  }

  // Ocultar texto actual
  dynamicText.classList.remove("visible");
  nextBtn.classList.add("hidden");

  setTimeout(() => {
    // Cambiar texto
    dynamicText.textContent = storyLines[currentIndex];
    // Actualizar barra de progreso
    const percentage = ((currentIndex + 1) / storyLines.length) * 100;
    progress.style.width = `${percentage}%`;
    
    // Mostrar nuevo texto
    dynamicText.classList.add("visible");
    
    // Mostrar botón después de un momento para forzar la lectura
    setTimeout(() => {
      nextBtn.classList.remove("hidden");
    }, 1500);

    currentIndex++;
  }, 1000); // Tiempo que tarda en desvanecerse el texto anterior
}

startBtn.addEventListener("click", () => {
  try {
    music.play();
  } catch (e) {
    console.log("Audio autoplay bloqueado por el navegador.");
  }
  switchPanel(intro, messageContainer);
  setTimeout(showNextLine, 800);
});

nextBtn.addEventListener("click", showNextLine);