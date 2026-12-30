from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime

app = FastAPI(title="VibeFit API", version="1.0.0")

@app.middleware("http")
async def mark_demo(request, call_next):
    response = await call_next(request)
    response.headers["X-Vitharn-Demo"] = "synthetic"
    return response


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173", "http://localhost:5173", "http://127.0.0.1:4173", "http://localhost:4173"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Exercise(BaseModel):
    id: int
    name: str
    duration: int
    calories: int
    accuracy: float
    completed: bool
    type: str

class WorkoutSession(BaseModel):
    id: int
    user_id: str
    exercises: List[Exercise]
    total_duration: int
    total_calories: int
    timestamp: str

class MotionData(BaseModel):
    joint: str
    x: float
    y: float
    z: float
    confidence: float
    timestamp: str

@app.get("/")
async def root():
    return {"message": "VibeFit API - Motion-Tracked Fitness Trainer (synthetic demo)", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.get("/api/exercises", response_model=List[Exercise])
async def get_exercises():
    exercises = [
        {"id": 1, "name": "Morning Yoga", "duration": 30, "calories": 150, "accuracy": 92, "completed": True, "type": "yoga"},
        {"id": 2, "name": "HIIT Workout", "duration": 45, "calories": 350, "accuracy": 88, "completed": True, "type": "hiit"},
        {"id": 3, "name": "Core Strength", "duration": 20, "calories": 120, "accuracy": 85, "completed": False, "type": "strength"},
        {"id": 4, "name": "Evening Stretch", "duration": 15, "calories": 50, "accuracy": 95, "completed": False, "type": "stretch"},
    ]
    return exercises

@app.get("/api/sessions", response_model=List[WorkoutSession])
async def get_sessions():
    sessions = []
    for i in range(5):
        sessions.append(WorkoutSession(
            id=i,
            user_id="user_123",
            exercises=await get_exercises(),
            total_duration=random.randint(30, 90),
            total_calories=random.randint(200, 600),
            timestamp=datetime.now().isoformat()
        ))
    return sessions

@app.post("/api/motion-data")
async def log_motion_data(data: dict):
    return {
        "message": "Motion data logged",
        "joint": data.get("joint", ""),
        "accuracy": random.uniform(0.8, 0.99),
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/analytics")
async def get_analytics():
    return {
        "total_exercises": 4,
        "total_calories": 670,
        "total_duration": 110,
        "avg_accuracy": 90,
        "streak_days": 7,
        "heart_rate": 72
    }

@app.post("/api/exercises/{exercise_id}/complete")
async def complete_exercise(exercise_id: int, data: dict):
    if not any(e["id"] == exercise_id for e in await get_exercises()):
        raise HTTPException(status_code=404, detail="Sample exercise not found")
    return {
        "message": "Demo exercise acknowledgement; not persisted",
        "exercise_id": exercise_id,
        "accuracy": data.get("accuracy", 0),
        "calories_burned": data.get("calories", 0),
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/goals")
async def get_goals():
    return {
        "calorie_goal": 500,
        "duration_goal": 60,
        "exercise_goal": 4,
        "streak_goal": 30
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
