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
        exam.published = {
            prelims: false,
            mains: false,
            final: false
        };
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
    
    // Get exams with specific published stage
    getPublishedExams(stage) {
        const exams = this.getAllExams();
        if (!stage) return exams;
        return exams.filter(exam => exam.published && exam.published[stage]);
    },
    
    // Toggle publish status for a stage
    togglePublish(id, stage) {
        const exams = this.getAllExams();
        const exam = exams.find(e => e.id === id);
        if (exam) {
            if (!exam.published) {
                exam.published = { prelims: false, mains: false, final: false };
            }
            exam.published[stage] = !exam.published[stage];
            this.saveExams(exams);
            return exam;
        }
        return null;
    },
    
    // Clear all data
    clearAll() {
        localStorage.removeItem('upsc_exams');
        localStorage.removeItem('upsc_user');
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
    // Check if passed prelims (both papers must be qualifying)
    isPrelimsPassed(prelims) {
        return prelims.paper1.score >= prelims.paper1.qualifying && 
               prelims.paper2.score >= prelims.paper2.qualifying;
    },
    
    // Calculate prelims total
    getPrelimsTotal(prelims) {
        return prelims.paper1.score + prelims.paper2.score;
    },
    
    // Get prelims status
    getPrelimsStatus(prelims) {
        return this.isPrelimsPassed(prelims) ? 'Qualified for Mains' : 'Not Qualified';
    },
    
    // Calculate mains total (excluding qualifying papers)
    getMainsTotal(mains) {
        let total = 0;
        mains.papers.forEach(paper => {
            if (!paper.isQualifying) {
                total += paper.score;
            }
        });
        return total;
    },
    
    // Check if passed mains (all qualifying papers must pass)
    isMainsPassed(mains) {
        // Check qualifying papers
        for (let paper of mains.papers) {
            if (paper.isQualifying && paper.score < paper.qualifying) {
                return false;
            }
        }
        return true;
    },
    
    // Get mains status
    getMainsStatus(mains) {
        return this.isMainsPassed(mains) ? 'Qualified for Interview' : 'Not Qualified';
    },
    
    // Calculate final total (Mains + Interview) - no minimum required, just for ranking
    getFinalTotal(mains, interview) {
        return this.getMainsTotal(mains) + interview.score;
    },
    
    // Check if passed final (must pass Prelims and Mains qualifying papers)
    // No minimum total score required - just for merit ranking
    isFinalPassed(mains, interview) {
        return this.isPrelimsPassed(mains.prelims) && 
               this.isMainsPassed(mains);
    },
    
    // Get final result with rank calculation
    getFinalResult(exam) {
        const prelimsPassed = this.isPrelimsPassed(exam.prelims);
        const mainsPassed = this.isMainsPassed(exam.mains);
        const finalTotal = this.getFinalTotal(exam.mains, exam.interview);
        const finalPassed = prelimsPassed && mainsPassed && finalTotal >= 1000;
        
        // Calculate rank based on total score
        // Score range: 1000-1080 for top 100 ranks
        // Formula: Rank = 101 - ((score - 1000) / 80 * 100)
        let rank = null;
        if (finalPassed && finalTotal >= 1000) {
            if (finalTotal >= 1080) {
                rank = 1; // Top rank
            } else {
                // Linear distribution: 1000 points = rank 100, 1080 points = rank 1
                rank = Math.round(101 - ((finalTotal - 1000) / 80 * 100));
                rank = Math.max(1, Math.min(100, rank)); // Ensure rank is between 1-100
            }
        }
        
        return {
            passed: finalPassed,
            total: finalTotal,
            prelimsPassed,
            mainsPassed,
            rank: rank,
            message: finalPassed ? 'Congratulations! You have qualified.' : 'Better luck next time'
        };
    }
};
