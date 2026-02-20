let fields = [];
let selected = null;
let id = 0;

const canvas = document.getElementById('canvas');
const propContent = document.getElementById('propContent');

// Drag & Drop
document.querySelectorAll('.element').forEach(el => {
    el.addEventListener('dragstart', e => {
        e.dataTransfer.setData('type', e.target.dataset.type);
    });
});

canvas.addEventListener('dragover', e => {
    e.preventDefault();
    canvas.classList.add('drag-over');
});

canvas.addEventListener('dragleave', () => {
    canvas.classList.remove('drag-over');
});

canvas.addEventListener('drop', e => {
    e.preventDefault();
    canvas.classList.remove('drag-over');
    addField(e.dataTransfer.getData('type'));
});

function addField(type) {
    const field = {
        id: ++id,
        type,
        label: type.charAt(0).toUpperCase() + type.slice(1),
        placeholder: '',
        required: false,
        options: ['Option 1', 'Option 2']
    };
    fields.push(field);
    render();
    selectField(field.id);
}

function render() {
    const placeholder = canvas.querySelector('.placeholder');
    if (placeholder && fields.length > 0) placeholder.remove();
    
    canvas.innerHTML = fields.map(f => {
        const sel = selected === f.id ? 'selected' : '';
        let input = '';
        
        if (f.type === 'textarea') {
            input = `<textarea placeholder="${f.placeholder}" ${f.required ? 'required' : ''}></textarea>`;
        } else if (f.type === 'select') {
            input = `<select ${f.required ? 'required' : ''}>
                <option value="">Select...</option>
                ${f.options.map(o => `<option>${o}</option>`).join('')}
            </select>`;
        } else if (f.type === 'radio' || f.type === 'checkbox') {
            input = `<div class="options">
                ${f.options.map(o => `
                    <label class="option">
                        <input type="${f.type}" name="${f.type}-${f.id}" value="${o}">
                        <span>${o}</span>
                    </label>
                `).join('')}
            </div>`;
        } else {
            input = `<input type="${f.type}" placeholder="${f.placeholder}" ${f.required ? 'required' : ''}>`;
        }
        
        return `
            <div class="field ${sel}" data-id="${f.id}">
                <div class="field-header">
                    <label class="field-label">${f.label}${f.required ? ' *' : ''}</label>
                    <div class="field-actions">
                        <button onclick="deleteField(${f.id})">✕</button>
                    </div>
                </div>
                ${input}
            </div>
        `;
    }).join('');
    
    document.querySelectorAll('.field').forEach(el => {
        el.addEventListener('click', e => {
            e.stopPropagation();
            selectField(parseInt(el.dataset.id));
        });
    });
}

function selectField(fieldId) {
    selected = fieldId;
    render();
    showProps();
}

function deleteField(fieldId) {
    fields = fields.filter(f => f.id !== fieldId);
    selected = null;
    render();
    showProps();
    if (fields.length === 0) {
        canvas.innerHTML = '<div class="placeholder">Drag elements here to build your form</div>';
    }
}

function showProps() {
    if (!selected) {
        propContent.innerHTML = '<p class="no-select">Select a field to edit</p>';
        return;
    }
    
    const field = fields.find(f => f.id === selected);
    let html = `
        <div class="prop-group">
            <label class="prop-label">Label</label>
            <input type="text" class="prop-input" id="label" value="${field.label}">
        </div>
    `;
    
    if (field.type !== 'radio' && field.type !== 'checkbox' && field.type !== 'select') {
        html += `
            <div class="prop-group">
                <label class="prop-label">Placeholder</label>
                <input type="text" class="prop-input" id="placeholder" value="${field.placeholder}">
            </div>
        `;
    }
    
    if (field.type === 'select' || field.type === 'radio' || field.type === 'checkbox') {
        html += `
            <div class="prop-group">
                <label class="prop-label">Options</label>
                <div class="option-list" id="optionList">
                    ${field.options.map((o, i) => `
                        <div class="option-item">
                            <input type="text" class="prop-input" value="${o}" data-index="${i}">
                            <button onclick="removeOption(${i})">✕</button>
                        </div>
                    `).join('')}
                </div>
                <button class="add-option" onclick="addOption()">+ Add Option</button>
            </div>
        `;
    }
    
    html += `
        <div class="prop-group">
            <label class="prop-checkbox">
                <input type="checkbox" id="required" ${field.required ? 'checked' : ''}>
                <span>Required</span>
            </label>
        </div>
    `;
    
    propContent.innerHTML = html;
    
    document.getElementById('label')?.addEventListener('input', e => {
        field.label = e.target.value;
        render();
    });
    
    document.getElementById('placeholder')?.addEventListener('input', e => {
        field.placeholder = e.target.value;
        render();
    });
    
    document.getElementById('required')?.addEventListener('change', e => {
        field.required = e.target.checked;
        render();
    });
    
    document.querySelectorAll('#optionList input').forEach(input => {
        input.addEventListener('input', e => {
            field.options[e.target.dataset.index] = e.target.value;
            render();
        });
    });
}

function addOption() {
    const field = fields.find(f => f.id === selected);
    field.options.push(`Option ${field.options.length + 1}`);
    showProps();
    render();
}

function removeOption(index) {
    const field = fields.find(f => f.id === selected);
    field.options.splice(index, 1);
    showProps();
    render();
}

// Export
document.getElementById('exportBtn').addEventListener('click', () => {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Form</title>
    <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; }
        .field { margin-bottom: 20px; }
        label { display: block; margin-bottom: 5px; font-weight: bold; }
        input, textarea, select { width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px; }
        textarea { min-height: 80px; }
        .options { display: flex; flex-direction: column; gap: 8px; }
        .option { display: flex; align-items: center; gap: 8px; }
        button { background: #3498db; color: white; padding: 12px 24px; border: none; border-radius: 4px; cursor: pointer; }
    </style>
</head>
<body>
    <form>
        ${canvas.innerHTML}
        <button type="submit">Submit</button>
    </form>
</body>
</html>`;
    
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'form.html';
    a.click();
});

// Clear
document.getElementById('clearBtn').addEventListener('click', () => {
    if (confirm('Clear all fields?')) {
        fields = [];
        selected = null;
        canvas.innerHTML = '<div class="placeholder">Drag elements here to build your form</div>';
        showProps();
    }
});

canvas.addEventListener('click', e => {
    if (e.target === canvas) {
        selected = null;
        render();
        showProps();
    }
});
