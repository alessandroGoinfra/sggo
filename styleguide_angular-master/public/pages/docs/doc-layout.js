/* Document JS - Modular Styleguide */
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Initialize Copy Buttons
    const copyButtons = document.querySelectorAll('.doc-copy-btn');
    copyButtons.forEach(btn => {
        btn.addEventListener('click', async () => {
            const container = btn.closest('.doc-code-container');
            const code = container.querySelector('code').innerText;

            try {
                await navigator.clipboard.writeText(code);
                const originalText = btn.innerText;
                btn.innerText = 'Copied!';
                btn.classList.add('doc-copy-btn--success');

                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.classList.remove('doc-copy-btn--success');
                }, 2000);
            } catch (err) {
                console.error('Failed to copy!', err);
            }
        });
    });

    // Handle Active Link in Sidebar
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.doc-sidebar__link');
    navLinks.forEach(link => {
        if (link.getAttribute('href') && currentPath.includes(link.getAttribute('href'))) {
            link.classList.add('doc-sidebar__link--active');
        }
    });
});
