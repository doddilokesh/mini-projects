let notes = JSON.parse(localStorage.getItem('notes') || '[]');
let editingId = null;

function renderNotes() {
    const grid = document.getElementById('notesGrid');
    const search = document.getElementById('search').value.toLowerCase();
    const category = document.getElementById('filterCategory').value;
    
    const filtered = notes.filter(n => {
        const matchSearch = n.title.toLowerCase().includes(search) || n.content.toLowerCase().includes(search);
        const matchCategory = !category || n.category === category;
        return matchSearch && matchCategory;
    }).sort((a, b) => b.isPinned - a.isPinned || b.id - a.id);

    if (filtered.length === 0) {
        grid.innerHTML = '<div class="empty-state"><h2>No notes yet</h2><p>Click "New Note" to create one</p></div>';
        return;
    }

    grid.innerHTML = filtered.map(note => `
        <div class="note ${note.isPinned ? 'pinned' : ''}" style="background-color: ${note.color || '#fff'}">
            <div class="note-title">${escapeHtml(note.title)}</div>
            <div class="note-content">${escapeHtml(note.content)}</div>
            <div class="note-meta">
                <span class="category">${note.category}</span>
                ${(note.tags || []).map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
            </div>
            <div class="note-actions">
                <button class="btn-pin" onclick="togglePin(${note.id})">${note.isPinned ? '📌 Unpin' : '📌 Pin'}</button>
                <button class="btn-edit" onclick="editNote(${note.id})">✏️ Edit</button>
                <button class="btn-delete" onclick="deleteNote(${note.id})">🗑️ Delete</button>
            </div>
        </div>
    `).join('');
}

function saveNote() {
    const title = document.getElementById('title').value.trim();
    const content = document.getElementById('content').value.trim();
    
    if (!title || !content) {
        alert('Title and content are required');
        return;
    }

    const note = {
        id: editingId || Date.now(),
        title,
        content,
        category: document.getElementById('category').value,
        tags: document.getElementById('tags').value.split(',').map(t => t.trim()).filter(t => t),
        color: document.getElementById('color').value,
        isPinned: editingId ? notes.find(n => n.id === editingId).isPinned : false
    };

    if (editingId) {
        notes = notes.map(n => n.id === editingId ? note : n);
    } else {
        notes.push(note);
    }

    localStorage.setItem('notes', JSON.stringify(notes));
    closeModal();
    renderNotes();
}

function editNote(id) {
    const note = notes.find(n => n.id === id);
    editingId = id;
    document.getElementById('modalTitle').textContent = 'Edit Note';
    document.getElementById('title').value = note.title;
    document.getElementById('content').value = note.content;
    document.getElementById('category').value = note.category;
    document.getElementById('tags').value = (note.tags || []).join(', ');
    document.getElementById('color').value = note.color || '#ffffff';
    document.getElementById('modal').classList.add('show');
}

function deleteNote(id) {
    if (confirm('Delete this note?')) {
        notes = notes.filter(n => n.id !== id);
        localStorage.setItem('notes', JSON.stringify(notes));
        renderNotes();
    }
}

function togglePin(id) {
    notes = notes.map(n => n.id === id ? {...n, isPinned: !n.isPinned} : n);
    localStorage.setItem('notes', JSON.stringify(notes));
    renderNotes();
}

function openModal() {
    editingId = null;
    document.getElementById('modalTitle').textContent = 'Create Note';
    document.getElementById('title').value = '';
    document.getElementById('content').value = '';
    document.getElementById('category').value = 'personal';
    document.getElementById('tags').value = '';
    document.getElementById('color').value = '#ffffff';
    document.getElementById('modal').classList.add('show');
}

function closeModal() {
    document.getElementById('modal').classList.remove('show');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

renderNotes();
