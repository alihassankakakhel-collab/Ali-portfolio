const projects = [
    {
        layout: "featured-project",
        title: "AEGIS-X",
        label: "AI-ASSISTED OPERATIONS DASHBOARD",
        description: "A human-reviewed emergency-operations dashboard for report intake, incident insights, coordination, and scenario comparison.",
        features: [
            "Accepts text, photos, PDFs, and audio for report intake",
            "Uses AI-assisted extraction with operator review",
            "Surfaces duplicate suggestions and transparent priority indicators",
            "Supports local incident coordination and hypothetical scenario comparison"
        ],
        note: "Demonstration only. AI results are unverified, and the app does not contact or dispatch real emergency services.",
        tech: "Python · Streamlit · SQLite · Gemini API",
        image: "aegis-overview.png",
        imageAlt: "AEGIS-X emergency operations dashboard overview showing report extraction, OCR, transcription, and operator-reviewed coordination",
        code: "https://github.com/alihassankakakhel-collab/AEGIS-X"
    },
    {
        layout: "civic-project",
        title: "Fix Pakistan",
        label: "CIVIC TECH / URBANFIX",
        description: "A civic platform for reporting and tracking neighborhood issues, with public maps, community updates, and authority workflows.",
        features: [
            "Report and track civic issues by city and neighborhood",
            "Explore public issues on a map with filters",
            "Follow community updates and authority workflows",
            "Track a report using its public reference ID"
        ],
        tech: "CIVIC REPORTING · PUBLIC MAP · COMMUNITY UPDATES",
        image: "urban-fix-preview.png",
        imageAlt: "UrbanFix civic platform home page with issue reports, a live city map, and neighborhood updates",
        attribution: {
            creator: "Mansoor Bashir",
            creatorUrl: "https://commons.wikimedia.org/wiki/File:Pakistan_Monument_on_a_Clear_Day.jpg",
            license: "CC BY-SA 4.0",
            licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
        },
        code: "https://github.com/alihassankakakhel-collab/Urban-Fix",
        demo: "https://fix-pakistan-eta.vercel.app/"
    },
    {
        layout: "vision-project",
        title: "Finger Eraser",
        label: "COMPUTER VISION / INTERACTION",
        description: "A webcam-controlled eraser that follows hand landmarks and removes a looped region from the live camera view.",
        features: [
            "Tracks hand landmarks from a live webcam feed",
            "Uses the index finger to draw a visible trail",
            "Closes the loop to remove an area from the camera view",
            "Includes brush-size, undo, and reset controls"
        ],
        tech: "Python · OpenCV · MediaPipe · PySide6",
        image: "finger-eraser-preview.svg",
        imageAlt: "Original interface illustration for Finger Eraser, showing a tracked hand skeleton, fingertip trail, and camera controls",
        code: "https://github.com/alihassankakakhel-collab/finger-eraser"
    }
];

const scrollProgress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");
const navLinks = document.getElementById("navLinks");
const menuBtn = document.getElementById("menuBtn");
const projectsGrid = document.getElementById("projectsGrid");
const projectModal = document.getElementById("projectModal");
const modalContent = document.getElementById("modalContent");
const modalClose = document.getElementById("modalClose");
const modalDialog = projectModal.querySelector('[role="dialog"]');
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
let modalFocusOrigin = null;

