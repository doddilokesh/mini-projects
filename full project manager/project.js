var projects = [];
var tasks = [];
var team = [];
var currentFilter = 'all';

function updateStats() {
    document.getElementById('totalProjects').textContent = projects.length;
    document.getElementById('teamMembers').textContent = team.length;
    
    var completed = 0;
    var pending = 0;
    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].completed) {
            completed++;
        } else {
            pending++;
        }
    }
    
    document.getElementById('completedTasks').textContent = completed;
    document.getElementById('pendingTasks').textContent = pending;
}

function renderProjects() {
    var grid = document.getElementById('projectsGrid');
    var recent = document.getElementById('recentProjects');
    
    grid.innerHTML = '';
    recent.innerHTML = '';
    
    for (var i = 0; i < projects.length; i++) {
        var project = projects[i];
        var card = document.createElement('div');
        card.className = 'project-card';
        
        card.innerHTML = '<div class="project-header">' +
            '<div class="project-name">' + project.name + '</div>' +
            '<span class="project-status status-' + project.status + '">' + project.status.replace('-', ' ') + '</span>' +
            '</div>' +
            '<div class="project-desc">' + project.description + '</div>' +
            '<div class="project-footer">' +
            '<span>Due: ' + project.deadline + '</span>' +
            '<button class="btn-delete" onclick="deleteProject(' + project.id + ')">Delete</button>' +
            '</div>';
        
        grid.appendChild(card);
        
        if (i < 3) {
            recent.appendChild(card.cloneNode(true));
        }
    }
}

function renderTasks() {
    var list = document.getElementById('tasksList');
    list.innerHTML = '';
    
    for (var i = 0; i < tasks.length; i++) {
        var task = tasks[i];
        
        if (currentFilter === 'completed' && !task.completed) continue;
        if (currentFilter === 'pending' && task.completed) continue;
        
        var item = document.createElement('div');
        item.className = 'task-item' + (task.completed ? ' completed' : '');
        
        var projectName = '';
        for (var j = 0; j < projects.length; j++) {
            if (projects[j].id === task.projectId) {
                projectName = projects[j].name;
                break;
            }
        }
        
        item.innerHTML = '<div class="task-info">' +
            '<div class="task-title">' + task.title + '</div>' +
            '<div class="task-meta">' +
            '<span class="priority-badge priority-' + task.priority + '">' + task.priority + '</span>' +
            'Project: ' + projectName + ' | Due: ' + task.dueDate +
            '</div></div>' +
            '<div class="task-actions">' +
            (task.completed ? '' : '<button class="btn-complete" onclick="completeTask(' + task.id + ')">Complete</button>') +
            '<button class="btn-delete" onclick="deleteTask(' + task.id + ')">Delete</button>' +
            '</div>';
        
        list.appendChild(item);
    }
}

function renderTeam() {
    var grid = document.getElementById('teamGrid');
    grid.innerHTML = '';
    
    for (var i = 0; i < team.length; i++) {
        var member = team[i];
        var card = document.createElement('div');
        card.className = 'member-card';
        
        var initial = member.name.charAt(0).toUpperCase();
        
        card.innerHTML = '<div class="member-avatar">' + initial + '</div>' +
            '<div class="member-name">' + member.name + '</div>' +
            '<div class="member-role">' + member.role + '</div>' +
            '<div class="member-email">' + member.email + '</div>';
        
        grid.appendChild(card);
    }
}

function renderTimeline() {
    var timeline = document.getElementById('timeline');
    timeline.innerHTML = '';
    
    for (var i = 0; i < projects.length; i++) {
        var project = projects[i];
        var item = document.createElement('div');
        item.className = 'timeline-item';
        
        item.innerHTML = '<strong>' + project.name + '</strong><br>' +
            'Status: ' + project.status + '<br>' +
            'Deadline: ' + project.deadline;
        
        timeline.appendChild(item);
    }
}

