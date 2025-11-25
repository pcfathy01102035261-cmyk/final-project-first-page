// Main Carousel - Converted to Owl Carousel
document.addEventListener('DOMContentLoaded', function() {
    // الكاروسيل الرئيسي
    $('.main-carousel').owlCarousel({
        loop: true,
        margin: 0,
        nav: true,
        dots: true,
        autoplay: true,
        autoplayTimeout: 8000,
        autoplayHoverPause: true,
        items: 1,
        navText: ['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
        animateOut: 'fadeOut',
        animateIn: 'fadeIn'
    });
    
    // كاروسيل المنتجات
    $('.products-carousel').owlCarousel({
        loop: false,
        nav: true,
        dots: false,
        navText: ['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
        responsive: {
            0: { items: 1 },
            600: { items: 2 },
            900: { items: 3 },
            1100: { items: 4 },
            1300: { items: 5 }
        }
    });
    
    // كاروسيل المقالات
    $('.articles-carousel').owlCarousel({
        loop: false,
        margin: 20,
        nav: true,
        dots: false,
        navText: ['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
        responsive: {
            0: { items: 1 },
            600: { items: 2 },
            900: { items: 3 }
        }
    });
    
    // كاروسيل المنتجات الرئيسي (القديم)
    $(".main-products-carousel").owlCarousel({
        loop: true,
        margin: 20,
        nav: false,
        dots: false,
        autoplay: true,
        autoplayTimeout: 5000,
        autoplayHoverPause: true,
        responsive: {
            0: { items: 1 },
            290: { items: 2 },
            330: { items: 3 },
            580: { items: 4 },
            725: { items: 5 },
            890: { items: 6 },
            1095: { items: 7 },
            1280: { items: 8 }
        }
    });
});

// Timer
let countdownTime = 3 * 60 * 60 * 1000; // 3 ساعات

function updateCountdown() {
    if (countdownTime <= 0) {
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";
        return;
    }

    countdownTime -= 1000;

    let hours = Math.floor((countdownTime / (1000 * 60 * 60)) % 24);
    let minutes = Math.floor((countdownTime / (1000 * 60)) % 60);
    let seconds = Math.floor((countdownTime / 1000) % 60);

    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

// Initialize Page
document.addEventListener('DOMContentLoaded', () => {
    setInterval(updateCountdown, 1000);
    
    // Initialize tooltips
    document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => {
        new bootstrap.Tooltip(el);
    });
});

// Product thumbnails carousel
document.addEventListener('DOMContentLoaded', function() {
    $('.product-main-carousel').owlCarousel({
        loop: true,
        margin: 10,
        nav: true,
        dots: false,
        items: 1,
        navText: ['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>']
    });

    // Change carousel slide when clicking on detail thumbnails
    document.querySelectorAll(".product-thumbnails img").forEach((thumb) => {
        thumb.addEventListener("click", () => {
            // Remove active class from all thumbs
            document.querySelectorAll(".product-thumbnails img").forEach(t => t.classList.remove("product-thumb-active"));
            
            // Add active class to clicked thumb
            thumb.classList.add("product-thumb-active");
            
            // Get the index from data attribute
            let index = thumb.getAttribute("data-index");
            
            // Change carousel slide using Owl Carousel
            let owl = $('.product-main-carousel').data('owl.carousel');
            owl.to(index, 300);
        });
    });
});

let input = document.getElementById("searchInput");
let popularBox = document.getElementById("popularBox");
let overlay = document.getElementById("overlay");
let suggestionsList = document.getElementById("suggestionsList");

let suggestions = ["", "", "", ""];

input.addEventListener("focus", () => {
    overlay.style.display = "block";
    popularBox.style.display = "block";
});

// الإغلاق عند الضغط على الخلفية
overlay.addEventListener("click", () => {
    overlay.style.display = "none";
    popularBox.style.display = "none";
});

// تحديث الاقتراحات حسب الإدخال
input.addEventListener("input", e => {
    let value = e.target.value.toLowerCase();
    suggestionsList.innerHTML = "";

    let filtered = suggestions.filter(s => s.toLowerCase().includes(value));

    filtered.forEach(item => {
        let a = document.createElement("a");
        a.textContent = item;
        suggestionsList.appendChild(a);
    });
});