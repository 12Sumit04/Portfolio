
console.log("JavaScript connected successfully!");

// Select HTML elements
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Listen for button clicks
menuToggle.addEventListener("click", function () {

    // Toggle navigation menu
    navLinks.classList.toggle("open");

    // Update accessibility state
    const isOpen = navLinks.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", isOpen);

    // Change hamburger icon
    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Close menu when a navigation link is clicked
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});

const projects = [
    {
        title: "WebShield",
        description: "An AI-assisted web application security scanner.",
        tags: ["Python", "HTML/CSS"],
        link: "https://github.com/12Sumit04/WebShield-"
    },
    {
        title: "Personal Portfolio",
        description: "A responsive personal portfolio website.",
        tags: ["HTML/CSS", "JavaScript"],
        link: "https://github.com/12Sumit04/Portfolio"
    }
];

// Select the project container
const projectContainer = document.querySelector("#project-container");

// Function to generate project cards
function renderProjects(projectList) {
    // Select all filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");

// Add click event to each button
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedFilter = button.dataset.filter;
        // Remove active class from all buttons
        filterButtons.forEach(function(btn) {
         btn.classList.remove("active");
       });

// Highlight clicked button
button.classList.add("active");

        let filteredProjects;

        if (selectedFilter === "All") {
            filteredProjects = projects;
        } else {
            filteredProjects = projects.filter(function(project) {
                return project.tags.includes(selectedFilter);
            });
        }

        renderProjects(filteredProjects);

    });

});
    console.log(projects);

    projectContainer.innerHTML = "";

    projectList.forEach(function(project, index) {

        projectContainer.innerHTML += `
            <article class="project-card">

                <p class="project-number">0${index + 1}</p>

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <p class="project-tech">
                    ${project.tags.join(" · ")}
                </p>

                <a href="${project.link}"
                   class="project-link"
                   target="_blank"
                   rel="noopener noreferrer">
                    View Project →
                </a>

            </article>
        `;
    });
}

// Display projects
renderProjects(projects);
// GitHub API URL
const GITHUB_API = "https://api.github.com/users/12Sumit04/repos";

// Select repository container
const reposContainer = document.querySelector("#repos-container");

// Fetch repositories
async function loadRepos() {

    try {

        // Send API request
        const response = await fetch(GITHUB_API);

        // Check response status
        if (!response.ok) {
            throw new Error("Failed to fetch repositories");
        }

        // Convert response into JSON
        const repos = await response.json();

        console.log("GitHub repositories:", repos);

        // Sort repositories by recently updated
        repos.sort(function(a, b) {
            return new Date(b.updated_at) - new Date(a.updated_at);
        });

        // Remove loading message
        reposContainer.innerHTML = "";

        // Generate repository cards
        repos.forEach(function(repo) {

            reposContainer.innerHTML += `
                <article class="repo-card">

                    <h3>${repo.name}</h3>

                    <p>${repo.description || "No description yet."}</p>

                    <p>Language: ${repo.language || "Not specified"}</p>

                    <p>⭐ ${repo.stargazers_count} Stars</p>

                    <a href="${repo.html_url}"
                       target="_blank"
                       rel="noopener noreferrer">
                        View Repository →
                    </a>

                </article>
            `;

        });

    } catch (error) {

        console.error("Error:", error);

        reposContainer.innerHTML = `
            <p>Unable to load repositories. Please try again later.</p>
        `;

    }

}

// Execute function
loadRepos();
// Dark Mode Toggle

const themeToggle = document.querySelector("#theme-toggle");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀";
}

// Toggle theme on click
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀";

    } else {

        localStorage.setItem("theme", "light");
        themeToggle.textContent = "☾";

    }

});