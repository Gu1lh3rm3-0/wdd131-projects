document.querySelector(
    "#last"
).textContent = ` Last Modification: ${document.lastModified}`;

const menu = document.querySelector("#menu");
const nav = document.querySelector(".navigation");

menu.addEventListener("click", () => {
    nav.classList.toggle("show");
    menu.classList.toggle("show");
})


const travelPackages = [
    {
        location: "Portugal, Lisbon",
        popular: true,
        price: 1900,
        included: "Flight, Accommodation, Guided Tours, Breakfast",
        duration: "7 days",
        imageUrl:
            "https://pt.kampaoh.com/wp-content/uploads/2024/02/Praia-dos-Galapos-Setubal-37.jpg"
    },
    {
        location: "Canada, Quebec City",
        popular: false,
        price: 1500,
        included: "Flight, Accommodation, Guided Tours, Breakfast and Dinner",
        duration: "10 days",
        imageUrl:
            "https://cdn.britannica.com/20/94520-050-721BC614/Quebec-city-Canada.jpg"
    },
    {
        location: "Japan, Tokyo",
        popular: false,
        price: 1800,
        included: "Flight, Accommodation, Guided Tours, Breakfast and Dinner",
        duration: "5 days",
        imageUrl:
            "https://www.touristjapan.com/wp-content/uploads/2025/04/things-to-do-in-tokyo-this-weekend-1024x683.jpg"
    },
    {
        location: "Brazil, Rio de Janeiro",
        popular: true,
        price: 1400,
        included: "Flight, Accommodation, Guided Tours, Breakfast and Dinner",
        duration: "7 days",
        imageUrl:
            "https://www.farejaviagens.com.br/wp-content/uploads/2024/06/Corcovado-Rio-de-Janeiro-1.jpeg"
    },
    {
        location: "Australia, Sydney",
        popular: false,
        price: 1600,
        included: "Flight, Accommodation, Guided Tours, Breakfast and Dinner",
        duration: "5 days",
        imageUrl:
            "https://proddigital.com.br/wp-content/uploads/sydney-australia.jpg"
    },
    {
        location: "Lima Perú",
        popular: false,
        price: 1300,
        included: "Flight, Accommodation, Guided Tours, Breakfast and Dinner",
        duration: "10 days",
        imageUrl:
            "https://s2-oglobo.glbimg.com/C4PskyG9P2UNJUntPsz2W8n2G1Q=/0x0:1536x1024/888x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_da025474c0c44edd99332dddb09cabe8/internal_photos/bs/2025/X/4/AQbiyCTQeFb76mSAcfJQ/110942526-bv-lima-peru-vista-aerea-de-la-costa-verde-de-barranco..jpg"
    },
    {
        location: "France, Paris",
        popular: true,
        price: 2200,
        included: "Flight, Accommodation, Guided Tours, Breakfast and Dinner",
        duration: "7 days",
        imageUrl:
            "https://img.static-af.com/transform/45cb9a13-b167-4842-8ea8-05d0cc7a4d04/?io=transform:fill,width:960,height:480&consumerid=bwp"       
    },
    {
        location: "Italy, Venice",
        popular: true,
        price: 2000,
        included: "Flight, Accommodation, Guided Tours, Breakfast and Dinner",
        duration: "5 days",
        imageUrl:
            "https://thattravelista.com/wp-content/uploads/2020/07/Italy-Venice-217.jpg"
    }
];

const testimonials = [
    { quote: "Best trip of my life!", author: "Ana, 5 ★" },
    { quote: "Wonderful service and amazing destinations!", author: "Carlos, 5 ★" },
    { quote: "One of the most memorable experiences I've ever had.", author: "Mark, 5 ★" },
    { quote: "Exceptional attention to detail and customer care.", author: "Alex, 4 ★" }
];

/* Packages Page */

creatCard(travelPackages);

const packages = document.querySelector("#travel-packages");

packages.addEventListener("click", () => {
    let subtitle = document.createElement("h2");
    subtitle.textContent = "Featured Packages";
    document.querySelector(".destinations-popular").innerHTML = "";
    document.querySelector(".destinations-popular").appendChild(subtitle);
    creatCard(travelPackages);
});

function creatCard(allPackages) {
    document.querySelector(".destinations-popular").innerHTML = "";
    allPackages.forEach(destination => {
        let card = document.createElement("section");
        let location = document.createElement("h3");
        let duration = document.createElement("p");
        let price = document.createElement("p");
        let included = document.createElement("p");
        let image = document.createElement("img");

        location.textContent = destination.location;
        duration.innerHTML = `<span class="label">Duration:</span> ${destination.duration}`;
        price.innerHTML = `<span class="label">Price:</span> $${destination.price}`;
        included.innerHTML = `<span class="label">Included:</span> ${destination.included}`;
        image.setAttribute("src", destination.imageUrl);
        image.setAttribute("alt", `Image of ${destination.location}`);
        image.setAttribute("loading", "lazy");

        card.appendChild(location);
        card.appendChild(duration);
        card.appendChild(price);
        card.appendChild(included);
        card.appendChild(image);
        
        document.querySelector(".destinations-popular").appendChild(card);
    });
}

/* Destinations Page */

creatCard2(travelPackages);

const popularBtn = document.querySelector("#all-destinations");

popularBtn.addEventListener("click", () => {
    document.querySelector(".destinations-popular").innerHTML = "";
    creatCard2(travelPackages.filter(destination => destination.popular));
});

function creatCard2(popularDestinations) {
    document.querySelector(".destinations-popular").innerHTML = "";
    popularDestinations.forEach(popular => { 
        if (popular.popular === true) {
            let card = document.createElement("section");
            let location = document.createElement("h3");
            let image = document.createElement("img");
            
            location.textContent = popular.location;
            image.setAttribute("src", popular.imageUrl);
            image.setAttribute("alt", `Image of ${popular.location}`);
            image.setAttribute("loading", "lazy");
        
            card.appendChild(location);
            card.appendChild(image);

            document.querySelector(".destinations-popular").appendChild(card);
        }
    });
}

const pageTitle = document.getElementById("page-title");

const titlesByPage = {
    "all-destinations": "Popular Destinations",
    "travel-packages": "Travel Packages",
    "review": "Review",
    "contact": "Contact Us"

};

document.querySelectorAll(".page-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const page = btn.id;
        pageTitle.textContent = titlesByPage[page] || "";
    });
});

function loadTestimonial() {
    const random = testimonials[Math.floor(Math.random() * testimonials.length)];

    document.getElementById("testimonialQuote").textContent = `"${random.quote}"`;
    document.getElementById("testimonialAuthor").textContent = random.author;
}

loadTestimonial();

const travels = [
    {
        location: "Portugal, Lisboon"
    }
];

function populateTravelSelect() {
    const selectElement = document.getElementById('travel-name');
    if (selectElement) {
        travels.forEach(travel => {
            const option = document.createElement('option');
            option.value = travel.location;
            option.textContent = travel.location.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
            selectElement.appendChild(option);
        });
    }
}

document.addEventListener('DOMContentLoaded', populateTravelSelect);

function updateReviewCounter() {

    let reviewCount = Number(localStorage.getItem('reviewCount')) || 0;
    reviewCount += 1;
    localStorage.setItem('reviewCount', reviewCount);
    if (counterElement) {
        counterElement.textContent = reviewCount;
    }
    document.getElementById('review-count').textContent = reviewCount;
    
}

document.addEventListener('DOMContentLoaded', updateReviewCounter);
