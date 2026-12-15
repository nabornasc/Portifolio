// Página inicial: slideshow da foto e alternância de tema claro/escuro.
// O tema fica salvo no localStorage (chave "tema") e vale para todas as
// páginas-vitrine. O <head> de cada página já aplica a classe .dark no <html>
// antes da página aparecer, para não piscar.

const slide = document.getElementById("slide");
const totalSlides = slide.children.length;
const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let indiceAtual = 0;

function proximoSlide() {
  indiceAtual = (indiceAtual + 1) % totalSlides;
  slide.style.transform = `translateX(${-indiceAtual * 100}%)`;
}

if (totalSlides > 1 && !reduzirMovimento) {
  setInterval(proximoSlide, 3000);
}

const raiz = document.documentElement;
const botaoTema = document.getElementById("theme-toggle");
const iconeTema = document.getElementById("theme-icon");

function mostrarTema() {
  const escuro = raiz.classList.contains("dark");
  iconeTema.src = escuro ? "img/moon-stars-svgrepo-com.svg" : "img/sun-svgrepo-com.svg";
  botaoTema.setAttribute("aria-pressed", String(escuro));
  botaoTema.setAttribute("aria-label", escuro ? "Ativar tema claro" : "Ativar tema escuro");
}

function salvarTema(valor) {
  try {
    localStorage.setItem("tema", valor);
  } catch {
    // Navegação privada ou armazenamento bloqueado: o tema vale só nesta visita.
  }
}

mostrarTema();

botaoTema.addEventListener("click", () => {
  const escuro = raiz.classList.toggle("dark");
  salvarTema(escuro ? "escuro" : "claro");
  mostrarTema();
});
