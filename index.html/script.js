// ==============================
// Glow & Care JavaScript
// ==============================

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});


// ==============================
// Hero Buttons
// ==============================

const shopBtn = document.querySelector(".btn1");
const exploreBtn = document.querySelector(".btn2");

if (shopBtn) {
    shopBtn.addEventListener("click", () => {
        alert("🛍️ Welcome to Glow & Care!\nShop Collection coming soon.");
    });
}

if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
        document.querySelector(".products").scrollIntoView({
            behavior: "smooth"
        });
    });
}


// ==============================
// Add to Cart
// ==============================

const cartButtons = document.querySelectorAll(".product-card button");

cartButtons.forEach(button => {

    button.addEventListener("click", () => {

        button.innerHTML = "✔ Added";

        button.style.background = "#5cb85c";

        setTimeout(() => {

            button.innerHTML = "Add to Cart";

            button.style.background = "#d96b8d";

        }, 2000);

    });

});


// ==============================
// Newsletter
// ==============================

const subscribeBtn = document.querySelector(".subscribe button");

if (subscribeBtn) {

    subscribeBtn.addEventListener("click", () => {

        const email = document.querySelector(".subscribe input");

        if (email.value.trim() === "") {

            alert("Please enter your email address.");

        }

        else {

            alert("🎉 Thank you for subscribing to Glow & Care!");

            email.value = "";

        }

    });

}


// ==============================
// Product Hover Effect
// ==============================

const products = document.querySelectorAll(".product-card");

products.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-12px)";
        card.style.transition = ".3s";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});


// ==============================
// Category Hover
// ==============================

const categories = document.querySelectorAll(".category-card");

categories.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.background = "#fff2f6";

    });

    card.addEventListener("mouseleave", () => {

        card.style.background = "#ffffff";

    });

});


// ==============================
// Fade-in Animation on Scroll
// ==============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

}, {

    threshold: 0.2

});


const sections = document.querySelectorAll(
    ".categories, .products, .features, .banner, .newsletter"
);

sections.forEach(section => {

    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "all .8s ease";

    observer.observe(section);

});


// ==============================
// Navbar Shadow on Scroll
// ==============================

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 10px 25px rgba(0,0,0,.12)";

    }

    else {

        header.style.boxShadow = "0 2px 10px rgba(0,0,0,.08)";

    }

});


// ==============================
// Welcome Message
// ==============================

window.addEventListener("load", () => {

    console.log("✨ Welcome to Glow & Care");

});
// ==============================
// Glow & Care Shop Page
// ==============================


// Highlight Active Category
const categoryButtons = document.querySelectorAll(".category-btn");

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

    });

});


// ==============================
// Live Search
// ==============================

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        let value = this.value.toLowerCase();

        let products = document.querySelectorAll(".product-card");

        products.forEach(product => {

            let name = product.querySelector("h3").innerText.toLowerCase();

            if (name.includes(value)) {

                product.style.display = "block";

            } else {

                product.style.display = "none";

            }

        });

    });

}


// ==============================
// Add To Cart Button
// ==============================

const cartButtons = document.querySelectorAll(".product-card button");

cartButtons.forEach(button => {

    button.addEventListener("click", () => {

        button.innerHTML = "✔ Added";

        button.style.background = "#4CAF50";

        setTimeout(() => {

            button.innerHTML = "Add to Cart";

            button.style.background = "#d96b8d";

        }, 1800);

    });

});


// ==============================
// Newsletter
// ==============================

const subscribeButton = document.querySelector(".subscribe button");

if (subscribeButton) {

    subscribeButton.addEventListener("click", () => {

        let email = document.querySelector(".subscribe input");

        if (email.value.trim() === "") {

            alert("Please enter your email address.");

        }

        else {

            alert("✨ Thank you for subscribing to Glow & Care!");

            email.value = "";

        }

    });

}


// ==============================
// Product Animation
// ==============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0px)";

        }

    });

},{
    threshold:0.2
});

const cards = document.querySelectorAll(".product-card");

cards.forEach(card=>{

    card.style.opacity="0";

    card.style.transform="translateY(40px)";

    card.style.transition=".6s ease";

    observer.observe(card);

});


// ==============================
// Navbar Shadow
// ==============================

window.addEventListener("scroll",()=>{

    const header=document.querySelector("header");

    if(window.scrollY>30){

        header.style.boxShadow="0 8px 20px rgba(0,0,0,.15)";

    }

    else{

        header.style.boxShadow="0 3px 10px rgba(0,0,0,.08)";

    }

});


// ==============================
// Welcome Message
// ==============================

window.addEventListener("load",()=>{

    console.log("✨ Welcome to Glow & Care Shop");

});
// ===============================
// CONTACT PAGE JAVASCRIPT
// ===============================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event){

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    const phonePattern = /^[0-9]{10}$/;

    if(name === "" || email === "" || phone === "" || subject === "" || message === ""){

        alert("Please fill in all the fields.");
        return;

    }

    if(!email.match(emailPattern)){

        alert("Please enter a valid email address.");
        return;

    }

    if(!phone.match(phonePattern)){

        alert("Phone number must contain exactly 10 digits.");
        return;

    }

    alert("Thank you for contacting Glow & Care! We will get back to you soon.");

    contactForm.reset();

});


// ===============================
// ACTIVE NAVIGATION
// ===============================

const currentPage = window.location.pathname.split("/").pop();

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    if(link.getAttribute("href") === currentPage){

        link.classList.add("active");

    }

});


// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// ===============================
// CONSOLE MESSAGE
// ===============================

console.log("Welcome to Glow & Care Contact Page");