var navLinks = document.querySelectorAll('.nav-link');
for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener('click', function(e) {
        e.preventDefault();
        var page = this.getAttribute('data-page');
        
        var allLinks = document.querySelectorAll('.nav-link');
        for (var j = 0; j < allLinks.length; j++) {
            allLinks[j].classList.remove('active');
        }
        this.classList.add('active');
        
        var pages = document.querySelectorAll('.page');
        for (var k = 0; k < pages.length; k++) {
            pages[k].classList.remove('active');
        }
        
        document.getElementById(page + 'Page').classList.add('active');
        document.getElementById('pageTitle').textContent = page.charAt(0).toUpperCase() + page.slice(1);
    });
}

document.getElementById('addProjectBtn').addEventListener('click', function() {
    document.getElementById('projectModal').classList.add('active');
});

document.getElementById('closeProjectModal').addEventListener('click', function() {
    document.getElementById('projectModal').classList.remove('active');
});

document.getElementById('projectForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var project = {
        id: Date.now(),
        name: document.getElementById('projectName').value,
        description: document.getElementById('projectDesc').value,
        deadline: document.getElementById('projectDeadline').value,
        status: document.getElementById('projectStatus').value
    };
    
    projects.push(project);
    renderProjects();
    renderTimeline();
    updateStats();
    
    document.getElementById('projectModal').classList.remove('active');
    this.reset();
    
    updateProjectSelect();
});

document.getElementById('addMemberBtn').addEventListener('click', function() {
    document.getElementById('memberModal').classList.add('active');
});

document.getElementById('closeMemberModal').addEventListener('click', function() {
    document.getElementById('memberModal').classList.remove('active');
});

document.getElementById('memberForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var member = {
        id: Date.now(),
        name: document.getElementById('memberName').value,
        email: document.getElementById('memberEmail').value,
        role: document.getElementById('memberRole').value
    };
    
    team.push(member);
    renderTeam();
    updateStats();
    
    document.getElementById('memberModal').classList.remove('active');
    this.reset();
});

function updateProjectSelect() {
    var select = document.getElementById('taskProject');
    select.innerHTML = '<option value="">Select Project</option>';
    
    for (var i = 0; i < projects.length; i++) {
        var option = document.createElement('option');
        option.value = projects[i].id;
        option.textContent = projects[i].name;
        select.appendChild(option);
    }
}

document.getElementById('closeTaskModal').addEventListener('click', function() {
    document.getElementById('taskModal').classList.remove('active');
});

document.getElementById('taskForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var task = {
        id: Date.now(),
        title: document.getElementById('taskTitle').value,
        projectId: parseInt(document.getElementById('taskProject').value),
        priority: document.getElementById('taskPriority').value,
        dueDate: document.getElementById('taskDueDate').value,
        completed: false
    };
    
    tasks.push(task);
    renderTasks();
    updateStats();
    
    document.getElementById('taskModal').classList.remove('active');
    this.reset();
});

var filterButtons = document.querySelectorAll('.filter-btn');
for (var i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener('click', function() {
        currentFilter = this.getAttribute('data-filter');
        
        var allFilters = document.querySelectorAll('.filter-btn');
        for (var j = 0; j < allFilters.length; j++) {
            allFilters[j].classList.remove('active');
        }
        this.classList.add('active');
        
        renderTasks();
    });
}

function deleteProject(id) {
    if (confirm('Delete this project?')) {
        for (var i = 0; i < projects.length; i++) {
            if (projects[i].id === id) {
                projects.splice(i, 1);
                break;
            }
        }
        renderProjects();
        renderTimeline();
        updateStats();
    }
}

function deleteTask(id) {
    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].id === id) {
            tasks.splice(i, 1);
            break;
        }
    }
    renderTasks();
    updateStats();
}

function completeTask(id) {
    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].id === id) {
            tasks[i].completed = true;
            break;
        }
    }
    renderTasks();
    updateStats();
}

updateStats();
