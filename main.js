// Task Manager
const tasks = [];

function addTask(title, priority = 'medium') {
    const task = {
        id: tasks.length + 1,
        title,
        priority,
        completed: false,
        createdAt: new Date().toISOString()
    };
    tasks.push(task);
    console.log(`Added the following task: ${title} [${priority}]`);
    return task;
}

function completeTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = true;
        console.log(`Completed the following task: ${task.title}`);
    }
}

function listTasks(filter = 'all') {
    const filtered = filter === 'all'
        ? tasks
        : tasks.filter(t => filter === 'done' ? t.completed : !t.completed);
    filtered.forEach(t => {
        console.log(`[${t.completed ? 'x' : ' '}] #${t.id} ${t.title} (${t.priority})`);
    });
}

// Demo usage
addTask('Set up CI/CD pipeline', 'high');
addTask('Write unit tests', 'medium');
addTask('Update README', 'low');
completeTask(1);
listTasks();