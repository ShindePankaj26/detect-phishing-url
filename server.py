from fastapi import FastAPI
from pydantic import BaseModel
import uvicorn

# Initialize the FastAPI app
app = FastAPI()

# This class defines the structure of the data you expect to receive
class URLItem(BaseModel):
    url: str

# This is your API endpoint. The extension will send a POST request here.
@app.post("/detect")
def simple_url_detector(item: URLItem):
    """
    A very simple rule-based detector.
    It checks if the URL contains suspicious keywords.
    """
    url = item.url
    print(f"Received URL for analysis: {url}") # For debugging in the server console

    # --- Simple Detection Logic ---
    # If the URL contains "login" and a hyphen, we'll flag it.
    # This is a basic rule to demonstrate the concept.
    suspicious_keywords = ["login", "secure", "account", "update"]
    is_suspicious = any(keyword in url for keyword in suspicious_keywords) and ('-' in url)

    if is_suspicious:
        result = "Phishing"
    else:
        result = "Legitimate"
    
    # Send the result back to the extension
    return {"prediction": result}

# This makes the script runnable
if __name__ == "__main__":
    # Run the server on localhost at port 8000
    uvicorn.run(app, host="127.0.0.1", port=8000)
