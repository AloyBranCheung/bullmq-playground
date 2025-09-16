import { Worker } from "bullmq";
import IORedis from "ioredis";

const connection = new IORedis({ maxRetriesPerRequest: null, host: "redis" });

const worker = new Worker(
  "foo",
  async (job) => {
    // Will print { foo: 'bar'} for the first job
    // and { qux: 'baz' } for the second.
    console.log(`Processing job ${job.id}:`, job.data);

    // Simulate some work
    await new Promise((resolve) => setTimeout(resolve, Math.random() * 2000));

    // Return meaningful data
    return {
      processed: true,
      input: job.data,
      timestamp: new Date().toISOString(),
      message: `Successfully processed ${JSON.stringify(job.data)}`,
    };
  },
  { connection }
);

worker.on("waiting", (job) => {
  console.log(`Waiting: A job with ID ${job.id} is waiting`);
});

worker.on("active", (job) => {
  console.log(
    `Active: Job ${job.id} is now active; previous status was ${job.prev}`
  );
});

worker.on("completed", (job) => {
  console.log(
    `Completed: ${job.id} has completed and returned ${job.returnvalue}`
  );
});

worker.on("failed", (job) => {
  console.log(`Failed: ${job.id} has failed with reason ${job.failedReason}`);
});

console.log("Bullmq started...");
