document.addEventListener('DOMContentLoaded', () => {
    // Sticky navbar subtle shadow
    const navbar = document.getElementById('navbar');
    if (navbar) {
        const updateScrollState = () => {
            if (window.scrollY > 8) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        };
        window.addEventListener('scroll', updateScrollState, { passive: true });
        updateScrollState();
    }

    // Mobile drawer menu
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    if (mobileToggle && navLinks) {
        const closeMenu = () => {
            mobileToggle.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
            navLinks.classList.remove('open');
            document.body.style.overflow = '';
        };

        mobileToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            mobileToggle.classList.toggle('active', isOpen);
            mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', closeMenu);
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 960 && navLinks.classList.contains('open')) {
                closeMenu();
            }
        });
    }

    // Active navbar item highlight fallback
    const currentFile = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.navbar-links a').forEach((link) => {
        const href = link.getAttribute('href');
        if (href === currentFile) {
            link.classList.add('active');
        }
    });

    // Sidebar scroll spy for About and Docs pages
    const sideLinks = document.querySelectorAll('.side-nav-links a[href^="#"]');
    if (sideLinks.length > 0) {
        const mappedSections = [];
        sideLinks.forEach((link) => {
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                mappedSections.push({ link, target });
            }
        });

        if (mappedSections.length > 0) {
            const updateActiveSideLink = () => {
                const offset = window.scrollY + 120;
                let activeIndex = 0;

                mappedSections.forEach((item, index) => {
                    if (offset >= item.target.offsetTop) {
                        activeIndex = index;
                    }
                });

                sideLinks.forEach((l) => l.classList.remove('active'));
                mappedSections[activeIndex].link.classList.add('active');
            };

            window.addEventListener('scroll', updateActiveSideLink, { passive: true });
            updateActiveSideLink();
        }
    }

    // Category filter pills (Distros and Announcements pages)
    const filterGroups = document.querySelectorAll('[data-filter-group]');
    filterGroups.forEach((group) => {
        const targetSelector = group.getAttribute('data-filter-group');
        const buttons = group.querySelectorAll('.filter-pill');
        const items = document.querySelectorAll(targetSelector);

        buttons.forEach((button) => {
            button.addEventListener('click', () => {
                const filterValue = button.getAttribute('data-filter');

                buttons.forEach((b) => b.classList.remove('active'));
                button.classList.add('active');

                items.forEach((item) => {
                    const categories = (item.getAttribute('data-category') || '').split(' ');
                    if (filterValue === 'all' || categories.includes(filterValue)) {
                        item.classList.remove('hidden-by-filter');
                    } else {
                        item.classList.add('hidden-by-filter');
                    }
                });
            });
        });
    });

    // Copy to clipboard buttons (Contact page)
    document.querySelectorAll('[data-copy]').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const textToCopy = btn.getAttribute('data-copy');
            if (!textToCopy) return;

            const originalText = btn.textContent;
            try {
                await navigator.clipboard.writeText(textToCopy);
                btn.textContent = 'Copied';
                setTimeout(() => {
                    btn.textContent = originalText;
                }, 1800);
            } catch {
                btn.textContent = textToCopy;
                setTimeout(() => {
                    btn.textContent = originalText;
                }, 2200);
            }
        });
    });

    // Screenshot Lightbox Modal
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const modalClose = document.getElementById('modalClose');

    if (modal && modalImg) {
        const openModal = (img) => {
            modalImg.src = img.src;
            modalImg.alt = img.alt || 'Desktop Screenshot';
            if (modalCaption) {
                modalCaption.textContent = img.alt || '';
            }
            modal.classList.add('open');
            document.body.style.overflow = 'hidden';
        };

        const closeModal = () => {
            modal.classList.remove('open');
            document.body.style.overflow = '';
        };

        document.querySelectorAll('.distro-screenshot img').forEach((img) => {
            img.addEventListener('click', () => openModal(img));
        });

        if (modalClose) {
            modalClose.addEventListener('click', closeModal);
        }

        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                closeModal();
            }
        });

        window.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && modal.classList.contains('open')) {
                closeModal();
            }
        });
    }
});
