// Admin dashboard logic
let mainsPaperCount = 0;
let currentExamForEdit = null;

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is admin
    if (!Auth.isLoggedIn() || !Auth.isAdmin()) {
        window.location.href = 'index.html';
        return;
    }
    
    const prelimsForm = document.getElementById('prelimsForm');
    const mainsForm = document.getElementById('mainsForm');
    const interviewForm = document.getElementById('interviewForm');
    const examsList = document.getElementById('examsList');
    
    // Load and display all exams
    loadExams();
    
    // Handle Prelims form submission (Create New Exam)
    prelimsForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const examData = {
            name: document.getElementById('examName').value.trim(),
            stage: 'prelims', // Current stage of data entry
            prelims: {
                paper1: {
                    name: 'General Studies (CSAT 1)',
                    score: parseFloat(document.getElementById('prelims_p1_score').value),
                    total: parseFloat(document.getElementById('prelims_p1_total').value),
                    qualifying: parseFloat(document.getElementById('prelims_p1_qual').value)
                },
                paper2: {
                    name: 'Aptitude (CSAT 2)',
                    score: parseFloat(document.getElementById('prelims_p2_score').value),
                    total: parseFloat(document.getElementById('prelims_p2_total').value),
                    qualifying: parseFloat(document.getElementById('prelims_p2_qual').value)
                }
            },
            mains: null,  // Will be added later
            interview: null  // Will be added later
        };
        
        // Save exam
        Storage.addExam(examData);
        
        // Reset form
        prelimsForm.reset();
        
        // Reload exams list
        loadExams();
        
        alert('Exam created with Prelims data! Publish Prelims result, then you can add Mains data.');
    });
    
    // Handle Mains form submission
    mainsForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const examId = document.getElementById('mainsExamId').value;
        
        // Collect mains data
        const mainsPapers = [];
        document.querySelectorAll('.mains-paper-item').forEach(paperDiv => {
            const paperId = paperDiv.dataset.paperId;
            const isQualCheckbox = document.getElementById(`mains_${paperId}_isqual`);
            const isQualifying = isQualCheckbox.type === 'checkbox' ? isQualCheckbox.checked : isQualCheckbox.value === 'true';
            
            mainsPapers.push({
                name: document.getElementById(`mains_${paperId}_name`).value,
                score: parseFloat(document.getElementById(`mains_${paperId}_score`).value),
                total: parseFloat(document.getElementById(`mains_${paperId}_total`).value),
                qualifying: document.getElementById(`mains_${paperId}_qual`) ? 
                           parseFloat(document.getElementById(`mains_${paperId}_qual`).value || 0) : 0,
                isQualifying: isQualifying
            });
        });
        
        // Get exam
        const exam = Storage.getAllExams().find(e => e.id === examId);
        
        // Update exam with mains data
        exam.mains = {
            papers: mainsPapers,
            prelims: exam.prelims
        };
        exam.stage = 'mains';
        
        Storage.updateExam(examId, exam);
        
        closeMainsModal();
        loadExams();
        
        alert('Mains data added! Publish Mains result, then you can add Interview data.');
    });
    
    // Handle Interview form submission
    interviewForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const examId = document.getElementById('interviewExamId').value;
        
        const interviewData = {
            score: parseFloat(document.getElementById('interview_score').value),
            total: parseFloat(document.getElementById('interview_total').value)
        };
        
        // Get exam and update
        const exam = Storage.getAllExams().find(e => e.id === examId);
        exam.interview = interviewData;
        exam.stage = 'complete';
        
        Storage.updateExam(examId, exam);
        
        closeInterviewModal();
        loadExams();
        
        alert('Interview data added! You can now publish the Final result.');
    });
    
    function loadExams() {
        allExams = Storage.getAllExams();
        filteredExams = [...allExams];
        
        // Sort by creation date (newest first)
        filteredExams.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        // Update dropdown
        updateFilterDropdown();
        
        // Update count
        document.getElementById('examCount').textContent = `${filteredExams.length} exam(s)`;
        
        // Render current page
        renderCurrentPage();
    }
    
    function updateFilterDropdown() {
        const filterSelect = document.getElementById('examFilter');
        filterSelect.innerHTML = '<option value="all">Show All Exams</option>';
        
        allExams.forEach(exam => {
            const option = document.createElement('option');
            option.value = exam.id;
            option.textContent = exam.name;
            filterSelect.appendChild(option);
        });
    }
    
    function renderCurrentPage() {
        if (filteredExams.length === 0) {
            examsList.innerHTML = '<div class="no-results"><p>No mock exams created yet.</p></div>';
            document.getElementById('pagination').innerHTML = '';
            return;
        }
        
        // Calculate pagination
        const totalPages = Math.ceil(filteredExams.length / itemsPerPage);
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const pageExams = filteredExams.slice(startIndex, endIndex);
        
        // Render exams
        examsList.innerHTML = pageExams.map(exam => createExamCard(exam)).join('');
        
        // Render pagination controls
        renderPagination(totalPages);
    }
    
    function renderPagination(totalPages) {
        const paginationDiv = document.getElementById('pagination');
        
        if (totalPages <= 1) {
            paginationDiv.innerHTML = '';
            return;
        }
        
        paginationDiv.innerHTML = `
            <button onclick="goToPage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>
                ← Previous
            </button>
            <div class="page-info">
                Page ${currentPage} of ${totalPages}
            </div>
            <button onclick="goToPage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>
                Next →
            </button>
        `;
    }
    
    // Make function global
    window.goToPage = function(page) {
        const totalPages = Math.ceil(filteredExams.length / itemsPerPage);
        if (page < 1 || page > totalPages) return;
        currentPage = page;
        renderCurrentPage();
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    
    // Filter dropdown handler
    document.getElementById('examFilter').addEventListener('change', function(e) {
        const selectedId = e.target.value;
        
        if (selectedId === 'all') {
            filteredExams = [...allExams];
        } else {
            filteredExams = allExams.filter(exam => exam.id === selectedId);
        }
        
        filteredExams.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        document.getElementById('examCount').textContent = `${filteredExams.length} exam(s)`;
        currentPage = 1; // Reset to first page
        renderCurrentPage();
    });
    
    // Use event delegation - add listeners ONCE to parent element
    examsList.addEventListener('click', function(e) {
        const target = e.target;
        
        // Handle publish/unpublish buttons
        if (target.classList.contains('btn-publish') || target.classList.contains('btn-unpublish')) {
            const examId = target.dataset.examId;
            const stage = target.dataset.stage;
            Storage.togglePublish(examId, stage);
            loadExams();
            return;
        }
        
        // Handle delete button
        if (target.classList.contains('btn-delete')) {
            const examId = target.dataset.examId;
            if (confirm('Are you sure you want to delete this entire exam cycle?')) {
                Storage.deleteExam(examId);
                loadExams();
            }
            return;
        }
        
        // Handle Add Mains button
        if (target.classList.contains('btn-add-mains')) {
            const examId = target.dataset.examId;
            openMainsModal(examId);
            return;
        }
        
        // Handle Add Interview button
        if (target.classList.contains('btn-add-interview')) {
            const examId = target.dataset.examId;
            openInterviewModal(examId);
            return;
        }
    });
    
    function createExamCard(exam) {
        const hasPrelims = exam.prelims !== null;
        const hasMains = exam.mains !== null;
        const hasInterview = exam.interview !== null;
        
        const prelimsPublished = exam.published && exam.published.prelims;
        const mainsPublished = exam.published && exam.published.mains;
        const finalPublished = exam.published && exam.published.final;
        
        const prelimsPassed = hasPrelims ? ResultCalculator.isPrelimsPassed(exam.prelims) : false;
        const prelimsStatus = hasPrelims ? ResultCalculator.getPrelimsStatus(exam.prelims) : 'Not Added';
        const prelimsTotal = hasPrelims ? ResultCalculator.getPrelimsTotal(exam.prelims) : 0;
        
        let stageInfo = '<div class="stage-progress">';
        
        // Prelims Stage
        stageInfo += `
            <div class="stage-box ${hasPrelims ? 'complete' : 'incomplete'}">
                <h4>📝 Stage 1: Prelims</h4>
                ${hasPrelims ? `
                    <p>Total: ${prelimsTotal} / 400</p>
                    <p><strong>${prelimsStatus}</strong></p>
                    <div class="stage-actions">
                        ${prelimsPublished
                            ? `<span class="badge badge-published">Published</span>
                               <button class="btn-small btn-unpublish" data-exam-id="${exam.id}" data-stage="prelims">Unpublish</button>`
                            : `<span class="badge badge-unpublished">Not Published</span>
                               <button class="btn-small btn-publish" data-exam-id="${exam.id}" data-stage="prelims">Publish Prelims</button>`
                        }
                    </div>
                ` : '<p class="status-text">Prelims data added</p>'}
            </div>
        `;
        
        // Mains Stage
        if (prelimsPublished && prelimsPassed) {
            if (hasMains) {
                const mainsStatus = ResultCalculator.getMainsStatus(exam.mains);
                const mainsTotal = ResultCalculator.getMainsTotal(exam.mains);
                const mainsPassed = ResultCalculator.isMainsPassed(exam.mains);
                
                stageInfo += `
                    <div class="stage-box complete">
                        <h4>📝 Stage 2: Mains</h4>
                        <p>Merit Papers: ${mainsTotal} / 1750</p>
                        <p><strong>${mainsStatus}</strong></p>
                        <div class="stage-actions">
                            ${mainsPublished
                                ? `<span class="badge badge-published">Published</span>
                                   <button class="btn-small btn-unpublish" data-exam-id="${exam.id}" data-stage="mains">Unpublish</button>`
                                : `<span class="badge badge-unpublished">Not Published</span>
                                   <button class="btn-small btn-publish" data-exam-id="${exam.id}" data-stage="mains">Publish Mains</button>`
                            }
                        </div>
                    </div>
                `;
            } else {
                stageInfo += `
                    <div class="stage-box pending">
                        <h4>📝 Stage 2: Mains</h4>
                        <p class="status-text">Ready to add Mains data</p>
                        <button class="btn-small btn-add-mains" data-exam-id="${exam.id}">➕ Add Mains Data</button>
                    </div>
                `;
            }
        } else {
            stageInfo += `
                <div class="stage-box locked">
                    <h4>🔒 Stage 2: Mains</h4>
                    <p class="status-text">${!prelimsPublished ? 'Publish Prelims first' : 'Candidate did not qualify Prelims'}</p>
                </div>
            `;
        }
        
        // Interview/Final Stage
        if (mainsPublished && prelimsPassed && hasMains) {
            const mainsPassed = ResultCalculator.isMainsPassed(exam.mains);
            
            if (mainsPassed) {
                if (hasInterview) {
                    const finalResult = ResultCalculator.getFinalResult(exam);
                    
                    stageInfo += `
                        <div class="stage-box complete">
                            <h4>📝 Stage 3: Final (Interview)</h4>
                            <p>Total: ${finalResult.total} / 2025</p>
                            <p><strong>${finalResult.passed ? 'Qualified' : 'Not Qualified'}</strong></p>
                            <div class="stage-actions">
                                ${finalPublished
                                    ? `<span class="badge badge-published">Published</span>
                                       <button class="btn-small btn-unpublish" data-exam-id="${exam.id}" data-stage="final">Unpublish</button>`
                                    : `<span class="badge badge-unpublished">Not Published</span>
                                       <button class="btn-small btn-publish" data-exam-id="${exam.id}" data-stage="final">Publish Final</button>`
                                }
                            </div>
                        </div>
                    `;
                } else {
                    stageInfo += `
                        <div class="stage-box pending">
                            <h4>📝 Stage 3: Final (Interview)</h4>
                            <p class="status-text">Ready to add Interview data</p>
                            <button class="btn-small btn-add-interview" data-exam-id="${exam.id}">➕ Add Interview Data</button>
                        </div>
                    `;
                }
            } else {
                stageInfo += `
                    <div class="stage-box locked">
                        <h4>🔒 Stage 3: Final (Interview)</h4>
                        <p class="status-text">Candidate did not qualify Mains</p>
                    </div>
                `;
            }
        } else {
            stageInfo += `
                <div class="stage-box locked">
                    <h4>🔒 Stage 3: Final (Interview)</h4>
                    <p class="status-text">${!mainsPublished ? 'Publish Mains first' : 'Candidate did not qualify'}</p>
                </div>
            `;
        }
        
        stageInfo += '</div>';
        
        return `
            <div class="exam-card">
                <div class="exam-card-header">
                    <h3>${exam.name}</h3>
                    <button class="btn-small btn-delete" data-exam-id="${exam.id}">Delete Cycle</button>
                </div>
                ${stageInfo}
            </div>
        `;
    }
});

