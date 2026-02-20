/**
 * JOB SEARCH APP - JAVASCRIPT
 * Simple Job Search with Filters and Saved Jobs
 */

// ========================================
// DOM ELEMENTS
// ========================================

const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const locationFilter = document.getElementById('location-filter');
const typeFilter = document.getElementById('type-filter');
const jobsContainer = document.getElementById('jobs-container');
const savedJobsContainer = document.getElementById('saved-jobs');
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');

// ========================================
// SAMPLE JOBS DATA
// ========================================

const sampleJobs = [
    {
        id: 1,
        title: "Frontend Developer",
        company: "TechCorp",
        location: "remote",
        type: "full-time",
        salary: "$80,000 - $120,000",
        description: "Build amazing user interfaces"
    },
    {
        id: 2,
        title: "Backend Engineer",
        company: "DataSystems",
        location: "san francisco",
        type: "full-time",
        salary: "$100,000 - $140,000",
        description: "Design and implement APIs"
    },
    {
        id: 3,
        title: "UX Designer",
        company: "CreativeStudio",
        location: "new york",
        type: "full-time",
        salary: "$70,000 - $100,000",
        description: "Create beautiful user experiences"
    },
    {
        id: 4,
        title: "Marketing Intern",
        company: "GrowthCo",
        location: "los angeles",
        type: "internship",
        salary: "$20 - $25/hour",
        description: "Help grow our brand"
    },
    {
        id: 5,
        title: "Part-time Support",
        company: "HelpDesk Inc",
        location: "chicago",
        type: "part-time",
        salary: "$18 - $22/hour",
        description: "Customer support specialist"
    },
    {
        id: 6,
        title: "DevOps Engineer",
        company: "CloudTech",
        location: "austin",
        type: "full-time",
        salary: "$90,000 - $130,000",
        description: "Manage cloud infrastructure"
    },
    {
        id: 7,
        title: "Mobile Developer",
        company: "AppWorks",
        location: "remote",
        type: "contract",
        salary: "$60 - $80/hour",
        description: "Build iOS and Android apps"
    },
    {
        id: 8,
        title: "Data Analyst",
        company: "DataDriven",
        location: "seattle",
        type: "full-time",
        salary: "$75,000 - $110,000",
        description: "Analyze business data"
    }
];

// ========================================
// STATE
// ========================================

let savedJobs = [];
let filteredJobs = [...sampleJobs];

// ========================================
// INITIALIZATION
// ========================================

function init() {
    loadSavedJobs();
    loadTheme();
    renderJobs(filteredJobs);
    renderSavedJobs();
    setupEventListeners();
}

function setupEventListeners() {
    searchBtn.addEventListener('click', searchJobs);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchJobs();
    });
    locationFilter.addEventListener('change', searchJobs);
    typeFilter.addEventListener('change', searchJobs);
    themeToggle.addEventListener('click', toggleTheme);
}

// ========================================
// JOB SEARCH & FILTER
// ========================================

function searchJobs() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const location = locationFilter.value.toLowerCase();
    const type = typeFilter.value.toLowerCase();
    
    filteredJobs = sampleJobs.filter(job => {
        // Search filter
        const matchesSearch = !searchTerm || 
            job.title.toLowerCase().includes(searchTerm) ||
            job.company.toLowerCase().includes(searchTerm) ||
            job.description.toLowerCase().includes(searchTerm);
        
        // Location filter
        const matchesLocation = !location || 
            job.location.toLowerCase() === location;
        
        // Type filter
        const matchesType = !type || 
            job.type.toLowerCase() === type;
        
        return matchesSearch && matchesLocation && matchesType;
    });
    
    renderJobs(filteredJobs);
}

// ========================================
// RENDER FUNCTIONS
// ========================================

