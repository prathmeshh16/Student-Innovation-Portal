// ===== 1. Load data from localStorage =====
let ideas = JSON.parse(localStorage.getItem("ideas")) || [];
const reviews = JSON.parse(localStorage.getItem("reviews")) || [];

const statusFilter = document.getElementById("statusFilter");
const ideaTable = document.getElementById("ideaTable");

// ===== 2. Show statistics =====
function countStatus(status) {
  return ideas.filter(function (idea) {
    return (idea.status || "Pending") === status;
  }).length;
}

function showStats() {
  let sum = 0;
  reviews.forEach(function (r) {
    sum += r.rating;
  });

  document.getElementById("totalCount").textContent = ideas.length;
  document.getElementById("pendingCount").textContent = countStatus("Pending");
  document.getElementById("approvedCount").textContent = countStatus("Approved");
  document.getElementById("rejectedCount").textContent = countStatus("Rejected");
  document.getElementById("reviewCount").textContent = reviews.length;
  document.getElementById("ratingAverage").textContent =
    reviews.length ? (sum / reviews.length).toFixed(1) : "0.0";
}

// ===== 3. Show ideas in the table =====
function showIdeas() {
  ideaTable.innerHTML = "";

  ideas.forEach(function (idea) {
    const status = idea.status || "Pending";

    if (statusFilter.value !== "All" && statusFilter.value !== status) {
      return; // skip this idea
    }

    const row = document.createElement("tr");
    addCell(row, idea.title);
    addCell(row, idea.student || "-");
    addCell(row, idea.category || "-");
    addCell(row, idea.details || idea.solution || "-");

    const badge = document.createElement("span");
    badge.className = "badge " + status;
    badge.textContent = status;
    addCell(row, "").appendChild(badge);

    const actions = addCell(row, "");
    addButton(actions, "Approve", "green", idea, "Approved");
    addButton(actions, "Reject", "red", idea, "Rejected");
    addButton(actions, "Reset", "gray", idea, "Pending");
    addDeleteButton(actions, idea);

    ideaTable.appendChild(row);
  });

  if (ideaTable.innerHTML === "") {
    ideaTable.innerHTML = '<tr><td colspan="6">No ideas found.</td></tr>';
  }
}

function addCell(row, text) {
  const cell = document.createElement("td");
  cell.textContent = text;
  row.appendChild(cell);
  return cell;
}

// ===== 4. Approve, reject or reset =====
function addButton(cell, label, color, idea, newStatus) {
  const button = document.createElement("button");
  button.textContent = label;
  button.className = "btn " + color;

  button.addEventListener("click", function () {
    idea.status = newStatus;
    saveIdeas();
  });

  cell.appendChild(button);
}

// ===== 5. Delete an idea =====
function addDeleteButton(cell, idea) {
  const button = document.createElement("button");
  button.textContent = "Delete";
  button.className = "btn gray";

  button.addEventListener("click", function () {
    ideas.splice(ideas.indexOf(idea), 1);
    saveIdeas();
  });

  cell.appendChild(button);
}

// ===== 6. Add a new idea =====
const ideaForm = document.getElementById("ideaForm");

ideaForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop page reload

  ideas.push({
    title: document.getElementById("title").value.trim(),
    student: document.getElementById("student").value.trim(),
    category: document.getElementById("category").value.trim(),
    details: document.getElementById("details").value.trim(),
    status: "Pending"
  });

  ideaForm.reset();
  saveIdeas();
});

// Save the list and refresh the page content
function saveIdeas() {
  localStorage.setItem("ideas", JSON.stringify(ideas));
  showStats();
  showIdeas();
}

statusFilter.addEventListener("change", showIdeas);
showStats();
showIdeas();