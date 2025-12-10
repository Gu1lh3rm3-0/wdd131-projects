document.querySelector(
    "#last"
).textContent = ` Last Modification: ${document.lastModified}`;

const travels = [
    {
        location: "Portugal, Lisboon"
    },
    {
        location: "Australia, Sydney"
    },
    {
        location: "Canada, Quebec City"
    },
    {
        location: "Japan, Tokyo"
    },
    {
        location: "Italy, Venice"
    },
    {
        location: "Lima, Peru"
    },
    {
        location: "Brazil, Rio de Janeiro"
    },
    {
        location: "France, Paris"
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