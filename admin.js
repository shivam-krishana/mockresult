// Admin dashboard logic
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is admin
    if (!Auth.isLoggedIn() || !Auth.isAdmin()) {
        window.location.href = 'index.html';
        return;
    }
    
    const examForm = document.getElementById('examForm');
    const examsList = document.getElementById('examsList');
    
    // Load and display all exams
    loadExams();
    
    // Handle exam creation
    examForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const examData = {
            name: document.getElementById('examName').value.trim(),
            prelims: {
                score: parseFloat(document.getElementById('prelimsScore').value),
                cutoff: parseFloat(document.getElementById('prelimsCutoff').value)
            },
            mains: {
                score: parseFloat(document.getElementById('mainsScore').value),
                cutoff: parseFloat(document.getElementById('mainsCutoff').value),
                optional: 'Philosophy'
            },
            interview: {
                score: parseFloat(document.getElementById('interviewScore').value),
                cutoff: parseFloat(document.getElementById('interviewCutoff').value)
            }
        };
        
        // Save exam
        Storage.addExam(examData);
        
        // Reset form
        examForm.reset();
        
        // Reload exams list
        loadExams();
        
        // Show success message
        alert('Mock exam created successfully!');
    });
    
    function loadExams() {
        const exams = Storage.getAllExams();
        
        if (exams.length === 0) {
            examsList.innerHTML = '<div class="no-results"><p>No mock exams created yet.</p></div>';
            return;
        }
        
        // Sort exams by creation date (newest first)
        exams.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        examsList.innerHTML = exams.map(exam => createExamCard(exam)).join('');
        
        // Add event listeners for action buttons
        document.querySelectorAll('.btn-publish, .btn-unpublish').forEach(btn => {
            btn.addEventListener('click', function() {
                const examId = this.dataset.examId;
                Storage.togglePublish(examId);
                loadExams();
            });
        });
        
        document.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', function() {
                const examId = this.dataset.examId;
                if (confirm('Are you sure you want to delete this exam?')) {
                    Storage.deleteExam(examId);
                    loadExams();
                }
            });
        });
    }
    
    function createExamCard(exam) {
        const prelimsStatus = ResultCalculator.getPrelimsStatus(exam.prelims.score, exam.prelims.cutoff);
        const mainsStatus = ResultCalculator.getMainsStatus(exam.mains.score, exam.mains.cutoff);
        const finalResult = ResultCalculator.getFinalResult(exam);
        
        return `
            <div class="exam-card">
                <div class="exam-card-header">
                    <h3>${exam.name}</h3>
                    <span class="exam-status ${exam.published ? 'published' : 'unpublished'}">
                        ${exam.published ? 'Published' : 'Unpublished'}
                    </span>
                </div>
                
                <div class="exam-details">
                    <div class="detail-item">
                        <h4>Prelims</h4>
                        <p>Score: ${exam.prelims.score} / ${exam.prelims.cutoff}</p>
                        <p><strong>${prelimsStatus}</strong></p>
                    </div>
                    <div class="detail-item">
                        <h4>Mains (Philosophy)</h4>
                        <p>Score: ${exam.mains.score} / ${exam.mains.cutoff}</p>
                        <p><strong>${mainsStatus}</strong></p>
                    </div>
                    <div class="detail-item">
                        <h4>Interview</h4>
                        <p>Score: ${exam.interview.score} / ${exam.interview.cutoff}</p>
                        <p><strong>${finalResult.passed ? 'Passed' : 'Not Passed'}</strong></p>
                    </div>
                </div>
                
                <div class="exam-actions">
                    ${exam.published 
                        ? `<button class="btn-small btn-unpublish" data-exam-id="${exam.id}">Unpublish</button>`
                        : `<button class="btn-small btn-publish" data-exam-id="${exam.id}">Publish</button>`
                    }
                    <button class="btn-small btn-delete" data-exam-id="${exam.id}">Delete</button>
                </div>
            </div>
        `;
    }
});
