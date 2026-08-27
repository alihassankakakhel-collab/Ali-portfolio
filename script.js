/* =========================
   SCROLL REVEAL
========================= */

const revealElements =
    document.querySelectorAll(".reveal");

const revealObserver =
    new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("active");

                observer.unobserve(entry.target);

            });

        },
        {
            threshold: 0.15
        }
    );

revealElements.forEach(element => {
    revealObserver.observe(element);
});


/* =========================
   TYPING ANIMATION
========================= */

const typingText =
    document.getElementById("typingText");

const words = [
    "Frontend Web Developer",
    "Python Developer",
    "React Learner"
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;


function typeEffect() {

    const currentWord =
        words[wordIndex];

    if (!deleting) {

        typingText.textContent =
            currentWord.substring(
                0,
                characterIndex + 1
            );

        characterIndex++;

        if (
            characterIndex ===
            currentWord.length
        ) {

            deleting = true;

            setTimeout(
                typeEffect,
                1500
            );

            return;
        }

    } else {

        typingText.textContent =
            currentWord.substring(
                0,
                characterIndex - 1
            );

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            wordIndex =
                (wordIndex + 1) %
                words.length;

        }

    }

    setTimeout(
        typeEffect,
        deleting ? 45 : 90
    );
}

typeEffect();


/* =========================
   SCROLL PROGRESS
========================= */

const scrollProgress =
    document.getElementById("scrollProgress");

window.addEventListener(
    "scroll",
    () => {

        const scrollTop =
            window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress =
            (scrollTop / scrollHeight) * 100;

        scrollProgress.style.width =
            progress + "%";

    }
);


/* =========================
   ACTIVE NAVIGATION
========================= */

const sections =
    document.querySelectorAll("section");

const navItems =
    document.querySelectorAll(
        ".nav-links a"
    );

window.addEventListener(
    "scroll",
    () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop;

            const sectionHeight =
                section.clientHeight;

            if (
                window.scrollY >=
                sectionTop -
                sectionHeight / 3
            ) {

                current =
                    section.getAttribute("id");

            }

        });

        navItems.forEach(link => {

            link.classList.remove(
                "active-link"
            );

            if (
                link.getAttribute("href") ===
                "#" + current
            ) {

                link.classList.add(
                    "active-link"
                );

            }

        });

    }
);


/* =========================
   PROJECT DATA
========================= */

const projects = [

    {
        title:
            "Student Management System",

        category:
            "python",

        description:
            "A desktop application for managing student information, records, marks and results.",

        features: [
            "Add and update student records",
            "Search student information",
            "Manage student marks",
            "Calculate results and percentages",
            "SQLite database integration"
        ],

        tech:
            "Python • Tkinter • SQLite",

        image:
            "student-management.png",

        code:
            "https://github.com/alihassankakakhel-collab",

        demo:
            ""
    },


    {
        title:
            "Personal Portfolio Website",

        category:
            "web",

        description:
            "A responsive developer portfolio featuring modern design, animations and interactive project sections.",

        features: [
            "Responsive design",
            "Scroll reveal animations",
            "Project filtering",
            "Typing animation",
            "Project details popup"
        ],

        tech:
            "HTML • CSS • JavaScript",

        image:
            "portfolio-project.png",

        code:
            "https://github.com/alihassankakakhel-collab",

        demo:
            ""
    }

];


/* =========================
   RENDER PROJECTS
========================= */

const projectsGrid =
    document.getElementById(
        "projectsGrid"
    );


function renderProjects(
    filter = "all"
) {

    const filteredProjects =
        projects.filter(project =>
            filter === "all" ||
            project.category === filter
        );


    projectsGrid.innerHTML =
        filteredProjects.map(
            (project, index) => `

            <article class="project-card">

                <div class="project-image">

                    <img
                        src="${project.image}"
                        alt="${project.title}">

                </div>


                <div class="project-content">

                    <h3>
                        ${project.title}
                    </h3>


                    <p>
                        ${project.description}
                    </p>


                    <div class="project-tech">

                        ${project.tech}

                    </div>


                    <div class="project-links">

                        <button
                            class="project-btn details-btn"
                            data-index="${projects.indexOf(project)}">

                            View Details →

                        </button>


                        <a
                            class="project-btn alt"
                            href="${project.code}"
                            target="_blank">

                            View Source →

                        </a>

                    </div>

                </div>

            </article>

        `
        ).join("");


    document
        .querySelectorAll(".details-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    openProjectModal(
                        Number(
                            button.dataset.index
                        )
                    );

                }
            );

        });

}


