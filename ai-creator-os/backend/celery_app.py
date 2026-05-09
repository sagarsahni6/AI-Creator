import os
from celery import Celery

# Configure Redis as the broker and backend
CELERY_BROKER_URL = os.getenv("CELERY_BROKER_URL", "redis://localhost:6379/0")
CELERY_RESULT_BACKEND = os.getenv("CELERY_RESULT_BACKEND", "redis://localhost:6379/0")

celery_app = Celery(
    "ai_creator_worker",
    broker=CELERY_BROKER_URL,
    backend=CELERY_RESULT_BACKEND
)

celery_app.conf.update(
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="UTC",
    enable_utc=True,
    task_track_started=True,
)

@celery_app.task(bind=True)
def generate_media(self, character_id: str, prompt: str, media_type: str):
    """
    Mock task for media generation queue.
    """
    import time
    # Update state for WebSockets to pick up
    self.update_state(state='PROGRESS', meta={'progress': 10, 'message': 'Starting generation...'})
    time.sleep(2)
    self.update_state(state='PROGRESS', meta={'progress': 50, 'message': 'Rendering via NIM APIs...'})
    time.sleep(2)
    return {"status": "success", "media_url": f"https://cdn.aicreatoros.com/mock/{media_type}/{character_id}.mp4"}

# To start worker: celery -A celery_app worker --loglevel=info
