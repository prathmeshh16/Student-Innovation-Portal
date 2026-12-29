
// Dynamic Greeting using saved profile name

const savedName = localStorage.getItem("name") || "Student";

const greeting = document.querySelector(".welcome h1");

const hour = new Date().getHours();

if (hour < 12) {
    greeting.textContent = "Good Morning, " + savedName + "!";
} else if (hour < 17) {
    greeting.textContent = "Good Afternoon, " + savedName + "!";
} else {
    greeting.textContent = "Good Evening, " + savedName + "!";
}

// Update dashboard name
document.getElementById("dashboardName").textContent = savedName;

// Update dashboard initials
const initials = savedName
    .trim()
    .split(" ")
    .filter(word => word.length > 0)
    .map(word => word[0].toUpperCase())
    .slice(0, 2)
    .join("");

document.getElementById("dashboardInitials").textContent = initials;

// Display Current Date
const dateElement = document.createElement("p");

dateElement.textContent = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});

dateElement.style.marginTop = "8px";

document.querySelector(".welcome").appendChild(dateElement);


// Logout Confirmation
const logoutLink = document.querySelector(".sidebar-bottom a");

logoutLink.addEventListener("click", function(event) {
    const confirmLogout = confirm("Are you sure you want to leave the dashboard?");

    if (!confirmLogout) {
        event.preventDefault();
    }
});


// Dynamic Dashboard Statistics

function updateStatistics() {

    const ideas = JSON.parse(localStorage.getItem("studentIdeas") || "[]");

    const projects = JSON.parse(localStorage.getItem("studentProjects") || "[]");

    const teams = JSON.parse(localStorage.getItem("studentTeams") || "[]");

    const feedback = JSON.parse(localStorage.getItem("studentFeedback") || "[]");

    document.getElementById("ideasCount").textContent = ideas.length;

    document.getElementById("projectsCount").textContent = projects.length;

    document.getElementById("teamsCount").textContent = teams.length;

    document.getElementById("feedbackCount").textContent = feedback.length;

}

updateStatistics();

// Display Recent Ideas
function displayRecentIdeas() {

    const ideas = JSON.parse(localStorage.getItem("ideas") || "[]");

    const ideasContainer = document.getElementById("recentIdeasList");

    ideasContainer.innerHTML = "";

    if (ideas.length === 0) {
        ideasContainer.innerHTML = "<p>No ideas submitted yet.</p>";
        return;
    }

    ideas.slice(-3).reverse().forEach(function(idea) {

        const card = document.createElement("div");
        card.className = "activity-card";

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = idea.innovationTitle;

        const problem = document.createElement("p");
        problem.textContent = idea.problemStatement;

        const category = document.createElement("p");
        category.textContent = "Category: " + idea.category;

        details.appendChild(title);
        details.appendChild(problem);
        details.appendChild(category);

        card.appendChild(details);

        ideasContainer.appendChild(card);

    });
}

displayRecentIdeas();
