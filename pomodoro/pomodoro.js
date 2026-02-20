var timer;
var timeLeft = 1500;
var totalTime = 1500;
var isRunning = false;
var currentMode = 'pomodoro';
var completedPomodoros = 0;
var totalMinutes = 0;
var totalBreaks = 0;
var tasks = [];

var pomodoroTime = 25;
var shortBreakTime = 5;
var longBreakTime = 15;

function updateDisplay() {
    var minutes = Math.floor(timeLeft / 60);
    var seconds = timeLeft % 60;
    document.getElementById('timeDisplay').textContent = 
        (minutes < 10 ? '0' : '') + minutes + ':' + (seconds < 10 ? '0' : '') + seconds;
    
    var progress = ((totalTime - timeLeft) / totalTime) * 880;
    document.getElementById('progressBar').style.strokeDashoffset = 880 - progress;
}

function startTimer() {
    if (isRunning) {
        pauseTimer();
        return;
    }
    
    isRunning = true;
    document.getElementById('startBtn').textContent = 'Pause';
    
    timer = setInterval(function() {
        timeLeft--;
        updateDisplay();
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            isRunning = false;
            document.getElementById('startBtn').textContent = 'Start';
            handleTimerComplete();
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
    isRunning = false;
    document.getElementById('startBtn').textContent = 'Start';
}

function resetTimer() {
    clearInterval(timer);
    isRunning = false;
    document.getElementById('startBtn').textContent = 'Start';
    
    if (currentMode === 'pomodoro') {
        timeLeft = pomodoroTime * 60;
        totalTime = pomodoroTime * 60;
    } else if (currentMode === 'short') {
        timeLeft = shortBreakTime * 60;
        totalTime = shortBreakTime * 60;
    } else {
        timeLeft = longBreakTime * 60;
        totalTime = longBreakTime * 60;
    }
    
    updateDisplay();
}

function handleTimerComplete() {
    if (currentMode === 'pomodoro') {
        completedPomodoros++;
        totalMinutes += pomodoroTime;
    } else {
        totalBreaks++;
    }
    
    updateStats();
    alert('Timer completed!');
    
    if (document.getElementById('autoStart').checked) {
        if (currentMode === 'pomodoro') {
            switchMode('short');
        } else {
            switchMode('pomodoro');
        }
        startTimer();
    }
}

function switchMode(mode) {
    currentMode = mode;
    
    var buttons = document.querySelectorAll('.mode-btn');
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('active');
    }
    
    document.querySelector('[data-mode="' + mode + '"]').classList.add('active');
    
    if (mode === 'pomodoro') {
        timeLeft = pomodoroTime * 60;
        totalTime = pomodoroTime * 60;
    } else if (mode === 'short') {
        timeLeft = shortBreakTime * 60;
        totalTime = shortBreakTime * 60;
    } else {
        timeLeft = longBreakTime * 60;
        totalTime = longBreakTime * 60;
    }
    
    resetTimer();
}

function updateStats() {
    document.getElementById('completedPomodoros').textContent = completedPomodoros;
    document.getElementById('totalTime').textContent = totalMinutes;
    document.getElementById('totalBreaks').textContent = totalBreaks;
}

function addTask() {
    var input = document.getElementById('taskInput');
    var taskText = input.value.trim();
    
    if (taskText === '') return;
    
    var task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };
    
    tasks.push(task);
    renderTasks();
    input.value = '';
}

function renderTasks() {
    var taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    
    for (var i = 0; i < tasks.length; i++) {
        var task = tasks[i];
        var taskItem = document.createElement('div');
        taskItem.className = 'task-item' + (task.completed ? ' completed' : '');
        
        taskItem.innerHTML = '<input type="checkbox" class="task-checkbox" ' + 
            (task.completed ? 'checked' : '') + ' onchange="toggleTask(' + task.id + ')">' +
            '<span class="task-text">' + task.text + '</span>' +
            '<button class="task-delete" onclick="deleteTask(' + task.id + ')">Delete</button>';
        
        taskList.appendChild(taskItem);
    }
}

function toggleTask(id) {
    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].id === id) {
            tasks[i].completed = !tasks[i].completed;
            break;
        }
    }
    renderTasks();
}

function deleteTask(id) {
    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].id === id) {
            tasks.splice(i, 1);
            break;
        }
    }
    renderTasks();
}

document.getElementById('startBtn').addEventListener('click', startTimer);
document.getElementById('resetBtn').addEventListener('click', resetTimer);
document.getElementById('addTaskBtn').addEventListener('click', addTask);

document.getElementById('taskInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

var modeButtons = document.querySelectorAll('.mode-btn');
for (var i = 0; i < modeButtons.length; i++) {
    modeButtons[i].addEventListener('click', function() {
        var mode = this.getAttribute('data-mode');
        switchMode(mode);
    });
}

document.getElementById('pomodoroTime').addEventListener('change', function() {
    pomodoroTime = parseInt(this.value);
    if (currentMode === 'pomodoro') {
        resetTimer();
    }
});

document.getElementById('shortBreakTime').addEventListener('change', function() {
    shortBreakTime = parseInt(this.value);
    if (currentMode === 'short') {
        resetTimer();
    }
});

document.getElementById('longBreakTime').addEventListener('change', function() {
    longBreakTime = parseInt(this.value);
    if (currentMode === 'long') {
        resetTimer();
    }
});

updateDisplay();
updateStats();
