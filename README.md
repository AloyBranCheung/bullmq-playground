# BullMQ Getting Started Playground

A simple Docker-based setup to experiment with BullMQ for background job processing using Redis as the message broker.

## What This Does

This project demonstrates the basics of BullMQ with:

- **Express API** - Creates and manages background jobs
- **BullMQ Worker** - Processes jobs in the background
- **Bull Board** - Web UI for monitoring queues and jobs
- **Redis** - Message broker for job queuing
- **Docker Compose** - Containerized setup for easy development

## Architecture

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Express   │───▶│    Redis    │◀───│ BullMQ      │
│   (API)     │    │ (Queue)     │    │ (Worker)    │
│             │    │             │    │             │
│ Bull Board  │────┘             │    │             │
│ (Admin UI)  │                  │    │             │
└─────────────┘                  └─────────────────┘
```

## Quick Start

1. **Start the services:**

   ```bash
   docker-compose up --build
   ```

2. **Test the endpoints:**

   **Add a job (async):**

   ```bash
   curl http://localhost:3000/add-job
   ```

   Returns: `{"status": "Job added", "jobId": "1", "checkStatusUrl": "/job-status/1"}`

   **Check job status:**

   ```bash
   curl http://localhost:3000/job-status/1
   ```

   Returns job state, progress, and result when completed.

   **Add job and wait for result (sync):**

   ```bash
   curl http://localhost:3000/add-job-and-wait
   ```

   Waits up to 30 seconds for job completion and returns the result.

   **Health check:**

   ```bash
   curl http://localhost:3000/health
   ```

   Returns: `"Healthy"`

   **Monitor jobs (Bull Board):**

   Open http://localhost:3000/admin/queues in your browser to view the queue dashboard.

## Job Processing

The BullMQ worker:

- Processes jobs from the "foo" queue
- Simulates 2 seconds of work
- Returns structured data with processing details
- Logs job lifecycle events (waiting, active, completed, failed)

## API Endpoints

| Endpoint             | Method | Description                            |
| -------------------- | ------ | -------------------------------------- |
| `/health`            | GET    | Health check                           |
| `/add-job`           | GET    | Add job to queue (async)               |
| `/job-status/:jobId` | GET    | Check job status and result            |
| `/add-job-and-wait`  | GET    | Add job and wait for completion (sync) |
| `/admin/queues`      | GET    | Bull Board web UI for queue monitoring |

## Job States

- `waiting` - Job is queued
- `active` - Job is being processed
- `completed` - Job finished successfully
- `failed` - Job failed
- `delayed` - Job is scheduled for later

## Development

- **Hot reload**: Both Express and BullMQ containers have volume mounts for development
- **Logs**: Watch job processing in real-time with `docker-compose logs -f bullmq`
- **Redis CLI**: Access Redis directly with `docker-compose exec redis redis-cli`
- **Queue monitoring**: Use Bull Board at http://localhost:3000/admin/queues for visual job tracking

## Files Structure

```
├── docker-compose.yml     # Container orchestration
├── package.json          # Dependencies
├── express/
│   ├── Dockerfile        # Express API container
│   └── index.js          # API routes and job creation
└── bullmq/
    ├── Dockerfile        # BullMQ worker container
    └── index.js          # Job processing logic
```

## Learning BullMQ

This setup demonstrates:

- ✅ Basic job creation and processing
- ✅ Job status monitoring via API
- ✅ Visual queue monitoring with Bull Board
- ✅ Synchronous job execution
- ✅ Error handling and timeouts
- ✅ Containerized development environment

Perfect for experimenting with BullMQ concepts before building production applications!
