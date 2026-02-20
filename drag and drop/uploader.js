var uploadArea = document.getElementById('uploadArea');
var fileInput = document.getElementById('fileInput');
var browseBtn = document.getElementById('browseBtn');
var filesList = document.getElementById('filesList');
var uploadBtn = document.getElementById('uploadBtn');
var clearBtn = document.getElementById('clearBtn');
var uploadActions = document.getElementById('uploadActions');
var uploadStats = document.getElementById('uploadStats');

var files = [];
var uploadedCount = 0;

browseBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    fileInput.click();
});

uploadArea.addEventListener('click', function() {
    fileInput.click();
});

fileInput.addEventListener('change', function(e) {
    handleFiles(e.target.files);
});

uploadArea.addEventListener('dragover', function(e) {
    e.preventDefault();
    uploadArea.classList.add('drag-over');
});

uploadArea.addEventListener('dragleave', function() {
    uploadArea.classList.remove('drag-over');
});

uploadArea.addEventListener('drop', function(e) {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');
    handleFiles(e.dataTransfer.files);
});

function handleFiles(fileList) {
    for (var i = 0; i < fileList.length; i++) {
        var file = fileList[i];
        
        if (file.size > 10 * 1024 * 1024) {
            alert('File ' + file.name + ' is too large. Max size is 10MB');
            continue;
        }
        
        files.push({
            file: file,
            id: Date.now() + i,
            status: 'pending',
            progress: 0
        });
    }
    
    renderFiles();
    updateStats();
    
    if (files.length > 0) {
        uploadActions.style.display = 'flex';
        uploadStats.style.display = 'flex';
    }
}

function renderFiles() {
    filesList.innerHTML = '';
    
    for (var i = 0; i < files.length; i++) {
        var fileData = files[i];
        var fileItem = document.createElement('div');
        fileItem.className = 'file-item';
        fileItem.setAttribute('data-id', fileData.id);
        
        var icon = getFileIcon(fileData.file.name);
        var size = formatFileSize(fileData.file.size);
        
        var statusClass = 'status-' + fileData.status;
        var statusText = fileData.status.charAt(0).toUpperCase() + fileData.status.slice(1);
        
        fileItem.innerHTML = '<div class="file-icon">' + icon + '</div>' +
            '<div class="file-details">' +
            '<div class="file-name">' + fileData.file.name + '</div>' +
            '<div class="file-size">' + size + '</div>' +
            '<div class="file-progress"><div class="progress-bar" style="width: ' + fileData.progress + '%"></div></div>' +
            '<div class="file-status ' + statusClass + '">' + statusText + '</div>' +
            '</div>' +
            '<button class="file-remove" onclick="removeFile(' + fileData.id + ')">Remove</button>';
        
        filesList.appendChild(fileItem);
    }
}

function getFileIcon(filename) {
    var ext = filename.split('.').pop().toLowerCase();
    
    if (ext === 'pdf') return '📄';
    if (ext === 'doc' || ext === 'docx') return '📝';
    if (ext === 'xls' || ext === 'xlsx') return '📊';
    if (ext === 'jpg' || ext === 'jpeg' || ext === 'png' || ext === 'gif') return '🖼️';
    if (ext === 'zip' || ext === 'rar') return '📦';
    if (ext === 'mp4' || ext === 'avi' || ext === 'mov') return '🎥';
    if (ext === 'mp3' || ext === 'wav') return '🎵';
    return '📁';
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    var k = 1024;
    var sizes = ['Bytes', 'KB', 'MB', 'GB'];
    var i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

function removeFile(id) {
    for (var i = 0; i < files.length; i++) {
        if (files[i].id === id) {
            files.splice(i, 1);
            break;
        }
    }
    
    renderFiles();
    updateStats();
    
    if (files.length === 0) {
        uploadActions.style.display = 'none';
        uploadStats.style.display = 'none';
    }
}

function updateStats() {
    var totalSize = 0;
    uploadedCount = 0;
    
    for (var i = 0; i < files.length; i++) {
        totalSize += files[i].file.size;
        if (files[i].status === 'success') {
            uploadedCount++;
        }
    }
    
    document.getElementById('totalFiles').textContent = files.length;
    document.getElementById('totalSize').textContent = formatFileSize(totalSize);
    document.getElementById('uploadedCount').textContent = uploadedCount;
}

uploadBtn.addEventListener('click', function() {
    for (var i = 0; i < files.length; i++) {
        if (files[i].status === 'pending') {
            uploadFile(i);
        }
    }
});

function uploadFile(index) {
    files[index].status = 'uploading';
    renderFiles();
    
    var progress = 0;
    var interval = setInterval(function() {
        progress += 10;
        files[index].progress = progress;
        renderFiles();
        
        if (progress >= 100) {
            clearInterval(interval);
            files[index].status = 'success';
            renderFiles();
            updateStats();
        }
    }, 200);
}

clearBtn.addEventListener('click', function() {
    if (confirm('Are you sure you want to clear all files?')) {
        files = [];
        uploadedCount = 0;
        filesList.innerHTML = '';
        uploadActions.style.display = 'none';
        uploadStats.style.display = 'none';
        fileInput.value = '';
    }
});
