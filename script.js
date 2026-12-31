
const areas = document.querySelectorAll("map area");

const menuImage = document.querySelector(".logo-img");

const popup = document.getElementById("imagePopup");
const popupImage = document.getElementById("popupImage");
const closePopup = document.getElementById("closePopup");

// =====================================
// PRELOAD IMAGES
// =====================================

const imageCache = new Map();

areas.forEach(area => {

    const image = new Image();

    image.src = area.href;

    imageCache.set(area.href, image);

});

// =====================================
// RESPONSIVE IMAGE MAP COORDINATES
// =====================================

function resizeImageMap() {

    if (!menuImage.naturalWidth) return;

    const scaleX =
        menuImage.clientWidth / menuImage.naturalWidth;

    const scaleY =
        menuImage.clientHeight / menuImage.naturalHeight;

    areas.forEach(area => {

        if (!area.dataset.originalCoords) {

            area.dataset.originalCoords = area.coords;

        }

        const original = area.dataset.originalCoords
            .split(",")
            .map(Number);

        const scaled = original.map((value, index) => {

            return Math.round(
                value * (index % 2 === 0 ? scaleX : scaleY)
            );

        });

        area.coords = scaled.join(",");

    });

}

menuImage.addEventListener("load", resizeImageMap);

if (menuImage.complete) {
    resizeImageMap();
}

const observer = new ResizeObserver(resizeImageMap);

observer.observe(menuImage);

// =====================================
// OPEN IMAGE
// =====================================

areas.forEach(area => {

    area.addEventListener("click", function(event) {

        event.preventDefault();

        const selectedImage = this.href;

        // Display selected image

        popupImage.src = selectedImage;

        // Open popup immediately

        popup.classList.add("active");

    });

});

// =====================================
// CLOSE IMAGE
// =====================================

function closeImage() {

    popup.classList.remove("active");

}

closePopup.addEventListener("click", closeImage);

// =====================================
// CLOSE WHEN CLICKING OUTSIDE IMAGE
// =====================================

popup.addEventListener("click", function(event) {

    if (event.target === popup) {

        closeImage();

    }

});

// =====================================
// CLOSE WITH ESCAPE KEY
// =====================================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeImage();

    }

});
