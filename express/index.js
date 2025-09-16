import express from "express";
import { Worker, Queue } from "bullmq";

const myQueue = new Queue("foo", { connection: { host: "redis" } });
async function addJobs() {
  await myQueue.add("myJobName", { foo: "bar" });
  await myQueue.add("myJobName", { qux: "baz" });
}
const app = express();
const port = 3000;

app.get("/health", (req, res) => {
  res.send("Healthy");
});

app.get("/add-job", async (req, res) => {
  await addJobs();
  res.json({ status: "Ok" });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