renderProjects();


/* =========================
   PROJECT FILTERS
========================= */

document
    .querySelectorAll(".filter-btn")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                document
                    .querySelectorAll(
                        ".filter-btn"
                    )
                    .forEach(btn => {

                        btn.classList.remove(
                            "active"
                        );

                    });

                button.classList.add(
                    "active"
                );

                renderProjects(
                    button.dataset.filter
                );

            }
        );

    });


/* =========================
   PROJECT MODAL
========================= */

const projectModal =
    document.getElementById(
        "projectModal"
    );

const modalContent =
    document.getElementById(
        "modalContent"
    );

const modalClose =
    document.getElementById(
        "modalClose"
    );


function openProjectModal(index) {

    const project =
        projects[index];


    const demoButton =
        project.demo
            ? `

                <a
                    class="project-btn"
                    href="${project.demo}"
                    target="_blank">

                    Live Demo →

                </a>

            `
            : "";


    modalContent.innerHTML = `

        <img
            class="modal-image"
            src="${project.image}"
            alt="${project.title}">


        <h2>
            ${project.title}
        </h2>


        <p class="modal-description">

            ${project.description}

        </p>


        <h3>
            Features
        </h3>


        <ul class="feature-list">

            ${project.features
                .map(
                    feature =>
                        `<li>${feature}</li>`
                )
                .join("")}

        </ul>


        <h3>
            Technologies
        </h3>


        <p class="project-tech">

            ${project.tech}

        </p>


        <div class="project-links">

            ${demoButton}


            <a
                class="project-btn"
                href="${project.code}"
                target="_blank">

                View Source →

            </a>

        </div>

    `;


    projectModal.classList.add(
        "show"
    );

    document.body.style.overflow =
        "hidden";

}


/* CLOSE MODAL */

function closeProjectModal() {

    projectModal.classList.remove(
        "show"
    );

    document.body.style.overflow =
        "";

}


modalClose.addEventListener(
    "click",
    closeProjectModal
);


projectModal.addEventListener(
    "click",
    event => {

        if (
            event.target === projectModal
        ) {

            closeProjectModal();

        }

    }
);


document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            closeProjectModal();

        }

    }
);


/* =========================
   MOBILE MENU
========================= */

const navLinks =
    document.getElementById(
        "navLinks"
    );

const menuBtn =
    document.getElementById(
        "menuBtn"
    );


menuBtn.addEventListener(
    "click",
    () => {

        navLinks.classList.toggle(
            "active"
        );

    }
);


document
    .querySelectorAll(
        ".nav-links a"
    )
    .forEach(link => {

        link.addEventListener(
            "click",
            () => {

                navLinks.classList.remove(
                    "active"
                );

            }
        );

    });


/* =========================
   BACK TO TOP
========================= */

const backToTop =
    document.getElementById(
        "backToTop"
    );


window.addEventListener(
    "scroll",
    () => {

        if (
            window.scrollY > 500
        ) {

            backToTop.classList.add(
                "show"
            );

        } else {

            backToTop.classList.remove(
                "show"
            );

        }

    }
);


backToTop.addEventListener(
    "click",
    () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
);


/* =========================
   CONTACT FORM
========================= */

const contactForm =
    document.getElementById(
        "contactForm"
    );


contactForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();


        const name =
            document
                .getElementById(
                    "contactName"
                )
                .value
                .trim();


        const email =
            document
                .getElementById(
                    "contactEmail"
                )
                .value
                .trim();


        const message =
            document
                .getElementById(
                    "contactMessage"
                )
                .value
                .trim();


        const subject =
            encodeURIComponent(
                "Portfolio Contact from " +
                name
            );


        const body =
            encodeURIComponent(
                "Name: " +
                name +

                "\nEmail: " +
                email +

                "\n\nMessage:\n" +
                message
            );


        window.location.href =
            "mailto:alihassankakakhel@gmail.com" +
            "?subject=" +
            subject +
            "&body=" +
            body;

    });