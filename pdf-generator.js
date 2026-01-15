// PDF Generator for UPSC Results
// Uses jsPDF native drawing for 100% reliability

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
    
    // Generate Prelims PDF using jsPDF
    generatePrelimsPDF(exam, user) {
        this.showLoading('Creating Prelims Result PDF...');
        
        setTimeout(() => {
            try {
                const { jsPDF } = window.jspdf;
                const doc = new jsPDF();
                
                let y = 20;
                
                // Header
                doc.setFontSize(16);
                doc.setFont(undefined, 'bold');
                doc.text('UNION PUBLIC SERVICE COMMISSION', 105, y, { align: 'center' });
                y += 8;
                
                doc.setFontSize(14);
                doc.text('CIVIL SERVICES (PRELIMINARY) EXAMINATION', 105, y, { align: 'center' });
                y += 8;
                
                doc.setFontSize(12);
                doc.setFont(undefined, 'normal');
                doc.text(exam.name, 105, y, { align: 'center' });
                y += 10;
                
                // Line
                doc.setLineWidth(0.5);
                doc.line(20, y, 190, y);
                y += 10;
                
                // Candidate Info
                doc.setFontSize(11);
                doc.setFont(undefined, 'bold');
                doc.text('Roll Number:', 20, y);
                doc.setFont(undefined, 'normal');
                doc.text(user.rollNumber || '2026UPSC011', 60, y);
                y += 7;
                
                doc.setFont(undefined, 'bold');
                doc.text('Name:', 20, y);
                doc.setFont(undefined, 'normal');
                doc.text(user.name || 'SHIVAM KRISHANA', 60, y);
                y += 12;
                
                // Table Header
                doc.setFillColor(240, 240, 240);
                doc.rect(20, y, 170, 8, 'F');
                doc.rect(20, y, 170, 8);
                doc.setFont(undefined, 'bold');
                doc.setFontSize(10);
                doc.text('Paper', 25, y + 5);
                doc.text('Obtained', 95, y + 5);
                doc.text('Maximum', 115, y + 5);
                doc.text('Qualifying', 140, y + 5);
                doc.text('Status', 170, y + 5);
                y += 8;
                
                // Paper 1
                const paper1 = exam.prelims.paper1;
                const paper1Passed = paper1.score >= paper1.qualifying;
                
                doc.setFont(undefined, 'normal');
                doc.rect(20, y, 170, 8);
                doc.setFontSize(9);
                doc.text(paper1.name, 22, y + 5);  // Full name, no truncation
                doc.setFontSize(10);
                doc.text(String(paper1.score), 97, y + 5);
                doc.text(String(paper1.total), 117, y + 5);
                doc.text(String(paper1.qualifying), 143, y + 5);
                doc.setTextColor(paper1Passed ? 0 : 255, paper1Passed ? 128 : 0, 0);
                doc.setFont(undefined, 'bold');
                doc.setFontSize(7);
                doc.text(paper1Passed ? 'QUALIFIED' : 'NOT QUAL', 168, y + 5);
                doc.setFontSize(10);
                y += 8;
                
                // Paper 2
                const paper2 = exam.prelims.paper2;
                const paper2Passed = paper2.score >= paper2.qualifying;
                
                doc.setTextColor(0, 0, 0);
                doc.setFont(undefined, 'normal');
                doc.rect(20, y, 170, 8);
                doc.setFontSize(9);
                doc.text(paper2.name, 22, y + 5);  // Full name, no truncation
                doc.setFontSize(10);
                doc.text(String(paper2.score), 97, y + 5);
                doc.text(String(paper2.total), 117, y + 5);
                doc.text(String(paper2.qualifying), 143, y + 5);
                doc.setTextColor(paper2Passed ? 0 : 255, paper2Passed ? 128 : 0, 0);
                doc.setFont(undefined, 'bold');
                doc.setFontSize(7);
                doc.text(paper2Passed ? 'QUALIFIED' : 'NOT QUAL', 168, y + 5);
                doc.setFontSize(10);
                y += 8;
                
                // Total
                doc.setTextColor(0, 0, 0);
                doc.setFillColor(249, 249, 249);
                doc.rect(20, y, 170, 8, 'FD');
                doc.setFont(undefined, 'bold');
                doc.setFontSize(9);
                doc.text('TOTAL', 22, y + 5);
                doc.setFontSize(10);
                doc.text(String(paper1.score + paper2.score), 97, y + 5);
                doc.text(String(paper1.total + paper2.total), 117, y + 5);
                y += 15;
                
                // Final Status Box
                const allPassed = paper1Passed && paper2Passed;
                doc.setLineWidth(2);
                doc.setDrawColor(allPassed ? 0 : 255, allPassed ? 128 : 0, 0);
                doc.setFillColor(allPassed ? 232 : 255, allPassed ? 245 : 235, allPassed ? 233 : 238);
                doc.rect(20, y, 170, 25, 'FD');
                
                doc.setFontSize(14);
                doc.setFont(undefined, 'bold');
                doc.setTextColor(allPassed ? 0 : 200, allPassed ? 100 : 0, 0);
                const statusText = allPassed ? 'QUALIFIED FOR MAINS EXAMINATION' : 'NOT QUALIFIED';
                doc.text(statusText, 105, y + 12, { align: 'center' });
                
                doc.setFontSize(10);
                doc.setFont(undefined, 'normal');
                const message = allPassed ? 
                    'You have successfully qualified for the Mains Examination.' : 
                    'Better luck next time.';
                doc.text(message, 105, y + 20, { align: 'center' });
                
                // Footer
                doc.setTextColor(100, 100, 100);
                doc.setFontSize(8);
                doc.text('This is a computer-generated result. No signature is required.', 105, 270, { align: 'center' });
                doc.text(`Generated on: ${new Date().toLocaleDateString('en-IN')}`, 105, 275, { align: 'center' });
                
                // Save and open
                const pdfBlob = doc.output('blob');
                const url = URL.createObjectURL(pdfBlob);
                const newWindow = window.open(url, '_blank');
                
                if (!newWindow) {
                    alert('Please allow popups to view PDF');
                    doc.save(`Prelims_Result_${user.rollNumber || '2026UPSC011'}.pdf`);
                }
                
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
    
    // Generate Mains PDF
    generateMainsPDF(exam, user) {
        this.showLoading('Creating Mains Result PDF...');
        
        setTimeout(() => {
            try {
                const { jsPDF } = window.jspdf;
                const doc = new jsPDF();
                
                // Yellow background
                doc.setFillColor(255, 250, 205);
                doc.rect(0, 0, 210, 297, 'F');
                
                let y = 20;
                
                // Header
                doc.setFontSize(16);
                doc.setFont(undefined, 'bold');
                doc.setTextColor(0, 0, 0);
                doc.text('UNION PUBLIC SERVICE COMMISSION', 105, y, { align: 'center' });
                y += 8;
                
                doc.setFontSize(14);
                doc.text('CIVIL SERVICES (MAIN) EXAMINATION', 105, y, { align: 'center' });
                y += 8;
                
                doc.setFontSize(12);
                doc.setFont(undefined, 'normal');
                doc.text(exam.name, 105, y, { align: 'center' });
                y += 10;
                
                doc.setLineWidth(0.5);
                doc.line(20, y, 190, y);
                y += 10;
                
                // Candidate Info
                doc.setFontSize(11);
                doc.setFont(undefined, 'bold');
                doc.text('Roll Number:', 20, y);
                doc.setFont(undefined, 'normal');
                doc.text(user.rollNumber || '2026UPSC011', 60, y);
                y += 7;
                
                doc.setFont(undefined, 'bold');
                doc.text('Name:', 20, y);
                doc.setFont(undefined, 'normal');
                doc.text(user.name || 'SHIVAM KRISHANA', 60, y);
                y += 12;
                
                // Table
                let totalCounted = 0;
                let allQualifyingPassed = true;
                
                exam.mains.papers.forEach(paper => {
                    if (y > 250) {
                        doc.addPage();
                        doc.setFillColor(255, 250, 205);
                        doc.rect(0, 0, 210, 297, 'F');
                        y = 20;
                    }
                    
                    doc.setFontSize(8);
                    
                    if (paper.isQualifying) {
                        const passed = paper.score >= paper.qualifying;
                        if (!passed) allQualifyingPassed = false;
                        
                        doc.setFillColor(255, 243, 205);
                        doc.rect(20, y, 170, 8, 'F');
                        doc.rect(20, y, 170, 8);
                        
                        doc.setFont(undefined, 'normal');
                        // Use smaller font for paper name to fit brackets
                        doc.setFontSize(7);
                        doc.text(paper.name, 22, y + 5);
                        doc.setFontSize(8);
                        doc.setFont(undefined, 'bold');
                        doc.text('[QUAL]', 85, y + 5);
                        doc.setFont(undefined, 'normal');
                        doc.text(String(paper.score), 105, y + 5);
                        doc.text(`${paper.total}`, 120, y + 5);
                        doc.text(`(Min:${paper.qualifying})`, 133, y + 5);
                        doc.setTextColor(passed ? 0 : 255, passed ? 128 : 0, 0);
                        doc.setFont(undefined, 'bold');
                        doc.setFontSize(6);
                        doc.text(passed ? 'QUALIFIED' : 'NOT QUAL', 167, y + 5);
                        doc.setTextColor(0, 0, 0);
                    } else {
                        totalCounted += paper.score;
                        
                        doc.rect(20, y, 170, 8);
                        doc.setFont(undefined, 'normal');
                        doc.setFontSize(7);
                        doc.text(paper.name, 22, y + 5);
                        doc.setFontSize(8);
                        doc.text(String(paper.score), 105, y + 5);
                        doc.text(String(paper.total), 120, y + 5);
                        doc.setTextColor(0, 100, 200);
                        doc.setFont(undefined, 'bold');
                        doc.setFontSize(6);
                        doc.text('COUNTED', 167, y + 5);
                        doc.setTextColor(0, 0, 0);
                    }
                    
                    y += 8;
                });
                
                // Total
                y += 5;
                doc.setFillColor(230, 230, 230);
                doc.rect(20, y, 170, 10, 'FD');
                doc.setFont(undefined, 'bold');
                doc.setFontSize(11);
                doc.text('TOTAL (Counted Papers)', 25, y + 7);
                doc.text(`${totalCounted} / 1750`, 120, y + 7);
                y += 15;
                
                // Status
                const mainsPassed = ResultCalculator.isMainsPassed(exam.mains);
                doc.setLineWidth(2);
                doc.setDrawColor(mainsPassed ? 0 : 255, mainsPassed ? 128 : 0, 0);
                doc.setFillColor(mainsPassed ? 232 : 255, mainsPassed ? 245 : 235, mainsPassed ? 233 : 238);
                doc.rect(20, y, 170, 20, 'FD');
                
                doc.setFontSize(12);
                doc.setTextColor(mainsPassed ? 0 : 200, mainsPassed ? 100 : 0, 0);
                const statusText = mainsPassed ? 
                    'QUALIFIED FOR PERSONALITY TEST (INTERVIEW)' : 
                    'NOT QUALIFIED';
                doc.text(statusText, 105, y + 12, { align: 'center' });
                
                // Footer
                doc.setTextColor(100, 100, 100);
                doc.setFontSize(8);
                doc.text('Generated on: ' + new Date().toLocaleDateString('en-IN'), 105, 285, { align: 'center' });
                
                // Open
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
    
    // Generate Final PDF
    generateFinalPDF(exam, user) {
        this.showLoading('Creating Final Result PDF with Rank...');
        
        setTimeout(() => {
            try {
                const { jsPDF } = window.jspdf;
                const doc = new jsPDF();
                
                const mainsTotal = ResultCalculator.getMainsTotal(exam.mains);
                const finalTotal = ResultCalculator.getFinalTotal(exam.mains, exam.interview);
                const finalResult = ResultCalculator.getFinalResult(exam);
                
                let y = 20;
                
                // Header
                doc.setFontSize(16);
                doc.setFont(undefined, 'bold');
                doc.text('UNION PUBLIC SERVICE COMMISSION', 105, y, { align: 'center' });
                y += 8;
                
                doc.setFontSize(14);
                doc.text('CIVIL SERVICES EXAMINATION - FINAL RESULT', 105, y, { align: 'center' });
                y += 8;
                
                doc.setFontSize(12);
                doc.setFont(undefined, 'normal');
                doc.text(exam.name, 105, y, { align: 'center' });
                y += 15;
                
                if (finalResult.passed) {
                    // Selected Box
                    doc.setFillColor(76, 175, 80);
                    doc.rect(20, y, 170, 10, 'F');
                    doc.setTextColor(255, 255, 255);
                    doc.setFont(undefined, 'bold');
                    doc.setFontSize(14);
                    doc.text('SELECTED CANDIDATES', 105, y + 7, { align: 'center' });
                    y += 15;
                    
                    // Table Header
                    doc.setTextColor(0, 0, 0);
                    doc.setFillColor(240, 240, 240);
                    doc.rect(20, y, 170, 8, 'FD');
                    doc.setFontSize(10);
                    doc.text('Rank', 35, y + 5);
                    doc.text('Roll Number', 70, y + 5);
                    doc.text('Name', 120, y + 5);
                    doc.text('Total Marks', 165, y + 5);
                    y += 8;
                    
                    // Candidate Row
                    doc.rect(20, y, 170, 10);
                    doc.setFont(undefined, 'bold');
                    doc.setFontSize(14);
                    doc.setTextColor(211, 47, 47);
                    doc.text(String(finalResult.rank || 'N/A'), 35, y + 7);
                    doc.setTextColor(0, 0, 0);
                    doc.setFontSize(10);
                    doc.text(user.rollNumber || '2026UPSC011', 70, y + 7);
                    doc.text(user.name || 'SHIVAM KRISHANA', 120, y + 7);
                    doc.text(`${finalTotal} / 2025`, 165, y + 7);
                    y += 15;
                    
                    // Congratulations
                    doc.setFillColor(232, 245, 233);
                    doc.rect(20, y, 170, 30, 'F');
                    doc.setFontSize(16);
                    doc.setFont(undefined, 'bold');
                    doc.setTextColor(46, 125, 50);
                    doc.text('CONGRATULATIONS!', 105, y + 12, { align: 'center' });
                    doc.setFontSize(12);
                    doc.text(`All India Rank: ${finalResult.rank}`, 105, y + 22, { align: 'center' });
                    y += 35;
                    
                } else {
                    // Not Selected
                    doc.setFillColor(244, 67, 54);
                    doc.rect(20, y, 170, 10, 'F');
                    doc.setTextColor(255, 255, 255);
                    doc.setFont(undefined, 'bold');
                    doc.setFontSize(14);
                    doc.text('RESULT STATUS', 105, y + 7, { align: 'center' });
                    y += 15;
                    
                    doc.setTextColor(0, 0, 0);
                    doc.setFont(undefined, 'normal');
                    doc.setFontSize(10);
                    doc.text(`Roll Number: ${user.rollNumber || '2026UPSC011'}`, 105, y, { align: 'center' });
                    y += 7;
                    doc.text(user.name || 'SHIVAM KRISHANA', 105, y, { align: 'center' });
                    y += 12;
                    
                    doc.setFillColor(255, 235, 238);
                    doc.rect(20, y, 170, 20, 'F');
                    doc.setFont(undefined, 'bold');
                    doc.setFontSize(16);
                    doc.setTextColor(198, 40, 40);
                    doc.text('NOT QUALIFIED', 105, y + 10, { align: 'center' });
                    doc.setFont(undefined, 'normal');
                    doc.setFontSize(10);
                    doc.text(`Total Score: ${finalTotal} / 2025`, 105, y + 17, { align: 'center' });
                    y += 25;
                }
                
                // Marks Statement
                y += 10;
                doc.setTextColor(0, 0, 0);
                doc.setFont(undefined, 'bold');
                doc.setFontSize(12);
                doc.text('Detailed Marks Statement', 105, y, { align: 'center' });
                y += 8;
                
                // Table
                doc.setFillColor(240, 240, 240);
                doc.rect(20, y, 170, 8, 'FD');
                doc.setFontSize(10);
                doc.text('Component', 30, y + 5);
                doc.text('Marks Obtained', 100, y + 5);
                doc.text('Maximum Marks', 150, y + 5);
                y += 8;
                
                doc.setFont(undefined, 'normal');
                doc.rect(20, y, 170, 8);
                doc.text('Written Examination (Merit Papers)', 30, y + 5);
                doc.text(String(mainsTotal), 110, y + 5);
                doc.text('1750', 160, y + 5);
                y += 8;
                
                doc.rect(20, y, 170, 8);
                doc.text('Personality Test (Interview)', 30, y + 5);
                doc.text(String(exam.interview.score), 110, y + 5);
                doc.text(String(exam.interview.total), 160, y + 5);
                y += 8;
                
                doc.setFillColor(230, 230, 230);
                doc.rect(20, y, 170, 10, 'FD');
                doc.setFont(undefined, 'bold');
                doc.setFontSize(11);
                doc.text('GRAND TOTAL', 30, y + 7);
                doc.text(String(finalTotal), 110, y + 7);
                doc.text('2025', 160, y + 7);
                
                // Footer
                doc.setTextColor(100, 100, 100);
                doc.setFont(undefined, 'normal');
                doc.setFontSize(8);
                doc.text('This is a computer-generated result. No signature is required.', 105, 270, { align: 'center' });
                doc.text(`Generated on: ${new Date().toLocaleDateString('en-IN')} at ${new Date().toLocaleTimeString('en-IN')}`, 105, 275, { align: 'center' });
                
                // Open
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
