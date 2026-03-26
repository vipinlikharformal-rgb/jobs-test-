/* 
  CareerPulse Application Logic v2.0
  Feature: LocalStorage Persistence & Interactive UI
*/

document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation Active State
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // 2. Job Search Logic
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('job-search');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            const query = searchInput.value.toLowerCase();
            const cards = document.querySelectorAll('.job-card');
            
            cards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const company = card.querySelector('p').textContent.toLowerCase();
                
                if (title.includes(query) || company.includes(query)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // 3. DSA Tracker Persistence
    const dsaCheckboxes = document.querySelectorAll('.dsa-checkbox');
    const updateProgressSummary = () => {
        const total = dsaCheckboxes.length;
        if (total === 0) return;
        const solved = document.querySelectorAll('.dsa-checkbox:checked').length;
        const summary = document.getElementById('progress-summary');
        if (summary) {
            summary.textContent = `Progress: ${solved} / ${total} Solved (${Math.round((solved/total)*100)}%)`;
        }
    };

    if (dsaCheckboxes.length > 0) {
        // Load initial state
        const savedProgress = JSON.parse(localStorage.getItem('cp_dsa_progress') || '{}');
        dsaCheckboxes.forEach(cb => {
            const pid = cb.dataset.pid;
            if (savedProgress[pid]) {
                cb.checked = true;
                cb.closest('tr').classList.add('solved');
            }
            
            // Set up change handler
            cb.addEventListener('change', () => {
                const currentProgress = JSON.parse(localStorage.getItem('cp_dsa_progress') || '{}');
                currentProgress[pid] = cb.checked;
                localStorage.setItem('cp_dsa_progress', JSON.stringify(currentProgress));
                cb.closest('tr').classList.toggle('solved', cb.checked);
                updateProgressSummary();
            });
        });
        updateProgressSummary();
    }
});
