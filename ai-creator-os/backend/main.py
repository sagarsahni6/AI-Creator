from fastapi import FastAPI, WebSocket, WebSocketDisconnect, Depends
from typing import List

app = FastAPI(
    title="AI Creator OS API",
    description="Backend Gateway for AI Influencer Management and Generation",
    version="1.0.0"
)

# Example route
@app.get("/")
def read_root():
    return {"message": "Welcome to AI Creator OS API"}

@app.get("/health")
def health_check():
    return {"status": "ok"}

# WebSocket manager for real-time progress
class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: str):
        for connection in self.active_connections:
            await connection.send_text(message)

manager = ConnectionManager()

@app.websocket("/ws/{client_id}")
async def websocket_endpoint(websocket: WebSocket, client_id: str):
    await manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            # Handle incoming WebSocket messages (e.g. from UI)
            await manager.broadcast(f"Client #{client_id} says: {data}")
    except WebSocketDisconnect:
        manager.disconnect(websocket)
        await manager.broadcast(f"Client #{client_id} left the chat")

# To start: uvicorn main:app --reload
