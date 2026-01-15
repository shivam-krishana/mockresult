// Candidate dashboard logic
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is candidate
    if (!Auth.isLoggedIn() || !Auth.isCandidate()) {
        window.location.href = 'index.html';
        return;
    }
    
    const user = Auth.getUser();
    const resultsContainer = document.getElementById('resultsContainer');
    
    // Update candidate name display
    if (document.getElementById('candidateName')) {
        document.getElementById('candidateName').textContent = `Roll: ${user.rollNumber}`;
    }
    
    // Load published exams
    loadResults();
    
    function loadResults() {
        const allExams = Storage.getAllExams();
        
        if (allExams.length === 0) {
            resultsContainer.innerHTML = '<div class="no-results"><p>No results available yet.</p></div>';
            return;
        }
        
        // Group exams by exam name and show available results
        const examGroups = {};
        
        allExams.forEach(exam => {
            if (!examGroups[exam.id]) {
                examGroups[exam.id] = exam;
            }
        });
        
        const examsArray = Object.values(examGroups);
        examsArray.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        resultsContainer.innerHTML = examsArray.map(exam => createExamResultCard(exam)).join('');
    }
    
    function createExamResultCard(exam) {
        const published = exam.published || { prelims: false, mains: false, final: false };
        const prelimsStatus = ResultCalculator.getPrelimsStatus(exam.prelims);
        const mainsStatus = ResultCalculator.getMainsStatus(exam.mains);
        const finalResult = ResultCalculator.getFinalResult(exam);
        
        let resultLinks = '';
        
        if (published.prelims) {
            resultLinks += `
                <div class="result-link-item">
                    <div class="result-info">
                        <h4>📄 Prelims Result</h4>
                        <p class="status ${prelimsStatus === 'Qualified for Mains' ? 'qualified' : 'not-qualified'}">
                            ${prelimsStatus}
                        </p>
                        <p class="marks">Total: ${ResultCalculator.getPrelimsTotal(exam.prelims)} / 
                           ${exam.prelims.paper1.total + exam.prelims.paper2.total}</p>
                    </div>
                    <a href="prelims_result.html?exam=${exam.id}" class="btn-view" target="_blank">
                        View Prelims Result
                    </a>
                </div>
            `;
        }
        
        if (published.mains) {
            resultLinks += `
                <div class="result-link-item">
                    <div class="result-info">
                        <h4>📄 Mains Result</h4>
                        <p class="status ${mainsStatus === 'Qualified for Interview' ? 'qualified' : 'not-qualified'}">
                            ${mainsStatus}
                        </p>
                        <p class="marks">Total: ${ResultCalculator.getMainsTotal(exam.mains)} / 
                           ${exam.mains.papers.filter(p => !p.isQualifying).reduce((sum, p) => sum + p.total, 0)}</p>
                    </div>
                    <a href="mains_result.html?exam=${exam.id}" class="btn-view" target="_blank">
                        View Mains Result
                    </a>
                </div>
            `;
        }
        
        if (published.final) {
            resultLinks += `
                <div class="result-link-item">
                    <div class="result-info">
                        <h4>📄 Final Result (Mains + Interview)</h4>
                        <p class="status ${finalResult.passed ? 'qualified' : 'not-qualified'}">
                            ${finalResult.passed ? 'SELECTED' : 'NOT SELECTED'}
                        </p>
                        <p class="marks">Total: ${finalResult.total} / 1750 
                           ${finalResult.passed ? '(Qualified - Total ≥ 1000)' : '(Required ≥ 1000)'}</p>
                    </div>
                    <a href="final_result.html?exam=${exam.id}" class="btn-view" target="_blank">
                        View Final Result
                    </a>
                </div>
            `;
        }
        
        if (!resultLinks) {
            resultLinks = '<p class="no-results-text">No results published yet for this exam.</p>';
        }
        
        return `
            <div class="exam-result-group">
                <div class="exam-result-header">
                    <h3>${exam.name}</h3>
                    <p class="exam-date">Created: ${new Date(exam.createdAt).toLocaleDateString('en-IN')}</p>
                </div>
                <div class="result-links">
                    ${resultLinks}
                </div>
            </div>
        `;
    }
});
