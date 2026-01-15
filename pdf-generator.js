// PDF Generator for UPSC Results
// Generates PDFs directly without opening HTML pages

const PDFGenerator = {
    // Show loading modal
    showLoading(message) {
        // Remove existing loader if any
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
                    <p style="margin: 10px 0 0 0; color: #999; font-size: 12px;">Please wait, this may take a few seconds...</p>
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
    
    // Hide loading modal
    hideLoading() {
        const loader = document.getElementById('pdf-loader');
        if (loader) {
            loader.remove();
        }
    },
    // Generate Prelims Result PDF
    generatePrelimsPDF(exam, user) {
        this.showLoading('Generating Prelims Result PDF');
        
        // Wait a bit to ensure loading modal is visible
        setTimeout(() => {
            try {
                const paper1 = exam.prelims.paper1;
                const paper2 = exam.prelims.paper2;
                const paper1Passed = paper1.score >= paper1.qualifying;
                const paper2Passed = paper2.score >= paper2.qualifying;
                const allPassed = paper1Passed && paper2Passed;
                
                const totalObtained = paper1.score + paper2.score;
                const totalMaximum = paper1.total + paper2.total;
                
                const content = `
                    <div style="font-family: 'Times New Roman', serif; padding: 40px; max-width: 800px; margin: 0 auto; background: white;">
                        <div style="text-align: center; margin-bottom: 30px; border-bottom: 3px solid #000; padding-bottom: 20px;">
                            <h1 style="margin: 10px 0; font-size: 24px; font-weight: bold; color: #000;">UNION PUBLIC SERVICE COMMISSION</h1>
                            <h2 style="margin: 10px 0; font-size: 20px; color: #000;">CIVIL SERVICES (PRELIMINARY) EXAMINATION</h2>
                            <h3 style="margin: 10px 0; font-size: 18px; color: #000;">${exam.name}</h3>
                        </div>
                        
                        <div style="margin: 30px 0;">
                            <table style="width: 100%; border-collapse: collapse;">
                                <tr>
                                    <td style="padding: 10px; font-weight: bold; width: 200px; color: #000;">Roll Number:</td>
                                    <td style="padding: 10px; color: #000;">${user.rollNumber || '2026UPSC011'}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 10px; font-weight: bold; color: #000;">Name:</td>
                                    <td style="padding: 10px; color: #000;">${user.name || 'SHIVAM KRISHANA'}</td>
                                </tr>
                            </table>
                        </div>
                        
                        <div style="margin: 30px 0;">
                            <table style="width: 100%; border-collapse: collapse; border: 2px solid #000;">
                                <thead>
                                    <tr style="background: #f0f0f0;">
                                        <th style="border: 1px solid #000; padding: 10px; text-align: left; color: #000;">Paper</th>
                                        <th style="border: 1px solid #000; padding: 10px; text-align: center; color: #000;">Obtained</th>
                                        <th style="border: 1px solid #000; padding: 10px; text-align: center; color: #000;">Maximum</th>
                                        <th style="border: 1px solid #000; padding: 10px; text-align: center; color: #000;">Qualifying</th>
                                        <th style="border: 1px solid #000; padding: 10px; text-align: center; color: #000;">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td style="border: 1px solid #000; padding: 10px; color: #000;">${paper1.name}</td>
                                        <td style="border: 1px solid #000; padding: 10px; text-align: center; color: #000;">${paper1.score}</td>
                                        <td style="border: 1px solid #000; padding: 10px; text-align: center; color: #000;">${paper1.total}</td>
                                        <td style="border: 1px solid #000; padding: 10px; text-align: center; color: #000;">${paper1.qualifying}</td>
                                        <td style="border: 1px solid #000; padding: 10px; text-align: center; color: ${paper1Passed ? 'green' : 'red'}; font-weight: bold;">${paper1Passed ? 'QUALIFIED' : 'NOT QUALIFIED'}</td>
                                    </tr>
                                    <tr>
                                        <td style="border: 1px solid #000; padding: 10px; color: #000;">${paper2.name}</td>
                                        <td style="border: 1px solid #000; padding: 10px; text-align: center; color: #000;">${paper2.score}</td>
                                        <td style="border: 1px solid #000; padding: 10px; text-align: center; color: #000;">${paper2.total}</td>
                                        <td style="border: 1px solid #000; padding: 10px; text-align: center; color: #000;">${paper2.qualifying}</td>
                                        <td style="border: 1px solid #000; padding: 10px; text-align: center; color: ${paper2Passed ? 'green' : 'red'}; font-weight: bold;">${paper2Passed ? 'QUALIFIED' : 'NOT QUALIFIED'}</td>
                                    </tr>
                                    <tr style="background: #f9f9f9; font-weight: bold;">
                                        <td style="border: 1px solid #000; padding: 10px; color: #000;">TOTAL</td>
                                        <td style="border: 1px solid #000; padding: 10px; text-align: center; color: #000;">${totalObtained}</td>
                                        <td style="border: 1px solid #000; padding: 10px; text-align: center; color: #000;">${totalMaximum}</td>
                                        <td style="border: 1px solid #000; padding: 10px; text-align: center; color: #000;">-</td>
                                        <td style="border: 1px solid #000; padding: 10px; text-align: center; color: #000;">-</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        
                        <div style="margin: 40px 0; padding: 30px; border: 3px solid ${allPassed ? 'green' : 'red'}; text-align: center; background: ${allPassed ? '#e8f5e9' : '#ffebee'};">
                            <h2 style="margin: 0 0 15px 0; color: ${allPassed ? 'green' : 'red'}; font-size: 22px;">
                                ${allPassed ? 'QUALIFIED FOR MAINS EXAMINATION' : 'NOT QUALIFIED'}
                            </h2>
                            <p style="margin: 0; font-size: 16px; color: #000;">
                                ${allPassed ? 'You have successfully qualified for the Civil Services (Main) Examination.' : 'Better luck next time.'}
                            </p>
                        </div>
                        
                        <div style="margin-top: 50px; text-align: center; font-size: 12px; color: #666;">
                            <p>This is a computer-generated result. No signature is required.</p>
                            <p>Generated on: ${new Date().toLocaleDateString('en-IN')}</p>
                        </div>
                    </div>
                `;
                
                this.generatePDF(content, `Prelims_Result_${user.rollNumber || '2026UPSC011'}_${exam.name.replace(/\s+/g, '_')}.pdf`, 'Prelims Result');
            } catch (error) {
                this.hideLoading();
                console.error('Error generating Prelims PDF:', error);
                alert('Error generating PDF: ' + error.message);
            }
        }, 300);
    },
    
    // Generate Mains Result PDF
    generateMainsPDF(exam, user) {
        this.showLoading('Generating Mains Result PDF');
        
        setTimeout(() => {
            try {
        let tableRows = '';
        let totalCounted = 0;
        let totalMaximum = 0;
        let allQualifyingPassed = true;
        
        exam.mains.papers.forEach(paper => {
            if (paper.isQualifying) {
                const passed = paper.score >= paper.qualifying;
                if (!passed) allQualifyingPassed = false;
                
                tableRows += `
                    <tr style="background: #fff3cd;">
                        <td style="border: 1px solid #000; padding: 10px;">${paper.name} <span style="background: #ffc107; padding: 2px 8px; border-radius: 3px; font-size: 11px;">QUALIFYING</span></td>
                        <td style="border: 1px solid #000; padding: 10px; text-align: center;">${paper.score}</td>
                        <td style="border: 1px solid #000; padding: 10px; text-align: center;">${paper.total} (Min: ${paper.qualifying})</td>
                        <td style="border: 1px solid #000; padding: 10px; text-align: center; color: ${passed ? 'green' : 'red'}; font-weight: bold;">${passed ? 'QUALIFIED' : 'NOT QUALIFIED'}</td>
                    </tr>
                `;
            } else {
                totalCounted += paper.score;
                totalMaximum += paper.total;
                
                tableRows += `
                    <tr>
                        <td style="border: 1px solid #000; padding: 10px;">${paper.name}</td>
                        <td style="border: 1px solid #000; padding: 10px; text-align: center;">${paper.score}</td>
                        <td style="border: 1px solid #000; padding: 10px; text-align: center;">${paper.total}</td>
                        <td style="border: 1px solid #000; padding: 10px; text-align: center; color: #0066cc; font-weight: bold;">COUNTED</td>
                    </tr>
                `;
            }
        });
        
        const mainsPassed = ResultCalculator.isMainsPassed(exam.mains);
        
        const content = `
            <div style="font-family: 'Times New Roman', serif; padding: 40px; max-width: 900px; margin: 0 auto; background: #fffacd;">
                <div style="text-align: center; margin-bottom: 30px; border-bottom: 3px solid #000; padding-bottom: 20px; background: white; padding: 20px;">
                    <h1 style="margin: 10px 0; font-size: 24px; font-weight: bold;">UNION PUBLIC SERVICE COMMISSION</h1>
                    <h2 style="margin: 10px 0; font-size: 20px;">CIVIL SERVICES (MAIN) EXAMINATION</h2>
                    <h3 style="margin: 10px 0; font-size: 18px;">${exam.name}</h3>
                </div>
                
                <div style="margin: 30px 0; background: white; padding: 20px;">
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 10px; font-weight: bold; width: 200px;">Roll Number:</td>
                            <td style="padding: 10px;">${user.rollNumber || '2026UPSC011'}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; font-weight: bold;">Name:</td>
                            <td style="padding: 10px;">${user.name || 'SHIVAM KRISHANA'}</td>
                        </tr>
                    </table>
                </div>
                
                <div style="margin: 30px 0; background: white; padding: 20px;">
                    <h3 style="margin-bottom: 15px;">Written Examination Marks</h3>
                    <table style="width: 100%; border-collapse: collapse; border: 2px solid #000;">
                        <thead>
                            <tr style="background: #f0f0f0;">
                                <th style="border: 1px solid #000; padding: 10px; text-align: left;">Paper</th>
                                <th style="border: 1px solid #000; padding: 10px; text-align: center;">Marks Obtained</th>
                                <th style="border: 1px solid #000; padding: 10px; text-align: center;">Maximum Marks</th>
                                <th style="border: 1px solid #000; padding: 10px; text-align: center;">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${tableRows}
                            <tr style="background: #e0e0e0; font-weight: bold; font-size: 16px;">
                                <td style="border: 1px solid #000; padding: 12px;">TOTAL (Counted Papers)</td>
                                <td style="border: 1px solid #000; padding: 12px; text-align: center;">${totalCounted}</td>
                                <td style="border: 1px solid #000; padding: 12px; text-align: center;">${totalMaximum}</td>
                                <td style="border: 1px solid #000; padding: 12px; text-align: center;">-</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                
                <div style="margin: 40px 0; padding: 30px; border: 3px solid ${mainsPassed ? 'green' : 'red'}; text-align: center; background: ${mainsPassed ? '#e8f5e9' : '#ffebee'};">
                    <h2 style="margin: 0 0 15px 0; color: ${mainsPassed ? 'green' : 'red'}; font-size: 22px;">
                        ${mainsPassed ? 'QUALIFIED FOR PERSONALITY TEST (INTERVIEW)' : 'NOT QUALIFIED'}
                    </h2>
                    <p style="margin: 0; font-size: 16px;">
                        ${mainsPassed ? 'You have successfully qualified for the Personality Test (Interview).' : 'You did not meet the qualifying criteria.'}
                    </p>
                    ${!allQualifyingPassed ? '<p style="color: #d32f2f; margin-top: 10px;">⚠ One or more qualifying papers were not cleared.</p>' : ''}
                </div>
                
                <div style="margin-top: 50px; text-align: center; font-size: 12px; color: #666; background: white; padding: 15px;">
                    <p>This is a computer-generated result. No signature is required.</p>
                    <p>Generated on: ${new Date().toLocaleDateString('en-IN')}</p>
                </div>
            </div>
        `;
        
        return this.generatePDF(content, `Mains_Result_${user.rollNumber || '2026UPSC011'}_${exam.name.replace(/\s+/g, '_')}.pdf`, 'Mains Result');
            } catch (error) {
                this.hideLoading();
                console.error('Error generating Mains PDF:', error);
                alert('Error generating PDF: ' + error.message);
            }
        }, 300);
    },
    
    // Generate Final Result PDF
    generateFinalPDF(exam, user) {
        this.showLoading('Generating Final Result PDF with Rank');
        
        setTimeout(() => {
            try {
        const mainsTotal = ResultCalculator.getMainsTotal(exam.mains);
        const finalTotal = ResultCalculator.getFinalTotal(exam.mains, exam.interview);
        const finalResult = ResultCalculator.getFinalResult(exam);
        
        const content = `
            <div style="font-family: 'Times New Roman', serif; padding: 40px; max-width: 900px; margin: 0 auto;">
                <div style="text-align: center; margin-bottom: 30px; border-bottom: 3px solid #000; padding-bottom: 20px;">
                    <h1 style="margin: 10px 0; font-size: 24px; font-weight: bold;">UNION PUBLIC SERVICE COMMISSION</h1>
                    <h2 style="margin: 10px 0; font-size: 20px;">CIVIL SERVICES EXAMINATION - FINAL RESULT</h2>
                    <h3 style="margin: 10px 0; font-size: 18px;">${exam.name}</h3>
                </div>
                
                <div style="margin: 30px 0; padding: 20px; background: #f9f9f9; border: 1px solid #ddd;">
                    <p style="margin: 10px 0; font-size: 14px;">Following is the list of candidates who have qualified on the basis of the results of the Written Examination (1750 marks) and Personality Test (275 marks), arranged in the order of merit.</p>
                    <p style="margin: 10px 0; font-size: 14px;"><strong>Total Marks: 2025</strong></p>
                </div>
                
                ${finalResult.passed ? `
                    <div style="margin: 30px 0;">
                        <h3 style="background: #4caf50; color: white; padding: 15px; text-align: center; margin: 0 0 20px 0;">✓ SELECTED CANDIDATES</h3>
                        <table style="width: 100%; border-collapse: collapse; border: 2px solid #000;">
                            <thead>
                                <tr style="background: #f0f0f0;">
                                    <th style="border: 1px solid #000; padding: 12px; text-align: center;">Rank</th>
                                    <th style="border: 1px solid #000; padding: 12px; text-align: left;">Roll Number</th>
                                    <th style="border: 1px solid #000; padding: 12px; text-align: left;">Name</th>
                                    <th style="border: 1px solid #000; padding: 12px; text-align: center;">Total Marks</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style="border: 1px solid #000; padding: 12px; text-align: center; font-size: 18px; font-weight: bold; color: #d32f2f;">${finalResult.rank || 'N/A'}</td>
                                    <td style="border: 1px solid #000; padding: 12px; font-weight: bold;">${user.rollNumber || '2026UPSC011'}</td>
                                    <td style="border: 1px solid #000; padding: 12px; font-weight: bold;">${user.name || 'SHIVAM KRISHANA'}</td>
                                    <td style="border: 1px solid #000; padding: 12px; text-align: center; font-weight: bold;">${finalTotal} / 2025</td>
                                </tr>
                            </tbody>
                        </table>
                        
                        <div style="margin: 40px 0; padding: 30px; border: 3px solid #4caf50; text-align: center; background: #e8f5e9;">
                            <h2 style="margin: 0 0 15px 0; color: #2e7d32; font-size: 24px;">🎉 CONGRATULATIONS! 🎉</h2>
                            <p style="margin: 15px 0; font-size: 18px; font-weight: bold;">All India Rank: ${finalResult.rank || 'To be announced'}</p>
                            <p style="margin: 15px 0; font-size: 16px;">You have been recommended for appointment to the Indian Administrative Service/ Indian Foreign Service/ Indian Police Service and other Central Services.</p>
                        </div>
                    </div>
                ` : `
                    <div style="margin: 30px 0;">
                        <h3 style="background: #f44336; color: white; padding: 15px; text-align: center; margin: 0 0 20px 0;">RESULT STATUS</h3>
                        <div style="padding: 30px; border: 3px solid #f44336; text-align: center; background: #ffebee;">
                            <p style="margin: 15px 0; font-size: 16px;">Roll Number: <strong>${user.rollNumber || '2026UPSC011'}</strong> - <strong>${user.name || 'SHIVAM KRISHANA'}</strong></p>
                            <h2 style="margin: 20px 0; color: #c62828; font-size: 24px;">NOT QUALIFIED</h2>
                            <p style="margin: 15px 0; font-size: 16px;">Your Total Score: <strong>${finalTotal} / 2025</strong></p>
                            <p style="margin: 15px 0; font-size: 14px; color: #666;">Keep preparing! All the best for next attempt.</p>
                        </div>
                    </div>
                `}
                
                <div style="margin: 40px 0;">
                    <h3 style="margin-bottom: 15px; border-bottom: 2px solid #000; padding-bottom: 10px;">Detailed Marks Statement</h3>
                    <table style="width: 100%; border-collapse: collapse; border: 2px solid #000;">
                        <thead>
                            <tr style="background: #f0f0f0;">
                                <th style="border: 1px solid #000; padding: 12px; text-align: left;">Component</th>
                                <th style="border: 1px solid #000; padding: 12px; text-align: center;">Marks Obtained</th>
                                <th style="border: 1px solid #000; padding: 12px; text-align: center;">Maximum Marks</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style="border: 1px solid #000; padding: 12px;">Written Examination (Merit Papers)</td>
                                <td style="border: 1px solid #000; padding: 12px; text-align: center;">${mainsTotal}</td>
                                <td style="border: 1px solid #000; padding: 12px; text-align: center;">1750</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid #000; padding: 12px;">Personality Test (Interview)</td>
                                <td style="border: 1px solid #000; padding: 12px; text-align: center;">${exam.interview.score}</td>
                                <td style="border: 1px solid #000; padding: 12px; text-align: center;">${exam.interview.total}</td>
                            </tr>
                            <tr style="background: #e0e0e0; font-weight: bold; font-size: 16px;">
                                <td style="border: 1px solid #000; padding: 12px;">GRAND TOTAL</td>
                                <td style="border: 1px solid #000; padding: 12px; text-align: center;">${finalTotal}</td>
                                <td style="border: 1px solid #000; padding: 12px; text-align: center;">2025</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                
                <div style="margin-top: 50px; text-align: center; font-size: 12px; color: #666; border-top: 2px solid #ddd; padding-top: 20px;">
                    <p>This is a computer-generated result. No signature is required.</p>
                    <p>Generated on: ${new Date().toLocaleDateString('en-IN')} at ${new Date().toLocaleTimeString('en-IN')}</p>
                </div>
            </div>
        `;
        
        return this.generatePDF(content, `Final_Result_${user.rollNumber || '2026UPSC011'}_Rank_${finalResult.rank || 'NA'}_${exam.name.replace(/\s+/g, '_')}.pdf`, 'Final Result');
            } catch (error) {
                this.hideLoading();
                console.error('Error generating Final PDF:', error);
                alert('Error generating PDF: ' + error.message);
            }
        }, 300);
    },
    
    // Core PDF generation function using html2pdf
    generatePDF(htmlContent, filename, type) {
        console.log(`Starting PDF generation for ${type}...`);
        
        // Create a temporary container
        const container = document.createElement('div');
        container.innerHTML = htmlContent;
        container.style.position = 'absolute';
        container.style.left = '-9999px';
        container.style.width = '210mm'; // A4 width
        container.style.padding = '20px';
        container.style.background = 'white';
        document.body.appendChild(container);
        
        console.log('Container created and added to DOM');
        
        const opt = {
            margin: [10, 10, 10, 10],
            filename: filename,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { 
                scale: 2, 
                useCORS: true,
                logging: true,
                letterRendering: true,
                allowTaint: true,
                backgroundColor: '#ffffff'
            },
            jsPDF: { 
                unit: 'mm', 
                format: 'a4', 
                orientation: 'portrait',
                compress: true
            },
            pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
        };
        
        // Generate PDF with proper async handling
        setTimeout(() => {
            console.log('Starting html2pdf conversion...');
            
            html2pdf()
                .set(opt)
                .from(container)
                .toPdf()
                .get('pdf')
                .then(function(pdf) {
                    console.log('PDF generated successfully');
                    
                    // Get blob and create URL
                    const blob = pdf.output('blob');
                    const url = URL.createObjectURL(blob);
                    
                    console.log('Opening PDF in new tab...');
                    const newWindow = window.open(url, '_blank');
                    
                    if (!newWindow) {
                        alert('Please allow popups for this site to view the PDF');
                    }
                    
                    // Clean up after delay
                    setTimeout(() => {
                        if (document.body.contains(container)) {
                            document.body.removeChild(container);
                        }
                        // Don't revoke URL immediately - give browser time to load
                        setTimeout(() => URL.revokeObjectURL(url), 5000);
                        PDFGenerator.hideLoading();
                        console.log('PDF generation complete and cleanup done');
                    }, 2000);
                })
                .catch(function(error) {
                    console.error('PDF generation error:', error);
                    if (document.body.contains(container)) {
                        document.body.removeChild(container);
                    }
                    PDFGenerator.hideLoading();
                    alert('Error generating PDF. Please try again.\nError: ' + error.message);
                });
        }, 500); // Give DOM time to render
    }
};
