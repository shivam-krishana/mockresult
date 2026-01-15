// Admin dashboard logic
let mainsPaperCount = 0;
let currentExamForEdit = null;

// Pagination state
let currentPage = 1;
const itemsPerPage = 2;
let allExams = [];

// Global function to load and render exams
async function loadExams() {
    try {
        allExams = await FirebaseStorage.getExams();
        renderCurrentPage();
    } catch (error) {
        console.error('Error loading exams:', error);
        const examsList = document.getElementById('examsList');
        if (examsList) {
            examsList.innerHTML = '<div class="no-results"><p>Error loading exams. Please refresh the page.</p></div>';
        }
    }
}

function renderCurrentPage() {
    const examsList = document.getElementById('examsList');
    if (!examsList) return;
    
    if (allExams.length === 0) {
        examsList.innerHTML = '<div class="no-results"><p>No mock exams created yet.</p></div>';
        document.getElementById('pagination').innerHTML = '';
        return;
    }
    
    // Calculate pagination
    const totalPages = Math.ceil(allExams.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageExams = allExams.slice(startIndex, endIndex);
    
    // Render exams
    examsList.innerHTML = pageExams.map(exam => createExamCard(exam)).join('');
    
    // Render pagination controls
    renderPagination(totalPages);
}

function renderPagination(totalPages) {
    const paginationDiv = document.getElementById('pagination');
    if (!paginationDiv) return;
    
    if (totalPages <= 1) {
        paginationDiv.innerHTML = '';
        return;
    }
    
    paginationDiv.innerHTML = `
        <button onclick="goToPage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>
            ← Previous
        </button>
        <div class="page-info">
            Page ${currentPage} of ${totalPages} (${allExams.length} total exams)
        </div>
        <button onclick="goToPage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>
            Next →
        </button>
    `;
}

// Make function global
window.goToPage = function(page) {
    const totalPages = Math.ceil(allExams.length / itemsPerPage);
    if (page < 1 || page > totalPages) return;
    currentPage = page;
    renderCurrentPage();
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

function createExamCard(exam) {
    const hasPrelims = exam.prelims && exam.prelims.csat1;
    const hasMains = exam.mains && exam.mains.papers;
    const hasInterview = exam.interview && exam.interview.score !== undefined;
    
    const prelimsPublished = exam.prelims && exam.prelims.published;
    const mainsPublished = exam.mains && exam.mains.published;
    const finalPublished = exam.interview && exam.interview.published;
    
    const prelimsPassed = hasPrelims ? FirebaseStorage.isPrelimQualified(exam) : false;
    const prelimsStatus = prelimsPassed ? 'Qualified for Mains' : 'Not Qualified';
    const prelimsTotal = hasPrelims ? (exam.prelims.csat1.score + exam.prelims.csat2.score) : 0;
    
    let stageInfo = '<div class="stage-progress">';
    
    // Prelims Stage
    stageInfo += `
        <div class="stage-box ${hasPrelims ? 'complete' : 'incomplete'}">
            <h4>📝 Stage 1: Prelims</h4>
            ${hasPrelims ? `
                <p>Total: ${prelimsTotal} / 200</p>
                <p><strong>${prelimsStatus}</strong></p>
                <div class="stage-actions">
                    ${prelimsPublished
                        ? `<span class="badge badge-published">Published</span>`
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
            const mainsStatus = FirebaseStorage.isMainsQualified(exam) ? 'Qualified for Interview' : 'Not Qualified';
            const mainsTotal = FirebaseStorage.getMainsMeritTotal(exam);
            const mainsPassed = FirebaseStorage.isMainsQualified(exam);
            
            stageInfo += `
                <div class="stage-box complete">
                    <h4>📝 Stage 2: Mains</h4>
                    <p>Merit Papers: ${mainsTotal} / 1750</p>
                    <p><strong>${mainsStatus}</strong></p>
                    <div class="stage-actions">
                        ${mainsPublished
                            ? `<span class="badge badge-published">Published</span>`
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
        const mainsPassed = FirebaseStorage.isMainsQualified(exam);
        
        if (mainsPassed) {
            if (hasInterview) {
                const finalResult = FirebaseStorage.getFinalResult(exam);
                
                stageInfo += `
                    <div class="stage-box complete">
                        <h4>📝 Stage 3: Final (Interview)</h4>
                        <p>Total: ${finalResult.grandTotal} / 2025</p>
                        <p><strong>${finalResult.status}</strong></p>
                        <div class="stage-actions">
                            ${finalPublished
                                ? `<span class="badge badge-published">Published</span>`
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

document.addEventListener('DOMContentLoaded', async function() {
    // Check if user is admin
    if (!Auth.isLoggedIn() || !Auth.isAdmin()) {
        window.location.href = 'index.html';
        return;
    }
    
    const prelimsForm = document.getElementById('prelimsForm');
    const examsList = document.getElementById('examsList');
    
    // Load and display all exams
    await loadExams();
    
    // Handle Prelims form submission (Create New Exam)
    prelimsForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const examName = document.getElementById('examName').value.trim();
        
        const prelimsData = {
            csat1: {
                score: parseFloat(document.getElementById('prelims_p1_score').value),
                total: parseFloat(document.getElementById('prelims_p1_total').value)
            },
            csat2: {
                score: parseFloat(document.getElementById('prelims_p2_score').value),
                total: parseFloat(document.getElementById('prelims_p2_total').value),
                qualifying: 33 // Fixed at 33%
            }
        };
        
        try {
            // Create exam in Firebase
            await FirebaseStorage.createExam({ name: examName });
            
            // Get the newly created exam
            const exams = await FirebaseStorage.getExams();
            const newExam = exams[0]; // Most recent
            
            // Update with prelims data
            await FirebaseStorage.updatePrelims(newExam.id, prelimsData);
            
            // Reset form
            prelimsForm.reset();
            
            // Reload exams list
            await loadExams();
            
            alert('Exam created with Prelims data! Publish Prelims result, then you can add Mains data.');
        } catch (error) {
            console.error('Error creating exam:', error);
            alert('Error creating exam. Please try again.');
        }
    });
    
    // Use event delegation - add listeners ONCE to parent element
    examsList.addEventListener('click', async function(e) {
        const target = e.target;
        
        // Handle publish/unpublish buttons
        if (target.classList.contains('btn-publish')) {
            const examId = target.dataset.examId;
            const stage = target.dataset.stage;
            
            try {
                if (stage === 'prelims') {
                    await FirebaseStorage.publishPrelims(examId);
                } else if (stage === 'mains') {
                    await FirebaseStorage.publishMains(examId);
                } else if (stage === 'final') {
                    await FirebaseStorage.publishInterview(examId);
                }
                await loadExams();
            } catch (error) {
                console.error('Error publishing:', error);
                alert('Error publishing. Please try again.');
            }
            return;
        }
        
        // Handle delete button
        if (target.classList.contains('btn-delete')) {
            const examId = target.dataset.examId;
            if (confirm('Are you sure you want to delete this entire exam cycle?')) {
                try {
                    await FirebaseStorage.deleteExam(examId);
                    await loadExams();
                } catch (error) {
                    console.error('Error deleting:', error);
                    alert('Error deleting exam. Please try again.');
                }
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
});

async function openMainsModal(examId) {
    const exam = await FirebaseStorage.getExam(examId);
    
    document.getElementById('mainsExamName').textContent = exam.name;
    document.getElementById('mainsExamId').value = examId;
    
    // Define default mains papers structure
    const defaultPapers = [
        { name: 'Paper A - Indian Language (Qualifying)', total: 300, qualifying: 75, isQualifying: true },
        { name: 'Paper B - English (Qualifying)', total: 300, qualifying: 75, isQualifying: true },
        { name: 'Paper I - Essay', total: 250, qualifying: 0, isQualifying: false },
        { name: 'Paper II - GS I (History, Society, Geography)', total: 250, qualifying: 0, isQualifying: false },
        { name: 'Paper III - GS II (Polity, Governance, IR)', total: 250, qualifying: 0, isQualifying: false },
        { name: 'Paper IV - GS III (Economy, Science, Security)', total: 250, qualifying: 0, isQualifying: false },
        { name: 'Paper V - GS IV (Ethics, Integrity, Aptitude)', total: 250, qualifying: 0, isQualifying: false },
        { name: 'Paper VI - Philosophy Paper I', total: 250, qualifying: 0, isQualifying: false },
        { name: 'Paper VII - Philosophy Paper II', total: 250, qualifying: 0, isQualifying: false }
    ];
    
    // Get mains form and add submit handler
    const mainsForm = document.getElementById('mainsForm');
    
    // Remove any existing submit handlers
    const newForm = mainsForm.cloneNode(true);
    mainsForm.parentNode.replaceChild(newForm, mainsForm);
    
    // Add new submit handler
    newForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Collect papers with scores
        const papers = defaultPapers.map((paper, index) => {
            return {
                ...paper,
                score: parseFloat(document.getElementById(`mains_paper${index}_score`).value)
            };
        });
        
        // Get cutoff
        const cutoff = parseFloat(document.getElementById('mains_cutoff').value);
        
        try {
            await FirebaseStorage.updateMains(examId, { papers, cutoff });
            closeMainsModal();
            await loadExams(); // Use loadExams() instead of custom event
            alert('Mains data added! Publish Mains result, then you can add Interview data.');
        } catch (error) {
            console.error('Error updating mains:', error);
            alert('Error updating mains. Please try again.');
        }
    });
    
    // Clear and populate mains papers
    const mainsPapersDiv = document.getElementById('mainsPapers');
    mainsPapersDiv.innerHTML = '';
    
    // Add cutoff field first
    const cutoffDiv = document.createElement('div');
    cutoffDiv.className = 'paper-group';
    cutoffDiv.innerHTML = `
        <div class="paper-header">
            <strong>Mains Merit Cutoff</strong>
            <p style="font-size: 13px; color: #666; margin: 5px 0 0 0;">Total merit marks cutoff (out of 1750). Default: 875 (50%)</p>
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Cutoff Marks (Minimum Merit Total Required)</label>
                <input type="number" id="mains_cutoff" step="0.01" min="0" max="1750" value="875" required>
            </div>
        </div>
    `;
    mainsPapersDiv.appendChild(cutoffDiv);
    
    // Add all 9 papers
    defaultPapers.forEach((paper, index) => {
        const paperDiv = document.createElement('div');
        paperDiv.className = 'paper-group mains-paper-item';
        
        paperDiv.innerHTML = `
            <div class="paper-header">
                <strong>${paper.name}</strong>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Score Obtained (out of ${paper.total})</label>
                    <input type="number" id="mains_paper${index}_score" step="0.01" max="${paper.total}" required>
                </div>
            </div>
        `;
        
        mainsPapersDiv.appendChild(paperDiv);
    });
    
    document.getElementById('mainsModal').style.display = 'block';
}

function closeMainsModal() {
    document.getElementById('mainsModal').style.display = 'none';
}

async function openInterviewModal(examId) {
    const exam = await FirebaseStorage.getExam(examId);
    
    document.getElementById('interviewExamName').textContent = exam.name;
    document.getElementById('interviewExamId').value = examId;
    
    // Get interview form and add submit handler
    const interviewForm = document.getElementById('interviewForm');
    
    // Remove any existing submit handlers
    const newForm = interviewForm.cloneNode(true);
    interviewForm.parentNode.replaceChild(newForm, interviewForm);
    
    // Add new submit handler
    newForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const score = parseFloat(document.getElementById('interview_score').value);
        
        try {
            await FirebaseStorage.updateInterview(examId, { score });
            closeInterviewModal();
            await loadExams(); // Use loadExams() instead of custom event
            alert('Interview data added! You can now publish the Final result.');
        } catch (error) {
            console.error('Error updating interview:', error);
            alert('Error updating interview. Please try again.');
        }
    });
    
    document.getElementById('interviewModal').style.display = 'block';
}

function closeInterviewModal() {
    document.getElementById('interviewModal').style.display = 'none';
}

// Close modals when clicking outside
window.onclick = function(event) {
    if (event.target.className === 'modal') {
        event.target.style.display = 'none';
    }
};
