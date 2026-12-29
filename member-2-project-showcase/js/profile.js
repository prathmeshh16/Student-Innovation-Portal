
// Get Edit Button
const editBtn = document.getElementById("editBtn");

// Profile fields
const fields = [
    "name",
    "email",
    "college",
    "department",
    "year",
    "location"
];

// Load saved profile information
function loadProfile() {
    fields.forEach(function(id) {
        const savedValue = localStorage.getItem(id);

        if (savedValue !== null) {
            document.getElementById(id).textContent = savedValue;
        }
    });

    updateProfileDisplay();
}

// Update name and initials
function updateProfileDisplay() {
    const name = document.getElementById("name").textContent.trim();

    document.getElementById("profileHeading").textContent = name;

    const initials = name
        .split(" ")
        .filter(word => word.length > 0)
        .map(word => word[0].toUpperCase())
        .slice(0, 2)
        .join("");

    document.getElementById("profileInitials").textContent = initials;
}

// Edit and Save Profile
editBtn.addEventListener("click", function() {

    if (editBtn.textContent.trim() === "Edit Profile") {

        fields.forEach(function(id) {
            const element = document.getElementById(id);

            const input = document.createElement("input");
            input.type = "text";
            input.value = element.textContent;
            input.id = id + "-input";

            element.replaceWith(input);
        });

        editBtn.textContent = "Save Changes";

    } else {

        fields.forEach(function(id) {
            const input = document.getElementById(id + "-input");
            const paragraph = document.createElement("p");

            paragraph.id = id;
            paragraph.textContent = input.value;

            // Save information permanently in browser storage
            localStorage.setItem(id, input.value);

            input.replaceWith(paragraph);
        });

        // Update heading with the new name
        updateProfileDisplay();

        editBtn.textContent = "Edit Profile";

        alert("Profile updated successfully!");
    }
});

// Load profile when page opens
loadProfile();
