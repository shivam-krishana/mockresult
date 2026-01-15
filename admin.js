// Admin dashboard logic
let mainsPaperCount = 0;

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is admin
    if (!Auth.isLoggedIn() || !Auth.isAdmin()) {
        window.location.href = 'index.html';
        return;
    }
    
    const examForm = document.getElementById('examForm');
    const examsList = document.getElementById('examsList');
    
    // Add default mains papers - exactly as per UPSC structure
    // Qualifying Papers (NOT counted in merit)
    addMainsPaper('Paper A - Indian Language (Qualifying)', 300, true, 75);
    addMainsPaper('Paper B - English (Qualifying)', 300, true, 75);
    
    // Merit Papers (COUNTED for ranking)
    addMainsPaper('Paper I - Essay', 250, false);
    addMainsPaper('Paper II - GS I (History, Society, Geography)', 250, false);
    addMainsPaper('Paper III - GS II (Polity, Governance, IR)', 250, false);
    addMainsPaper('Paper IV - GS III (Economy, Science, Security)', 250, false);
    addMainsPaper('Paper V - GS IV (Ethics, Integrity, Aptitude)', 250, false);
    addMainsPaper('Paper VI - Philosophy Paper I', 250, false);
    addMainsPaper('Paper VII - Philosophy Paper II', 250, false);
    
    // Load and display all exams
    loadExams();
    
    // Handle exam creation
    examForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Collect prelims data
        const prelims = {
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
        };
        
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
        
        const examData = {
            name: document.getElementById('examName').value.trim(),
            prelims: prelims,
            mains: {
                papers: mainsPapers,
                prelims: prelims // Store prelims reference for calculations
            },
            interview: {
                score: parseFloat(document.getElementById('interview_score').value),
                total: parseFloat(document.getElementById('interview_total').value)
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
                const stage = this.dataset.stage;
                Storage.togglePublish(examId, stage);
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
        const prelimsStatus = ResultCalculator.getPrelimsStatus(exam.prelims);
        const mainsStatus = ResultCalculator.getMainsStatus(exam.mains);
        const finalResult = ResultCalculator.getFinalResult(exam);
        const prelimsTotal = ResultCalculator.getPrelimsTotal(exam.prelims);
        const mainsTotal = ResultCalculator.getMainsTotal(exam.mains);
        
        return `
            <div class="exam-card">
                <div class="exam-card-header">
                    <h3>${exam.name}</h3>
                </div>
                
                <div class="exam-details">
                    <div class="detail-item">
                        <h4>Prelims</h4>
                        <p>Total: ${prelimsTotal} / ${exam.prelims.paper1.total + exam.prelims.paper2.total}</p>
                        <p><strong>${prelimsStatus}</strong></p>
                        <div class="publish-controls">
                            ${exam.published && exam.published.prelims
                                ? `<span class="badge badge-published">Prelims Published</span>
                                   <button class="btn-small btn-unpublish" data-exam-id="${exam.id}" data-stage="prelims">Unpublish</button>`
                                : `<span class="badge badge-unpublished">Prelims Unpublished</span>
                                   <button class="btn-small btn-publish" data-exam-id="${exam.id}" data-stage="prelims">Publish</button>`
                            }
                        </div>
                    </div>
                    <div class="detail-item">
                        <h4>Mains (Merit Papers)</h4>
                        <p>Total: ${mainsTotal} / 1750</p>
                        <p><strong>${mainsStatus}</strong></p>
                        <div class="publish-controls">
                            ${exam.published && exam.published.mains
                                ? `<span class="badge badge-published">Mains Published</span>
                                   <button class="btn-small btn-unpublish" data-exam-id="${exam.id}" data-stage="mains">Unpublish</button>`
                                : `<span class="badge badge-unpublished">Mains Unpublished</span>
                                   <button class="btn-small btn-publish" data-exam-id="${exam.id}" data-stage="mains">Publish</button>`
                            }
                        </div>
                    </div>
                    <div class="detail-item">
                        <h4>Final (Written + Interview)</h4>
                        <p>Total: ${finalResult.total} / 2025</p>
                        <p><strong>${finalResult.passed ? 'Selected' : 'Not Selected'}</strong></p>
                        <div class="publish-controls">
                            ${exam.published && exam.published.final
                                ? `<span class="badge badge-published">Final Published</span>
                                   <button class="btn-small btn-unpublish" data-exam-id="${exam.id}" data-stage="final">Unpublish</button>`
                                : `<span class="badge badge-unpublished">Final Unpublished</span>
                                   <button class="btn-small btn-publish" data-exam-id="${exam.id}" data-stage="final">Publish</button>`
                            }
                        </div>
                    </div>
                </div>
                
                <div class="exam-actions">
                    <button class="btn-small btn-delete" data-exam-id="${exam.id}">Delete Exam</button>
                </div>
            </div>
        `;
    }
});

function addMainsPaper(defaultName = '', defaultTotal = 250, defaultQualifying = false, defaultQualValue = 0) {
    mainsPaperCount++;
    const paperId = `paper${mainsPaperCount}`;
    const mainsPapersDiv = document.getElementById('mainsPapers');
    
    const paperDiv = document.createElement('div');
    paperDiv.className = 'paper-group mains-paper-item';
    paperDiv.dataset.paperId = paperId;
    
    // Only show qualifying checkbox for custom papers (not the default 9)
    const showQualifyingCheckbox = !defaultName || mainsPaperCount > 9;
    
    paperDiv.innerHTML = `
        <div class="paper-header">
            <input type="text" id="mains_${paperId}_name" value="${defaultName}" placeholder="Paper Name" required class="paper-name-input" ${defaultName ? 'readonly' : ''}>
            ${!defaultName ? '<button type="button" onclick="removeMainsPaper(this)" class="btn-remove">Remove</button>' : ''}
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Score Obtained</label>
                <input type="number" id="mains_${paperId}_score" step="0.01" required>
            </div>
            <div class="form-group">
                <label>Out of Total</label>
                <input type="number" id="mains_${paperId}_total" step="0.01" value="${defaultTotal}" required ${defaultName ? 'readonly' : ''}>
            </div>
            <div class="form-group ${defaultQualifying ? '' : 'hidden'}" id="mains_${paperId}_qual_group">
                <label>Qualifying Marks (Minimum 25%)</label>
                <input type="number" id="mains_${paperId}_qual" step="0.01" value="${defaultQualValue}" ${defaultQualifying ? '' : 'readonly'}>
            </div>
        </div>
        ${showQualifyingCheckbox ? `
        <div class="checkbox-group">
            <label>
                <input type="checkbox" id="mains_${paperId}_isqual" ${defaultQualifying ? 'checked' : ''} 
                       onchange="toggleQualifying('${paperId}')">
                This is a qualifying paper (not counted in merit total)
            </label>
        </div>` : `
        <input type="hidden" id="mains_${paperId}_isqual" ${defaultQualifying ? 'checked' : ''} value="${defaultQualifying}">
        `}
    `;
    
    mainsPapersDiv.appendChild(paperDiv);
}

function removeMainsPaper(button) {
    button.closest('.mains-paper-item').remove();
}

function toggleQualifying(paperId) {
    const checkbox = document.getElementById(`mains_${paperId}_isqual`);
    const qualGroup = document.getElementById(`mains_${paperId}_qual_group`);
    
    if (checkbox.checked) {
        qualGroup.classList.remove('hidden');
    } else {
        qualGroup.classList.add('hidden');
        document.getElementById(`mains_${paperId}_qual`).value = '';
    }
}
