// This script runs when you click the extension's popup.
document.addEventListener('DOMContentLoaded', () => {

    // Get the current tab's information
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        const currentUrl = tabs[0].url;

        // This is the **LINK** to your Python server.
        // It must match the host and port your server is running on.
        const apiUrl = 'http://127.0.0.1:8000/detect';

        // Use fetch() to send the URL to your server
        fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: currentUrl }) // Send URL in the expected JSON format
        })
        .then(response => response.json()) // Get the server's response
        .then(data => {
            // Display the server's prediction in the popup
            const statusDiv = document.getElementById('status');
            statusDiv.textContent = data.prediction;
            statusDiv.style.color = data.prediction === 'Phishing' ? 'red' : 'green';
        })
        .catch(error => {
            // Show an error if the server can't be reached
            console.error("Error connecting to the server:", error);
            document.getElementById('status').textContent = 'Server offline';
            document.getElementById('status').style.color = 'gray';
        });
    });
});
