import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.socket.chatSocket import router as websocket_router

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="WebSocket Chat API",
    description="A simple WebSocket chat server",
    version="1.0.0"
)

# Add CORS middleware for frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],  # Add your frontend URLs
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include websocket router
app.include_router(websocket_router)
