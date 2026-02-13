var menuItems = [
    { name: "LASAL CHEESE", price: "$18.00", description: "Delicious cheese platter.", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=150" },
    { name: "JUMBO CRAB SHRIMP", price: "$24.00", description: "Fresh jumbo shrimp.", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=150" },
    { name: "KOKTAIL JUICE", price: "$12.00", description: "Refreshing mixed fruits.", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=150" },
    { name: "ORGANIC FRUIT SALAD", price: "$8.00", description: "Healthy organic fruits.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=150" },
    { name: "CHEESE PIZZA", price: "$18.00", description: "Italian style pizza.", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=150" },
    { name: "KOFTA MEAT", price: "$40.00", description: "Traditional grilled kofta.", image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=150" },
    { name: "SPANISH PIES", price: "$14.00", description: "Authentic Spanish pastry.", image: "https://images.unsplash.com/photo-1628191010210-a59de33e5941?w=150" },
    { name: "CHEESE TOST", price: "$6.00", description: "Crispy cheese toast.", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=150" },
    { name: "CHICKEN SHAWARMA", price: "$20.00", description: "Special chicken wrap.", image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=150" },
    { name: "MEGA CHEESE PIZZA", price: "$30.00", description: "Extra cheese delight.", image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=150" }
];

document.addEventListener('DOMContentLoaded', function() {
    let leftMenu = document.querySelector('.menu-items-left');
    let rightMenu = document.querySelector('.menu-items-right');

    if(leftMenu && rightMenu) {
        leftMenu.innerHTML = "";
        rightMenu.innerHTML = "";

        for(let i=0; i<5; i++){
            leftMenu.innerHTML += renderMenuItem(menuItems[i]);
        }
        for(let i=5; i<10; i++){
            rightMenu.innerHTML += renderMenuItem(menuItems[i]);
        }
    }
});

function renderMenuItem(item) {
    return `<div class="menu-item">
                <img src="${item.image}">
                <div>
                    <h3>${item.name} <span>${item.price}</span></h3>
                    <p>${item.description}</p>
                </div>
            </div>`;
}

const darkModeToggle = document.getElementById('dark-mode-toggle');
if(darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        darkModeToggle.classList.toggle('fa-sun');
        darkModeToggle.classList.toggle('fa-moon');
    });
}

const offers = document.querySelector('.offers-items');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
let index = 0;

function slide(to) {
    if (!offers) return;
    const total = offers.children.length;
    index = (index + to + total) % total;
    offers.style.transform = `translateX(-${index * 100}%)`;
}

if (next) next.onclick = () => slide(1);
if (prev) prev.onclick = () => slide(-1);
setInterval(() => slide(1), 5000);


const boxContainer = document.getElementById("boxContainer");
const boxItem = document.getElementById("boxItem");
const images = document.querySelectorAll(".gallery-item img, .img-gallery img");

let currentIndex = 0;

images.forEach((img, i) => {
    img.addEventListener("click", () => {
        boxContainer.style.display = "flex";
        currentIndex = i;
        boxItem.style.backgroundImage = `url(${images[currentIndex].src})`;
    });
});

if (document.getElementById("closeBtn")) {
    document.getElementById("closeBtn").onclick = () => boxContainer.style.display = "none";
}

const updateLightbox = () => {
    boxItem.style.backgroundImage = `url(${images[currentIndex].src})`;
};

if (document.getElementById("nextBtn")) {
    document.getElementById("nextBtn").onclick = () => {
        currentIndex = (currentIndex + 1) % images.length;
        updateLightbox();
    };
}

if (document.getElementById("prevBtn")) {
    document.getElementById("prevBtn").onclick = () => {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateLightbox();
    };
}

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const btn = contactForm.querySelector("button");
        const nameError = document.getElementById("name-error");
        const nameVal = document.getElementById("name").value.trim();

        // فحص بسيط قبل الإرسال
        if (nameVal.length < 3) {
            nameError.textContent = "Name is too short!";
            return;
        } else {
            nameError.textContent = "";
        }

        btn.textContent = "Sending...";
        btn.disabled = true;

        const formData = new FormData(this);
        const data = Object.fromEntries(formData.entries());

        fetch("https://formsubmit.co/ajax/ah.wa.ah12@gmail.com", {
            method: "POST",
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(data => {
            alert("تسلم ايدك يا بطل! الرسالة وصلت لأحمد وليد.");
            contactForm.reset();
            btn.textContent = "SEND MESSAGE";
            btn.disabled = false;
        })
        .catch(error => {
            alert("حصلت مشكلة بسيطة، جرب تاني.");
            btn.textContent = "SEND MESSAGE";
            btn.disabled = false;
            console.error("Error:", error);
        });
    });
}