function openMainsModal(examId) {
    const exam = Storage.getAllExams().find(e => e.id === examId);
    
    document.getElementById('mainsExamName').textContent = exam.name;
    document.getElementById('mainsExamId').value = examId;
    
    // Clear and populate mains papers
    const mainsPapersDiv = document.getElementById('mainsPapers');
    mainsPapersDiv.innerHTML = '';
    mainsPaperCount = 0;
    
    // Add default 9 papers
    addMainsPaper('Paper A - Indian Language (Qualifying)', 300, true, 75);
    addMainsPaper('Paper B - English (Qualifying)', 300, true, 75);
    addMainsPaper('Paper I - Essay', 250, false);
    addMainsPaper('Paper II - GS I (History, Society, Geography)', 250, false);
    addMainsPaper('Paper III - GS II (Polity, Governance, IR)', 250, false);
    addMainsPaper('Paper IV - GS III (Economy, Science, Security)', 250, false);
    addMainsPaper('Paper V - GS IV (Ethics, Integrity, Aptitude)', 250, false);
    addMainsPaper('Paper VI - Philosophy Paper I', 250, false);
    addMainsPaper('Paper VII - Philosophy Paper II', 250, false);
    
    document.getElementById('mainsModal').style.display = 'block';
}

function closeMainsModal() {
    document.getElementById('mainsModal').style.display = 'none';
    document.getElementById('mainsForm').reset();
}

