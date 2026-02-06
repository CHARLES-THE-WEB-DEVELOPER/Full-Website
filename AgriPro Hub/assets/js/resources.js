/* ==================== RESOURCES PAGE FUNCTIONALITY ==================== */

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const articleCards = document.querySelectorAll('.article-card');
    let currentFilter = 'all';

    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            filterArticles(currentFilter, this.value.toLowerCase());
        });
    }

    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Update current filter
            currentFilter = this.dataset.filter;
            
            // Filter articles
            filterArticles(currentFilter, searchInput?.value.toLowerCase() || '');
        });
    });

    function filterArticles(category, searchTerm) {
        let visibleCount = 0;

        articleCards.forEach(card => {
            const cardCategory = card.dataset.category;
            const cardText = card.textContent.toLowerCase();
            
            // Check if card matches category filter
            const categoryMatch = (category === 'all') || (cardCategory === category);
            
            // Check if card matches search term
            const searchMatch = !searchTerm || cardText.includes(searchTerm);
            
            // Show/hide card based on filters
            if (categoryMatch && searchMatch) {
                card.classList.remove('hidden');
                card.style.animation = 'none';
                setTimeout(() => {
                    card.style.animation = '';
                }, 10);
                visibleCount++;
            } else {
                card.classList.add('hidden');
            }
        });

        // Show message if no results
        showNoResultsMessage(visibleCount === 0);
    }

    function showNoResultsMessage(show) {
        let noResultsMsg = document.querySelector('.no-results-message');
        
        if (show) {
            if (!noResultsMsg) {
                noResultsMsg = document.createElement('div');
                noResultsMsg.className = 'no-results-message';
                noResultsMsg.innerHTML = `
                    <i class="fas fa-search"></i>
                    <h3>No articles found</h3>
                    <p>Try adjusting your search or filter criteria</p>
                `;
                document.querySelector('.articles-grid').appendChild(noResultsMsg);
            }
        } else {
            if (noResultsMsg) {
                noResultsMsg.remove();
            }
        }
    }

    // Load animation delay
    articleCards.forEach((card, index) => {
        card.style.animationDelay = (index * 0.1) + 's';
    });
});

/* ==================== NO RESULTS STYLING ==================== */
const style = document.createElement('style');
style.textContent = `
    .no-results-message {
        grid-column: 1 / -1;
        text-align: center;
        padding: 3rem;
        color: var(--text-light);
    }

    .no-results-message i {
        font-size: 3rem;
        color: var(--secondary-green);
        opacity: 0.5;
        margin-bottom: 1rem;
        display: block;
    }

    .no-results-message h3 {
        color: var(--primary-green);
        margin-bottom: 0.5rem;
    }
`;
document.head.appendChild(style);
