// Authentication and Session Management

class AuthManager {
    constructor() {
        this.currentUser = this.getCurrentUser();
    }

    // Get current logged-in user
    getCurrentUser() {
        const userStr = localStorage.getItem('currentUser');
        return userStr ? JSON.parse(userStr) : null;
    }

    // Set current user
    setCurrentUser(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.currentUser = user;
    }

    // Check if user is logged in
    isLoggedIn() {
        return this.currentUser !== null;
    }

    // Get user role
    getUserRole() {
        return this.currentUser ? this.currentUser.role : null;
    }

    // Logout
    logout() {
        localStorage.removeItem('currentUser');
        this.currentUser = null;
        window.location.href = '../index.html';
    }

    // Login function
    async login(email, password, role) {
        try {
            // Load data from JSON file
            const response = await fetch('../database/data.json');
            const data = await response.json();

            let user = null;
            let userRole = '';

            // Check based on role
            if (role === 'student') {
                user = data.users.students.find(s => s.email === email && s.password === password);
                userRole = 'student';
            } else if (role === 'employer') {
                user = data.users.employers.find(e => e.email === email && e.password === password);
                userRole = 'employer';
            } else if (role === 'admin') {
                user = data.users.admins.find(a => a.email === email && a.password === password);
                userRole = 'admin';
            }

            if (user) {
                // Add role to user object
                user.role = userRole;
                this.setCurrentUser(user);
                return { success: true, user: user };
            } else {
                return { success: false, message: 'Invalid email or password' };
            }
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, message: 'An error occurred during login' };
        }
    }

    // Register student
    async registerStudent(studentData) {
        try {
            // In a real application, this would send data to a server
            // For now, we'll store it in localStorage
            const students = JSON.parse(localStorage.getItem('pendingStudents') || '[]');
            
            const newStudent = {
                ...studentData,
                id: 'STU-' + Date.now(),
                status: 'pending',
                submittedDate: new Date().toISOString().split('T')[0]
            };

            students.push(newStudent);
            localStorage.setItem('pendingStudents', JSON.stringify(students));

            return { success: true, message: 'Registration submitted for approval' };
        } catch (error) {
            console.error('Registration error:', error);
            return { success: false, message: 'An error occurred during registration' };
        }
    }

    // Register employer
    async registerEmployer(employerData) {
        try {
            const employers = JSON.parse(localStorage.getItem('pendingEmployers') || '[]');
            
            const newEmployer = {
                ...employerData,
                id: 'EMP-' + Date.now(),
                status: 'pending',
                submittedDate: new Date().toISOString().split('T')[0]
            };

            employers.push(newEmployer);
            localStorage.setItem('pendingEmployers', JSON.stringify(employers));

            return { success: true, message: 'Registration submitted for approval' };
        } catch (error) {
            console.error('Registration error:', error);
            return { success: false, message: 'An error occurred during registration' };
        }
    }

    // Require authentication
    requireAuth(allowedRole) {
        if (!this.isLoggedIn()) {
            window.location.href = 'index.html';
            return false;
        }

        if (allowedRole && this.getUserRole() !== allowedRole) {
            alert('Unauthorized access');
            this.logout();
            return false;
        }

        return true;
    }
}

// Create global auth instance
const auth = new AuthManager();

// Utility function to display user info in navbar
function displayUserInfo() {
    const userInfoElement = document.getElementById('user-info');
    if (userInfoElement && auth.isLoggedIn()) {
        const user = auth.currentUser;
        const displayName = user.name || user.companyName || 'User';
        userInfoElement.innerHTML = `
            <div class="user-dropdown">
                <button class="user-btn">
                    <img src="${user.profileImage || user.logo || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(displayName)}" alt="Profile">
                    <span>${displayName}</span>
                    <i class="fas fa-chevron-down"></i>
                </button>
                <div class="dropdown-menu">
                    <a href="dashboard.html"><i class="fas fa-tachometer-alt"></i> Dashboard</a>
                    <a href="#" onclick="auth.logout()"><i class="fas fa-sign-out-alt"></i> Logout</a>
                </div>
            </div>
        `;
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', displayUserInfo);
