import express from "express";
import { Queue, QueueEvents } from "bullmq";
import { createBullBoard } from "@bull-board/api";
import { BullMQAdapter } from "@bull-board/api/bullMQAdapter";
import { ExpressAdapter } from "@bull-board/express";

// Bullmq
const myQueue = new Queue("foo", { connection: { host: "redis" } });
const queueEvents = new QueueEvents("foo", { connection: { host: "redis" } });
async function addJobs() {
  await myQueue.add("myJobName", { foo: "bar" });
  await myQueue.add("myJobName", { qux: "baz" });
}

// Bullboard
const serverAdapter = new ExpressAdapter();
serverAdapter.setBasePath("/admin/queues");

createBullBoard({
  queues: [new BullMQAdapter(myQueue, { readonly: true })],
  serverAdapter: serverAdapter,
});

// Express
const app = express();
const port = 3000;

// Bullboard
app.use("/admin/queues", serverAdapter.getRouter());

app.get("/health", (req, res) => {
  res.send("Healthy");
});

app.get("/add-job", async (req, res) => {
  const job = await myQueue.add("myJobName", { foo: "bar" });
  res.json({
    status: "Job added",
    jobId: job.id,
    checkStatusUrl: `/job-status/${job.id}`,
  });
});

app.get("/job-status/:jobId", async (req, res) => {
  const jobId = req.params.jobId;
  const job = await myQueue.getJob(jobId);

  if (!job) {
    return res.status(404).json({ error: "Job not found" });
  }

  const state = await job.getState();
  const progress = job.progress;

  res.json({
    jobId: job.id,
    state: state,
    progress: progress,
    data: job.data,
    returnvalue: job.returnvalue,
    failedReason: job.failedReason,
  });
});

// Add job and wait for completion
app.get("/add-job-and-wait", async (req, res) => {
  try {
    await addJobs();
    const job = await myQueue.add("myJobName", { foo: "bar" });

    // Wait for the job to complete (with timeout)
    const result = await job.waitUntilFinished(queueEvents, 30000); // 30 second timeout

    console.log("Job completed", result);

    res.json({
      status: "Job completed",
      jobId: job.id,
      result: result,
      data: job.data,
    });
  } catch (error) {
    res.status(500).json({
      status: "Job failed",
      error: error.message,
    });
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
