import express, {} from "express";
import { prismaClient } from "./config/db-config.js";
import { emailQueue } from "./config/queue-config.js";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
dotenv.config();
const app = express();
const port = 4000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(rateLimit({
    windowMs: 1000 * 60 * 15,
    limit: 10,
}));
const mailFrom = process.env.GMAIL_EMAIL;
app.post("/api/v1/notify", async (req, res) => {
    const { to: mailTo, subject, text } = req.body;
    const failedJobs = await emailQueue.getFailed();
    console.log(failedJobs);
    try {
        const putEmailInDB = await prismaClient.notification.create({
            data: {
                to: mailTo,
                from: mailFrom,
            },
        });
        //push the event in the queue
        const data = {
            id: putEmailInDB.id,
            mailFrom,
            mailTo,
            subject,
            text,
        };
        await emailQueue.add("email", data, { delay: 1000 * 5 });
        return res.status(200).json({
            message: "email sent successfully",
            data: putEmailInDB.id,
        });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "error while sending email",
        });
    }
    return res.status(500).json({
        message: "error while sending email",
    });
});
app.get("/", (req, res) => {
    res.json({
        message: "server is healthy",
    });
});
app.listen(port, () => {
    console.log(`server running on port ${port}`);
});
//# sourceMappingURL=index.js.map