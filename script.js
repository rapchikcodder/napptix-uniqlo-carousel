/* ============================================================
   UNIQLO × MANGA UT — Carousel script
   ============================================================ */

/* === EDIT THESE 3 ENTRIES IF UNIQLO COPY CHANGES =============
   Uniqlo.in does not allow cross-origin fetches, so product
   name and price are baked in here. Update freely; reload to
   see changes. Currency symbol can be ₹ / $ / ¥ / etc.
   ============================================================ */
const PRODUCT_DATA = [
    {
        name:  'MANGA UT SHUEISHA 100th / NARUTO',
        price: '₹ 1,490',
        url:   'https://www.uniqlo.com/in/en/products/E488254-000/00?colorDisplayCode=00&sizeDisplayCode=005',
    },
    {
        name:  'MANGA UT SHUEISHA 100th / SAKAMOTO DAYS',
        price: '₹ 1,490',
        url:   'https://www.uniqlo.com/in/en/products/E488255-000/00?colorDisplayCode=45&sizeDisplayCode=005',
    },
    {
        name:  'MANGA UT SHUEISHA 100th / JUJUTSU KAISEN',
        price: '₹ 1,490',
        url:   'https://www.uniqlo.com/in/en/products/E487560-000/00?colorDisplayCode=00&sizeDisplayCode=005',
    },
];

const CTA_URL = 'https://www.uniqlo.com/in/en/spl/ut-collection/manga-100th?msockid=1b38b6481e1f64f91467a1121fb7658d';

document.addEventListener('DOMContentLoaded', () => {
    const slider         = document.getElementById('slider');
    const radioButtons   = Array.from(document.querySelectorAll('input[name="slider"]'));
    const sliderLabels   = Array.from(document.querySelectorAll('#slider label'));
    const closeBtn       = document.querySelector('.close-btn');
    const audioButton    = document.getElementById('audioButton');
    const video          = document.querySelector('.responsive-video');
    const interstitialAd = document.getElementById('interstitialAd');
    const volumeIcon     = audioButton.querySelector('.icon-muted');
    const unmuteIcon     = audioButton.querySelector('.icon-on');
    const ticks          = Array.from(document.querySelectorAll('.page-ticks .tick'));
    const ctaButton      = document.getElementById('ctaButton');

    /* ---------- Hydrate product data into each slide ---------- */
    sliderLabels.forEach((label, i) => {
        const data = PRODUCT_DATA[i];
        if (!data) return;
        const link  = label.querySelector('.slide-link');
        const name  = label.querySelector('.product-name');
        const price = label.querySelector('.product-price');
        if (link)  link.href = data.url;
        if (name)  name.textContent = data.name;
        if (price) price.textContent = data.price;
    });

    if (ctaButton) ctaButton.href = CTA_URL;

    /* ---------- Carousel state ---------- */
    let isDragging      = false;
    let startX          = 0;
    let currentTranslate = 0;
    let prevTranslate    = 0;
    let currentIndex     = radioButtons.findIndex(r => r.checked);
    if (currentIndex < 0) currentIndex = 0;

    updateTicks();

    /* ---------- Drag / touch ---------- */
    slider.addEventListener('mousedown', dragStart);
    slider.addEventListener('mousemove', dragMove);
    slider.addEventListener('mouseup',   dragEnd);
    slider.addEventListener('mouseleave', dragEnd);
    slider.addEventListener('touchstart', dragStart, { passive: true });
    slider.addEventListener('touchmove',  dragMove,  { passive: true });
    slider.addEventListener('touchend',   dragEnd);

    /* ---------- Audio toggle ---------- */
    audioButton.addEventListener('click', toggleAudio);

    /* ---------- Close ---------- */
    closeBtn.addEventListener('click', () => {
        interstitialAd.style.display = 'none';
    });

    /* ---------- Arrows ---------- */
    document.getElementById('prevButton').addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + radioButtons.length) % radioButtons.length;
        setPositionByIndex();
    });
    document.getElementById('nextButton').addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % radioButtons.length;
        setPositionByIndex();
    });

    /* ---------- Tick clicks (jump to slide) ---------- */
    ticks.forEach((tick, i) => {
        tick.addEventListener('click', () => {
            currentIndex = i;
            setPositionByIndex();
        });
    });

    function dragStart(e) {
        isDragging = true;
        startX = getEventX(e);
        slider.style.cursor = 'grabbing';
        sliderLabels.forEach(label => { label.style.transition = 'none'; });
    }

    function dragMove(e) {
        if (!isDragging) return;
        const currentX = getEventX(e);
        const deltaX = currentX - startX;
        currentTranslate = prevTranslate + deltaX;
        sliderLabels.forEach((label, index) => {
            const offset = (index - currentIndex) * 62 + (deltaX / slider.clientWidth) * 62;
            label.style.transform = `translateX(${offset}%)`;
        });
    }

    function dragEnd() {
        if (!isDragging) return;
        isDragging = false;
        slider.style.cursor = 'grab';
        const dragThreshold = slider.clientWidth * 0.18;
        const movedBy = currentTranslate - prevTranslate;
        if (movedBy >  dragThreshold) currentIndex = (currentIndex - 1 + sliderLabels.length) % sliderLabels.length;
        if (movedBy < -dragThreshold) currentIndex = (currentIndex + 1) % sliderLabels.length;
        setPositionByIndex();
    }

    function setPositionByIndex() {
        prevTranslate = -currentIndex * slider.clientWidth;
        currentTranslate = prevTranslate;

        sliderLabels.forEach((label, index) => {
            const delta = index - currentIndex;
            const offset = delta * 62;
            const isFar  = Math.abs(delta) > 1;
            const farOffset = isFar ? 124 * Math.sign(delta) : offset;
            const tilt   = delta === 0 ? 0 : (delta > 0 ? 3 : -3);
            const zDepth = delta === 0 ? 0 : -110;
            const opacity = isFar ? 0 : (delta === 0 ? 1 : 0.55);
            const zIndex  = delta === 0 ? 3 : (Math.abs(delta) === 1 ? 2 : 1);

            label.style.transition = 'transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.32s ease';
            label.style.transform  = isFar
                ? `translate3d(${farOffset}%, 0, -220px)`
                : `translate3d(${offset}%, 0, ${zDepth}px) rotateY(${tilt}deg)`;
            label.style.opacity  = opacity;
            label.style.zIndex   = zIndex;
        });

        radioButtons[currentIndex].checked = true;
        updateTicks();

        setTimeout(() => {
            sliderLabels.forEach(label => { label.style.transition = 'none'; });
        }, 320);
    }

    function updateTicks() {
        ticks.forEach((tick, i) => tick.classList.toggle('active', i === currentIndex));
    }

    function toggleAudio() {
        if (video.muted) {
            video.muted = false;
            video.play().catch(() => {});
            unmuteIcon.style.display = 'inline';
            volumeIcon.style.display = 'none';
        } else {
            video.muted = true;
            unmuteIcon.style.display = 'none';
            volumeIcon.style.display = 'inline';
        }
    }

    function getEventX(e) {
        return e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
    }
});

/* Strip broken images so a missing asset never breaks the layout */
window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('img').forEach(img => {
        img.onerror = () => {
            img.remove();
            console.warn(`Removed missing image: ${img.src}`);
        };
    });
});
