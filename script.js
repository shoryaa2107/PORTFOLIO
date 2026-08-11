const hero = document.querySelector(".hero");
const name = document.querySelector(".hero h1");
const explore = document.querySelector(".explore");

hero.addEventListener("mousemove", (event) => {

    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;

    // Background movement
    hero.style.setProperty("--mouse-x", `${x * 30}px`);
    hero.style.setProperty("--mouse-y", `${y * 30}px`);

    // Name movement
    name.style.transform = `translate(${x * 12}px, ${y * 8}px)`;

});


hero.addEventListener("mouseleave", () => {

    name.style.transform = "translate(0, 0)";

});


// MAGNETIC EXPLORE BUTTON

explore.addEventListener("mousemove", (event) => {

    const rect = explore.getBoundingClientRect();

    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);

    explore.style.transform =
        `translate(${x * 0.2}px, ${y * 0.2}px)`;

});


explore.addEventListener("mouseleave", () => {

    explore.style.transform = "translate(0, 0)";

});
const aboutStatements = document.querySelectorAll(".about-statement p");

const aboutObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                aboutStatements.forEach((statement, index) => {

                    setTimeout(() => {

                        statement.style.opacity = "1";

                        statement.style.transform =
                            "translateY(0)";

                    }, index * 180);

                });

            }

        });

    },
    {
        threshold: 0.3
    }
);


aboutObserver.observe(document.querySelector(".about"));
const projects = document.querySelectorAll(".project-showcase");

const projectObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    },
    {
        threshold: 0.2
    }
);

projects.forEach((project) => {
    projectObserver.observe(project);
});