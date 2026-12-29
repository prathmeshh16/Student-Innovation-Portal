const ideaForm = document.getElementById("ideaForm");
const ideaTitle = document.getElementById("ititle");
const problemStatement = document.getElementById("statement");
const proposedSolution = document.getElementById("solution");
const ideaCategory = document.getElementById("category");
const ideasContainer = document.getElementById("ideasContainer");

const editDialog = document.getElementById("editDialog");
const editTitle = document.getElementById("editTitle");
const editProblem = document.getElementById("editProblem");
const editSolution = document.getElementById("editSolution");
const editCategory = document.getElementById("editCategory");
const saveEditBtn = document.getElementById("saveEditBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");
let editIndex=null;

let ideas= JSON.parse(localStorage.getItem("ideas")) || [];
ideaForm.addEventListener("submit",function(e){
    e.preventDefault();
    const title = ideaTitle.value.trim();
    const problem = problemStatement.value.trim();
    const solution = proposedSolution.value.trim();
    const category = ideaCategory.value;
    console.log("All fields are valid!");

    const idea={title:title,problem:problem,solution:solution,category:category};
    const isduplicate=ideas.some(function(e){
        return e.title.toLowerCase()===title.toLowerCase();
    })
    if (isduplicate){
        alert("Idea title already exits");
    }
    else{
        ideas.push(idea);
        localStorage.setItem("ideas",JSON.stringify(ideas));
        displayIdeas();
        ideaForm.reset();
    }
    console.log(ideas);
});
function displayIdeas() {
    ideasContainer.innerHTML = "";
    ideas.forEach((e, index) => {
        const card = `
            <div class="idea-card">
                <h3>${e.title}</h3>
                <p><strong>Problem:</strong> ${e.problem}</p>
                <p><strong>Solution:</strong> ${e.solution}</p>
                <p><strong>Category:</strong> ${e.category}</p>
                <button onclick="editIdea(${index})">Edit</button>
                <button onclick="deleteIdea(${index})">Delete</button></div> `;
        ideasContainer.innerHTML += card;
    });
}
function deleteIdea(index){
    const answer=confirm("Do you want to delete this item?");
    if(answer){
        ideas.splice(index,1);
        localStorage.setItem("ideas",JSON.stringify(ideas));
        displayIdeas();
    }
}
function editIdea(index) {
    editIndex = index;
    editTitle.value = ideas[index].title;
    editProblem.value = ideas[index].problem;
    editSolution.value = ideas[index].solution;
    editCategory.value = ideas[index].category;
    editDialog.showModal();
}
cancelEditBtn.addEventListener("click", function() {
    editDialog.close();
    editIndex = null;
});
saveEditBtn.addEventListener("click", function() {
    const title = editTitle.value.trim();
    const problem = editProblem.value.trim();
    const solution = editSolution.value.trim();
    const category = editCategory.value;
    if (!title || !problem || !solution || !category) {
        alert("Please fill in all fields.");
        return;
    }
    const isDuplicate = ideas.some(function(existingIdea, index) {
        return index !== editIndex && existingIdea.title.toLowerCase() === title.toLowerCase();
    });
    if (isDuplicate) {
        alert("Another idea already uses this title!");
        return;
    }
    ideas[editIndex] = {
        title: title,
        problem: problem,
        solution: solution,
        category: category
    };
    localStorage.setItem("ideas", JSON.stringify(ideas));
    displayIdeas();
    editDialog.close();
    editIndex = null;

});
displayIdeas();