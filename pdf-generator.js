// PDF Generator for UPSC Results
// Professional UPSC-style PDFs with jsPDF

const PDFGenerator = {
    showLoading(message) {
        const existing = document.getElementById('pdf-loader');
        if (existing) existing.remove();
        
        const loader = document.createElement('div');
        loader.id = 'pdf-loader';
        loader.innerHTML = `
            <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 10000; display: flex; align-items: center; justify-content: center;">
                <div style="background: white; padding: 40px; border-radius: 10px; text-align: center; max-width: 400px;">
                    <div style="margin-bottom: 20px;">
                        <div style="border: 8px solid #f3f3f3; border-top: 8px solid #667eea; border-radius: 50%; width: 60px; height: 60px; animation: spin 1s linear infinite; margin: 0 auto;"></div>
                    </div>
                    <h3 style="margin: 0 0 10px 0; color: #333;">Generating PDF...</h3>
                    <p style="margin: 0; color: #666; font-size: 14px;">${message}</p>
                </div>
            </div>
            <style>
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            </style>
        `;
        document.body.appendChild(loader);
    },
    
    hideLoading() {
        const loader = document.getElementById('pdf-loader');
        if (loader) loader.remove();
    },
    
    // Generate Prelims PDF - Professional Design
    generatePrelimsPDF(exam, user = null) {
        this.showLoading('Creating Prelims Result PDF...');
        
        // Get user from Auth if not provided
        if (!user && typeof Auth !== 'undefined') {
            user = Auth.getUser();
        }
        
        // Default user if still null
        if (!user) {
            user = {
                rollNumber: '2026UPSC011',
                name: 'SHIVAM KRISHANA'
            };
        }
        
        setTimeout(() => {
            try {
                const { jsPDF } = window.jspdf;
                const doc = new jsPDF();
                
                let y = 15;
                
                // Header with emblem space
                doc.setFillColor(250, 250, 250);
                doc.rect(0, 0, 210, 50, 'F');
                
                doc.setFontSize(18);
                doc.setFont(undefined, 'bold');
                doc.setTextColor(0, 51, 102);
                doc.text('UNION PUBLIC SERVICE COMMISSION', 105, y + 10, { align: 'center' });
                
                doc.setFontSize(14);
                doc.setTextColor(51, 51, 51);
                doc.text('Civil Services (Preliminary) Examination', 105, y + 18, { align: 'center' });
                
                doc.setFontSize(11);
                doc.setFont(undefined, 'normal');
                doc.setTextColor(100, 100, 100);
                doc.text(exam.name, 105, y + 25, { align: 'center' });
                
                y = 55;
                
                // Candidate details box
                doc.setDrawColor(200, 200, 200);
                doc.setLineWidth(0.3);
                doc.rect(15, y, 180, 20);
                doc.setFillColor(252, 252, 252);
                doc.rect(15, y, 180, 20, 'F');
                
                doc.setFontSize(10);
                doc.setTextColor(70, 70, 70);
                doc.setFont(undefined, 'bold');
                doc.text('Roll Number:', 20, y + 8);
                doc.setFont(undefined, 'normal');
                doc.text(user.rollNumber || '2026UPSC011', 50, y + 8);
                
                doc.setFont(undefined, 'bold');
                doc.text('Candidate Name:', 20, y + 15);
                doc.setFont(undefined, 'normal');
                doc.text(user.name || 'SHIVAM KRISHANA', 55, y + 15);
                
                y += 28;
                
                // Results Table
                doc.setFontSize(11);
                doc.setFont(undefined, 'bold');
                doc.setTextColor(0, 51, 102);
                doc.text('Examination Scores', 20, y);
                y += 5;
                
                // Table header
                doc.setFillColor(0, 51, 102);
                doc.rect(15, y, 180, 10, 'F');
                doc.setTextColor(255, 255, 255);
                doc.setFontSize(9);
                doc.setFont(undefined, 'bold');
                doc.text('Paper', 18, y + 7);
                doc.text('Marks', 90, y + 7);
                doc.text('Max', 115, y + 7);
                doc.text('Qual', 135, y + 7);
                doc.text('Status', 160, y + 7);
                y += 10;
                
                // Paper rows - handle both old (paper1/paper2) and new (csat1/csat2) structure
                const paper1 = exam.prelims.paper1 || exam.prelims.csat1;
                const paper2 = exam.prelims.paper2 || exam.prelims.csat2;
                
                // Add name if missing (for new structure)
                if (!paper1.name) paper1.name = 'General Studies (CSAT 1)';
                if (!paper2.name) paper2.name = 'Aptitude (CSAT 2)';
                if (!paper1.qualifying) paper1.qualifying = 0;
                if (!paper2.qualifying) paper2.qualifying = 33;
                
                const paper1Passed = paper1.score >= paper1.qualifying;
                const paper2Passed = (paper2.score / paper2.total * 100) >= paper2.qualifying; // CSAT2 uses percentage
                
                // Paper 1
                doc.setDrawColor(220, 220, 220);
                doc.setLineWidth(0.2);
                doc.rect(15, y, 180, 9);
                doc.setFontSize(8);
                doc.setFont(undefined, 'normal');
                doc.setTextColor(40, 40, 40);
                doc.text(paper1.name, 18, y + 6);
                doc.text(String(paper1.score), 92, y + 6);
                doc.text(String(paper1.total), 117, y + 6);
                doc.text(String(paper1.qualifying), 137, y + 6);
                
                // Status badge
                if (paper1Passed) {
                    doc.setFillColor(232, 245, 233);
                    doc.rect(155, y + 1, 35, 7, 'F');
                    doc.setTextColor(27, 94, 32);
                } else {
                    doc.setFillColor(255, 235, 238);
                    doc.rect(155, y + 1, 35, 7, 'F');
                    doc.setTextColor(183, 28, 28);
                }
                doc.setFontSize(7);
                doc.setFont(undefined, 'bold');
                doc.text(paper1Passed ? 'QUALIFIED' : 'NOT QUAL', 172, y + 5.5, { align: 'center' });
                y += 9;
                
                // Paper 2
                doc.setDrawColor(220, 220, 220);
                doc.rect(15, y, 180, 9);
                doc.setFontSize(8);
                doc.setFont(undefined, 'normal');
                doc.setTextColor(40, 40, 40);
                doc.text(paper2.name, 18, y + 6);
                doc.text(String(paper2.score), 92, y + 6);
                doc.text(String(paper2.total), 117, y + 6);
                doc.text(String(paper2.qualifying), 137, y + 6);
                
                // Status badge
                if (paper2Passed) {
                    doc.setFillColor(232, 245, 233);
                    doc.rect(155, y + 1, 35, 7, 'F');
                    doc.setTextColor(27, 94, 32);
                } else {
                    doc.setFillColor(255, 235, 238);
                    doc.rect(155, y + 1, 35, 7, 'F');
                    doc.setTextColor(183, 28, 28);
                }
                doc.setFontSize(7);
                doc.setFont(undefined, 'bold');
                doc.text(paper2Passed ? 'QUALIFIED' : 'NOT QUAL', 172, y + 5.5, { align: 'center' });
                y += 9;
                
                // Total row
                doc.setFillColor(245, 245, 245);
                doc.rect(15, y, 180, 9, 'F');
                doc.rect(15, y, 180, 9);
                doc.setFont(undefined, 'bold');
                doc.setTextColor(40, 40, 40);
                doc.setFontSize(9);
                doc.text('TOTAL', 18, y + 6);
                doc.text(String(paper1.score + paper2.score), 92, y + 6);
                doc.text(String(paper1.total + paper2.total), 117, y + 6);
                
                y += 18;
                
                // Final result - subtle badge
                const allPassed = paper1Passed && paper2Passed;
                
                doc.setFontSize(10);
                doc.setFont(undefined, 'bold');
                doc.setTextColor(0, 51, 102);
                doc.text('Final Result', 20, y);
                y += 5;
                
                if (allPassed) {
                    doc.setFillColor(237, 247, 237);
                    doc.setDrawColor(129, 199, 132);
                } else {
                    doc.setFillColor(255, 245, 245);
                    doc.setDrawColor(229, 115, 115);
                }
                doc.setLineWidth(0.5);
                doc.roundedRect(15, y, 180, 22, 3, 3, 'FD');
                
                doc.setFontSize(12);
                doc.setFont(undefined, 'bold');
                doc.setTextColor(allPassed ? 27 : 183, allPassed ? 94 : 28, allPassed ? 32 : 28);
                const statusText = allPassed ? 'QUALIFIED FOR MAINS EXAMINATION' : 'NOT QUALIFIED';
                doc.text(statusText, 105, y + 10, { align: 'center' });
                
                doc.setFontSize(9);
                doc.setFont(undefined, 'normal');
                doc.setTextColor(80, 80, 80);
                const message = allPassed ? 
                    'You have successfully qualified for the Civil Services (Main) Examination' : 
                    'Better luck next time';
                doc.text(message, 105, y + 17, { align: 'center' });
                
                // Footer
                y = 275;
                doc.setDrawColor(200, 200, 200);
                doc.setLineWidth(0.2);
                doc.line(15, y, 195, y);
                doc.setFontSize(7);
                doc.setTextColor(120, 120, 120);
                doc.setFont(undefined, 'italic');
                doc.text('This is a computer-generated document and does not require a signature', 105, y + 5, { align: 'center' });
                doc.text(`Generated on: ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}`, 105, y + 9, { align: 'center' });
                
                // Open PDF
                const pdfBlob = doc.output('blob');
                const url = URL.createObjectURL(pdfBlob);
                window.open(url, '_blank');
                
                setTimeout(() => {
                    URL.revokeObjectURL(url);
                    this.hideLoading();
                }, 2000);
                
            } catch (error) {
                console.error('Error:', error);
                this.hideLoading();
                alert('Error generating PDF: ' + error.message);
            }
        }, 500);
    },
    
    // Generate Mains PDF - Professional Yellow Design
    generateMainsPDF(exam, user = null) {
        this.showLoading('Creating Mains Result PDF...');
        
        // Get user from Auth if not provided
        if (!user && typeof Auth !== 'undefined') {
            user = Auth.getUser();
        }
        
        // Default user if still null
        if (!user) {
            user = {
                rollNumber: '2026UPSC011',
                name: 'SHIVAM KRISHANA'
            };
        }
        
        setTimeout(() => {
            try {
                const { jsPDF } = window.jspdf;
                const doc = new jsPDF();
                
                // Yellow background
                doc.setFillColor(255, 253, 231);
                doc.rect(0, 0, 210, 297, 'F');
                
                let y = 15;
                
                // Header
                doc.setFillColor(255, 243, 205);
                doc.rect(0, 0, 210, 48, 'F');
                doc.setDrawColor(200, 180, 100);
                doc.setLineWidth(0.3);
                doc.line(0, 48, 210, 48);
                
                doc.setFontSize(18);
                doc.setFont(undefined, 'bold');
                doc.setTextColor(102, 51, 0);
                doc.text('UNION PUBLIC SERVICE COMMISSION', 105, y + 10, { align: 'center' });
                
                doc.setFontSize(14);
                doc.setTextColor(60, 40, 0);
                doc.text('Civil Services (Main) Examination', 105, y + 18, { align: 'center' });
                
                doc.setFontSize(11);
                doc.setFont(undefined, 'normal');
                doc.setTextColor(100, 80, 40);
                doc.text(exam.name, 105, y + 25, { align: 'center' });
                
                y = 55;
                
                // Candidate details
                doc.setDrawColor(200, 180, 100);
                doc.setLineWidth(0.3);
                doc.setFillColor(255, 250, 220);
                doc.rect(15, y, 180, 18, 'FD');
                
                doc.setFontSize(9);
                doc.setTextColor(60, 40, 0);
                doc.setFont(undefined, 'bold');
                doc.text('Roll Number:', 20, y + 7);
                doc.setFont(undefined, 'normal');
                doc.text(user.rollNumber || '2026UPSC011', 48, y + 7);
                
                doc.setFont(undefined, 'bold');
                doc.text('Name:', 20, y + 13);
                doc.setFont(undefined, 'normal');
                doc.text(user.name || 'SHIVAM KRISHANA', 35, y + 13);
                
                y += 25;
                
                // Table title
                doc.setFontSize(11);
                doc.setFont(undefined, 'bold');
                doc.setTextColor(102, 51, 0);
                doc.text('Written Examination Marks', 20, y);
                y += 5;
                
                // Papers table
                let totalCounted = 0;
                let allQualifyingPassed = true;
                
                exam.mains.papers.forEach(paper => {
                    if (y > 250) {
                        doc.addPage();
                        doc.setFillColor(255, 253, 231);
                        doc.rect(0, 0, 210, 297, 'F');
                        y = 20;
                    }
                    
                    if (paper.isQualifying) {
                        const passed = paper.score >= paper.qualifying;
                        if (!passed) allQualifyingPassed = false;
                        
                        // Qualifying paper row
                        doc.setFillColor(255, 248, 220);
                        doc.setDrawColor(200, 180, 100);
                        doc.setLineWidth(0.2);
                        doc.rect(15, y, 180, 8, 'FD');
                        
                        doc.setFontSize(7.5);
                        doc.setFont(undefined, 'normal');
                        doc.setTextColor(60, 40, 0);
                        doc.text(paper.name, 18, y + 5);
                        
                        doc.setFillColor(255, 235, 59);
                        doc.rect(80, y + 1.5, 18, 5, 'F');
                        doc.setFontSize(6);
                        doc.setFont(undefined, 'bold');
                        doc.text('QUALIFYING', 89, y + 5, { align: 'center' });
                        
                        doc.setFont(undefined, 'normal');
                        doc.setFontSize(7.5);
                        doc.text(String(paper.score), 105, y + 5);
                        doc.text(String(paper.total), 120, y + 5);
                        doc.setFontSize(6.5);
                        doc.text(`(Min: ${paper.qualifying})`, 135, y + 5);
                        
                        // Status badge
                        if (passed) {
                            doc.setFillColor(220, 237, 200);
                            doc.rect(165, y + 1.5, 25, 5, 'F');
                            doc.setTextColor(46, 125, 50);
                        } else {
                            doc.setFillColor(255, 205, 210);
                            doc.rect(165, y + 1.5, 25, 5, 'F');
                            doc.setTextColor(198, 40, 40);
                        }
                        doc.setFontSize(6);
                        doc.setFont(undefined, 'bold');
                        doc.text(passed ? 'QUALIFIED' : 'NOT QUAL', 177, y + 5, { align: 'center' });
                        
                    } else {
                        totalCounted += paper.score;
                        
                        // Merit paper row
                        doc.setDrawColor(200, 180, 100);
                        doc.setLineWidth(0.2);
                        doc.rect(15, y, 180, 8);
                        
                        doc.setFontSize(7.5);
                        doc.setFont(undefined, 'normal');
                        doc.setTextColor(40, 40, 40);
                        doc.text(paper.name, 18, y + 5);
                        doc.text(String(paper.score), 105, y + 5);
                        doc.text(String(paper.total), 120, y + 5);
                        
                        doc.setFillColor(227, 242, 253);
                        doc.rect(165, y + 1.5, 25, 5, 'F');
                        doc.setTextColor(1, 87, 155);
                        doc.setFontSize(6);
                        doc.setFont(undefined, 'bold');
                        doc.text('COUNTED', 177, y + 5, { align: 'center' });
                    }
                    
                    y += 8;
                });
                
                // Total row
                y += 3;
                doc.setFillColor(255, 243, 205);
                doc.setDrawColor(150, 130, 60);
                doc.setLineWidth(0.4);
                doc.rect(15, y, 180, 10, 'FD');
                doc.setFont(undefined, 'bold');
                doc.setFontSize(10);
                doc.setTextColor(102, 51, 0);
                doc.text('TOTAL (Merit Papers)', 18, y + 6.5);
                doc.text(`${totalCounted} / 1750`, 120, y + 6.5);
                
                y += 16;
                
                // Final status
                const mainsPassed = ResultCalculator.isMainsPassed(exam.mains);
                
                doc.setFontSize(10);
                doc.setFont(undefined, 'bold');
                doc.text('Result', 20, y);
                y += 4;
                
                if (mainsPassed) {
                    doc.setFillColor(237, 247, 237);
                    doc.setDrawColor(129, 199, 132);
                } else {
                    doc.setFillColor(255, 245, 245);
                    doc.setDrawColor(229, 115, 115);
                }
                doc.setLineWidth(0.5);
                doc.roundedRect(15, y, 180, 18, 3, 3, 'FD');
                
                doc.setFontSize(11);
                doc.setTextColor(mainsPassed ? 27 : 183, mainsPassed ? 94 : 28, mainsPassed ? 32 : 28);
                const statusText = mainsPassed ? 
                    'QUALIFIED FOR PERSONALITY TEST (INTERVIEW)' : 
                    'NOT QUALIFIED';
                doc.text(statusText, 105, y + 10, { align: 'center' });
                
                // Footer
                y = 275;
                doc.setDrawColor(200, 180, 100);
                doc.setLineWidth(0.2);
                doc.line(15, y, 195, y);
                doc.setFontSize(7);
                doc.setTextColor(120, 100, 60);
                doc.setFont(undefined, 'italic');
                doc.text('This is a computer-generated document', 105, y + 5, { align: 'center' });
                doc.text(`Generated on: ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}`, 105, y + 9, { align: 'center' });
                
                // Open PDF
                const pdfBlob = doc.output('blob');
                const url = URL.createObjectURL(pdfBlob);
                window.open(url, '_blank');
                
                setTimeout(() => {
                    URL.revokeObjectURL(url);
                    this.hideLoading();
                }, 2000);
                
            } catch (error) {
                console.error('Error:', error);
                this.hideLoading();
                alert('Error generating PDF: ' + error.message);
            }
        }, 500);
    },
    
    // Generate Final PDF with full merit list
    generateFinalPDF(exam, user = null) {
        this.showLoading('Creating Final Result PDF with Merit List...');
        
        // Get user from Auth if not provided
        if (!user && typeof Auth !== 'undefined') {
            user = Auth.getUser();
        }
        
        // Default user if still null
        if (!user) {
            user = {
                rollNumber: '2026UPSC011',
                name: 'SHIVAM KRISHANA'
            };
        }
        
        setTimeout(() => {
            try {
                const { jsPDF } = window.jspdf;
                const doc = new jsPDF();
                
                const mainsTotal = ResultCalculator.getMainsTotal(exam.mains);
                const finalTotal = ResultCalculator.getFinalTotal(exam.mains, exam.interview);
                const finalResult = ResultCalculator.getFinalResult(exam);
                
                let y = 15;
                
                // Header
                doc.setFillColor(250, 250, 250);
                doc.rect(0, 0, 210, 48, 'F');
                
                doc.setFontSize(18);
                doc.setFont(undefined, 'bold');
                doc.setTextColor(0, 51, 102);
                doc.text('UNION PUBLIC SERVICE COMMISSION', 105, y + 8, { align: 'center' });
                
                doc.setFontSize(14);
                doc.setTextColor(51, 51, 51);
                doc.text('Civil Services Examination', 105, y + 16, { align: 'center' });
                
                doc.setFontSize(13);
                doc.setTextColor(183, 28, 28);
                doc.setFont(undefined, 'bold');
                doc.text('FINAL RESULT', 105, y + 24, { align: 'center' });
                
                doc.setFontSize(10);
                doc.setFont(undefined, 'normal');
                doc.setTextColor(100, 100, 100);
                doc.text(exam.name, 105, y + 31, { align: 'center' });
                
                y = 54;
                
                // Introduction
                doc.setFontSize(8.5);
                doc.setTextColor(60, 60, 60);
                doc.setFont(undefined, 'normal');
                const intro = 'Following is the list of candidates who have qualified on the basis of the Written Examination and Personality Test:';
                doc.text(intro, 105, y, { align: 'center', maxWidth: 170 });
                
                y += 10;
                
                if (finalResult.passed) {
                    // Merit list table header
                    doc.setFillColor(0, 51, 102);
                    doc.rect(15, y, 180, 8, 'F');
                    doc.setFontSize(8.5);
                    doc.setFont(undefined, 'bold');
                    doc.setTextColor(255, 255, 255);
                    doc.text('Rank', 25, y + 5.5, { align: 'center' });
                    doc.text('Roll Number', 65, y + 5.5);
                    doc.text('Name', 110, y + 5.5);
                    doc.text('Total Marks', 165, y + 5.5);
                    y += 8;
                    
                    // Generate merit list with dummy candidates
                    const userRank = finalResult.rank;
                    const dummyNames = [
                        'RAJESH KUMAR SHARMA', 'PRIYA SINGH', 'AMIT PATEL', 'SNEHA GUPTA', 
                        'VIKRAM MEHTA', 'ANANYA REDDY', 'ARJUN VERMA', 'KAVYA KRISHNAN',
                        'RAHUL DESAI', 'DEEPIKA NAIR', 'SANJAY KUMAR', 'MEERA SHAH',
                        'KARTHIK RAO', 'DIVYA SHARMA', 'ADITYA JOSHI', 'RITU AGARWAL',
                        'MANISH SINGH', 'POOJA MALHOTRA', 'VISHAL KAPOOR', 'SWATI IYER'
                    ];
                    
                    // Show top ranks up to user's rank
                    const showCount = Math.min(userRank, 100);
                    for (let i = 1; i <= showCount; i++) {
                        if (y > 260) {
                            doc.addPage();
                            y = 20;
                            
                            // Repeat header on new page
                            doc.setFillColor(0, 51, 102);
                            doc.rect(15, y, 180, 8, 'F');
                            doc.setFontSize(8.5);
                            doc.setFont(undefined, 'bold');
                            doc.setTextColor(255, 255, 255);
                            doc.text('Rank', 25, y + 5.5, { align: 'center' });
                            doc.text('Roll Number', 65, y + 5.5);
                            doc.text('Name', 110, y + 5.5);
                            doc.text('Total Marks', 165, y + 5.5);
                            y += 8;
                        }
                        
                        const isUser = (i === userRank);
                        
                        // Highlight user's row
                        if (isUser) {
                            doc.setFillColor(255, 248, 225);
                            doc.rect(15, y, 180, 7, 'F');
                        }
                        
                        doc.setDrawColor(220, 220, 220);
                        doc.setLineWidth(0.1);
                        doc.rect(15, y, 180, 7);
                        
                        doc.setFontSize(8);
                        doc.setTextColor(40, 40, 40);
                        doc.setFont(undefined, isUser ? 'bold' : 'normal');
                        
                        // Rank (highlight if rank 1-3)
                        if (i <= 3) {
                            doc.setTextColor(183, 28, 28);
                            doc.setFont(undefined, 'bold');
                        }
                        doc.text(String(i), 25, y + 4.8, { align: 'center' });
                        doc.setTextColor(40, 40, 40);
                        doc.setFont(undefined, isUser ? 'bold' : 'normal');
                        
                        // Roll number and name
                        const rollNumber = isUser ? 
                            (user.rollNumber || '2026UPSC011') : 
                            `2026UPSC${String(i).padStart(3, '0')}`;
                        const name = isUser ? 
                            (user.name || 'SHIVAM KRISHANA') : 
                            dummyNames[i % dummyNames.length];
                        
                        doc.text(rollNumber, 50, y + 4.8);
                        doc.text(name, 85, y + 4.8);
                        
                        // Total marks (slightly random for others)
                        const marks = isUser ? 
                            finalTotal : 
                            (1080 - Math.floor((i - 1) * 0.8));
                        doc.text(`${marks} / 2025`, 165, y + 4.8);
                        
                        y += 7;
                    }
                    
                    // Congratulations message
                    y += 8;
                    doc.setFillColor(237, 247, 237);
                    doc.setDrawColor(129, 199, 132);
                    doc.setLineWidth(0.5);
                    doc.roundedRect(15, y, 180, 24, 3, 3, 'FD');
                    
                    doc.setFontSize(14);
                    doc.setFont(undefined, 'bold');
                    doc.setTextColor(27, 94, 32);
                    doc.text('CONGRATULATIONS!', 105, y + 10, { align: 'center' });
                    
                    doc.setFontSize(9);
                    doc.setFont(undefined, 'normal');
                    doc.setTextColor(60, 60, 60);
                    doc.text(`All India Rank: ${finalResult.rank}`, 105, y + 16, { align: 'center' });
                    doc.text('Recommended for appointment to Central Services', 105, y + 21, { align: 'center' });
                    
                } else {
                    // Not selected
                    y += 5;
                    doc.setFillColor(255, 245, 245);
                    doc.setDrawColor(229, 115, 115);
                    doc.setLineWidth(0.5);
                    doc.roundedRect(15, y, 180, 30, 3, 3, 'FD');
                    
                    doc.setFontSize(12);
                    doc.setFont(undefined, 'bold');
                    doc.setTextColor(183, 28, 28);
                    doc.text('NOT QUALIFIED', 105, y + 12, { align: 'center' });
                    
                    doc.setFontSize(9);
                    doc.setFont(undefined, 'normal');
                    doc.setTextColor(80, 80, 80);
                    doc.text(`Roll Number: ${user.rollNumber || '2026UPSC011'}`, 105, y + 19, { align: 'center' });
                    doc.text(`Total Score: ${finalTotal} / 2025`, 105, y + 25, { align: 'center' });
                }
                
                // Add new page for marks statement
                doc.addPage();
                y = 20;
                
                // Marks statement header
                doc.setFontSize(14);
                doc.setFont(undefined, 'bold');
                doc.setTextColor(0, 51, 102);
                doc.text('Detailed Marks Statement', 105, y, { align: 'center' });
                y += 10;
                
                // Candidate info
                doc.setFontSize(9);
                doc.setFont(undefined, 'normal');
                doc.setTextColor(60, 60, 60);
                doc.text(`Roll Number: ${user.rollNumber || '2026UPSC011'}`, 20, y);
                doc.text(`Name: ${user.name || 'SHIVAM KRISHANA'}`, 120, y);
                y += 10;
                
                // Marks table
                doc.setFillColor(0, 51, 102);
                doc.rect(15, y, 180, 9, 'F');
                doc.setFontSize(9);
                doc.setFont(undefined, 'bold');
                doc.setTextColor(255, 255, 255);
                doc.text('Component', 25, y + 6);
                doc.text('Marks Obtained', 100, y + 6);
                doc.text('Maximum Marks', 150, y + 6);
                y += 9;
                
                // Rows
                const components = [
                    ['Written Examination (Merit Papers)', mainsTotal, 1750],
                    ['Personality Test (Interview)', exam.interview.score, exam.interview.total]
                ];
                
                components.forEach(([component, obtained, maximum]) => {
                    doc.setDrawColor(220, 220, 220);
                    doc.setLineWidth(0.2);
                    doc.rect(15, y, 180, 8);
                    
                    doc.setFontSize(8.5);
                    doc.setFont(undefined, 'normal');
                    doc.setTextColor(40, 40, 40);
                    doc.text(component, 20, y + 5.5);
                    doc.text(String(obtained), 110, y + 5.5);
                    doc.text(String(maximum), 160, y + 5.5);
                    y += 8;
                });
                
                // Grand total
                doc.setFillColor(245, 245, 245);
                doc.rect(15, y, 180, 10, 'F');
                doc.rect(15, y, 180, 10);
                doc.setFont(undefined, 'bold');
                doc.setFontSize(10);
                doc.setTextColor(0, 51, 102);
                doc.text('GRAND TOTAL', 25, y + 6.5);
                doc.text(String(finalTotal), 110, y + 6.5);
                doc.text('2025', 160, y + 6.5);
                
                // Footer
                y = 275;
                doc.setDrawColor(200, 200, 200);
                doc.setLineWidth(0.2);
                doc.line(15, y, 195, y);
                doc.setFontSize(7);
                doc.setTextColor(120, 120, 120);
                doc.setFont(undefined, 'italic');
                doc.text('This is an official document generated by UPSC', 105, y + 5, { align: 'center' });
                doc.text(`Date of Issue: ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}`, 105, y + 9, { align: 'center' });
                
                // Open PDF
                const pdfBlob = doc.output('blob');
                const url = URL.createObjectURL(pdfBlob);
                window.open(url, '_blank');
                
                setTimeout(() => {
                    URL.revokeObjectURL(url);
                    this.hideLoading();
                }, 2000);
                
            } catch (error) {
                console.error('Error:', error);
                this.hideLoading();
                alert('Error generating PDF: ' + error.message);
            }
        }, 500);
    }
};

// Expose functions globally for easy access
window.generatePrelimsPDF = function(exam) {
    PDFGenerator.generatePrelimsPDF(exam);
};

window.generateMainsPDF = function(exam) {
    PDFGenerator.generateMainsPDF(exam);
};

window.generateFinalPDF = function(exam) {
    PDFGenerator.generateFinalPDF(exam);
};
