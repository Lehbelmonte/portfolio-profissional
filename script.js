lucide.createIcons();

document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.content-section');

    function showSection(id) {
        sections.forEach(sec => sec.classList.remove('active'));
        document.getElementById(id).classList.add('active');
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));

            link.classList.add('active');

            const page = link.getAttribute('data-page');
            showSection(page);
        });
    });
});