function renderJobs(jobs) {
    if (jobs.length === 0) {
        jobsContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-search"></i>
                <p>No jobs found. Try different filters.</p>
            </div>
        `;
        return;
    }
    
    jobsContainer.innerHTML = jobs.map(job => {
        const isSaved = savedJobs.some(s => s.id === job.id);
        return `
            <div class="job-card">
                <div class="job-header">
                    <div>
                        <div class="job-title">${escapeHtml(job.title)}</div>
                        <div class="job-company">${escapeHtml(job.company)}</div>
                    </div>
                    <span class="job-type">${formatType(job.type)}</span>
                </div>
                <div class="job-details">
                    <span><i class="fas fa-map-marker-alt"></i> ${formatLocation(job.location)}</span>
                    <span class="job-salary"><i class="fas fa-dollar-sign"></i> ${escapeHtml(job.salary)}</span>
                </div>
                <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 15px;">${escapeHtml(job.description)}</p>
                <div class="job-actions">
                    <button class="action-btn apply-btn" onclick="applyJob(${job.id})">
                        <i class="fas fa-paper-plane"></i> Apply
                    </button>
                    <button class="action-btn save-btn ${isSaved ? 'saved' : ''}" onclick="toggleSaveJob(${job.id})">
                        <i class="fas fa-bookmark"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function renderSavedJobs() {
    if (savedJobs.length === 0) {
        savedJobsContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-bookmark"></i>
                <p>No saved jobs yet.</p>
            </div>
        `;
        return;
    }
    
    savedJobsContainer.innerHTML = savedJobs.map(job => `
        <div class="job-card">
            <div class="job-header">
                <div>
                    <div class="job-title">${escapeHtml(job.title)}</div>
                    <div class="job-company">${escapeHtml(job.company)}</div>
                </div>
                <span class="job-type">${formatType(job.type)}</span>
            </div>
            <div class="job-details">
                <span><i class="fas fa-map-marker-alt"></i> ${formatLocation(job.location)}</span>
                <span class="job-salary"><i class="fas fa-dollar-sign"></i> ${escapeHtml(job.salary)}</span>
            </div>
            <div class="job-actions">
                <button class="action-btn apply-btn" onclick="applyJob(${job.id})">
                    <i class="fas fa-paper-plane"></i> Apply
                </button>
                <button class="action-btn save-btn saved" onclick="toggleSaveJob(${job.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// ========================================
// JOB ACTIONS
// ========================================

function toggleSaveJob(jobId) {
    const job = sampleJobs.find(j => j.id === jobId);
    if (!job) return;
    
    const index = savedJobs.findIndex(j => j.id === jobId);
    
    if (index > -1) {
        savedJobs.splice(index, 1);
    } else {
        savedJobs.push(job);
    }
    
    saveSavedJobs();
    renderJobs(filteredJobs);
    renderSavedJobs();
}

function applyJob(jobId) {
    const job = sampleJobs.find(j => j.id === jobId);
    if (job) {
        alert(`Applied to ${job.title} at ${job.company}!`);
    }
}

// ========================================
// THEME FUNCTIONS
// ========================================

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('jobSearchTheme', newTheme);
    
    if (newTheme === 'dark') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
}

function loadTheme() {
    const savedTheme = localStorage.getItem('jobSearchTheme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        if (savedTheme === 'dark') {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    }
}

// ========================================
// LOCAL STORAGE
// ========================================

function saveSavedJobs() {
    localStorage.setItem('jobSearchSaved', JSON.stringify(savedJobs));
}

function loadSavedJobs() {
    const saved = localStorage.getItem('jobSearchSaved');
    if (saved) {
        savedJobs = JSON.parse(saved);
    }
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

function formatType(type) {
    return type.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

function formatLocation(location) {
    return location.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ========================================
// MAKE FUNCTIONS GLOBAL
// ========================================

window.toggleSaveJob = toggleSaveJob;
window.applyJob = applyJob;

// ========================================
// INITIALIZE
// ========================================

document.addEventListener('DOMContentLoaded', init);
