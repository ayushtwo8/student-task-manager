import express, {} from "express";
import cors from "cors";
import { addTask, readTasks } from "./taskService.js";
import { z } from "zod";
const app = express();
const PORT = 5000;
app.use(cors());
app.use(express.json());
app.get("/health", (req, res) => {
    res.send("Healthy");
});
app.get("/api/v1/tasks", (req, res) => {
    try {
        const tasks = readTasks();
        res.json(tasks);
    }
    catch (error) {
        console.error("Error reading tasks:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});
app.post("/api/v1/tasks", (req, res) => {
    try {
        const result = z
            .object({
            title: z
                .string()
                .min(1, "Task title cannot be empty")
                .max(255, " Task title is too long"),
        })
            .safeParse(req.body);
        if (!result.success) {
            return res.status(400).json({ error: result.error.issues[0]?.message });
        }
        const { title } = result.data;
        const task = addTask(title.trim());
        res.status(201).json(task);
    }
    catch (error) {
        console.error("Error adding task:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});
app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
});
//# sourceMappingURL=index.js.map