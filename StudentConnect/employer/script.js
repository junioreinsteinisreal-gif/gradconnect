// Employer Portal Scripts

// Candidate card styles
const candidateStyles = `
<style>
.candidate-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.5rem;
    margin-top: 1rem;
}

.candidate-card {
    background: #f9fafb;
    padding: 1.5rem;
    border-radius: 12px;
    text-align: center;
    border: 1px solid #e5e7eb;
    transition: all 0.3s;
}

.candidate-card:hover {
    border-color: #10b981;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.candidate-card img {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    margin-bottom: 1rem;
}

.candidate-card h4 {
    color: #1e3a8a;
    margin-bottom: 0.5rem;
}

.candidate-card p {
    color: #6b7280;
    font-size: 0.9rem;
    margin-bottom: 1rem;
}

.candidate-skills {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    justify-content: center;
    margin-bottom: 1rem;
}

.skill-tag {
    background: #dbeafe;
    color: #1e40af;
    padding: 0.25rem 0.75rem;
    border-radius: 50px;
    font-size: 0.85rem;
}
</style>
`;

// Inject styles
document.head.insertAdjacentHTML('beforeend', candidateStyles);

// Load dashboard data
async function loadDashboardData() {
    try {
        const response = await fetch('../database/data.json');
        const data = await response.json();
        // Process and display data
    } catch (error) {
        console.error('Error loading dashboard data:', error);
    }
}

document.addEventListener('DOMContentLoaded', loadDashboardData);
