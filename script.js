// =============================
// Typing Animation
// =============================

const typing = document.getElementById("typing");

const words = [
    "Computer Science Student",
    "Web Developer",
    "Python Programmer",
    "AI Enthusiast",
    "IoT Developer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent = currentWord.substring(0, charIndex++);
    } else {

        typing.textContent = currentWord.substring(0, charIndex--);
    }

    let speed = deleting ? 60 : 120;

    if (!deleting && charIndex === currentWord.length + 1) {

        deleting = true;
        speed = 1500;

    } else if (deleting && charIndex === 0) {

        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 300;

    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// =============================
// Back To Top Button
// =============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 500) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";
    }

});

topBtn.onclick = function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};


// =============================
// Navbar Background
// =============================

const navbar = document.querySelector("nav");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(15,23,42,.95)";

    } else {

        navbar.style.background = "rgba(0,0,0,.25)";
    }

});


// =============================
// Active Navigation
// =============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") == "#" + current) {

            link.classList.add("active");
        }

    });

});


// =============================
// Mobile Menu
// =============================

const menu = document.querySelector(".menu");
const nav = document.querySelector("nav ul");

menu.onclick = () => {

    nav.classList.toggle("show");

};


// Close menu after clicking

document.querySelectorAll("nav ul li a").forEach(item => {

    item.onclick = () => {

        nav.classList.remove("show");

    }

});


// =============================
// Fade In Animation
// =============================

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("visible");

}

});

});

document.querySelectorAll(".card,.skill,.glass,.box,.contact div").forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});