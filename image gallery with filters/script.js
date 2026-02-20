* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
}

header {
    background: rgba(255, 255, 255, 0.95);
    padding: 25px;
    text-align: center;
    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
}

header h1 {
    color: #667eea;
    font-size: 2.5rem;
    margin-bottom: 5px;
}

header p {
    color: #6b7280;
}

.container {
    max-width: 1600px;
    margin: 0 auto;
    padding: 20px;
}

.upload-section {
    background: white;
    padding: 20px;
    border-radius: 15px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    display: flex;
    gap: 15px;
    margin-bottom: 20px;
    align-items: center;
}

input[type="file"] {
    display: none;
}

.upload-btn {
    padding: 12px 30px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.3s;
}

.upload-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

.btn-reset, .btn-download {
    padding: 12px 24px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.3s;
}

.btn-reset {
    background: #ef4444;
    color: white;
}

.btn-download {
    background: #10b981;
    color: white;
}

.btn-reset:hover, .btn-download:hover {
    transform: translateY(-2px);
}

.editor-container {
    display: grid;
    grid-template-columns: 350px 1fr;
    gap: 20px;
}

.filters-panel {
    background: white;
    padding: 20px;
    border-radius: 15px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    max-height: calc(100vh - 250px);
    overflow-y: auto;
}

.filters-panel h3 {
    color: #1f2937;
    margin-bottom: 15px;
    font-size: 1.1rem;
}

.filter-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
    margin-bottom: 30px;
}

.filter-item {
    cursor: pointer;
    text-align: center;
    transition: all 0.3s;
}

.filter-item:hover {
    transform: translateY(-5px);
}

.filter-preview {
    width: 100%;
    height: 100px;
    border-radius: 10px;
    margin-bottom: 8px;
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    transition: all 0.3s;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 40px;
    position: relative;
    overflow: hidden;
}

.filter-preview::before {
    content: attr(data-icon);
    position: absolute;
    font-size: 50px;
    opacity: 0.3;
}

.filter-item:hover .filter-preview {
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
}

.filter-preview.original {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.filter-preview.grayscale {
    background: linear-gradient(135deg, #9ca3af 0%, #4b5563 100%);
}

.filter-preview.sepia {
    background: linear-gradient(135deg, #d4a574 0%, #8b6f47 100%);
}

.filter-preview.vintage {
    background: linear-gradient(135deg, #e8c5a0 0%, #b8956a 100%);
}

.filter-preview.cool {
    background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.filter-preview.warm {
    background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
}

.filter-preview.dramatic {
    background: linear-gradient(135deg, #434343 0%, #000000 100%);
}

.filter-preview.vivid {
    background: linear-gradient(135deg, #ff0844 0%, #ffb199 100%);
}

.filter-preview.noir {
    background: linear-gradient(135deg, #2c3e50 0%, #000000 100%);
}

.filter-preview.sunset {
    background: linear-gradient(135deg, #ff6a00 0%, #ee0979 100%);
}

.filter-preview.ocean {
    background: linear-gradient(135deg, #2af598 0%, #009efd 100%);
}

.filter-preview.retro {
    background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
}

.filter-item span {
    font-size: 13px;
    color: #4b5563;
    font-weight: 500;
}

.controls {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.controls label {
    color: #4b5563;
    font-size: 14px;
    font-weight: 500;
    display: flex;
    justify-content: space-between;
    margin-bottom: 5px;
}

.controls input[type="range"] {
    width: 100%;
    height: 6px;
    border-radius: 5px;
    background: #e5e7eb;
    outline: none;
    -webkit-appearance: none;
}

.controls input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #667eea;
    cursor: pointer;
}

.controls input[type="range"]::-moz-range-thumb {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #667eea;
    cursor: pointer;
    border: none;
}

.canvas-panel {
    background: white;
    padding: 20px;
    border-radius: 15px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    display: flex;
    align-items: center;
    justify-content: center;
}

.canvas-wrapper {
    position: relative;
    max-width: 100%;
    max-height: calc(100vh - 250px);
}

#canvas {
    max-width: 100%;
    max-height: calc(100vh - 250px);
    border-radius: 10px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    display: none;
}

.placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 400px;
    min-width: 600px;
    background: #f9fafb;
    border-radius: 10px;
    border: 3px dashed #d1d5db;
}

.placeholder-content {
    text-align: center;
}

.placeholder-icon {
    font-size: 80px;
    display: block;
    margin-bottom: 20px;
}

.placeholder p {
    color: #9ca3af;
    font-size: 18px;
}

@media (max-width: 1024px) {
    .editor-container {
        grid-template-columns: 1fr;
    }
    
    .filters-panel {
        max-height: none;
    }
}
