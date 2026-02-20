let currentCategory = 'all';
let comments = {};

// Initialize
renderBlogGrid(posts);

// Navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.dataset.page;
        
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.getElementById(page + 'Page').classList.add('active');
    });
});

// Render blog grid
function renderBlogGrid(postsToRender) {
    const grid = document.getElementById('blogGrid');
    
    if (postsToRender.length === 0) {
        grid.innerHTML = '<p style="text-align:center;color:#7f8c8d;">No posts found</p>';
        return;
    }
    
    grid.innerHTML = postsToRender.map(post => `
        <div class="blog-card" onclick="openPost(${post.id})">
            <img src="${post.image}" alt="${post.title}" class="blog-image">
            <div class="blog-content">
                <span class="blog-category">${post.category}</span>
                <h3 class="blog-title">${post.title}</h3>
                <p class="blog-excerpt">${post.excerpt}</p>
                <div class="blog-meta">
                    <div class="blog-author">
                        <div class="author-avatar">${post.author.charAt(0)}</div>
                        <span>${post.author}</span>
                    </div>
                    <span>${post.readTime} read</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter by category
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        currentCategory = btn.dataset.category;
        filterPosts();
    });
});

// Search
document.getElementById('searchInput').addEventListener('input', (e) => {
    filterPosts();
});

function filterPosts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    let filtered = posts;
    
    if (currentCategory !== 'all') {
        filtered = filtered.filter(post => post.category === currentCategory);
    }
    
    if (searchTerm) {
        filtered = filtered.filter(post => 
            post.title.toLowerCase().includes(searchTerm) ||
            post.excerpt.toLowerCase().includes(searchTerm) ||
            post.content.toLowerCase().includes(searchTerm)
        );
    }
    
    renderBlogGrid(filtered);
}

// Open post
function openPost(id) {
    const post = posts.find(p => p.id === id);
    
    document.getElementById('postDetail').innerHTML = `
        <div class="post-header">
            <span class="blog-category">${post.category}</span>
            <h1 class="post-title">${post.title}</h1>
            <div class="post-meta">
                <span>By ${post.author}</span>
                <span>${post.date}</span>
                <span>${post.readTime} read</span>
            </div>
        </div>
        <img src="${post.image}" alt="${post.title}" class="post-image">
        <div class="post-body">
            <p>${post.content}</p>
        </div>
    `;
    
    loadComments(id);
    
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('postPage').classList.add('active');
    
    window.scrollTo(0, 0);
}

// Back button
document.getElementById('backBtn').addEventListener('click', () => {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('homePage').classList.add('active');
});

// Comments
function loadComments(postId) {
    const postComments = comments[postId] || [];
    document.getElementById('commentCount').textContent = postComments.length;
    
    const commentsList = document.getElementById('commentsList');
    
    if (postComments.length === 0) {
        commentsList.innerHTML = '<p style="color:#7f8c8d;text-align:center;">No comments yet. Be the first to comment!</p>';
        return;
    }
    
    commentsList.innerHTML = postComments.map(comment => `
        <div class="comment">
            <div class="comment-header">
                <span class="comment-author">${comment.name}</span>
                <span class="comment-date">${comment.date}</span>
            </div>
            <p class="comment-text">${comment.text}</p>
        </div>
    `).join('');
}

document.getElementById('submitComment').addEventListener('click', () => {
    const name = document.getElementById('commentName').value.trim();
    const text = document.getElementById('commentText').value.trim();
    
    if (!name || !text) {
        alert('Please fill in all fields');
        return;
    }
    
    const postId = getCurrentPostId();
    
    if (!comments[postId]) {
        comments[postId] = [];
    }
    
    comments[postId].push({
        name: name,
        text: text,
        date: new Date().toLocaleDateString()
    });
    
    document.getElementById('commentName').value = '';
    document.getElementById('commentText').value = '';
    
    loadComments(postId);
});

function getCurrentPostId() {
    const title = document.querySelector('.post-title').textContent;
    return posts.find(p => p.title === title).id;
}

// Store comments in localStorage
window.addEventListener('beforeunload', () => {
    localStorage.setItem('blogComments', JSON.stringify(comments));
});

// Load comments from localStorage
const savedComments = localStorage.getItem('blogComments');
if (savedComments) {
    comments = JSON.parse(savedComments);
}
