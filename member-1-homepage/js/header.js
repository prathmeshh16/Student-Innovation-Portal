
document.addEventListener("DOMContentLoaded", function () {
    const header = document.getElementById("header");

    if (!header) return;

    header.innerHTML = `
        <header class="site-header">
            <div class="header-content">
                <h2>Student Innovation Portal</h2>
                <p>Connecting Ideas, Creativity and Innovation</p>
            </div>
        </header>
    `;
});
