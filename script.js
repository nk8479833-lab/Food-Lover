

const products = [
    {
        name: "Classic Burger",
        description: "Fresh burger with cheese and special sauce.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
        category: "MAIN DISH"
    },

    {
        name: "Italian Pizza",
        description: "Delicious pizza with fresh ingredients.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
        category: "MAIN DISH"
    },

    {
        name: "French Fries",
        description: "Golden and crispy potato fries.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600",
        category: "SIDE DISH"
    },

    {
        name: "Fresh Salad",
        description: "Healthy salad with fresh vegetables.",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
        category: "HEALTHY FOOD"
    }
];




const menuContainer = document.getElementById("menuContainer");

products.forEach(function(product) {

    const card = document.createElement("div");

    card.className = "menu-card";

    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">

        <div class="menu-info">
            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <span>${product.category}</span>
        </div>
    `;

    menuContainer.appendChild(card);

});



const offers = [
    {
        number: "01 / SPECIAL",
        title: "Delicious Burger",
        description: "Enjoy a wonderful food experience."
    },

    {
        number: "02 / FRESH",
        title: "Italian Pizza",
        description: "Discover the taste of fresh pizza."
    },

    {
        number: "03 / TASTY",
        title: "Crispy French Fries",
        description: "A perfect choice for your meal."
    }
];

let currentSlide = 0;

const sliderContent = document.getElementById("sliderContent");

function showSlide() {

    sliderContent.innerHTML = `
        <span>${offers[currentSlide].number}</span>

        <h3>${offers[currentSlide].title}</h3>

        <p>${offers[currentSlide].description}</p>
    `;

}

document.getElementById("nextBtn").addEventListener("click", function() {

    currentSlide++;

    if (currentSlide >= offers.length) {
        currentSlide = 0;
    }

    showSlide();

});


document.getElementById("prevBtn").addEventListener("click", function() {

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = offers.length - 1;
    }

    showSlide();

});



const contactForm = document.getElementById("contactForm");

const feedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {

        feedback.style.color = "red";

        feedback.textContent = "Please fill in all fields!";

        return;

    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        feedback.style.color = "red";

        feedback.textContent = "Please enter a valid email!";

        return;

    }

    feedback.style.color = "green";

    feedback.textContent = "Your message has been received successfully!";

    contactForm.reset();

});
