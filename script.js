document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const sidebar = document.querySelector('.sidebar');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    const taskSearch = document.getElementById('task-search');
    const taskItems = document.querySelectorAll('.task-item');
    const projectModal = document.getElementById('project-modal');
    const newProjectBtn = document.querySelector('.primary-btn');
    const closeModalBtn = document.getElementById('close-modal');
    const projectForm = document.getElementById('project-form');
    const viewSections = document.querySelectorAll('.view-section');

    // 1. View Switching Logic
    function switchView(viewId) {
        // Hide all views
        viewSections.forEach(view => {
            view.style.display = 'none';
        });

        // Show target view
        const targetView = document.getElementById(`${viewId}-view`);
        if (targetView) {
            targetView.style.display = 'block';
        }

        // Update active nav link
        navLinks.forEach(link => {
            if (link.getAttribute('data-view') === viewId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Close sidebar on mobile
        if (window.innerWidth <= 768) {
            sidebar.classList.remove('open');
        }
    }

    // Attach click events to nav links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const viewId = link.getAttribute('data-view');
            if (viewId) switchView(viewId);
        });
    });

    // 2. Mobile Sidebar Toggle
    if (mobileToggle) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            sidebar.classList.toggle('open');
        });
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 && sidebar.classList.contains('open')) {
            if (!sidebar.contains(e.target) && e.target !== mobileToggle) {
                sidebar.classList.remove('open');
            }
        }
    });

    // 3. Task Search Filtering
    if (taskSearch) {
        taskSearch.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            
            taskItems.forEach(item => {
                const taskName = item.querySelector('h4').textContent.toLowerCase();
                const projectName = item.querySelector('p').textContent.toLowerCase();
                
                if (taskName.includes(searchTerm) || projectName.includes(searchTerm)) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }

    // 4. Project Modal Functionality
    const newProjectBtns = document.querySelectorAll('.primary-btn, .btn-new-project');
    
    if (newProjectBtns.length > 0 && projectModal) {
        newProjectBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Only trigger if it's the "New Project" button
                if (btn.textContent.includes('New Project')) {
                    projectModal.classList.add('open');
                }
            });
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            projectModal.classList.remove('open');
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            projectModal.classList.remove('open');
        }
    });

    // Handle form submission
    if (projectForm) {
        projectForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const projectName = projectForm.querySelector('input').value;
            alert(`Project "${projectName}" created successfully!`);
            projectModal.classList.remove('open');
            projectForm.reset();
        });
    }

    // 5. Dark Mode Toggle
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('change', () => {
            document.body.classList.toggle('dark-theme');
            if (document.body.classList.contains('dark-theme')) {
                // Apply dark theme variables
                document.documentElement.style.setProperty('--bg-color', '#0f172a');
                document.documentElement.style.setProperty('--sidebar-bg', '#1e293b');
                document.documentElement.style.setProperty('--white', '#1e293b');
                document.documentElement.style.setProperty('--text-main', '#f8fafc');
                document.documentElement.style.setProperty('--text-muted', '#94a3b8');
                document.documentElement.style.setProperty('--border-color', '#334155');
            } else {
                // Revert to light theme variables
                document.documentElement.style.setProperty('--bg-color', '#f8fafc');
                document.documentElement.style.setProperty('--sidebar-bg', '#ffffff');
                document.documentElement.style.setProperty('--white', '#ffffff');
                document.documentElement.style.setProperty('--text-main', '#1e293b');
                document.documentElement.style.setProperty('--text-muted', '#64748b');
                document.documentElement.style.setProperty('--border-color', '#e2e8f0');
            }
        });
    }
});
