// Admin Portal Scripts

// Activity list styles
const activityStyles = `
<style>
.activity-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-top: 1rem;
}

.activity-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
    background: #f9fafb;
    border-radius: 8px;
    border-left: 3px solid #e5e7eb;
}

.activity-icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    flex-shrink: 0;
}

.activity-icon.success {
    background: #10b981;
}

.activity-icon.primary {
    background: #3b82f6;
}

.activity-icon.warning {
    background: #f59e0b;
}

.activity-icon.danger {
    background: #ef4444;
}

.activity-content {
    flex: 1;
}

.activity-content p {
    margin: 0;
    color: #111827;
}

.activity-time {
    font-size: 0.85rem;
    color: #6b7280;
}
</style>
`;

// Inject styles
document.head.insertAdjacentHTML('beforeend', activityStyles);

// Load pending approvals
async function loadPendingApprovals() {
    try {
        const response = await fetch('../database/data.json');
        const data = await response.json();
        
        // Load pending students
        const pendingStudents = JSON.parse(localStorage.getItem('pendingStudents') || '[]');
        
        // Load pending employers
        const pendingEmployers = JSON.parse(localStorage.getItem('pendingEmployers') || '[]');
        
        console.log('Pending Students:', pendingStudents.length);
        console.log('Pending Employers:', pendingEmployers.length);
        
    } catch (error) {
        console.error('Error loading pending approvals:', error);
    }
}

// Approve student
function approveStudent(studentId) {
    if (confirm('Approve this student registration?')) {
        // In a real application, this would update the database
        alert('Student approved successfully!');
        location.reload();
    }
}

// Reject student
function rejectStudent(studentId) {
    if (confirm('Reject this student registration?')) {
        // In a real application, this would update the database
        alert('Student registration rejected.');
        location.reload();
    }
}

// Approve employer
function approveEmployer(employerId) {
    if (confirm('Approve this employer registration?')) {
        // In a real application, this would update the database
        alert('Employer approved successfully!');
        location.reload();
    }
}

// Reject employer
function rejectEmployer(employerId) {
    if (confirm('Reject this employer registration?')) {
        // In a real application, this would update the database
        alert('Employer registration rejected.');
        location.reload();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadPendingApprovals();
    
    // Add event listeners to approve/reject buttons
    document.querySelectorAll('.btn-success').forEach(btn => {
        btn.addEventListener('click', function() {
            const row = this.closest('tr');
            const name = row.querySelector('td').textContent;
            if (confirm(`Approve ${name}?`)) {
                alert('Approved successfully!');
            }
        });
    });
    
    document.querySelectorAll('.btn-danger').forEach(btn => {
        btn.addEventListener('click', function() {
            const row = this.closest('tr');
            const name = row.querySelector('td').textContent;
            if (confirm(`Reject ${name}?`)) {
                alert('Rejected successfully.');
            }
        });
    });
});
