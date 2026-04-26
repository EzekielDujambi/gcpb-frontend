@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --navy: #0a1628;
  --navy-mid: #0f2040;
  --navy-light: #1a3560;
  --gold: #c8973a;
  --gold-light: #e8b84b;
  --red: #d94f3d;
  --green: #2e9e6b;
  --blue-accent: #3b7dd8;
  --text-primary: #f0f4ff;
  --text-muted: #8899bb;
  --border: rgba(200, 151, 58, 0.2);
}

* { box-sizing: border-box; }

body {
  margin: 0;
  background: var(--navy);
  color: var(--text-primary);
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  min-height: 100vh;
}

.font-display { font-family: 'Bebas Neue', sans-serif; }
.font-mono { font-family: 'DM Mono', monospace; }

/* Scan line texture */
body::before {
  content: '';
  position: fixed;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0,0,0,0.03) 2px,
    rgba(0,0,0,0.03) 4px
  );
  pointer-events: none;
  z-index: 9999;
}

/* Gold border glow */
.card {
  background: var(--navy-mid);
  border: 1px solid var(--border);
  border-radius: 2px;
  position: relative;
}

.card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
  opacity: 0.6;
}

/* Upload zone */
.upload-zone {
  border: 2px dashed var(--border);
  background: rgba(200, 151, 58, 0.03);
  transition: all 0.2s;
  cursor: pointer;
}
.upload-zone:hover, .upload-zone.drag-over {
  border-color: var(--gold);
  background: rgba(200, 151, 58, 0.08);
}

/* Status badges */
.badge-submitted {
  background: rgba(217, 79, 61, 0.15);
  color: #f07060;
  border: 1px solid rgba(217, 79, 61, 0.3);
}
.badge-completed {
  background: rgba(46, 158, 107, 0.15);
  color: #4dd49a;
  border: 1px solid rgba(46, 158, 107, 0.3);
}
.badge-cancelled {
  background: rgba(136, 153, 187, 0.1);
  color: var(--text-muted);
  border: 1px solid rgba(136, 153, 187, 0.2);
}

/* Priority chips */
.p1 { background: rgba(217,79,61,0.2); color: #f07060; }
.p2 { background: rgba(200,151,58,0.2); color: var(--gold-light); }
.p3 { background: rgba(59,125,216,0.2); color: #6fa8f0; }

/* Scrollbar */
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: var(--navy); }
::-webkit-scrollbar-thumb { background: var(--navy-light); border-radius: 3px; }

/* Animations */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fadeUp { animation: fadeUp 0.4s ease forwards; }

@keyframes pulse-gold {
  0%, 100% { box-shadow: 0 0 0 0 rgba(200,151,58,0.4); }
  50% { box-shadow: 0 0 0 6px rgba(200,151,58,0); }
}
.pulse-gold { animation: pulse-gold 2s infinite; }
