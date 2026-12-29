
document.addEventListener("DOMContentLoaded", function () {
    const navbar = document.getElementById("navbar");

    if (!navbar) return;

    navbar.innerHTML = `
        <nav class="navbar">
            <div class="nav-container">

                <a href="index.html" class="logo">
                    Student<span>Innovation</span>
                </a>

                <button class="menu-toggle" id="menuToggle"
                    aria-label="Toggle navigation"
                    aria-expanded="false">
                    ☰
                </button>

                <ul class="nav-links" id="navLinks">
                    <li><a href="index.html" class="active">Home</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#features">Modules</a></li>
                    <li><a href="#footer">Contact</a></li>
                    <li><a href="#" class="login-btn">Login</a></li>
                </ul>

            </div>
        </nav>
    `;

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("show");

        const isOpen = navLinks.classList.contains("show");
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });
});
