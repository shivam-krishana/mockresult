// Authentication logic
const Auth = {
    setUser(user) {
        localStorage.setItem('upscUser', JSON.stringify(user));
    },
    
    getUser() {
        const userStr = localStorage.getItem('upscUser');
        return userStr ? JSON.parse(userStr) : null;
    },
    
    isLoggedIn() {
        return this.getUser() !== null;
    },
    
    isAdmin() {
        const user = this.getUser();
        return user && user.role === 'admin';
    },
    
    isCandidate() {
        const user = this.getUser();
        return user && user.role === 'candidate';
    },
    
    logout() {
        localStorage.removeItem('upscUser');
    }
};

document.addEventListener('DOMContentLoaded', function() {
    // Check if already logged in
    if (Auth.isLoggedIn()) {
        const user = Auth.getUser();
        if (user.role === 'admin') {
            window.location.href = 'admin.html';
        } else if (user.role === 'candidate') {
            window.location.href = 'candidate.html';
        }
        return;
    }
    
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;
        const role = document.getElementById('role').value;
        
        // Validate credentials (client-side validation as per requirements)
        let isValid = false;
        let user = null;
        
        if (role === 'candidate') {
            // Candidate login: 2026UPSC011 / 9469151600
            if (username === '2026UPSC011' && password === '9469151600') {
                isValid = true;
                user = {
                    username: '2026UPSC011',
                    rollNumber: '2026UPSC011',
                    name: 'SHIVAM KRISHANA',
                    role: 'candidate',
                    loginTime: new Date().toISOString()
                };
            }
        } else if (role === 'admin') {
            // Admin login: admin / 9469151600
            if (username === 'admin' && password === '9469151600') {
                isValid = true;
                user = {
                    username: 'admin',
                    role: 'admin',
                    loginTime: new Date().toISOString()
                };
            }
        }
        
        if (isValid && user) {
            // Store user in localStorage
            Auth.setUser(user);
            
            // Redirect based on role
            if (role === 'admin') {
                window.location.href = 'admin.html';
            } else {
                window.location.href = 'candidate.html';
            }
        } else {
            errorMessage.textContent = 'Invalid username, password, or role combination. Please try again.';
        }
    });
});

// Logout function (used in other pages)
function logout() {
    Auth.logout();
    window.location.href = 'index.html';
}
