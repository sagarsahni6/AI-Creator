# API Design Overview

## User & Org Management
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/register`
- `GET /api/v1/users/me`
- `GET /api/v1/organizations/{org_id}`

## AI Characters
- `POST /api/v1/characters` - Create a new character (memory, visual prompt).
- `GET /api/v1/characters` - List characters.
- `GET /api/v1/characters/{id}`

## Generation Pipelines
- `POST /api/v1/generations/image`
- `POST /api/v1/generations/video`
- `GET /api/v1/generations/{id}`
- `WS /ws/generations/{client_id}` - WebSocket for real-time progress.

## Social Scheduling
- `POST /api/v1/reels`
- `GET /api/v1/reels`
- `POST /api/v1/reels/{id}/schedule`

## Analytics
- `GET /api/v1/analytics/overview`
