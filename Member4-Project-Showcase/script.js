/* =====================================
   STUDENT INNOVATION PORTAL
   PROJECT SHOWCASE JAVASCRIPT
===================================== */


/* PROJECT DATA */

const projects = [

    {
        id: 1,

        name: "AI Resume Analyzer",

        category: "AI",

        description:
            "An intelligent application that analyzes student resumes and identifies skill gaps.",

        technologies:
            "HTML, CSS, JavaScript, Python",

        image:
            "images/ai-project.jpg.jpeg",

        objective:
            "To help students understand their skills and improve their resumes."
    },


    {
        id: 2,

        name: "Online Learning Platform",

        category: "Web Development",

        description:
            "A digital platform where students can access educational materials and learning resources.",

        technologies:
            "HTML, CSS, JavaScript",

        image:
            "images/web-project.jpg.jpeg",

        objective:
            "To provide easy access to online educational resources."
    },


    {
        id: 3,

        name: "Smart Irrigation System",

        category: "IoT",

        description:
            "An IoT-based system that monitors soil moisture and supports smart irrigation.",

        technologies:
            "Arduino, Sensors, IoT",

        image:
            "images/iot-project.jpg.jpeg",

        objective:
            "To support efficient water management in agriculture."
    },


    {
        id: 4,

        name: "Student Management App",

        category: "Mobile App",

        description:
            "A mobile application designed to manage student information and academic activities.",

        technologies:
            "Java, Android, Firebase",

        image:
            "images/student-project.jpg.jpeg",

        objective:
            "To simplify student record management."
    }

];



/* GET HTML ELEMENTS */

const projectContainer =
    document.getElementById("projectContainer");

const searchInput =
    document.getElementById("searchInput");

const categoryFilter =
    document.getElementById("categoryFilter");

const noProjects =
    document.getElementById("noProjects");

const projectCount =
    document.getElementById("projectCount");



/* DISPLAY PROJECTS */

function displayProjects(projectList) {

    projectContainer.innerHTML = "";


    // Update project count

    projectCount.textContent =
        `Showing ${projectList.length} project(s)`;


    // Check empty results

    if (projectList.length === 0) {

        noProjects.style.display = "block";

        return;
    }


    noProjects.style.display = "none";


    // Create project cards

    projectList.forEach(project => {

        const card = document.createElement("div");

        card.className = "project-card";


        card.innerHTML = `

            <img
                src="${project.image}"
                alt="${project.name}"
                onerror="this.src='https://placehold.co/600x350?text=Project+Image'"
            >

            <div class="card-content">

                <h3>${project.name}</h3>

                <span class="category">
                    ${project.category}
                </span>

                <p>
                    ${project.description}
                </p>

                <div class="technology">

                    <strong>Technologies:</strong>

                    ${project.technologies}

                </div>

                <a
                    href="details.html?id=${project.id}"
                    class="details-btn"
                >
                    View Details →
                </a>

            </div>

        `;


        projectContainer.appendChild(card);

    });

}



/* SEARCH AND CATEGORY FILTER */

function filterProjects() {

    const searchText =
        searchInput.value.toLowerCase().trim();


    const selectedCategory =
        categoryFilter.value;


    const filteredProjects = projects.filter(project => {

        const matchesSearch =

            project.name.toLowerCase().includes(searchText) ||

            project.description.toLowerCase().includes(searchText) ||

            project.technologies.toLowerCase().includes(searchText);


        const matchesCategory =

            selectedCategory === "All" ||

            project.category === selectedCategory;


        return matchesSearch && matchesCategory;

    });


    displayProjects(filteredProjects);

}



/* SEARCH EVENT */

searchInput.addEventListener(
    "input",
    filterProjects
);



/* CATEGORY FILTER EVENT */

categoryFilter.addEventListener(
    "change",
    filterProjects
);



/* INITIAL PROJECT DISPLAY */

displayProjects(projects);
