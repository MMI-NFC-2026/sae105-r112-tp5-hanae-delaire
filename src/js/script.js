// *** LIGHTBOX ***

const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightbox img");

lightboxImg?.addEventListener("click", () => lightbox.close());
