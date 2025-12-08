// --------------------------
// Data arrays (objects + array methods)
// --------------------------

const destinationsData = [
    { name: "Paris", img: "img/paris.jpg" },
    { name: "Japan", img: "img/japan.jpg" },
    { name: "Canada", img: "img/canada.jpg" },
    { name: "Italy", img: "img/italy.jpg" }
];

const packagesData = [
    { days: 7, region: "Europe", img: "img/europe.jpg" },
    { days: 5, region: "Asia", img: "img/asia.jpg" }
];

const testimonials = [
    { quote: "Best trip of my life!", author: "Ana, 5 ★" },
    { quote: "Wonderful service and amazing destinations!", author: "Carlos, 5 ★" }
];

// --------------------------
// Lazy loading setup
// --------------------------

function createLazyImage(src) {
    const img = document.createElement("img");
    img.dataset.src = src;
    img.loading = "lazy";
    return img;
}

// --------------------------
// Populate destinations
// --------------------------

function loadDestinations() {
    const container = document.getElementById("destinations");

    destinationsData.forEach(dest => {
        const card = document.createElement("div");
        card.classList.add("card");

        const img = createLazyImage(dest.img);
        card.appendChild(img);

        card.innerHTML += `<p>${dest.name}</p>`;
        container.appendChild(card);
    });
}

// --------------------------
// Populate packages
// --------------------------

function loadPackages() {
    const container = document.getElementById("packages");

    packagesData.forEach(pkg => {
        const card = document.createElement("div");
        card.classList.add("card");

        const img = createLazyImage(pkg.img);
        card.appendChild(img);

        card.innerHTML += `<p>${pkg.days} days — ${pkg.region}</p>`;
        container.appendChild(card);
    });
}

// --------------------------
// Random testimonial
// --------------------------

function loadTestimonial() {
    const random = testimonials[Math.floor(Math.random() * testimonials.length)];

    document.getElementById("testimonialQuote").textContent = `"${random.quote}"`;
    document.getElementById("testimonialAuthor").textContent = random.author;
}

// --------------------------
// Search form handling
// --------------------------

document.getElementById("searchForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const value = document.getElementById("searchInput").value.trim();

    if (value.length < 3) {
        alert("Please enter at least 3 characters.");
        return;
    }

    alert(`Searching for: ${value}`);
});

// --------------------------
// Newsletter — localStorage
// --------------------------

document.getElementById("newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("emailInput").value.trim();
    localStorage.setItem("newsletterEmail", email);

    document.getElementById("newsletterStatus").textContent =
        `You are now subscribed with: ${email}`;

    e.target.reset();
});

// Load saved subscription
const savedEmail = localStorage.getItem("newsletterEmail");
if (savedEmail) {
    document.getElementById("newsletterStatus").textContent =
        `You are subscribed with: ${savedEmail}`;
}

// --------------------------
// Page initialization
// --------------------------

loadDestinations();
loadPackages();
loadTestimonial();