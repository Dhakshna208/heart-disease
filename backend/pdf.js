import PDFDocument from 'pdfkit';

export async function generatePdf(patientName, predictionData, recommendations) {
    return new Promise((resolve, reject) => {
        const doc = new PDFDocument({ margin: 50, size: 'A4' });
        const chunks = [];

        doc.on('data', chunk => chunks.push(chunk));
        doc.on('end', () => resolve(Buffer.concat(chunks)));
        doc.on('error', reject);

        // Header Background
        doc.rect(0, 0, 612, 100).fill('#050508');

        // Logo / Title
        doc.fillColor('#ffffff').fontSize(24).font('Helvetica-Bold').text('CardioAI Clinical Report', 50, 40);
        doc.fillColor('#8b5cf6').fontSize(10).font('Helvetica').text('SARANYA PROJECT DEMO', 50, 70);

        doc.moveDown(4);

        // Patient Info Box
        doc.rect(40, 120, 510, 80).strokeColor('#222').stroke();
        doc.fillColor('#94a3b8').fontSize(9).text('PATIENT IDENTITY', 55, 135);
        doc.fillColor('#111').fontSize(14).font('Helvetica-Bold').text(patientName.toUpperCase(), 55, 150);
        doc.fontSize(10).font('Helvetica').text(`Generated: ${new Date().toLocaleString()}`, 380, 150);

        doc.moveDown(4);

        // Risk Meter Segment
        const riskScore = predictionData.riskScore || 0;
        const riskLevel = riskScore >= 70 ? 'CRITICAL' : riskScore >= 40 ? 'ELEVATED' : 'OPTIMAL';
        const riskColor = riskScore >= 70 ? '#ef4444' : riskScore >= 40 ? '#f59e0b' : '#10b981';

        doc.fillColor('#111').fontSize(14).text('DIAGNOSTIC SUMMARY');
        doc.rect(40, 240, 510, 60).fill('#f8fafc');

        doc.fillColor('#111').fontSize(12).font('Helvetica-Bold').text('RISK PROBABILITY:', 60, 265);
        doc.fillColor(riskColor).fontSize(20).text(`${riskScore.toFixed(1)}%`, 180, 260);
        doc.fontSize(12).text(riskLevel, 380, 265);

        doc.moveDown(6);

        // Health Metrics Table
        doc.fillColor('#111').fontSize(14).font('Helvetica-Bold').text('BIOMARKER METRICS');
        doc.moveDown(0.5);

        const startY = 340;
        const metrics = [
            ['AGE', predictionData.data.age],
            ['BLOOD PRESSURE', `${predictionData.data.trestbps} MM HG`],
            ['CHOLESTEROL', `${predictionData.data.chol} MG/DL`],
            ['HEART RATE (MAX)', predictionData.data.thalach],
            ['ST DEPRESSION', predictionData.data.oldpeak]
        ];

        metrics.forEach(([label, value], i) => {
            const y = startY + (i * 25);
            doc.fillColor('#64748b').fontSize(9).text(label, 50, y);
            doc.fillColor('#111').fontSize(10).font('Helvetica-Bold').text(value.toString(), 200, y);
            doc.moveTo(50, y + 15).lineTo(550, y + 15).strokeColor('#eee').stroke();
        });

        doc.moveDown(4);

        // AI Recommendations
        doc.fillColor('#111').fontSize(14).font('Helvetica-Bold').text('AI WELLNESS INSTRUCTIONNN');
        doc.moveDown(1);

        const cleanRecs = (recommendations || '').replace(/\*\*/g, '');
        doc.fillColor('#334155').fontSize(10).font('Helvetica').text(cleanRecs, { lineGap: 5, width: 500 });

        // Footer
        doc.rect(0, 792, 612, 50).fill('#050508');
        doc.fillColor('#ffffff').fontSize(8).text('CONFIDENTIAL MEDICAL ALGORITHM OUTPUT - USE IT FOR INFORMATIONAL PURPOSES ONLY', 0, 810, { align: 'center' });

        doc.end();
    });
}
