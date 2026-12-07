// =========================
// SELECT ELEMENTS
// =========================

const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.getElementById("close");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");


// =========================
// VARIABLES
// =========================

let visibleImages = [];
let currentIndex = 0;


// =========================
// UPDATE VISIBLE IMAGES
// =========================

function updateVisibleImages() {

    visibleImages = Array.from(galleryItems).filter(item => {
        return item.style.display !== "none";
    });
}


// =========================
// OPEN LIGHTBOX
// =========================

function openLightbox(index) {

    updateVisibleImages();

    currentIndex = index;

    showImage();

    lightbox.classList.add("show");

    // Prevent background scrolling
    document.body.style.overflow = "hidden";
}


// =========================
// SHOW CURRENT IMAGE
// =========================

function showImage() {

    if (visibleImages.length === 0) {
        return;
    }

    const image = visibleImages[currentIndex].querySelector("img");

    lightboxImg.src = image.src;

    lightboxImg.alt = image.alt;
}


// =========================
// CLOSE LIGHTBOX
// =========================

function closeLightbox() {

    lightbox.classList.remove("show");

    // Enable background scrolling
    document.body.style.overflow = "";
}


// =========================
// NEXT IMAGE
// =========================

function showNext() {

    if (visibleImages.length === 0) {
        return;
    }

    currentIndex++;

    if (currentIndex >= visibleImages.length) {
        currentIndex = 0;
    }

    showImage();
}


// =========================
// PREVIOUS IMAGE
// =========================

function showPrevious() {

    if (visibleImages.length === 0) {
        return;
    }

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleImages.length - 1;
    }

    showImage();
}


// =========================
// GALLERY CLICK
// =========================

galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        updateVisibleImages();

        const index = visibleImages.indexOf(item);

        openLightbox(index);

    });

});


// =========================
// FILTER IMAGES
// =========================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.filter;


        // Update active button

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");


        // Filter gallery

        galleryItems.forEach(item => {

            const category = item.dataset.category;

            if (
                selectedCategory === "all" ||
                category === selectedCategory
            ) {

                item.style.display = "block";

            } else {

                item.style.display = "none";

            }

        });


        updateVisibleImages();

    });

});


// =========================
// BUTTON EVENTS
// =========================

closeBtn.addEventListener("click", closeLightbox);

nextBtn.addEventListener("click", showNext);

prevBtn.addEventListener("click", showPrevious);


// =========================
// CLOSE WHEN CLICKING OUTSIDE
// =========================

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


// =========================
// KEYBOARD CONTROLS
// =========================

document.addEventListener("keydown", event => {

    // Only work when lightbox is open

    if (!lightbox.classList.contains("show")) {
        return;
    }


    if (event.key === "ArrowRight") {
        showNext();
    }


    if (event.key === "ArrowLeft") {
        showPrevious();
    }


    if (event.key === "Escape") {
        closeLightbox();
    }

});


// =========================
// INITIAL SETUP
// =========================

updateVisibleImages();