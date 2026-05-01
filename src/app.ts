import express from "express";
import cors from "cors";
import helmet from "helmet";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth";
import feedbackRouter from "./feedback/feedback.router";
import { errorHandler } from "./middleware/error.middleware";
import commentRouter from "./comment/comment.router";
import { apiLimiter, authLimiter } from "./middleware/rateLimit.middleware";

const app = express();

app.use(helmet());
app.use(
  cors({  
    origin: [process.env.FRONTEND_URL as string, 'http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Cookie'],
}),
);

app.use('/api', apiLimiter)
app.use('/api/auth', authLimiter)

app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json());

app.use("/api", feedbackRouter);
app.use("/api", commentRouter);

//For railway
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/", (req, res) => {
  res.json({ status: "ok" });
});

app.use(errorHandler);

export default app;
