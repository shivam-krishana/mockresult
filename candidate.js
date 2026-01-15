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
    
    // Pagination state
    let currentPage = 1;
    const itemsPerPage = 2;
    let publishedExams = [];
    
    // Load published exams
    loadResults();
    
    // Initialize charts
    initializeCharts();
    
    function loadResults() {
        const allExams = Storage.getAllExams();
        
        // Filter only published exams
        publishedExams = allExams.filter(exam => exam.published && exam.published.prelims);
        
        if (publishedExams.length === 0) {
            resultsContainer.innerHTML = '<div class="no-results"><p>No results available yet.</p></div>';
            document.getElementById('pagination').innerHTML = '';
            return;
        }
        
        // Sort by creation date (newest first)
        publishedExams.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        // Render current page
        renderCurrentPage();
    }
    
    function renderCurrentPage() {
        // Calculate pagination
        const totalPages = Math.ceil(publishedExams.length / itemsPerPage);
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const pageExams = publishedExams.slice(startIndex, endIndex);
        
        // Render exams
        resultsContainer.innerHTML = pageExams.map(exam => createResultCard(exam)).join('');
        
        // Render pagination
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
                Page ${currentPage} of ${totalPages} (${publishedExams.length} total results)
            </div>
            <button onclick="goToPage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>
                Next →
            </button>
        `;
    }
    
    window.goToPage = function(page) {
        const totalPages = Math.ceil(publishedExams.length / itemsPerPage);
        if (page < 1 || page > totalPages) return;
        currentPage = page;
        renderCurrentPage();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    
    function createResultCard(exam) {
        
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
    
    function createResultCard(exam) {
        const published = exam.published || { prelims: false, mains: false, final: false };
        const prelimsPassed = ResultCalculator.isPrelimsPassed(exam.prelims);
        const prelimsStatus = ResultCalculator.getPrelimsStatus(exam.prelims);
        
        // If prelims not passed, can't proceed to mains/final
        const canViewMains = prelimsPassed && published.mains;
        const canViewFinal = prelimsPassed && published.final;
        
        const mainsStatus = canViewMains ? ResultCalculator.getMainsStatus(exam.mains) : 'Not Eligible';
        const finalResult = canViewFinal ? ResultCalculator.getFinalResult(exam) : { passed: false, total: 0 };
        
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
                    <button class="btn-view" onclick="PDFGenerator.generatePrelimsPDF(Storage.getAllExams().find(e => e.id === '${exam.id}'), Auth.getUser())">
                        📋 View Prelims Result (PDF)
                    </button>
                </div>
            `;
        }
        
        if (canViewMains) {
            resultLinks += `
                <div class="result-link-item">
                    <div class="result-info">
                        <h4>📄 Mains Result</h4>
                        <p class="status ${mainsStatus === 'Qualified for Interview' ? 'qualified' : 'not-qualified'}">
                            ${mainsStatus}
                        </p>
                        <p class="marks">Merit Papers: ${ResultCalculator.getMainsTotal(exam.mains)} / 1750</p>
                    </div>
                    <button class="btn-view" onclick="PDFGenerator.generateMainsPDF(Storage.getAllExams().find(e => e.id === '${exam.id}'), Auth.getUser())">
                        📋 View Mains Result (PDF)
                    </button>
                </div>
            `;
        } else if (published.mains && !prelimsPassed) {
            resultLinks += `
                <div class="result-link-item disabled">
                    <div class="result-info">
                        <h4>📄 Mains Result</h4>
                        <p class="status not-qualified">Not Eligible</p>
                        <p class="marks">Did not qualify Prelims</p>
                    </div>
                </div>
            `;
        }
        
        if (canViewFinal) {
            resultLinks += `
                <div class="result-link-item">
                    <div class="result-info">
                        <h4>🎯 Final Result</h4>
                        <p class="status ${finalResult.passed ? 'qualified' : 'not-qualified'}">
                            ${finalResult.passed ? 'QUALIFIED' : 'NOT QUALIFIED'}
                        </p>
                        <p class="marks">Total: ${finalResult.total} / 2025</p>
                        ${finalResult.rank ? `<p class="marks">🏆 All India Rank: ${finalResult.rank}</p>` : ''}
                    </div>
                    <button class="btn-view" onclick="PDFGenerator.generateFinalPDF(Storage.getAllExams().find(e => e.id === '${exam.id}'), Auth.getUser())">
                        📋 View Final Result (PDF)
                    </button>
                </div>
            `;
        } else if (published.final && !prelimsPassed) {
            resultLinks += `
                <div class="result-link-item disabled">
                    <div class="result-info">
                        <h4>📄 Final Result</h4>
                        <p class="status not-qualified">Not Eligible</p>
                        <p class="marks">Did not qualify Prelims</p>
                    </div>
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
    
    function initializeCharts() {
        const exams = Storage.getAllExams();
        
        if (exams.length === 0) {
            return;
        }
        
        // Filter exams with published prelims
        const publishedExams = exams.filter(e => e.published && e.published.prelims);
        
        if (publishedExams.length === 0) {
            return;
        }
        
        // Sort by date
        publishedExams.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        
        // Chart 1: Prelims Performance (Paper 1 and Paper 2)
        createPrelimsChart(publishedExams);
        
        // Chart 2: Overall Performance (Mains, Interview, Total)
        createOverallChart(publishedExams);
    }
    
    function createPrelimsChart(exams) {
        const labels = exams.map(e => e.name);
        const paper1Data = exams.map(e => e.prelims.paper1.score);
        const paper2Data = exams.map(e => e.prelims.paper2.score);
        
        const ctx = document.getElementById('prelimsChart');
        if (!ctx) return;
        
        new Chart(ctx.getContext('2d'), {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'CSAT 1 (General Studies)',
                        data: paper1Data,
                        borderColor: '#667eea',
                        backgroundColor: 'rgba(102, 126, 234, 0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'CSAT 2 (Aptitude)',
                        data: paper2Data,
                        borderColor: '#764ba2',
                        backgroundColor: 'rgba(118, 75, 162, 0.1)',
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
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 200,
                        title: {
                            display: true,
                            text: 'Marks (out of 200)'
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
    
    function createOverallChart(exams) {
        const labels = exams.map(e => e.name);
        
        // Only include data for exams where candidate qualified prelims
        const mainsData = exams.map(e => {
            const prelimsPassed = ResultCalculator.isPrelimsPassed(e.prelims);
            const mainsPublished = e.published && e.published.mains;
            return (prelimsPassed && mainsPublished) ? ResultCalculator.getMainsTotal(e.mains) : 0;
        });
        
        const interviewData = exams.map(e => {
            const prelimsPassed = ResultCalculator.isPrelimsPassed(e.prelims);
            const finalPublished = e.published && e.published.final;
            return (prelimsPassed && finalPublished) ? e.interview.score : 0;
        });
        
        const totalData = exams.map((e, idx) => {
            return mainsData[idx] + interviewData[idx];
        });
        
        const ctx = document.getElementById('overallChart');
        if (!ctx) return;
        
        new Chart(ctx.getContext('2d'), {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Mains (Merit Papers)',
                        data: mainsData,
                        borderColor: '#28a745',
                        backgroundColor: 'rgba(40, 167, 69, 0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Interview',
                        data: interviewData,
                        borderColor: '#ffc107',
                        backgroundColor: 'rgba(255, 193, 7, 0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Grand Total',
                        data: totalData,
                        borderColor: '#dc3545',
                        backgroundColor: 'rgba(220, 53, 69, 0.1)',
                        tension: 0.4,
                        fill: true,
                        borderWidth: 3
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
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 2025,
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
