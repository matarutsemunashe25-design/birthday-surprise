const text = "Happy Birthday, Malyka 🤍";
let i = 0;

function typeWriter() {
    if (i < text.length) {
        document.querySelector(".typewriter").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 80);
    }
}

function startExperience() {
    document.querySelector(".intro").classList.add("hidden");
    document.querySelector(".main").classList.remove("hidden");
    typeWriter();
    startSlides();
}

let slides = document.querySelectorAll(".slide");
let index = 0;

function startSlides() {
    setInterval(() => {
        slides[index].classList.remove("active");
        index = (index + 1) % slides.length;
        slides[index].classList.add("active");
    }, 6000);
}

let photos = ["qm1.jpeg", "qm2.jpeg", "qm3.jpeg", "qm4.jpeg"];
let photoIndex = 0;

setInterval(() => {
    let img = document.getElementById("carousel");
    photoIndex = (photoIndex + 1) % photos.length;
    img.style.opacity = 0;
    setTimeout(() => {
        img.src = photos[photoIndex];
        img.style.opacity = 1;
    }, 800);
}, 5000);