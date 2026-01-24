document.getElementById("btnJson").addEventListener("click", async () => {
    triggerScrape('json');
});

document.getElementById("btnPdf").addEventListener("click", async () => {
    triggerScrape('pdf');
});

async function triggerScrape(mode) {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: scrapeAndExport, 
        args: [mode] 
    });
}

function scrapeAndExport(mode) {
    const coursesData = [];
    const courseTabs = Array.from(document.querySelectorAll("div.tab-pane")).filter(div => div.id);

    if (coursesData.length === 0 && courseTabs.length === 0) {
        alert("No course data found! Make sure you are on the Marks page.");
        return;
    }

    courseTabs.forEach(tab => {
        const courseId = tab.id;
        const titleEl = tab.querySelector("h5");
        const courseName = titleEl ? titleEl.textContent.trim() : courseId;
        let courseRunningTotal = 0;

        const courseObj = {
            id: courseId,
            name: courseName,
            assessments: {}
            
        };

        const cards = tab.querySelectorAll(".card");
        
        cards.forEach(card => {
            const headerBtn = card.querySelector(".card-header button");
            if (!headerBtn) return;
            const categoryName = headerBtn.textContent.trim();
            
            const rows = card.querySelectorAll("tbody tr.calculationrow");
            const items = [];

            rows.forEach(row => {
                const obtEl = row.querySelector(".ObtMarks");
                const totalEl = row.querySelector(".GrandTotal");
                
                if (obtEl && totalEl) {
                    items.push({
                        obtained: obtEl.textContent.trim(),
                        total: totalEl.textContent.trim()
                    });
                }
            });

            const footerObt = card.querySelector(".totalColObtMarks, .GrandtotalObtMarks");
            const footerTotalEl = card.querySelector(".totalColweightage, .GrandtotalColMarks");
            
            let catTotal = "0";
            let catMax = "0";
            const isGrandTotalCard = categoryName.toLowerCase().includes("grand total");

            if (isGrandTotalCard) {
                catTotal = courseRunningTotal.toFixed(2);
                catMax = "100"; 
            } else {
                if (footerObt && footerObt.textContent.trim() !== "") {
                    catTotal = footerObt.textContent.trim();
                    catMax = footerTotalEl ? footerTotalEl.textContent.trim() : "";
                } else if (items.length > 0) {
                    const sum = items.reduce((acc, item) => acc + (parseFloat(item.obtained) || 0), 0);
                    const maxSum = items.reduce((acc, item) => acc + (parseFloat(item.total) || 0), 0);
                    catTotal = parseFloat(sum.toFixed(2)); 
                    catMax = parseFloat(maxSum.toFixed(2));
                }
                courseRunningTotal += parseFloat(catTotal) || 0;
            }

            courseObj.assessments[categoryName] = {
                items: items,
                categoryTotal: catTotal,
                categoryMax: catMax
            };
        });
        
        if (Object.keys(courseObj.assessments).length > 0) {
            coursesData.push(courseObj);
        }
    });

    if (mode === 'json') {
        const blob = new Blob([JSON.stringify(coursesData, null, 2)], {type: "application/json"});
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "Flex_Marks_" + new Date().toISOString().slice(0,10) + ".json";
        a.click();
    } 
    else if (mode === 'pdf') {
        let content = `
            <html>
            <head>
                <title>Flex Transcript</title>
                <style>
                    body { font-family: 'Segoe UI', sans-serif; padding: 20px; color: #333; }
                    .course-block { margin-bottom: 25px; border: 1px solid #ccc; padding: 15px; border-radius: 5px; page-break-inside: avoid; }
                    h3 { margin-top: 0; border-bottom: 1px solid #eee; padding-bottom: 5px; color: #444; }
                    .cat-header { background: #f9f9f9; padding: 8px; font-weight: bold; display: flex; justify-content: space-between; border-radius: 4px; margin-top: 10px; }
                    table { width: 100%; border-collapse: collapse; margin-top: 5px; font-size: 13px; }
                    th, td { border: 1px solid #eee; padding: 5px 8px; text-align: left; }
                    th { background: #f1f1f1; }
                    .empty-note { color: #888; font-style: italic; font-size: 12px; margin: 5px 0 0 10px; }
                    .print-btn { background: #333; color: white; border: none; padding: 10px 20px; cursor: pointer; float: right; }
                    @media print { .print-btn { display: none; } }
                </style>
            </head>
            <body>
                <button class="print-btn" onclick="window.print()">Print Report</button>
                <h1>Detailed Marks Report</h1>
                <p>Generated: ${new Date().toLocaleDateString()}</p>
        `;

        coursesData.forEach(course => {
            content += `<div class="course-block"><h3>${course.name}</h3>`;
            
            for (const [catName, catData] of Object.entries(course.assessments)) {
                const isGrandTotal = catName.toLowerCase().includes("total");
                const hasItems = catData.items.length > 0;
                
                content += `
                    <div class="cat-header">
                        <span>${catName}</span>
                        <span>${catData.categoryTotal} / ${catData.categoryMax || '-'}</span>
                    </div>`;
                
                if (hasItems) {
                    content += `<table><thead><tr><th>Obtained</th><th>Total</th></tr></thead><tbody>`;
                    catData.items.forEach(item => {
                        content += `<tr><td>${item.obtained}</td><td>${item.total}</td></tr>`;
                    });
                    content += `</tbody></table>`;
                } else if (!isGrandTotal && catData.categoryTotal === "N/A") {
                    content += `<div class="empty-note">No itemized marks found.</div>`;
                }
            }
            content += `</div>`;
        });

        content += `</body></html>`;

        const win = window.open('', '_blank', 'width=900,height=800');
        win.document.write(content);
        win.document.close();
        
        setTimeout(() => {
            win.focus();
            win.print();
        }, 500);
    }
}