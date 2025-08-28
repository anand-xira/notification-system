import { Redis } from "ioredis";
import { Queue } from "bullmq";
export const redis = new Redis({
    port: 6379,
    maxRetriesPerRequest: null,
});
export const emailQueue = new Queue("email", {
    connection: redis,
    defaultJobOptions: {
        attempts: 5,
        backoff: {
            type: "exponential",
            delay: 1000,
        },
        removeOnComplete: 1000,
        removeOnFail: 500,
    },
});
//# sourceMappingURL=queue-config.js.map