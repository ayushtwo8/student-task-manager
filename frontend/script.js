const api_url = 'http://localhost:5000/api/v1/tasks';

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

const fetchTasks = async () => {
    const response = await fetch(api_url);
    const tasks = await response.json();

    taskList.innerHTML = '';

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.textContent = task.title;
        taskList.appendChild(li);
    });
};

const addTask = async () => {
    const title = taskInput.value.trim();

    if(!title) return;

    await fetch(api_url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title })
    });

    taskInput.value = '';
    fetchTasks();
}

addBtn.addEventListener('click', addTask);

fetchTasks();