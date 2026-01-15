// Candidate dashboard logic
document.addEventListener('DOMContentLoaded', async function() {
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
    await loadResults();
    
    // Initialize charts
    await initializeCharts();
    
    async function loadResults() {
        try {
            const allExams = await FirebaseStorage.getExams();
            
            // Filter only published exams
            publishedExams = allExams.filter(exam => exam.prelims && exam.prelims.published);
            
            if (publishedExams.length === 0) {
                resultsContainer.innerHTML = '<div class="no-results"><p>No results available yet.</p></div>';
                document.getElementById('pagination').innerHTML = '';
                return;
            }
            
            // Render current page
            renderCurrentPage();
        } catch (error) {
            console.error('Error loading results:', error);
            resultsContainer.innerHTML = '<div class="no-results"><p>Error loading results. Please refresh the page.</p></div>';
        }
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
        const prelimsPublished = exam.prelims && exam.prelims.published;
        const mainsPublished = exam.mains && exam.mains.published;
        const finalPublished = exam.interview && exam.interview.published;
        
        let html = `
            <div class="result-card">
                <h3>${exam.name}</h3>
                <div class="result-actions">
        `;
        
        // Prelims result button
        if (prelimsPublished) {
            html += `
                <button class="btn-primary" onclick="viewPrelimsResult('${exam.id}')">
                    📄 View Prelims Result
                </button>
            `;
        }
        
        // Mains result button (only if mains published)
        if (mainsPublished) {
            html += `
                <button class="btn-primary" onclick="viewMainsResult('${exam.id}')">
                    📄 View Mains Result
                </button>
            `;
        }
        
        // Final result button (only if final published)
        if (finalPublished) {
            html += `
                <button class="btn-primary" onclick="viewFinalResult('${exam.id}')">
                    🏆 View Final Result
                </button>
            `;
        }
        
        html += `
                </div>
            </div>
        `;
        
        return html;
    }
    
    // Make result view functions global
    window.viewPrelimsResult = async function(examId) {
        const exam = await FirebaseStorage.getExam(examId);
        const user = Auth.getUser();
        generatePrelimsPDF(exam, user);
    };
    
    window.viewMainsResult = async function(examId) {
        const exam = await FirebaseStorage.getExam(examId);
        const user = Auth.getUser();
        generateMainsPDF(exam, user);
    };
    
    window.viewFinalResult = async function(examId) {
        const exam = await FirebaseStorage.getExam(examId);
        const user = Auth.getUser();
        generateFinalPDF(exam, user);
    };
    
    async function initializeCharts() {
        try {
            const allExams = await FirebaseStorage.getExams();
            const publishedExams = allExams.filter(exam => exam.prelims && exam.prelims.published);
            
            if (publishedExams.length === 0) {
                return;
            }
            
            // Sort exams by creation date (oldest to newest for chronological chart)
            publishedExams.sort((a, b) => {
                const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt);
                const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt);
                return dateA - dateB; // Oldest first for charts
            });
            
            // Prelims Chart Data
            const prelimsLabels = [];
            const csat1Data = [];
            const csat2Data = [];
            
            publishedExams.forEach(exam => {
                prelimsLabels.push(exam.name);
                // Handle missing data as 0
                csat1Data.push(exam.prelims?.csat1?.score || 0);
                csat2Data.push(exam.prelims?.csat2?.score || 0);
            });
            
            // Create Prelims Chart
            const prelimsCtx = document.getElementById('prelimsChart');
            if (prelimsCtx) {
                new Chart(prelimsCtx, {
                    type: 'line',
                    data: {
                        labels: prelimsLabels,
                        datasets: [
                            {
                                label: 'CSAT 1 Score',
                                data: csat1Data,
                                borderColor: '#3b82f6',
                                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                                tension: 0.4
                            },
                            {
                                label: 'CSAT 2 Score',
                                data: csat2Data,
                                borderColor: '#f59e0b',
                                backgroundColor: 'rgba(245, 158, 11, 0.1)',
                                tension: 0.4
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: true,
                        plugins: {
                            legend: {
                                display: true,
                                position: 'bottom'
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
                            }
                        }
                    }
                });
            }
            
            // Overall Performance Chart Data
            const overallLabels = [];
            const mainsData = [];
            const interviewData = [];
            const grandTotalData = [];
            
            publishedExams.forEach(exam => {
                overallLabels.push(exam.name);
                
                // Mains Total (merit papers only) - use 0 if not available
                if (exam.mains && exam.mains.published) {
                    const mainsTotal = FirebaseStorage.getMainsMeritTotal(exam);
                    mainsData.push(mainsTotal || 0);
                } else {
                    mainsData.push(0); // Changed from null to 0
                }
                
                // Interview - use 0 if not available
                if (exam.interview && exam.interview.published) {
                    interviewData.push(exam.interview.score || 0);
                } else {
                    interviewData.push(0); // Changed from null to 0
                }
                
                // Grand Total - use 0 if not available
                if (exam.interview && exam.interview.published && exam.mains && exam.mains.published) {
                    const finalResult = FirebaseStorage.getFinalResult(exam);
                    grandTotalData.push(finalResult.grandTotal || 0);
                } else {
                    grandTotalData.push(0); // Changed from null to 0
                }
            });
            
            // Create Overall Chart
            const overallCtx = document.getElementById('overallChart');
            if (overallCtx) {
                new Chart(overallCtx, {
                    type: 'line',
                    data: {
                        labels: overallLabels,
                        datasets: [
                            {
                                label: 'Mains Total (Merit)',
                                data: mainsData,
                                borderColor: '#10b981',
                                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                                tension: 0.4
                            },
                            {
                                label: 'Interview',
                                data: interviewData,
                                borderColor: '#8b5cf6',
                                backgroundColor: 'rgba(139, 92, 246, 0.1)',
                                tension: 0.4
                            },
                            {
                                label: 'Grand Total',
                                data: grandTotalData,
                                borderColor: '#ef4444',
                                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                                tension: 0.4,
                                borderWidth: 2
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: true,
                        plugins: {
                            legend: {
                                display: true,
                                position: 'bottom'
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
                                    text: 'Marks (out of 2025)'
                                }
                            }
                        }
                    }
                });
            }
        } catch (error) {
            console.error('Error initializing charts:', error);
        }
    }
});
