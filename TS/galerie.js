"use strict";
// Array cu imaginile din folderul ../MEDIA
const images = [
    "../MEDIA/carousel/poza1.jpg", // Exemplu de imagine
    // Adauga tu inca 2-3 imagini
    "../MEDIA/carousel/poza2.jpeg",
    "../MEDIA/carousel/poza3.jpeg",
    "../MEDIA/carousel/poza4.jpg",
    "../MEDIA/carousel/poza5.jpeg"
];
// Obtinem elementul principal din DOM
const mainImage = document.getElementById("carousel-image");
// Verificam daca elementul exista
if (!mainImage)
    throw new Error("Elementul cu ID-ul carousel-image nu exista.");
let currentIndex = 0;
// Functie care schimba imaginea mare
function showNextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    mainImage.src = images[currentIndex];
}
// Slider automat la 3 secunde
setInterval(showNextImage, 3000);
