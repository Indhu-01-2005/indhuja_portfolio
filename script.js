let slideIndex = 0;
const slides = document.getElementsByClassName("slides");

function showSlides() {
    if (slides.length === 0) return; // Fix: Prevent error if no slides

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
        if (slides[i].tagName === "VIDEO") slides[i].pause();
    }

    slideIndex++;
    if (slideIndex > slides.length) slideIndex = 1;

    slides[slideIndex - 1].style.display = "block";
    if (slides[slideIndex - 1].tagName === "VIDEO") {
        slides[slideIndex - 1].play();
    }

    setTimeout(showSlides, 3000);
}

// Skill Demo Modal Gallery Logic (Design & Tech)
function initSkillModal() {
    const modal = document.getElementById('skill-modal');
    const skillBtn = document.getElementById('view-skills-demo');
    const closeBtn = document.querySelector('.close-skill-modal');
    const modalSlides = modal.querySelectorAll('.skill-slide');
    const prevBtns = modal.querySelectorAll('.skill-prev-btn');
    const nextBtns = modal.querySelectorAll('.skill-next-btn');
    let modalSlideIndex = 0;

    if (skillBtn) {
        skillBtn.onclick = () => {
            modal.style.display = 'block';
            showSkillSlide(0);
            document.body.style.overflow = 'hidden';
        };
    }

    if (closeBtn) {
        closeBtn.onclick = () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            const videos = modal.querySelectorAll('video');
            videos.forEach(v => v.pause());
            modal.querySelectorAll('.project-content-overlay').forEach(overlay => overlay.classList.remove('active'));
        };
    }

    // Toggle Content Details for Skill Modal
    const detailBtns = modal.querySelectorAll('.project-details-btn');
    detailBtns.forEach(btn => {
        btn.onclick = (e) => {
            const overlay = e.target.nextElementSibling;
            // Note: overlay is now after modal-nav, so we might need to adjust this
            const actualOverlay = e.target.closest('.skill-slide').querySelector('.project-content-overlay');
            actualOverlay.classList.toggle('active');
            btn.innerText = actualOverlay.classList.contains('active') ? "Hide Details" : "Read Project Details";
        };
    });

    function showSkillSlide(n) {
        if (modalSlides.length === 0) return;

        modalSlides.forEach(slide => {
            slide.style.display = 'none';
            slide.classList.remove('active');
        });

        modalSlideIndex = (n + modalSlides.length) % modalSlides.length;
        modalSlides[modalSlideIndex].style.display = 'block';
        void modalSlides[modalSlideIndex].offsetWidth;
        modalSlides[modalSlideIndex].classList.add('active');

        const videos = modal.querySelectorAll('video');
        videos.forEach(v => v.pause());
        modal.querySelectorAll('.project-content-overlay').forEach(overlay => overlay.classList.remove('active'));
        modal.querySelectorAll('.project-details-btn').forEach(btn => {
            btn.innerText = "Read Project Details";
        });
    }

    prevBtns.forEach(btn => btn.onclick = () => showSkillSlide(modalSlideIndex - 1));
    nextBtns.forEach(btn => btn.onclick = () => showSkillSlide(modalSlideIndex + 1));
}

// Soft Skill Modal Logic (Leadership)
function initSoftSkillModal() {
    const modal = document.getElementById('soft-skill-modal');
    const btn = document.getElementById('view-soft-skills-demo');
    const closeBtn = document.querySelector('.close-soft-modal');

    if (btn) {
        btn.onclick = () => {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        };
    }

    if (closeBtn) {
        closeBtn.onclick = () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            modal.querySelectorAll('.project-content-overlay').forEach(overlay => overlay.classList.remove('active'));
        };
    }

    const detailBtn = modal.querySelector('.project-details-btn');
    if (detailBtn) {
        detailBtn.onclick = (e) => {
            const overlay = e.target.nextElementSibling;
            overlay.classList.toggle('active');
            detailBtn.innerText = overlay.classList.contains('active') ? "Hide Details" : "View Description";
        };
    }
}

// Hero Tagline Toggle Logic
function initHeroTaglineToggle() {
    const btn = document.getElementById('toggle-tagline-btn');
    const container = document.getElementById('hero-tagline-container');

    if (btn && container) {
        btn.onclick = () => {
            container.classList.toggle('active');
            btn.innerText = container.classList.contains('active') ? "Hide My Philosophy" : "View My Philosophy";
        };
    }
}

// Photo Modal Gallery Logic
function initPhotoModal() {
    const modal = document.getElementById('photo-modal');
    const btn = document.getElementById('view-photos-btn');
    const deptBtn = document.getElementById('view-dept-photo-btn');
    const mgsBtn = document.getElementById('view-mgs-btn');
    const closeBtn = document.querySelector('.close-modal');
    const allSlides = Array.from(modal.querySelectorAll('.gallery-slide'));
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const navContainer = modal.querySelector('.modal-nav');

    let currentCategory = '';
    let filteredSlides = [];
    let modalSlideIndex = 0;

    const openPhotoModal = (category) => {
        currentCategory = category;
        filteredSlides = allSlides.filter(slide => slide.getAttribute('data-category') === category);

        if (filteredSlides.length === 0) return;

        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';

        // Hide/Show nav buttons based on photo count
        if (navContainer) {
            navContainer.style.display = filteredSlides.length > 1 ? 'flex' : 'none';
        }

        showModalSlide(0);
    };

    if (btn) btn.onclick = () => openPhotoModal('nss');
    if (deptBtn) deptBtn.onclick = () => openPhotoModal('dept');
    if (mgsBtn) mgsBtn.onclick = () => openPhotoModal('mgs');

    if (closeBtn) {
        closeBtn.onclick = () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        };
    }

    window.onclick = (event) => {
        if (event.target == modal || event.target == document.getElementById('skill-modal')) {
            modal.style.display = 'none';
            document.getElementById('skill-modal').style.display = 'none';
            document.body.style.overflow = 'auto';
            const videos = document.querySelectorAll('#skill-modal video');
            videos.forEach(v => v.pause());
        }
    };

    function showModalSlide(n) {
        if (filteredSlides.length === 0) return;

        // Hide all slides first
        allSlides.forEach(slide => {
            slide.style.display = 'none';
            slide.classList.remove('active');
        });

        modalSlideIndex = (n + filteredSlides.length) % filteredSlides.length;
        const activeSlide = filteredSlides[modalSlideIndex];

        activeSlide.style.display = 'block';
        void activeSlide.offsetWidth; // Trigger reflow
        activeSlide.classList.add('active');
    }

    if (prevBtn) prevBtn.onclick = () => showModalSlide(modalSlideIndex - 1);
    if (nextBtn) nextBtn.onclick = () => showModalSlide(modalSlideIndex + 1);
}

// Intersection Observer for Scroll Animations & Active Nav Tracking
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-links a');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Active Section Tracking
    const activeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.6 // Adjust this to trigger when more/less of the section is visible
    });

    sections.forEach(sec => activeObserver.observe(sec));
}

// Update the main init
document.addEventListener('DOMContentLoaded', () => {
    showSlides();
    initHeroTaglineToggle();
    initPhotoModal();
    initSkillModal();
    initSoftSkillModal();
    initScrollReveal();
});
