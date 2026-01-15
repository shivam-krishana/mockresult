// Candidate dashboard logic
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is candidate
    if (!Auth.isLoggedIn() || !Auth.isCandidate()) {
        window.location.href = 'index.html';
        return;
    }
    
    const resultsContainer = document.getElementById('resultsContainer');
    const resultModal = document.getElementById('resultModal');
    
    // Load published exams
    loadResults();
    
    // Initialize chart
    initializeChart();
    
    function loadResults() {
        const exams = Storage.getPublishedExams();
        
        if (exams.length === 0) {
            resultsContainer.innerHTML = '<div class="no-results"><p>No published results available yet.</p></div>';
            return;
        }
        
        // Sort exams by creation date (newest first)
        exams.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        resultsContainer.innerHTML = exams.map(exam => createResultCard(exam)).join('');
        
        // Add click event listeners to result cards
        document.querySelectorAll('.result-card').forEach(card => {
            card.addEventListener('click', function() {
                const examId = this.dataset.examId;
                const exam = exams.find(e => e.id === examId);
                if (exam) {
                    showResultModal(exam);
                }
            });
        });
    }
    
    function createResultCard(exam) {
        const prelimsStatus = ResultCalculator.getPrelimsStatus(exam.prelims.score, exam.prelims.cutoff);
        const mainsStatus = ResultCalculator.getMainsStatus(exam.mains.score, exam.mains.cutoff);
        const finalResult = ResultCalculator.getFinalResult(exam);
        
        return `
            <div class="result-card" data-exam-id="${exam.id}">
                <div class="result-card-header">
                    <h3>${exam.name}</h3>
                    <p style="color: #7f8c8d; font-size: 14px;">Click to view detailed result</p>
                </div>
                
                <div class="result-stages">
                    <div class="stage">
                        <h4>Prelims</h4>
                        <div class="stage-status ${prelimsStatus === 'Qualified for Mains' ? 'qualified' : 'not-qualified'}">
                            ${prelimsStatus}
                        </div>
                        <p>Score: ${exam.prelims.score} / ${exam.prelims.cutoff}</p>
                    </div>
                    
                    <div class="stage">
                        <h4>Mains</h4>
                        <div class="stage-status ${mainsStatus === 'Qualified for Interview' ? 'qualified' : 'not-qualified'}">
                            ${mainsStatus}
                        </div>
                        <p>Score: ${exam.mains.score} / ${exam.mains.cutoff}</p>
                    </div>
                    
                    <div class="stage">
                        <h4>Final Result</h4>
                        <div class="stage-status ${finalResult.passed ? 'qualified' : 'not-qualified'}">
                            ${finalResult.passed ? 'Qualified' : 'Not Qualified'}
                        </div>
                        <p>Score: ${exam.interview.score} / ${exam.interview.cutoff}</p>
                    </div>
                </div>
            </div>
        `;
    }
    
    function showResultModal(exam) {
        const finalResult = ResultCalculator.getFinalResult(exam);
        const prelimsStatus = ResultCalculator.getPrelimsStatus(exam.prelims.score, exam.prelims.cutoff);
        const mainsStatus = ResultCalculator.getMainsStatus(exam.mains.score, exam.mains.cutoff);
        
        const resultContent = document.getElementById('resultContent');
        resultContent.innerHTML = `
            <div class="result-page-header">
                <h1>UNION PUBLIC SERVICE COMMISSION</h1>
                <p>Civil Services Examination - Mock Test Result</p>
            </div>
            
            <div class="result-info">
                <div class="result-info-row">
                    <div class="result-info-label">Examination:</div>
                    <div class="result-info-value">${exam.name}</div>
                </div>
                <div class="result-info-row">
                    <div class="result-info-label">Candidate Name:</div>
                    <div class="result-info-value">${finalResult.candidateName}</div>
                </div>
                <div class="result-info-row">
                    <div class="result-info-label">Date:</div>
                    <div class="result-info-value">${new Date(exam.createdAt).toLocaleDateString('en-IN')}</div>
                </div>
            </div>
            
            <div class="result-stages-detailed">
                <div class="result-stage-detail">
                    <h3>Civil Services (Preliminary) Examination</h3>
                    <p><strong>Marks Obtained:</strong> ${exam.prelims.score}</p>
                    <p><strong>Qualifying Marks:</strong> ${exam.prelims.cutoff}</p>
                    <p><strong>Result:</strong> <span style="font-weight: 600; color: ${prelimsStatus === 'Qualified for Mains' ? '#155724' : '#721c24'};">${prelimsStatus}</span></p>
                </div>
                
                <div class="result-stage-detail">
                    <h3>Civil Services (Main) Examination</h3>
                    <p><strong>Optional Subject:</strong> ${exam.mains.optional}</p>
                    <p><strong>Marks Obtained:</strong> ${exam.mains.score}</p>
                    <p><strong>Qualifying Marks:</strong> ${exam.mains.cutoff}</p>
                    <p><strong>Result:</strong> <span style="font-weight: 600; color: ${mainsStatus === 'Qualified for Interview' ? '#155724' : '#721c24'};">${mainsStatus}</span></p>
                </div>
                
                <div class="result-stage-detail">
                    <h3>Interview (Personality Test)</h3>
                    <p><strong>Marks Obtained:</strong> ${exam.interview.score}</p>
                    <p><strong>Qualifying Marks:</strong> ${exam.interview.cutoff}</p>
                    <p><strong>Result:</strong> <span style="font-weight: 600; color: ${finalResult.passed ? '#155724' : '#721c24'};">${finalResult.passed ? 'Qualified' : 'Not Qualified'}</span></p>
                </div>
            </div>
            
            <div class="final-result ${finalResult.passed ? 'passed' : 'failed'}">
                <h2>${finalResult.passed ? 'QUALIFIED' : 'NOT QUALIFIED'}</h2>
                ${finalResult.passed 
                    ? `<p><strong>Candidate Name: ${finalResult.candidateName}</strong></p>
                       <p>Congratulations! You have successfully qualified the examination.</p>`
                    : `<p>${finalResult.message}</p>`
                }
            </div>
            
            <div class="modal-actions">
                ${finalResult.passed 
                    ? `<button class="btn-download" onclick="downloadResultPDF('${exam.id}')">Download Result (PDF)</button>`
                    : ''
                }
                <button class="btn-close" onclick="closeResultModal()">Close</button>
            </div>
        `;
        
        resultModal.style.display = 'block';
    }
    
    function initializeChart() {
        const exams = Storage.getPublishedExams();
        
        if (exams.length === 0) {
            return;
        }
        
        // Sort exams by creation date (oldest first for chart)
        exams.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        
        const labels = exams.map(exam => exam.name);
        const prelimsData = exams.map(exam => exam.prelims.score);
        const mainsData = exams.map(exam => exam.mains.score);
        const interviewData = exams.map(exam => exam.interview.score);
        
        const ctx = document.getElementById('performanceChart').getContext('2d');
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Prelims Score',
                        data: prelimsData,
                        borderColor: '#667eea',
                        backgroundColor: 'rgba(102, 126, 234, 0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Mains Score',
                        data: mainsData,
                        borderColor: '#764ba2',
                        backgroundColor: 'rgba(118, 75, 162, 0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Interview Score',
                        data: interviewData,
                        borderColor: '#28a745',
                        backgroundColor: 'rgba(40, 167, 69, 0.1)',
                        tension: 0.4,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    },
                    title: {
                        display: true,
                        text: 'Performance Across Mock Exams'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Marks'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Mock Exam'
                        }
                    }
                }
            }
        });
    }
});

// Close modal
function closeResultModal() {
    const resultModal = document.getElementById('resultModal');
    resultModal.style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const resultModal = document.getElementById('resultModal');
    if (event.target === resultModal) {
        resultModal.style.display = 'none';
    }
};

// Download result as PDF
function downloadResultPDF(examId) {
    const exams = Storage.getPublishedExams();
    const exam = exams.find(e => e.id === examId);
    
    if (!exam) {
        return;
    }
    
    const resultContent = document.getElementById('resultContent');
    
    // Clone the content and remove the buttons for PDF
    const clone = resultContent.cloneNode(true);
    const buttons = clone.querySelector('.modal-actions');
    if (buttons) {
        buttons.remove();
    }
    
    const opt = {
        margin: 15,
        filename: `UPSC_Mock_Result_${exam.name.replace(/\s+/g, '_')}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    
    html2pdf().set(opt).from(clone).save();
}
