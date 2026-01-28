import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {} from './types.js';
const filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.join(__dirname, "..", "tasks.json");
export const readTasks = () => {
    if (!fs.existsSync(DATA_PATH)) {
        fs.writeFileSync(DATA_PATH, JSON.stringify([]));
    }
    const data = fs.readFileSync(DATA_PATH, 'utf-8');
    return JSON.parse(data);
};
export const addTask = (title) => {
    const tasks = readTasks();
    const newTask = {
        id: Date.now(),
        title: title,
        createdAt: new Date().toISOString()
    };
    tasks.push(newTask);
    fs.writeFileSync(DATA_PATH, JSON.stringify(tasks, null, 2));
    return newTask;
};
//# sourceMappingURL=taskService.js.map