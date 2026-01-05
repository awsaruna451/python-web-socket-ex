from fastapi import APIRouter, WebSocket, WebSocketDisconnect, status
import logging
import json

logger = logging.getLogger(__name__)

router = APIRouter()



@router.websocket("/chat")
async def websocket_endpoint(websocket: WebSocket):
    """
    WebSocket endpoint for chat functionality.
    Accepts text messages and echoes them back with a prefix.
    """
    await websocket.accept()
    client_address = websocket.client.host if websocket.client else "unknown"
    logger.info(f"Client connected from {client_address}")

    try:
        while True:
            # Receive message from client
            data = await websocket.receive_text()
            logger.info(f"Received message from {client_address}: {data}")

            # Validate and process message
            if not data.strip():
                await websocket.send_text(
                    json.dumps({"error": "Empty message not allowed"})
                )
                continue

            # Echo back the message
            response = f"Echo: {data}"
            await websocket.send_text(response)
            logger.debug(f"Sent response to {client_address}: {response}")

    except WebSocketDisconnect:
        logger.info(f"Client {client_address} disconnected")
    except Exception as e:
        logger.error(f"Error handling WebSocket connection: {e}", exc_info=True)
        try:
            await websocket.close(code=status.WS_1011_INTERNAL_ERROR)
        except Exception:
            pass  # Connection might already be closed