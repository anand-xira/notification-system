import { redis } from "../../backend/dist/config/queue-config.js";
import { Worker } from "bullmq";
import { sendMail } from "./services/mail-service.js";
import dotenv from "dotenv";
dotenv.config();
const worker = new Worker("email", async (job) => {
    const data = job.data;
    if (Math.random() < 0.5) {
        throw new Error("Random failure for testing retries");
    }
    switch (job.name) {
        case "email":
            const response = await sendMail(data);
            console.log(response);
            return;
    }
}, {
    connection: redis,
    limiter: {
        max: 30,
        duration: 30_000,
    },
});
worker.on("failed", (job, err) => {
    if (job) {
        console.error(`❌ Job ${job.id} failed (attempt ${job.attemptsMade}) with: ${err.message}`);
    }
});
worker.on("completed", (job) => {
    console.log(`✅ Job ${job.id} succeeded after ${job.attemptsMade} attempts`);
});
// worker.on("failed", (job, err) => {
//   if (job) {
//     console.log(
//       `Job ${job.id} failed with ${err.message}, attempts made: ${job.attemptsMade}`
//     );
//   } else {
//     console.log(`A job failed with ${err.message}, but job is undefined.`);
//   }
// });
//# sourceMappingURL=index.js.map