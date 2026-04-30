from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import random
import time

app = FastAPI(title="EcoTrack AI Microservice")

# Enable CORS for communication with Node.js and React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatMessage(BaseModel):
    message: str

class ClassificationResponse(BaseModel):
    category: str
    confidence: float
    disposal_method: str
    eco_points: int

class WasteUrl(BaseModel):
    image_url: str

@app.post("/api/classify-waste", response_model=ClassificationResponse)
async def classify_waste(file: UploadFile = File(None), data: WasteUrl = None):
    # Simulate processing time
    time.sleep(1)
    
    categories = [
        {"name": "Plastic", "disposal": "Rinse and place in the Yellow bin.", "points": 10},
        {"name": "Organic", "disposal": "Place in the Green compost bin.", "points": 15},
        {"name": "Metal", "disposal": "Ensure it is clean and place in the Blue bin.", "points": 20},
        {"name": "E-Waste", "disposal": "Take to a certified electronic recycling center.", "points": 50},
    ]
    
    result = random.choice(categories)
    
    return {
        "category": result["name"],
        "confidence": round(random.uniform(0.85, 0.99), 2),
        "disposal_method": result["disposal"],
        "eco_points": result["points"]
    }

@app.post("/api/chat")
async def eco_chat(data: ChatMessage):
    msg = data.message.lower()
    
    responses = [
        "That's a great question! For recycling plastic, make sure to check the resin code at the bottom.",
        "To reduce your carbon footprint, try switching to a plant-based diet or using public transport.",
        "Composting is easy! Start with 'greens' like fruit scraps and 'browns' like dried leaves.",
        "Did you know? Recycling one aluminum can saves enough energy to run a TV for three hours!"
    ]
    
    if "plastic" in msg:
        reply = "Plastic waste should be categorized by type (PET, HDPE, etc.). Most bottles go in the yellow bin."
    elif "compost" in msg or "food" in msg:
        reply = "Food scraps should be kept separate from dry recycling to avoid contamination."
    else:
        reply = random.choice(responses)
        
    return {"reply": reply}

@app.get("/health")
def health_check():
    return {"status": "AI service is up and running"}
