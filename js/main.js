window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.transition = "0.6s";

        setTimeout(() => {
            loader.style.display = "none";
        }, 600);

    }, 500);
});
// Scroll Reveal Animation
function revealElements() {
    const elements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");

    elements.forEach(el => {
        const rect = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight - 100;

        if (rect < windowHeight) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealElements);
window.addEventListener("load", revealElements);

/* btn backToTop */
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTop.classList.add("show");
        backToTop.classList.remove("hide");
    } else {
        backToTop.classList.remove("show");
        backToTop.classList.add("hide");
    }
});

// الرجوع لأعلى الصفحة
backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


/* scroll */
// تغيير لون الهيدر عند السكروول
document.addEventListener("scroll", function () {
    const nav = document.getElementById("mainNav");

    if (window.scrollY > 50) {
        nav.classList.add("scrolled");
    } else {
        nav.classList.remove("scrolled");
    }
});
const burgerBtn = document.getElementById("burgerBtn");
const mobileMenu = document.getElementById("mobileMenu");
const closeMenu = document.getElementById("closeMenu");
const overlay = document.getElementById("overlay");

// فتح القائمة
burgerBtn.addEventListener("click", () => {
    mobileMenu.classList.add("open");
    burgerBtn.classList.add("open");
    overlay.classList.add("show");
});

// إغلاق القائمة
closeMenu.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    burgerBtn.classList.remove("open");
    overlay.classList.remove("show");
});

// الضغط على الخلفية = إغلاق
overlay.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    burgerBtn.classList.remove("open");
    overlay.classList.remove("show");
});
//   COUNTER
const counters = document.querySelectorAll(".counter");
let started = false;

function startCounter() {
    counters.forEach(counter => {
        let target = +counter.dataset.target;
        let count = 0;
        let speed = target / 200;

        let updateCounter = setInterval(() => {
            count += speed;
            counter.innerText = Math.floor(count);

            if (count >= target) {
                counter.innerText = target;
                clearInterval(updateCounter);
            }
        }, 10);
    });
}

// ANIMATION
const statsBoxes = document.querySelectorAll(".stats-box");
let animationStarted = false;

function showStatsAnimation() {
    statsBoxes.forEach((box, index) => {
        setTimeout(() => {
            box.classList.add("show");
        }, index * 150);
    });
}

// SCROLL EVENT
window.addEventListener("scroll", function () {
    const section = document.querySelector(".counter-section");
    const sectionTop = section.offsetTop - window.innerHeight + 150;

    if (window.scrollY > sectionTop && !animationStarted) {
        showStatsAnimation();
        animationStarted = true;
    }

    if (window.scrollY > sectionTop && !started) {
        startCounter();
        started = true;
    }
});
// Service Steps
const circles = document.querySelectorAll(".step-circle");
const cards = document.querySelectorAll(".service-detail-card");

// عند الـ hover: تفعيل الدائرة
cards.forEach((card, index) => {

    card.addEventListener("mouseenter", () => {
        circles.forEach(c => c.classList.remove("active"));
        circles[index].classList.add("active");
    });

    // عند الخروج من البطاقة يرجع الوضع لطبيعته
    card.addEventListener("mouseleave", () => {
        circles.forEach(c => c.classList.remove("active"));
    });
});


// ----------- SWIPER INITIALIZATION -----------
function getBulletCount() {
    if (window.innerWidth >= 1024) {
        return 6; // على الشاشات الكبيرة نريد نقطتين فقط
    }
    return 6; // على الموبايل 6 نقاط
}

const swiper = new Swiper(".testimonial-slider-wrapper", {
    loop: true,
    speed: 300,

    // autoplay
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },

    // show different number of cards depending on screen size
    breakpoints: {
        0: {        // mobile
            slidesPerView: 1,
            spaceBetween: 20,
        },
        768: {      // tablet
            slidesPerView: 2,
            spaceBetween: 25,
        },
        1024: {      // desktop
            slidesPerView: 3,
            spaceBetween: 30,
        }
    },

    // indicators (pagination)
    pagination: {
        el: ".swiper-pagination",
        clickable: true,

        renderBullet: function (index, className) {
            let total = getBulletCount();
            if (index >= total) return "";
            return `<span class="${className}"></span>`;
        }
    },
});
window.addEventListener("resize", () => {
    swiper.pagination.render();
    swiper.pagination.update();
});


// ====== Portfolio Filter ======
const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));


        button.classList.add("active");

        const filterValue = button.getAttribute("data-filter");

        portfolioItems.forEach(item => {
            const itemCategory = item.getAttribute("data-category");


            if (filterValue === "all") {
                item.style.display = "block";
                item.style.opacity = "1";
            }
            else {
                if (itemCategory === filterValue) {

                    item.style.display = "block";
                    setTimeout(() => item.style.opacity = "1", 50);
                } else {
                    item.style.opacity = "0";
                    setTimeout(() => item.style.display = "none", 300);
                }
            }
        });
    });
});






