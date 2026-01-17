
document.getElementById("saveBtn").addEventListener("click", async () => {
    
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    
    chrome.scripting.executeScript({
        target: { tabId: tab.id },
        function: scrapePage 
    });
});


function scrapePage() {
    alert("I have injected code into this page!");
    
    
    console.log("Page Title is: " + document.title);
}