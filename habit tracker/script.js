/**
 * HABIT TRACKER - JAVASCRIPT
 * Simple Habit Tracker with Calendar Heat Map
 */

// ========================================
// DOM ELEMENTS
// ========================================

// Input and Buttons
const habitInput = document.getElementById('habit-input');
const addHabitBtn = document.getElementById('add-habit-btn');
const habitsContainer = document.getElementById('habits-container');
const heatmapContainer = document.getElementById('heatmap');

// Stats
const currentStreakSpan = document.getElementById('current-streak');
const longestStreakSpan = document.getElementById('longest-streak');

// Theme
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');

// ========================================
// STATE
// ========================================

let habits = [];
let completionData = {}; // { "2024-01-15": count }
let currentStreak = 0;
let longestStreak = 0;

// ========================================
// INITIALIZATION
// ========================================

function init() {
    loadData();
    loadTheme();
    renderHabits();
    renderHeatmap();
    calculateStreaks();
    setupEventListeners();
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
    addHabitBtn.addEventListener('click', addHabit);
    habitInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addHabit();
    });
    themeToggle.addEventListener('click', toggleTheme);
}

// ========================================
// HABIT FUNCTIONS
// ========================================

/**
 * Add a new habit
 */
function addHabit() {
    const habitName = habitInput.value.trim();
    
    if (!habitName) {
        alert('Please enter a habit name!');
        return;
    }
    
    const habit = {
        id: Date.now(),
        name: habitName,
        created: getTodayDate()
    };
    
    habits.push(habit);
    saveData();
    renderHabits();
    habitInput.value = '';
    
    // Check if completed today
    checkTodayCompletion(habit.id);
}

/**
 * Toggle habit completion for today
 */
function toggleHabit(id) {
    const today = getTodayDate();
    const key = `${id}_${today}`;
    
    if (completionData[key]) {
        delete completionData[key];
    } else {
        completionData[key] = 1;
    }
    
    saveData();
    renderHabits();
    renderHeatmap();
    calculateStreaks();
}

/**
 * Delete a habit
 */
function deleteHabit(id) {
    habits = habits.filter(h => h.id !== id);
    
    // Remove completion data for this habit
    Object.keys(completionData).forEach(key => {
        if (key.startsWith(`${id}_`)) {
            delete completionData[key];
        }
    });
    
    saveData();
    renderHabits();
    renderHeatmap();
    calculateStreaks();
}

/**
 * Check if habit is completed today
 */
function checkTodayCompletion(habitId) {
    const today = getTodayDate();
    const key = `${habitId}_${today}`;
    return !!completionData[key];
}

/**
 * Render all habits
 */
function renderHabits() {
    if (habits.length === 0) {
        habitsContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-clipboard-list"></i>
                <p>No habits yet. Add one above!</p>
            </div>
        `;
        return;
    }
    
    habitsContainer.innerHTML = habits.map(habit => {
        const isCompleted = checkTodayCompletion(habit.id);
        const totalDays = getHabitTotalDays(habit.id);
        
        return `
            <div class="habit-item ${isCompleted ? 'completed' : ''}">
                <input 
                    type="checkbox" 
                    class="habit-checkbox"
                    ${isCompleted ? 'checked' : ''}
                    onchange="toggleHabit(${habit.id})"
                >
                <span class="habit-name">${escapeHtml(habit.name)}</span>
                <span class="habit-streak">${totalDays} days</span>
                <button class="delete-btn" onclick="deleteHabit(${habit.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    }).join('');
}

/**
 * Get total days a habit was completed
 */
function getHabitTotalDays(habitId) {
    let count = 0;
    Object.keys(completionData).forEach(key => {
        if (key.startsWith(`${habitId}_`)) {
            count++;
        }
    });
    return count;
}

// ========================================
// HEAT MAP FUNCTIONS
// ========================================

/**
 * Render the heat map calendar
 */
function renderHeatmap() {
    const weeks = 52; // Show last year
    const today = new Date();
    const cells = [];
    
    // Generate dates for the last 52 weeks
    for (let i = weeks * 7 - 1; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateStr = formatDate(date);
        
        // Calculate completion level for this day
        const dayCompletions = getDayCompletions(dateStr);
        const level = Math.min(4, Math.floor(dayCompletions / 2)); // 0-4 level
        
        cells.push(`
            <div 
                class="heat-cell level-${level}" 
                title="${dateStr}: ${dayCompletions} habits completed"
            ></div>
        `);
    }
    
    heatmapContainer.innerHTML = cells.join('');
}

/**
 * Get total completions for a specific day
 */
function getDayCompletions(dateStr) {
    let count = 0;
    Object.keys(completionData).forEach(key => {
        if (key.endsWith(`_${dateStr}`)) {
            count += completionData[key];
        }
    });
    return count;
}

/**
 * Calculate current and longest streak
 */
function calculateStreaks() {
    let current = 0;
    let longest = 0;
    let tempStreak = 0;
    
    const today = new Date();
    
    // Check streak from today backwards
    for (let i = 0; i < 365; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateStr = formatDate(date);
        
        const completions = getDayCompletions(dateStr);
        
        if (completions > 0) {
            tempStreak++;
            if (i === 0 || current > 0) {
                current = tempStreak;
            }
        } else {
            if (tempStreak > longest) {
                longest = tempStreak;
            }
            tempStreak = 0;
            if (i === 0) {
                current = 0;
            }
        }
    }
    
    if (tempStreak > longest) {
        longest = tempStreak;
    }
    
    currentStreak = current;
    longestStreak = longest;
    
    currentStreakSpan.textContent = currentStreak;
    longestStreakSpan.textContent = longestStreak;
}

// ========================================
// THEME FUNCTIONS
// ========================================

/**
 * Toggle between light and dark theme
 */
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('habitTrackerTheme', newTheme);
    
    // Update icon
    if (newTheme === 'dark') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
}

/**
 * Load theme from localStorage
 */
function loadTheme() {
    const savedTheme = localStorage.getItem('habitTrackerTheme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        if (savedTheme === 'dark') {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    }
}

// ========================================
// DATA STORAGE
// ========================================

/**
 * Save data to localStorage
 */
function saveData() {
    localStorage.setItem('habitTrackerHabits', JSON.stringify(habits));
    localStorage.setItem('habitTrackerCompletions', JSON.stringify(completionData));
}

/**
 * Load data from localStorage
 */
function loadData() {
    const savedHabits = localStorage.getItem('habitTrackerHabits');
    const savedCompletions = localStorage.getItem('habitTrackerCompletions');
    
    if (savedHabits) {
        habits = JSON.parse(savedHabits);
    }
    
    if (savedCompletions) {
        completionData = JSON.parse(savedCompletions);
    }
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

/**
 * Get today's date in YYYY-MM-DD format
 */
function getTodayDate() {
    return formatDate(new Date());
}

/**
 * Format date to YYYY-MM-DD
 */
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ========================================
// MAKE FUNCTIONS GLOBAL
// ========================================

window.toggleHabit = toggleHabit;
window.deleteHabit = deleteHabit;

// ========================================
// INITIALIZE APP
// ========================================

document.addEventListener('DOMContentLoaded', init);
