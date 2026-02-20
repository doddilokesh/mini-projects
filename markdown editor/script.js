const editor = document.getElementById('editor');
const preview = document.getElementById('preview');

// Sample content
const sample = `# Welcome to Markdown Editor

## Features
- **Live Preview**
- *Easy Formatting*
- Code blocks
- Links and images

### Code Example
\`\`\`javascript
function hello() {
    console.log("Hello World!");
}
\`\`\`

### Blockquote
> This is a blockquote example

### List
1. First item
2. Second item
3. Third item

### Link
[Visit GitHub](https://github.com)

---

Start editing to see the magic! ✨`;

editor.value = sample;

// Live preview
function updatePreview() {
    const markdown = editor.value;
    preview.innerHTML = marked.parse(markdown);
}

editor.addEventListener('input', updatePreview);
updatePreview();

// Toolbar actions
document.querySelectorAll('.tool-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        insertMarkdown(action);
    });
});

function insertMarkdown(action) {
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    const text = editor.value;
    const selected = text.substring(start, end);
    let replacement = '';

    switch(action) {
        case 'bold':
            replacement = `**${selected || 'bold text'}**`;
            break;
        case 'italic':
            replacement = `*${selected || 'italic text'}*`;
            break;
        case 'heading':
            replacement = `\n## ${selected || 'Heading'}\n`;
            break;
        case 'link':
            replacement = `[${selected || 'link text'}](url)`;
            break;
        case 'image':
            replacement = `![${selected || 'alt text'}](image-url)`;
            break;
        case 'code':
            replacement = `\`${selected || 'code'}\``;
            break;
        case 'list':
            replacement = `\n- ${selected || 'list item'}\n`;
            break;
        case 'quote':
            replacement = `\n> ${selected || 'quote'}\n`;
            break;
    }

    editor.value = text.substring(0, start) + replacement + text.substring(end);
    editor.focus();
    
    const newPos = start + replacement.length;
    editor.setSelectionRange(newPos, newPos);
    
    updatePreview();
}

// Clear
document.getElementById('clearBtn').addEventListener('click', () => {
    if (confirm('Clear all content?')) {
        editor.value = '';
        updatePreview();
    }
});

// Copy HTML
document.getElementById('copyBtn').addEventListener('click', () => {
    const html = preview.innerHTML;
    navigator.clipboard.writeText(html).then(() => {
        alert('HTML copied to clipboard!');
    });
});

// Download MD
document.getElementById('downloadBtn').addEventListener('click', () => {
    const content = editor.value;
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'document.md';
    a.click();
    URL.revokeObjectURL(url);
});

// Keyboard shortcuts
editor.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case 'b':
                e.preventDefault();
                insertMarkdown('bold');
                break;
            case 'i':
                e.preventDefault();
                insertMarkdown('italic');
                break;
            case 'k':
                e.preventDefault();
                insertMarkdown('link');
                break;
        }
    }
    
    // Tab support
    if (e.key === 'Tab') {
        e.preventDefault();
        const start = editor.selectionStart;
        const end = editor.selectionEnd;
        editor.value = editor.value.substring(0, start) + '    ' + editor.value.substring(end);
        editor.selectionStart = editor.selectionEnd = start + 4;
    }
});
