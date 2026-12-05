let text = document.getElementById('taskInput');
let element = document.getElementById('taskList');
let buttom = document.getElementById('addTaskBtn');

let btnAll = document.getElementById('filterAll');
let btnCompleted = document.getElementById('filterCompleted');
let btnUncompleted = document.getElementById('filterUncompleted');

let tasks = [];
let currentFilter = 'all'; 

function saveTasks() {
    localStorage.setItem('myTasks', JSON.stringify(tasks));
}

function createTask(taskObj) {
    let li = document.createElement('li');

    let div = document.createElement('div');
    div.textContent = taskObj.text;
    
    if (taskObj.completed) {
        div.classList.add('completed');
    }

    div.addEventListener('click', () => {
        div.classList.toggle('completed');
        taskObj.completed = !taskObj.completed;
        saveTasks();
        if (currentFilter !== 'all') {
            renderTasks();
        }
    });

    let del = document.createElement('button');
    del.textContent = 'Удалить';
    
    del.addEventListener('click', () => {
        element.removeChild(li);
        tasks = tasks.filter(t => t !== taskObj);
        saveTasks();
    });

    li.appendChild(div);
    li.appendChild(del);
    element.appendChild(li);
}

function addTask() {
    let taskText = text.value.trim();

    if (taskText === '') return;

    let newTask = {
        text: taskText,
        completed: false
    };

    tasks.push(newTask);           
    saveTasks();                   
    
    renderTasks(); 

    text.value = "";
    text.focus();
}


function renderTasks() {
    element.innerHTML = ''; 

    tasks.forEach(task => {
        if (currentFilter === 'all') {
            createTask(task);
        } else if (currentFilter === 'completed' && task.completed) {
            createTask(task);
        } else if (currentFilter === 'uncompleted' && !task.completed) {
            createTask(task);
        }
    });
}

function loadTasks() {
    let saved = localStorage.getItem('myTasks');
    if (saved) {
        tasks = JSON.parse(saved);
        renderTasks(); 
    }
}


buttom.addEventListener('click', addTask);

text.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        addTask();
    }
});

btnAll.addEventListener('click', () => {
    currentFilter = 'all';
    updateActiveFilterBtn(btnAll);
    renderTasks();
});

btnCompleted.addEventListener('click', () => {
    currentFilter = 'completed';
    updateActiveFilterBtn(btnCompleted);
    renderTasks();
});

btnUncompleted.addEventListener('click', () => {
    currentFilter = 'uncompleted';
    updateActiveFilterBtn(btnUncompleted);
    renderTasks();
});


function updateActiveFilterBtn(activeBtn) {
    btnAll.classList.remove('active');
    btnCompleted.classList.remove('active');
    btnUncompleted.classList.remove('active');
    activeBtn.classList.add('active');
}ы

loadTasks();