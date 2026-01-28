# Student Task Manager

## 1. Project Title & Goal
A simple full-stack Student Task Manager that allows users to add and view homework tasks using a TypeScript-based Node.js backend and a lightweight HTML, CSS, and JavaScript frontend.

---

## 2. Setup Instructions

### Backend
```bash
cd backend
npm install
npm run dev
```

The backend server will start at:
```
http://localhost:3000
```

### Frontend
Open the following file directly in your browser:
```
frontend/index.html
```

---

## 3. The Logic (How I Thought)

### Why did I choose this approach?
I chose Node.js with Express and TypeScript to build a simple, type-safe backend while keeping the solution easy to understand and runnable locally.  
Tasks are stored in a local JSON file to strictly follow the assignment constraint of not using external services or databases.

The frontend is built using plain HTML, CSS, and JavaScript with clear separation of structure, styling, and logic to demonstrate SPA-like behavior without unnecessary frameworks.

### What was the hardest bug I faced, and how did I fix it?
While running the project using ES Modules, the `__dirname` variable was not available in the compiled JavaScript output.  
This issue was fixed by using `import.meta.url` along with `fileURLToPath`, which is the recommended approach for handling file paths in modern Node.js ES Module environments.

---

## 4. Output Screenshots

Below is a screenshot of the application showing **three tasks added successfully**:

![Student Task Manager Screenshot](./screenshots/image.png)

---

## 5. Future Improvements

If I had two more days, I would:
- Add edit and delete functionality for tasks
- Improve UI feedback with loading and error states
- Replace JSON file storage with SQLite for better scalability
- Add basic unit tests for backend API endpoints
- Use react 
- Add authentication