function openInterviewModal(examId) {
    const exam = Storage.getAllExams().find(e => e.id === examId);
    
    document.getElementById('interviewExamName').textContent = exam.name;
    document.getElementById('interviewExamId').value = examId;
    
    document.getElementById('interviewModal').style.display = 'block';
}

function closeInterviewModal() {
    document.getElementById('interviewModal').style.display = 'none';
    document.getElementById('interviewForm').reset();
}

function addMainsPaper(defaultName = '', defaultTotal = 250, defaultQualifying = false, defaultQualValue = 0) {
    mainsPaperCount++;
    const paperId = `paper${mainsPaperCount}`;
    const mainsPapersDiv = document.getElementById('mainsPapers');
    
    const paperDiv = document.createElement('div');
    paperDiv.className = 'paper-group mains-paper-item';
    paperDiv.dataset.paperId = paperId;
    
    paperDiv.innerHTML = `
        <div class="paper-header">
            <strong>${defaultName}</strong>
        </div>
        <input type="hidden" id="mains_${paperId}_name" value="${defaultName}">
        <input type="hidden" id="mains_${paperId}_total" value="${defaultTotal}">
        <input type="hidden" id="mains_${paperId}_isqual" value="${defaultQualifying}">
        ${defaultQualifying ? `<input type="hidden" id="mains_${paperId}_qual" value="${defaultQualValue}">` : ''}
        
        <div class="form-row">
            <div class="form-group">
                <label>Score Obtained (out of ${defaultTotal})</label>
                <input type="number" id="mains_${paperId}_score" step="0.01" max="${defaultTotal}" required>
            </div>
        </div>
    `;
    
    mainsPapersDiv.appendChild(paperDiv);
}

// Close modals when clicking outside
window.onclick = function(event) {
    if (event.target.className === 'modal') {
        event.target.style.display = 'none';
    }
};
