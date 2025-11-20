// DOM Elements
const voteForm = document.getElementById('voteForm');
const voteCards = document.querySelectorAll('.vote-card');
const voteChoiceInput = document.getElementById('voteChoice');
const submitBtn = document.getElementById('submitBtn');
const votingSection = document.getElementById('votingSection');
const resultsSection = document.getElementById('resultsSection');

// Vote selection
voteCards.forEach(card => {
    card.addEventListener('click', () => {
        // Remove selected class from all cards
        voteCards.forEach(c => c.classList.remove('selected'));

        // Add selected class to clicked card
        card.classList.add('selected');

        // Set the hidden input value
        const vote = card.getAttribute('data-vote');
        voteChoiceInput.value = vote;
    });
});

// Form submission
voteForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate vote selection
    if (!voteChoiceInput.value) {
        alert('Please select Boy or Girl! 💙💗');
        return;
    }

    // Get form data
    const guestName = document.getElementById('guestName').value.trim();
    const vote = voteChoiceInput.value;
    const nameSuggestionsText = document.getElementById('nameSuggestions').value.trim();

    // Parse name suggestions (split by newline or comma)
    const nameSuggestions = nameSuggestionsText
        .split(/[\n,]+/)
        .map(name => name.trim())
        .filter(name => name.length > 0);

    // Prepare data
    const voteData = {
        guestName,
        vote,
        nameSuggestions
    };

    // Disable submit button
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Submitting...</span><span class="btn-icon">⏳</span>';

    try {
        // Submit vote
        const response = await fetch('/api/vote', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(voteData)
        });

        if (!response.ok) {
            throw new Error('Failed to submit vote');
        }

        const result = await response.json();

        // Show success message
        submitBtn.innerHTML = '<span>Vote Submitted!</span><span class="btn-icon">✅</span>';

        // Wait a moment, then show results
        setTimeout(() => {
            loadStats();
            votingSection.style.display = 'none';
            resultsSection.style.display = 'block';

            // Scroll to results
            resultsSection.scrollIntoView({ behavior: 'smooth' });
        }, 1000);

    } catch (error) {
        console.error('Error submitting vote:', error);
        alert('Oops! Something went wrong. Please try again. 😢');
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>Submit Your Vote</span><span class="btn-icon">🎉</span>';
    }
});

// Load and display stats
async function loadStats() {
    try {
        const response = await fetch('/api/stats');
        if (!response.ok) {
            throw new Error('Failed to load stats');
        }

        const stats = await response.json();

        // Update counts
        document.getElementById('boyCount').textContent = stats.boyVotes;
        document.getElementById('girlCount').textContent = stats.girlVotes;

        // Calculate percentages
        const total = stats.total || 1; // Avoid division by zero
        const boyPercent = Math.round((stats.boyVotes / total) * 100);
        const girlPercent = Math.round((stats.girlVotes / total) * 100);

        // Update progress bar
        document.getElementById('boyProgress').style.width = boyPercent + '%';
        document.getElementById('girlProgress').style.width = girlPercent + '%';

        // Update percentage labels
        document.getElementById('boyPercent').textContent = boyPercent + '%';
        document.getElementById('girlPercent').textContent = girlPercent + '%';

    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

// Load stats on page load (if user wants to see results without voting)
window.addEventListener('load', () => {
    loadStats();
});

// Modal functionality
const modal = document.getElementById('namesModal');
const viewNamesBtn = document.getElementById('viewNamesBtn');
const closeModalBtn = document.getElementById('closeModal');
const namesContainer = document.getElementById('namesContainer');

// Open modal and load names
viewNamesBtn.addEventListener('click', async () => {
    modal.classList.add('show');
    await loadNames();
});

// Close modal
closeModalBtn.addEventListener('click', () => {
    modal.classList.remove('show');
});

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('show');
    }
});

// Load and display all suggested names
async function loadNames() {
    namesContainer.innerHTML = '<p class="loading">Loading names...</p>';
    
    try {
        const response = await fetch('/api/stats');
        if (!response.ok) {
            throw new Error('Failed to load names');
        }

        const stats = await response.json();
        const names = stats.allSuggestions || [];

        if (names.length === 0) {
            namesContainer.innerHTML = '<p class="no-names">No names have been suggested yet! 💭</p>';
        } else {
            // Remove duplicates and create name tags
            const uniqueNames = [...new Set(names)];
            const namesHTML = uniqueNames.map(name => 
                `<div class="name-tag">${name}</div>`
            ).join('');
            
            namesContainer.innerHTML = `<div class="names-list">${namesHTML}</div>`;
        }
    } catch (error) {
        console.error('Error loading names:', error);
        namesContainer.innerHTML = '<p class="no-names">Failed to load names. Please try again. 😢</p>';
    }
}

