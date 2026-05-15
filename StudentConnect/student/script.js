// Student Portal Scripts

// Job item styles for dashboard
const jobItemStyles = `
<style>
.job-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.job-item {
    padding: 1.25rem;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    transition: all 0.3s;
}

.job-item:hover {
    border-color: #3b82f6;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.job-header {
    display: flex;
    justify-content: space-between;
    align-items: start;
    margin-bottom: 0.75rem;
}

.job-header h4 {
    color: #1e3a8a;
    font-size: 1.1rem;
    margin: 0;
}

.job-company, .job-location {
    color: #6b7280;
    font-size: 0.9rem;
    margin: 0.25rem 0;
}

.job-company i, .job-location i {
    margin-right: 0.5rem;
    color: #9ca3af;
}

.job-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid #e5e7eb;
}

.job-type {
    background: #f3f4f6;
    padding: 0.25rem 0.75rem;
    border-radius: 50px;
    font-size: 0.85rem;
    color: #4b5563;
}

.welcome-section {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.verification-badge {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: #d1fae5;
    color: #065f46;
    padding: 0.5rem 1rem;
    border-radius: 50px;
    font-weight: 600;
}

.verification-badge i {
    font-size: 1.2rem;
}

.progress-section {
    padding: 1rem 0;
}

.progress-bar {
    width: 100%;
    height: 8px;
    background: #e5e7eb;
    border-radius: 50px;
    overflow: hidden;
    margin-bottom: 1.5rem;
}

.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #1e3a8a, #3b82f6);
    transition: width 0.3s;
}

.profile-tasks {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
}

.task-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    color: #6b7280;
}

.task-item.completed {
    color: #10b981;
}

.task-item i {
    font-size: 1.2rem;
}

@media (max-width: 768px) {
    .welcome-section {
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
    }

    .profile-tasks {
        grid-template-columns: 1fr;
    }
}
</style>
`;

// Inject styles
document.head.insertAdjacentHTML('beforeend', jobItemStyles);

// Load jobs from database
async function loadJobs() {
    try {
        const response = await fetch('../database/data.json');
        const data = await response.json();
        return data.jobs;
    } catch (error) {
        console.error('Error loading jobs:', error);
        return [];
    }
}

// Display jobs
async function displayJobs() {
    const jobs = await loadJobs();
    const jobsContainer = document.getElementById('recommendedJobs');
    
    if (jobsContainer && jobs.length > 0) {
        // Display first 2 jobs
        const displayJobs = jobs.slice(0, 2);
        // Jobs are already rendered in HTML, this is for dynamic loading
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    displayJobs();
});