function updateScrollUI() {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

    scrollProgress.style.width = `${Math.min(progress, 100)}%`;
    backToTop.classList.toggle("show", window.scrollY > 500);
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
window.addEventListener("resize", updateScrollUI);
updateScrollUI();

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            navLinks.querySelectorAll("a").forEach((link) => {
                link.classList.toggle("active-link", link.hash === `#${entry.target.id}`);
            });
        });
    }, { rootMargin: "-35% 0px -55% 0px" });

    document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function renderProjects() {
    document.querySelector(".project-count").textContent = String(projects.length).padStart(2, "0");
    projectsGrid.innerHTML = projects.map((project, index) => `
        <article class="project-card ${project.layout}">
            <div class="project-visual">
                <span class="project-index">${String(index + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}</span>
                <img src="${project.image}" alt="${project.imageAlt}" loading="lazy">
                ${project.attribution ? `<span class="project-image-credit">Photo: <a href="${project.attribution.creatorUrl}" target="_blank" rel="noopener noreferrer">${project.attribution.creator}</a> · <a href="${project.attribution.licenseUrl}" target="_blank" rel="noopener noreferrer">${project.attribution.license}</a></span>` : ""}
            </div>
            <div class="project-content">
                <div class="project-title-block">
                    <span class="project-kicker">${project.label}</span>
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="project-tech">${project.tech}</div>
                    ${project.note ? `<p class="project-note">${project.note}</p>` : ""}
                </div>
                <div class="project-links">
                    <button class="project-btn details-btn" type="button" data-index="${index}" aria-label="View details for ${project.title}"><span>CASE FILE</span><span aria-hidden="true">↗</span></button>
                    <a class="project-btn" href="${project.code}" target="_blank" rel="noopener noreferrer" aria-label="View source for ${project.title}"><span>SOURCE</span><span aria-hidden="true">↗</span></a>
                    ${project.demo ? `<a class="project-btn project-demo-link" href="${project.demo}" target="_blank" rel="noopener noreferrer" aria-label="Open live demo for ${project.title}"><span>LIVE DEMO</span><span aria-hidden="true">↗</span></a>` : ""}
                </div>
            </div>
        </article>
    `).join("");
}

renderProjects();

function openProjectModal(index, trigger) {
    const project = projects[index];
    if (!project) return;

    modalFocusOrigin = trigger;
    modalContent.innerHTML = `
        <img class="modal-image" src="${project.image}" alt="${project.imageAlt}">
        ${project.attribution ? `<p class="modal-attribution">Pakistan Monument photo: <a href="${project.attribution.creatorUrl}" target="_blank" rel="noopener noreferrer">${project.attribution.creator}</a> · <a href="${project.attribution.licenseUrl}" target="_blank" rel="noopener noreferrer">${project.attribution.license}</a></p>` : ""}
        <p class="modal-kicker">${project.label}</p>
        <h2 id="modalTitle">${project.title}</h2>
        <p class="modal-description">${project.description}</p>
        <h3>Highlights</h3>
        <ul class="feature-list">${project.features.map((feature) => `<li>${feature}</li>`).join("")}</ul>
        <h3>Built with</h3>
        <p class="modal-tech">${project.tech}</p>
        ${project.note ? `<p class="modal-note">${project.note}</p>` : ""}
        <div class="modal-links">
            <a class="button button-purple" href="${project.code}" target="_blank" rel="noopener noreferrer">EXPLORE THE SOURCE <span aria-hidden="true">↗</span></a>
            ${project.demo ? `<a class="button button-ghost" href="${project.demo}" target="_blank" rel="noopener noreferrer">OPEN LIVE DEMO <span aria-hidden="true">↗</span></a>` : ""}
        </div>
    `;

    projectModal.classList.add("show");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modalClose.focus();
}

function closeProjectModal() {
    if (!projectModal.classList.contains("show")) return;

    projectModal.classList.remove("show");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    if (modalFocusOrigin) modalFocusOrigin.focus();
}

projectsGrid.addEventListener("click", (event) => {
    const trigger = event.target.closest(".details-btn");
    if (trigger) openProjectModal(Number(trigger.dataset.index), trigger);
});

modalClose.addEventListener("click", closeProjectModal);

projectModal.addEventListener("click", (event) => {
    if (event.target === projectModal) closeProjectModal();
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeProjectModal();
        navLinks.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open navigation menu");
    }

    if (event.key !== "Tab" || !projectModal.classList.contains("show")) return;

    const focusableElements = [...modalDialog.querySelectorAll("a[href], button:not(:disabled)")];
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
    }
});

menuBtn.addEventListener("click", () => {
    const isOpen = menuBtn.getAttribute("aria-expanded") !== "true";
    navLinks.classList.toggle("active", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open navigation menu");
    });
});

backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
});

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

    formStatus.textContent = "Opening your email app with the message ready to send.";
    window.location.href = `mailto:alihassankakakhel@gmail.com?subject=${subject}&body=${body}`;
});

document.getElementById("currentYear").textContent = String(new Date().getFullYear());
