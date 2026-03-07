/* =========================
   GROUP PHOTO
   ========================= */

const groupPhoto = document.getElementById("groupPhoto");

if (groupPhoto) {
    groupPhoto.src = "img/group.png";

    groupPhoto.onclick = function () {
        openImage(this.src);
    };
}


/* =========================
   ANCESTORS
   ========================= */

const ancestorGrid = document.getElementById("ancestorGrid");

if (ancestorGrid) {

    const totalAncestors = 32;

    for (let i = 1; i <= totalAncestors; i++) {

        let img = document.createElement("img");

        img.src = `img/a${i}.png`;

        img.onclick = function () {
            openImage(this.src);
        };

        ancestorGrid.appendChild(img);
    }
}


/* =========================
   FAMILY PHOTOS
   ========================= */

const familyGrid = document.getElementById("familyGrid");

if (familyGrid) {

    const totalFamily = 0;

    for (let i = 1; i <= totalFamily; i++) {

        let img = document.createElement("img");

        img.src = `img/f${i}.jpeg`;

        img.onclick = function () {
            openImage(this.src);
        };

        familyGrid.appendChild(img);
    }
}
const eventsGrid = document.getElementById("eventsGrid");

if (eventsGrid) {

    const totalEvents = 0;

    for (let i = 1; i <= totalEvents; i++) {

        let img = document.createElement("img");

        img.src = `img/events/e${i}.jpg`;

        img.onclick = function () {
            openImage(this.src);
        };

        eventsGrid.appendChild(img);

    }

}

const programGrid = document.getElementById("programGrid");

if (programGrid) {

    const totalPrograms = 0;

    for (let i = 1; i <= totalPrograms; i++) {

        let img = document.createElement("img");

        img.src = `img/programs/p${i}.jpg`;

        img.onclick = function () {
            openImage(this.src);
        };

        programGrid.appendChild(img);

    }

}

/* =========================
   HISTORY EXPAND / COLLAPSE
   ========================= */

window.toggleHistory = function () {

    const historyText = document.querySelector(".history-text");
    const btn = document.querySelector(".continue-reading-btn");
    const historySection = document.getElementById("historySection");

    if (!historyText || !btn) return;

    historyText.classList.toggle("expanded");

    if (historyText.classList.contains("expanded")) {

        btn.innerText = "Read Less ↑";
        btn.style.animation = "none";

    } else {

        btn.innerText = "Continue Reading ↓";
        btn.style.animation = "floatHint 2s ease-in-out infinite";

        if (historySection) {
            historySection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }
};
/* floating glass effect */

const heroGlass = document.querySelector(".hero-glass");

if (heroGlass) {

    document.addEventListener("mousemove", (e) => {

        const x = (window.innerWidth / 2 - e.clientX) / 40;
        const y = (window.innerHeight / 2 - e.clientY) / 40;

        heroGlass.style.transform = `translate(${x}px, ${y}px)`;

    });

}
/* =========================
   SCROLL REVEAL
   ========================= */

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {

    const windowHeight = window.innerHeight;

    reveals.forEach((element) => {

        const elementTop = element.getBoundingClientRect().top;

        const revealPoint = 120;

        if (elementTop < windowHeight - revealPoint) {
            element.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();
/* =========================
   IMAGE MODAL
   ========================= */

const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");

function openImage(src) {

    if (!modal || !modalImg) return;

    modal.style.display = "flex";
    modalImg.src = src;
}

function closeImage() {

    if (!modal) return;

    modal.style.display = "none";
}


/* close when clicking background */

if (modal) {

    modal.onclick = function () {
        closeImage();
    };
}


/* close with ESC key */

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {
        closeImage();
    }

});