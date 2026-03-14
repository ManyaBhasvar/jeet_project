* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --bg-color: #0f172a;
  --text-main: #f8fafc;
  --text-muted: #94a3b8;
  --card-bg: rgba(15, 23, 42, 0.6);
  --border-color: rgba(255, 255, 255, 0.1);
  --accent: #38bdf8;
  --green-primary: #10b981;
  --red-error: #ef4444;
}

body {
  background-color: var(--bg-color);
  color: var(--text-main);
  font-family: 'Inter', sans-serif;
  line-height: 1.5;
  padding-bottom: 40px;
  overflow-x: hidden;
}

/* --- Animated Liquid Background --- */
.liquid-bg {
  position: fixed;
  top: 0; left: 0; width: 100%; height: 100%;
  z-index: -1;
  overflow: hidden;
}

.blob {
  position: absolute;
  width: 500px;
  height: 500px;
  background: linear-gradient(180deg, rgba(56, 189, 248, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%);
  filter: blur(80px);
  border-radius: 50%;
  animation: move 20s infinite alternate;
}

.blob:nth-child(2) {
  background: rgba(16, 185, 129, 0.15);
  width: 400px;
  height: 400px;
  right: 0;
  animation-duration: 15s;
  animation-delay: -5s;
}

@keyframes move {
  from { transform: translate(-10%, -10%) rotate(0deg); }
  to { transform: translate(20%, 20%) rotate(360deg); }
}

/* --- Typography & Global --- */
h1 {
  font-family: 'Merriweather', serif;
  font-size: 28px;
  color: var(--text-main);
}

.top-nav {
  display: flex;
  justify-content: space-between;
  padding: 20px 40px;
  font-size: 14px;
  color: var(--text-muted);
}

.top-nav ul {
  display: flex;
  gap: 24px;
  list-style: none;
}

.top-nav a {
  text-decoration: none;
  color: inherit;
  font-weight: 500;
  transition: color 0.3s;
}

.top-nav a:hover, .top-nav a.active-nav {
  color: var(--text-main);
  font-weight: 600;
}

.app-container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 20px;
}

/* --- Headers & Buttons --- */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.subtitle {
  color: var(--text-muted);
  font-size: 14px;
  margin-top: 4px;
}

.header-actions {
  display: flex;
  gap: 12px;
}

button {
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  font-weight: 600;
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
  border: none;
  transition: transform 0.2s, background 0.2s, color 0.2s;
}

button:active { transform: scale(0.98); }

.btn-accent {
  background: rgba(56, 189, 248, 0.15);
  color: var(--accent);
  border: 1px solid rgba(56, 189, 248, 0.3);
}

.btn-accent:hover { background: rgba(56, 189, 248, 0.25); }

.btn-green {
  background: rgba(16, 185, 129, 0.15);
  color: var(--green-primary);
  border: 1px solid rgba(16, 185, 129, 0.3);
}

.btn-green:hover { background: rgba(16, 185, 129, 0.25); }

/* --- Glass Cards --- */
.card {
  background: var(--card-bg);
  border-radius: 20px;
  border: 1px solid var(--border-color);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  overflow: hidden;
}

/* --- Toolbar & Table --- */
.card-toolbar {
  padding: 20px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--border-color);
}

.search-bar {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);
  padding: 12px 16px;
  border-radius: 12px;
  width: 300px;
  font-size: 14px;
  outline: none;
  color: var(--text-main);
  transition: border-color 0.2s;
}

.search-bar:focus { border-color: var(--accent); }
.search-bar::placeholder { color: rgba(255, 255, 255, 0.3); }

.record-count {
  font-size: 13px;
  color: var(--text-muted);
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.data-table th {
  background: rgba(0, 0, 0, 0.2);
  color: var(--text-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.5px;
  padding: 16px 24px;
  border-bottom: 1px solid var(--border-color);
}

.data-table td {
  padding: 16px 24px;
  border-bottom: 1px solid var(--border-color);
  font-size: 14px;
  color: var(--text-main);
  transition: background-color 0.3s;
}

/* --- Editable Inputs & State --- */
.editable-input {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);
  padding: 8px 12px;
  border-radius: 8px;
  width: 90px;
  font-family: inherit;
  font-size: 14px;
  outline: none;
  color: var(--text-main);
  transition: border-color 0.2s, background 0.2s;
}

.editable-input:focus {
  border-color: var(--accent);
  background: rgba(255, 255, 255, 0.1);
}

.row-modified td {
  background-color: rgba(56, 189, 248, 0.1); /* Subtle blue glow for edited rows */
}