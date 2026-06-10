const links = document.querySelectorAll(".sidebar a");

links.forEach(link => {

    link.addEventListener("click", function () {

        links.forEach(l => {
            l.classList.remove("active");
        });

        this.classList.add("active");
    });
});

const elements = document.querySelectorAll(
    ".card, .hero, .article, .frase"
);

function revealElements() {

    elements.forEach(el => {

        const top = el.getBoundingClientRect().top;

        const windowHeight = window.innerHeight;

        if (top < windowHeight - 100) {

            el.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealElements);

revealElements();

const sections = document.querySelectorAll("main section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.clientHeight;

        if (
            scrollY >= sectionTop &&
            scrollY < sectionTop + sectionHeight
        ) {

            current = section.getAttribute("id");
        }
    });

    links.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");
        }
    });
});