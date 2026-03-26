import express from "express";
import cors from "cors";
const app = express();
app.use(cors());
app.use(express.json());
app.get("/health", (req, res) => {
    res.status(200).json({
        message: "",
    });
});
app.get("/api/v1", (req, res) => {
    res.status(200).json({ message: "Welcome to HYREHR API v1" });
});
export default app;
