# Architecture Document

## High-Level System Architecture

The AI Creator OS follows a highly scalable, multi-tenant microservices architecture designed to support heavy AI generation workloads using asynchronous processing and GPU worker queues.

### Components

1. **Frontend (Next.js 15)**
   - Deployed on Vercel.
   - Responsible for Creator Dashboard, Visual Workflow Builder, Real-time status updates via WebSockets.
   - Built with Tailwind CSS, Shadcn UI, and Framer Motion.

2. **Backend API Gateway (FastAPI)**
   - Handles REST API requests, GraphQL for complex analytics, and WebSocket connections.
   - Manages Authentication (JWT + OAuth), Credit-based Billing, and User Management.
   - Directly interacts with PostgreSQL (Primary Database).

3. **Queue & Background Processing (Celery & Redis)**
   - Asynchronous job queues for heavy tasks (Image Generation, Video Rendering).
   - Redis acts as the message broker and cache layer.

4. **AI Layer & Orchestration (LangGraph & NVIDIA NIM)**
   - Deployed on GPU instances (RunPod / Kubernetes).
   - Multi-agent orchestrator:
     - *Trend Analysis Agent:* Analyzes social media for trends.
     - *Script/Hook Agent:* Generates viral hooks and scripts.
     - *Memory Agent:* Maintains character consistency across generations.
   - NVIDIA NIM APIs for LLM inference, embedding, and multimodal tasks.

5. **Storage (Cloudflare R2)**
   - S3-compatible object storage for storing images, videos, audio, and user assets.
   - Low-latency delivery via CDN.

6. **Database (PostgreSQL)**
   - Stores users, organizations, characters, generations, analytics, and billing data.

## Infrastructure & Deployment
- Dockerized microservices.
- Kubernetes-ready definitions for auto-scaling GPU workers.
- Redis for session state, caching, and rate limiting.
