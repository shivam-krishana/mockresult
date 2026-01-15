// Storage utility functions
const Storage = {
    // Get all exams
    getAllExams() {
        const exams = localStorage.getItem('upsc_exams');
        return exams ? JSON.parse(exams) : [];
    },
    
    // Save exams
    saveExams(exams) {
        localStorage.setItem('upsc_exams', JSON.stringify(exams));
    },
    
    // Add a new exam
    addExam(exam) {
        const exams = this.getAllExams();
        exam.id = Date.now().toString();
        exam.createdAt = new Date().toISOString();
        exam.published = false;
        exams.push(exam);
        this.saveExams(exams);
        return exam;
    },
    
    // Update an exam
    updateExam(id, updates) {
        const exams = this.getAllExams();
        const index = exams.findIndex(e => e.id === id);
        if (index !== -1) {
            exams[index] = { ...exams[index], ...updates };
            this.saveExams(exams);
            return exams[index];
        }
        return null;
    },
    
    // Delete an exam
    deleteExam(id) {
        const exams = this.getAllExams();
        const filtered = exams.filter(e => e.id !== id);
        this.saveExams(filtered);
        return filtered;
    },
    
    // Get published exams only
    getPublishedExams() {
        return this.getAllExams().filter(exam => exam.published);
    },
    
    // Toggle publish status
    togglePublish(id) {
        const exams = this.getAllExams();
        const exam = exams.find(e => e.id === id);
        if (exam) {
            exam.published = !exam.published;
            this.saveExams(exams);
            return exam;
        }
        return null;
    }
};

// Auth utility functions
const Auth = {
    // Set current user
    setUser(user) {
        localStorage.setItem('upsc_user', JSON.stringify(user));
    },
    
    // Get current user
    getUser() {
        const user = localStorage.getItem('upsc_user');
        return user ? JSON.parse(user) : null;
    },
    
    // Check if user is logged in
    isLoggedIn() {
        return this.getUser() !== null;
    },
    
    // Logout
    logout() {
        localStorage.removeItem('upsc_user');
    },
    
    // Check if user is admin
    isAdmin() {
        const user = this.getUser();
        return user && user.role === 'admin';
    },
    
    // Check if user is candidate
    isCandidate() {
        const user = this.getUser();
        return user && user.role === 'candidate';
    }
};

// Result calculation utility
const ResultCalculator = {
    // Check if passed prelims
    isPrelimsPassed(score, cutoff) {
        return parseFloat(score) >= parseFloat(cutoff);
    },
    
    // Check if passed mains
    isMainsPassed(score, cutoff) {
        return parseFloat(score) >= parseFloat(cutoff);
    },
    
    // Check if passed interview
    isInterviewPassed(score, cutoff) {
        return parseFloat(score) >= parseFloat(cutoff);
    },
    
    // Get prelims status
    getPrelimsStatus(score, cutoff) {
        return this.isPrelimsPassed(score, cutoff) ? 'Qualified for Mains' : 'Not Qualified';
    },
    
    // Get mains status
    getMainsStatus(score, cutoff) {
        return this.isMainsPassed(score, cutoff) ? 'Qualified for Interview' : 'Not Qualified';
    },
    
    // Get final result
    getFinalResult(exam) {
        const prelimsPassed = this.isPrelimsPassed(exam.prelims.score, exam.prelims.cutoff);
        const mainsPassed = this.isMainsPassed(exam.mains.score, exam.mains.cutoff);
        const interviewPassed = this.isInterviewPassed(exam.interview.score, exam.interview.cutoff);
        
        if (prelimsPassed && mainsPassed && interviewPassed) {
            return {
                passed: true,
                message: 'Congratulations! You have qualified.',
                candidateName: 'SHIVAM KRISHANA'
            };
        } else {
            return {
                passed: false,
                message: 'Better luck next time',
                candidateName: 'SHIVAM KRISHANA'
            };
        }
    }
};
