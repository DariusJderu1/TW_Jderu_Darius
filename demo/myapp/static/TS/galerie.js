"use strict";
const imagesBase = document.getElementById("carousel-image").dataset.imagesBase;
// Array cu imaginile din folderul ../MEDIA
const images = [
    imagesBase + "poza1.jpg", // Exemplu de imagine
    // Adauga tu inca 2-3 imagini
    imagesBase + "poza2.jpeg",
    imagesBase + "poza3.jpeg",
    imagesBase + "poza4.jpg",
    imagesBase + "poza5.jpeg"
];
// Obtinem elementul principal din DOM
const mainImage = document.getElementById("carousel-image");
// Verificam daca elementul exista
if (!mainImage)
    throw new Error("Elementul cu ID-ul carousel-image nu exista.");
let currentIndex = 0;
// Animeaza aparitia imaginii prin opacitate si o usoara micsorare
function animateImage() {
    mainImage.animate([
        { opacity: 0, transform: "scale(1.05)" },
        { opacity: 1, transform: "scale(1)" }
    ], { duration: 600, easing: "ease-out" });
}
// Porneste animatia dupa incarcarea fiecarei imagini
mainImage.addEventListener("load", animateImage);
// Animeaza si prima imagine daca este deja incarcata din cache
if (mainImage.complete && mainImage.naturalWidth > 0) {
    animateImage();
}
// Functie care schimba imaginea mare
function showNextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    mainImage.src = images[currentIndex];
}
// Slider automat la 3 secunde
setInterval(showNextImage, 3000);
