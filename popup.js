document.getElementById("calcBtn").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      let present = 0, total = 0;
      document.querySelectorAll("td").forEach(cell => {
        const text = cell.textContent.trim().toUpperCase();
        if (text === "P" || text === "PRESENT") present++;
        if (text === "P" || text === "A"|| text === "PRESENT" || text === "ABSENT") total++;
      });
      if (total > 0) {
        const percentage = ((present / total) * 100).toFixed(2);
        alert(`Attendance: ${percentage}% (${present}/${total})`);
      } else {
        alert("No attendance data found.");
      }
    }
  });
});
