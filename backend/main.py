from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.routers import players

app = FastAPI(title="NBA Player Analysis API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific frontend origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(players.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to the NBA Player Analysis API"}
