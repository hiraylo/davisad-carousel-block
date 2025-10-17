document.addEventListener("DOMContentLoaded", (() => {
    document.querySelectorAll(".swiper").forEach((e => {
        const t = e.closest(".cb-carousel-block");

        if (!t) return;

        // Read existing data attributes
        const a = parseInt(t.getAttribute("data-cb-slides-per-view"));
        const r = parseInt(t.getAttribute("data-cb-slides-per-group"));
        const n = parseInt(t.getAttribute("data-cb-space-between"));
        const i = parseInt(t.getAttribute("data-cb-speed"));
        const b = "true" === t.getAttribute("data-cb-navigation");
        const o = "true" === t.getAttribute("data-cb-pagination");
        const s = "true" === t.getAttribute("data-cb-loop");
        const c = "true" === t.getAttribute("data-cb-autoplay") && {
            delay: parseInt(t.getAttribute("data-cb-autoplay-speed")),
            disableOnInteraction: !1
        };
        const u = JSON.parse(t.getAttribute("data-cb-breakpoints") || "{}");

        // NEW: Read effect from data attribute (defaults to 'fade')
        const effect = t.getAttribute("data-cb-effect") || "fade";



        // Create Swiper configuration
        const swiperConfig = {
            slidesPerView: a,
            slidesPerGroup: r,
            spaceBetween: n,
            speed: i,
            loop: true,
            autoplay: false,
            autoplay: {
                delay: 10000
            },
            // NEW: Add effect configuration
            effect: effect,

            navigation: !!b && {
                nextEl: t.querySelector(".cb-button-next"),
                prevEl: t.querySelector(".cb-button-prev")
            },
            pagination: !!o && {
                el: t.querySelector(".cb-pagination"),
                clickable: !0,
                renderBullet: function(e, t) {
                    return `<span class="${t} cb-pagination-bullet"></span>`
                }
            },
            breakpoints: u,
            resizeObserver: !1
        };

        // NEW: Add fadeEffect configuration if using fade
        if (effect === 'fade') {
            swiperConfig.fadeEffect = {
                crossFade: true
            };
        }

        // NEW: Add other effect configurations
        if (effect === 'cube') {
            swiperConfig.cubeEffect = {
                shadow: false,
                slideShadows: false
            };
        }

        if (effect === 'flip') {
            swiperConfig.flipEffect = {
                slideShadows: false
            };
        }

        if (effect === 'coverflow') {
            swiperConfig.coverflowEffect = {
                rotate: 30,
                slideShadows: false
            };
        }

        // Initialize Swiper
        new Swiper(e, swiperConfig);
    }))
}));