
document.addEventListener("DOMContentLoaded", function () {
    const footer = document.getElementById("footer");

    if (!footer) return;

    footer.innerHTML = `
        <footer class="site-footer">
            <div class="footer-container">

                <div class="footer-about">
                    <h3>Student Innovation Portal</h3>
                    <p>
                        Empowering students to explore ideas,
                        showcase projects and build innovative solutions.
                    </p>
                </div>

                <div class="footer-links">
                    <h4>Quick Links</h4>
                    <a href="index.html">Home</a>
                    <a href="#about">About</a>
                    <a href="#features">Modules</a>
                </div>

                <div class="footer-contact">
                    <h4>Contact</h4>
                    <p>Student Innovation Portal</p>
                    <p>Empowering Future Innovators</p>
                </div>

            </div>

            <div class="footer-bottom">
                <p>
                    &copy; ${new Date().getFullYear()}
                    Student Innovation Portal. All Rights Reserved.
                </p>
            </div>
        </footer>
    `;
});
