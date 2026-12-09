<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Email Extraction · KRIMBOCH Tools</title>
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
:root {
  --bg:           #FBF6EF;
  --bg-panel:     #ffffff;
  --bg-surface:   #DCE0D9;
  --bg-input:     #f5f0e8;
  --bg-hover:     #e8e3db;
  --line:         rgba(28,60,48,0.10);
  --line-bright:  rgba(31,122,140,0.40);
  --accent:       #1f7a8c;
  --accent-dim:   rgba(31,122,140,0.12);
  --accent-glow:  rgba(31,122,140,0.30);
  --cyan:         #022b3a;
  --cyan-dim:     rgba(2,43,58,0.10);
  --text:         #022b3a;
  --text-2:       #2a5060;
  --text-3:       #7a9caa;
  --green:        #1f7a8c;
  --green-dim:    rgba(31,122,140,0.12);
  --red:          #b94040;
  --red-dim:      rgba(185,64,64,0.09);
  --r:            12px;
  --r-sm:         8px;
}
body.dm {
  --bg:           #1b2436;
  --bg-panel:     #232e45;
  --bg-surface:   #2b3855;
  --bg-input:     #212b42;
  --bg-hover:     #33415f;
  --line:         rgba(203,217,240,0.12);
  --line-bright:  rgba(122,199,240,0.40);
  --accent:       #6cc6ec;
  --accent-dim:   rgba(108,198,236,0.15);
  --accent-glow:  rgba(108,198,236,0.30);
  --cyan:         #7dd3fc;
  --cyan-dim:     rgba(125,211,252,0.11);
  --text:         #eef3fb;
  --text-2:       #adbdd6;
  --text-3:       #6f7f9c;
  --green:        #6cc6ec;
  --green-dim:    rgba(108,198,236,0.13);
  --red:          #f87171;
  --red-dim:      rgba(248,113,113,0.11);
}
body.pink {
  --bg:           #0d0008;
  --bg-panel:     #150010;
  --bg-surface:   #1e0016;
  --bg-input:     #120009;
  --bg-hover:     #260020;
  --line:         rgba(219,39,119,0.18);
  --line-bright:  rgba(244,114,182,0.45);
  --accent:       #f472b6;
  --accent-dim:   rgba(244,114,182,0.14);
  --accent-glow:  rgba(244,114,182,0.35);
  --cyan:         #f9a8d4;
  --cyan-dim:     rgba(249,168,212,0.10);
  --text:         #fce7f3;
  --text-2:       #f9a8d4;
  --text-3:       #9d4e7a;
  --green:        #f472b6;
  --green-dim:    rgba(244,114,182,0.14);
  --red:          #f87171;
  --red-dim:      rgba(248,113,113,0.12);
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: 'Plus Jakarta Sans', sans-serif;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  overflow-x: hidden;
  transition: background 0.35s, color 0.35s;
}

/* ── Animated background FX ── */
.bg-fx {
  position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden;
}
.bg-fx .bg-grid {
  position: absolute; inset: 0;
  background-image:
    linear-gradient(var(--grid-line) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid-line) 1px, transparent 1px);
  background-size: 48px 48px;
  opacity: 0.5;
  mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, #000 20%, transparent 75%);
  -webkit-mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, #000 20%, transparent 75%);
}
.bg-fx .blob {
  position: absolute; border-radius: 50%;
  filter: blur(88px); will-change: transform;
}
.bg-fx .blob-1 {
  width: 520px; height: 520px;
  background: var(--blob-a);
  top: -180px; left: -140px;
  opacity: var(--blob-op);
  animation: blobFloatA 24s ease-in-out infinite;
}
.bg-fx .blob-2 {
  width: 460px; height: 460px;
  background: var(--blob-b);
  bottom: -200px; right: -120px;
  opacity: var(--blob-op);
  animation: blobFloatB 28s ease-in-out infinite;
}
.bg-fx .blob-3 {
  width: 360px; height: 360px;
  background: var(--blob-a);
  top: 38%; left: 58%;
  opacity: calc(var(--blob-op) * 0.65);
  animation: blobFloatC 32s ease-in-out infinite;
}
@keyframes blobFloatA {
  0%,100% { transform: translate(0,0) scale(1); }
  50%      { transform: translate(70px,50px) scale(1.12); }
}
@keyframes blobFloatB {
  0%,100% { transform: translate(0,0) scale(1); }
  50%      { transform: translate(-60px,-40px) scale(1.08); }
}
@keyframes blobFloatC {
  0%,100% { transform: translate(0,0) scale(1); }
  50%      { transform: translate(-40px,60px) scale(1.15); }
}

/* default (light) blob colors */
:root {
  --blob-a:   #1f7a8c;
  --blob-b:   #022b3a;
  --blob-op:  0.10;
  --grid-line: rgba(31,122,140,0.07);
}
body.dm {
  --blob-a:   #6cc6ec;
  --blob-b:   #1b2436;
  --blob-op:  0.18;
  --grid-line: rgba(108,198,236,0.07);
}
body.pink {
  --blob-a:   #db2777;
  --blob-b:   #000000;
  --blob-op:  0.16;
  --grid-line: rgba(219,39,119,0.09);
}
body.pink-light {
  --bg:           #fdf1f6;
  --bg-panel:     #ffffff;
  --bg-surface:   #fbe0ec;
  --bg-input:     #fdeef4;
  --bg-hover:     #fbd6e6;
  --line:         rgba(219,39,119,0.14);
  --line-bright:  rgba(219,39,119,0.38);
  --accent:       #db2777;
  --accent-dim:   rgba(219,39,119,0.12);
  --accent-glow:  rgba(219,39,119,0.28);
  --cyan:         #db2777;
  --cyan-dim:     rgba(219,39,119,0.10);
  --text:         #3b1330;
  --text-2:       #8a4a6b;
  --text-3:       #c093ab;
  --green:        #db2777;
  --green-dim:    rgba(219,39,119,0.12);
  --red:          #dc2626;
  --red-dim:      rgba(220,38,38,0.10);
  --blob-a:   #f472b6;
  --blob-b:   #db2777;
  --blob-op:  0.12;
  --grid-line: rgba(219,39,119,0.06);
}
body.pink-dark {
  --bg:           #1a0014;
  --bg-panel:     #230019;
  --bg-surface:   #2e0020;
  --bg-input:     #1e0017;
  --bg-hover:     #3a002a;
  --line:         rgba(244,114,182,0.16);
  --line-bright:  rgba(244,114,182,0.42);
  --accent:       #f472b6;
  --accent-dim:   rgba(244,114,182,0.14);
  --accent-glow:  rgba(244,114,182,0.32);
  --cyan:         #f9a8d4;
  --cyan-dim:     rgba(249,168,212,0.10);
  --text:         #fce7f3;
  --text-2:       #f9a8d4;
  --text-3:       #9d4e7a;
  --green:        #f472b6;
  --green-dim:    rgba(244,114,182,0.14);
  --red:          #f87171;
  --red-dim:      rgba(248,113,113,0.12);
  --blob-a:   #f472b6;
  --blob-b:   #4a0030;
  --blob-op:  0.20;
  --grid-line: rgba(244,114,182,0.08);
}
.wrap {
  position: relative; z-index: 1;
  width: 100%; max-width: none;
  margin: 0;
  padding: 24px 24px 40px;
}
@media (min-width: 1400px) { .wrap { padding: 28px 32px 48px; } }
@media (min-width: 1800px) { .wrap { padding: 32px 40px 56px; } }

/* ── App shell: sidebar + main content ── */
.app-shell { display: flex; align-items: stretch; gap: 28px; }
.app-main  { flex: 1 1 auto; min-width: 0; }

.app-sidebar {
  flex: 0 0 208px;
  width: 208px;
  position: sticky;
  top: 24px;
  display: flex;
  flex-direction: column;
  background: var(--bg-panel);
  border: 1px solid var(--line);
  border-radius: var(--r);
  padding: 18px 14px;
  gap: 4px;
}
.sidebar-brand {
  display: flex; align-items: center; gap: 10px;
  padding: 0 4px 16px; margin-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.sidebar-logo {
  width: 34px; height: 34px; border-radius: 10px; flex-shrink: 0;
  background: linear-gradient(140deg, #022b3a 0%, #1f7a8c 100%);
  display: grid; place-items: center; font-size: 15px;
}
.sidebar-brand-name { font-weight: 700; font-size: 0.78rem; color: var(--text); letter-spacing: -0.01em; }
.sidebar-brand-sub  { font-size: 0.6rem; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.06em; margin-top: 1px; }
.sidebar-nav { display: flex; flex-direction: column; gap: 3px; }
.sidebar-link {
  display: flex; align-items: center; gap: 10px;
  padding: 9px 10px; border-radius: var(--r-sm);
  color: var(--text-2); text-decoration: none;
  font-size: 0.76rem; font-weight: 600;
  transition: background 0.15s, color 0.15s, transform 0.15s;
}
.sidebar-link-icon { width: 16px; height: 16px; display: grid; place-items: center; flex-shrink: 0; }
.sidebar-link-icon svg { width: 16px; height: 16px; }
.sidebar-link:hover { background: var(--bg-hover); color: var(--text); transform: translateX(1px); }
.sidebar-link.is-active { background: var(--accent-dim); color: var(--accent); }
.sidebar-foot {
  display: flex; align-items: center; gap: 7px;
  padding: 12px 8px 0; margin-top: auto;
  border-top: 1px solid var(--line);
  font-size: 0.6rem; color: var(--text-3);
}
.sidebar-foot-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); opacity: 0.6; flex-shrink: 0; }
@media (max-width: 900px) {
  .app-shell { flex-direction: column; }
  .app-sidebar {
    position: static; width: 100%; flex: none;
    flex-direction: row; align-items: center;
    padding: 10px 12px; gap: 10px; overflow-x: auto;
  }
  .sidebar-brand { border-bottom: none; margin-bottom: 0; padding: 0 12px 0 0; border-right: 1px solid var(--line); flex-shrink: 0; }
  .sidebar-nav { flex-direction: row; }
  .sidebar-link-label { display: none; }
  .sidebar-foot { display: none; }
}
.topbar { display: flex; align-items: center; justify-content: space-between; margin-bottom: 32px; flex-wrap: wrap; gap: 12px; }
.brand { display: flex; align-items: center; gap: 14px; }
.brand-logo {
  width: 48px; height: 48px; border-radius: 14px;
  background: linear-gradient(140deg, #022b3a 0%, #1f7a8c 100%);
  display: flex; align-items: center; justify-content: center; font-size: 22px;
  box-shadow: 0 0 0 1px rgba(31,122,140,0.35), 0 8px 24px rgba(31,122,140,0.25);
  flex-shrink: 0;
}
.brand-name { font-size: 1.2rem; font-weight: 800; letter-spacing: -0.03em; color: var(--text); }
.brand-tag {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.65rem; font-weight: 500;
  color: var(--accent); letter-spacing: 0.1em;
  text-transform: uppercase; margin-top: 4px;
}
.topbar-right { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.status-pill {
  display: flex; align-items: center; gap: 7px;
  font-size: 0.72rem; font-weight: 600;
  font-family: 'IBM Plex Mono', monospace; letter-spacing: 0.05em;
  padding: 7px 14px; border-radius: 99px;
  border: 1px solid var(--line); background: var(--bg-surface); color: var(--text-2);
}
.status-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--text-3); }
.status-dot.on { background: var(--accent); box-shadow: 0 0 6px var(--accent); animation: blink 2s ease infinite; }
@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.4} }



#themeBtn {
  width: 40px; height: 40px;
  border: 1px solid var(--line); background: var(--bg-surface);
  border-radius: var(--r-sm); font-size: 16px; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: all 0.2s; color: var(--text-2);
}
#themeBtn:hover { border-color: var(--accent); color: var(--accent); box-shadow: 0 0 0 3px var(--accent-dim); }
.layout {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 24px;
  align-items: start;
}
@media (min-width: 1400px) { .layout { grid-template-columns: 360px 1fr; gap: 28px; } }
@media (min-width: 1800px) { .layout { grid-template-columns: 400px 1fr; gap: 32px; } }
@media (max-width: 900px)  { .layout { grid-template-columns: 1fr; } }
.panel {
  background: var(--bg-panel);
  border: 1px solid var(--line);
  border-radius: 18px; overflow: hidden;
  box-shadow: 0 1px 0 var(--line), 0 12px 40px rgba(2,43,58,0.10);
  transition: background 0.35s, border-color 0.35s, box-shadow 0.35s;
  animation: fadeUp 0.4s ease both;
}
body.dm .panel { box-shadow: 0 1px 0 var(--line), 0 20px 44px rgba(8,14,28,0.35); }
body.pink .panel { box-shadow: 0 1px 0 var(--line), 0 20px 44px rgba(0,0,0,0.55); }
body.pink-light .panel { box-shadow: 0 1px 0 var(--line), 0 16px 40px rgba(219,39,119,0.12); }
body.pink-dark  .panel { box-shadow: 0 1px 0 var(--line), 0 20px 44px rgba(0,0,0,0.50); }
@keyframes fadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
.panel-head {
  padding: 18px 24px 16px;
  border-bottom: 1px solid var(--line);
  display: flex; align-items: center; gap: 10px;
}
.panel-ico { width: 30px; height: 30px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 14px; }
.ico-blue  { background: var(--accent-dim); border: 1px solid rgba(31,122,140,0.18); }
.ico-cyan  { background: var(--cyan-dim);   border: 1px solid rgba(2,43,58,0.12); }
body.dm .ico-cyan { border-color: rgba(108,198,236,0.18); }
body.pink .ico-cyan { border-color: rgba(13,148,136,0.22); }
.ico-green { background: var(--green-dim);  border: 1px solid rgba(31,122,140,0.18); }
.ico-orange { background: rgba(234,88,12,0.10); border: 1px solid rgba(234,88,12,0.18); }
body.dm .ico-orange { background: rgba(251,146,60,0.14); border-color: rgba(251,146,60,0.22); }
body.pink .ico-orange { background: rgba(234,88,12,0.11); border-color: rgba(234,88,12,0.24); }
.panel-title {
  font-size: 0.73rem; font-weight: 700;
  letter-spacing: 0.07em; text-transform: uppercase;
  color: var(--accent); font-family: 'IBM Plex Mono', monospace;
}
.panel-body { padding: 22px 24px; }
.field { margin-bottom: 15px; }
.field:last-child { margin-bottom: 0; }
.f-label {
  font-size: 0.71rem; font-weight: 700;
  letter-spacing: 0.05em; text-transform: uppercase;
  color: var(--text-2); display: block; margin-bottom: 7px;
}
.f-input {
  width: 100%; height: 42px;
  background: var(--bg-input); border: 1px solid var(--line);
  border-radius: var(--r-sm); color: var(--text);
  font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.875rem;
  padding: 0 14px; outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
  -webkit-appearance: none;
}
.f-input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-dim); }
.f-input::placeholder { color: var(--text-3); }
.f-input option { background: var(--bg-panel); color: var(--text); }
.input-wrap { position: relative; }
.switch { position: relative; display: inline-block; width: 46px; height: 26px; flex-shrink: 0; margin-left: auto; cursor: pointer; }
.switch input { opacity: 0; width: 0; height: 0; position: absolute; }
.switch-slider {
  position: absolute; inset: 0; background: var(--line);
  border-radius: 999px; transition: background 0.2s; cursor: pointer;
}
.switch-slider::before {
  content: ""; position: absolute; height: 20px; width: 20px; left: 3px; top: 3px;
  background: #fff; border-radius: 50%; transition: transform 0.2s;
  box-shadow: 0 1px 3px rgba(0,0,0,0.3);
}
.switch input:checked + .switch-slider { background: var(--accent); }
.switch input:checked + .switch-slider::before { transform: translateX(20px); }
.switch input:focus-visible + .switch-slider { box-shadow: 0 0 0 3px var(--accent-dim); }
.eye-btn {
  position: absolute; right: 12px; top: 50%;
  transform: translateY(-50%);
  font-size: 14px; color: var(--text-3); cursor: pointer; transition: color 0.2s;
}
.eye-btn:hover { color: var(--accent); }
.field-hint {
  margin-top: 8px;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.69rem; font-weight: 500; color: var(--accent);
  display: flex; align-items: center; gap: 6px;
}
.nl-badge {
  display: inline-flex; align-items: center; gap: 5px;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.67rem; font-weight: 600; letter-spacing: 0.04em;
  padding: 3px 9px; border-radius: 99px;
  background: rgba(234,88,12,0.10); border: 1px solid rgba(234,88,12,0.22);
  color: #c2410c; margin-top: 10px; display: flex;
}
body.dm .nl-badge {
  background: rgba(251,146,60,0.14); border-color: rgba(251,146,60,0.28); color: #fdba74;
}
.nl-active {
  background: rgba(31,122,140,0.12) !important;
  border-color: rgba(31,122,140,0.30) !important;
  color: var(--accent) !important;
}
.btn-connect {
  width: 100%; height: 42px;
  background: var(--accent-dim); border: 1px solid rgba(31,122,140,0.30);
  border-radius: var(--r-sm); color: var(--accent);
  font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.85rem; font-weight: 700;
  cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px;
  transition: all 0.2s; margin-top: 8px;
}
.btn-connect:hover {
  background: var(--accent); color: #fff; border-color: var(--accent);
  box-shadow: 0 4px 20px var(--accent-glow); transform: translateY(-1px);
}
body.dm .btn-connect:hover { color: #10182a; }
body.pink .btn-connect:hover { color: #0d0008; }
body.pink-light .btn-connect:hover { color: #fff; }
body.pink-dark .btn-connect:hover { color: #0d0008; }
.mode-stack { display: flex; flex-direction: column; gap: 8px; }
.mode-card { position: relative; cursor: pointer; }
.mode-card input[type="radio"] { position: absolute; opacity: 0; width: 0; height: 0; }
.mode-inner {
  display: flex; align-items: center; gap: 12px;
  padding: 12px 15px; border: 1px solid var(--line);
  border-radius: var(--r-sm); background: var(--bg-surface);
  transition: all 0.2s; cursor: pointer;
}
.mode-inner:hover { border-color: rgba(31,122,140,0.35); background: var(--bg-hover); }
.mode-card input:checked + .mode-inner {
  border-color: var(--accent); background: var(--accent-dim);
  box-shadow: inset 0 0 0 1px var(--accent);
}
.mode-ico {
  width: 34px; height: 34px; border-radius: 9px;
  background: var(--line); display: flex; align-items: center; justify-content: center;
  font-size: 15px; flex-shrink: 0; transition: background 0.2s;
}
.mode-card input:checked + .mode-inner .mode-ico { background: var(--accent); }
.mode-title { font-size: 0.82rem; font-weight: 700; color: var(--text); }
.mode-desc  { font-size: 0.7rem; color: var(--text-2); margin-top: 2px; }
.radio-ring {
  width: 18px; height: 18px; border: 2px solid var(--text-3);
  border-radius: 50%; margin-left: auto; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center; transition: all 0.2s;
}
.mode-card input:checked + .mode-inner .radio-ring { border-color: var(--accent); background: var(--accent); }
.mode-card input:checked + .mode-inner .radio-ring::after { content: ''; width: 6px; height: 6px; border-radius: 50%; background: #fff; }
body.dm .mode-card input:checked + .mode-inner .radio-ring::after { background: #10182a; }
body.pink .mode-card input:checked + .mode-inner .radio-ring::after { background: #0d0008; }
body.pink-light .mode-card input:checked + .mode-inner .radio-ring::after { background: #fff; }
body.pink-dark .mode-card input:checked + .mode-inner .radio-ring::after { background: #0d0008; }
.right-col { display: flex; flex-direction: column; gap: 20px; }
.params-2col { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.clean-box { display: none; animation: revealDown 0.22s ease; }
@keyframes revealDown { from{opacity:0;transform:translateY(-6px)} to{opacity:1;transform:translateY(0)} }
.clean-2col { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 18px; }
.divider { height: 1px; background: var(--line); margin: 16px 0; }
.checks-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 8px; }
@media (max-width: 620px) { .checks-grid { grid-template-columns: 1fr 1fr; } }
.check-tile {
  display: flex; align-items: center; gap: 9px;
  padding: 10px 13px; border: 1px solid var(--line);
  border-radius: var(--r-sm); background: var(--bg-surface);
  cursor: pointer; transition: all 0.15s;
}
.check-tile:hover { border-color: rgba(31,122,140,0.35); background: var(--bg-hover); }
.check-tile input[type="checkbox"] { width: 15px; height: 15px; accent-color: var(--accent); cursor: pointer; flex-shrink: 0; }
.check-tile span { font-size: 0.76rem; font-weight: 500; color: var(--text-2); }
.param-row { display:flex; align-items:center; gap:8px; margin-bottom:6px; }
.param-check { flex: 0 0 180px; }
.param-val { flex: 1; }
.headers-box { display: none; animation: revealDown 0.22s ease; }
.headers-3col { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 14px; margin-bottom: 14px; }
.headers-2col { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
@media (max-width: 620px) { .headers-3col { grid-template-columns: 1fr 1fr; } .headers-2col { grid-template-columns: 1fr; } }
.f-mono { font-family: 'IBM Plex Mono', monospace; font-size: 0.8rem; }

/* ── Edit Params ── */
.edit-params-head {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: 16px; margin-bottom: 8px;
}
.edit-params-label {
  font-size: 0.71rem; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase;
  color: var(--text-2); font-family: 'IBM Plex Mono', monospace;
}
.btn-add-param {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 5px 12px; border-radius: 99px; font-size: 0.72rem; font-weight: 700;
  border: 1px solid var(--accent-bd, rgba(31,122,140,0.30));
  background: var(--accent-dim); color: var(--accent);
  cursor: pointer; transition: all 0.15s; font-family: 'Plus Jakarta Sans', sans-serif;
}
.btn-add-param:hover { background: var(--accent); color: #fff; }
body.dm .btn-add-param:hover { color: #10182a; }
body.pink .btn-add-param:hover, body.pink-dark .btn-add-param:hover { color: #0d0008; }

.edit-param-rows { display: flex; flex-direction: column; gap: 8px; }
.edit-param-row {
  background: var(--bg-surface); border: 1px solid var(--line);
  border-radius: var(--r-sm); padding: 10px 12px;
  display: flex; flex-direction: column; gap: 8px;
  animation: revealDown 0.18s ease;
}
.edit-param-fields { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
@media (max-width: 560px) { .edit-param-fields { grid-template-columns: 1fr; } }
.edit-param-sub-label {
  font-size: 0.64rem; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase;
  color: var(--text-3); margin-bottom: 4px; font-family: 'IBM Plex Mono', monospace; display: block;
}
.edit-param-foot {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
}
.edit-param-check {
  display: flex; align-items: center; gap: 7px;
  font-size: 0.74rem; color: var(--text-2); font-weight: 500; cursor: pointer;
}
.edit-param-check input[type="checkbox"] { accent-color: var(--accent); width: 14px; height: 14px; cursor: pointer; }
.btn-remove-param {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 4px 10px; border-radius: 99px; font-size: 0.7rem; font-weight: 600;
  border: 1px solid rgba(185,64,64,0.22); background: transparent; color: var(--red);
  cursor: pointer; transition: all 0.14s; font-family: 'Plus Jakarta Sans', sans-serif;
}
.btn-remove-param:hover { background: var(--red-dim); border-color: rgba(185,64,64,0.40); }
.btn-extract {
  width: 100%; height: 52px;
  background: var(--accent);
  border: none; border-radius: var(--r-sm);
  color: #fff;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 0.92rem; font-weight: 800; letter-spacing: 0.02em;
  cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px;
  transition: all 0.25s;
  box-shadow: 0 4px 24px var(--accent-glow);
}
body.dm .btn-extract { color: #10182a; }
body.pink .btn-extract { color: #0d0008; }
body.pink-light .btn-extract { color: #fff; }
body.pink-dark .btn-extract { color: #0d0008; }
.btn-extract:hover { transform: translateY(-2px); box-shadow: 0 8px 32px var(--accent-glow); filter: brightness(1.08); }
.btn-extract:active { transform: translateY(0); }
.btn-extract:disabled { opacity: 0.55; cursor: not-allowed; transform: none; }
.loading-wrap {
  margin-top: 14px; background: var(--bg-surface);
  border: 1px solid var(--line); border-radius: var(--r-sm);
  padding: 16px 20px; display: none;
}
.loading-top { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
.spin {
  width: 20px; height: 20px;
  border: 2px solid var(--line); border-top-color: var(--accent);
  border-radius: 50%; animation: spin 0.7s linear infinite; flex-shrink: 0;
}
@keyframes spin { to { transform: rotate(360deg); } }
.loading-txt { font-family: 'IBM Plex Mono', monospace; font-size: 0.75rem; color: var(--text-2); }
.progress-rail { height: 3px; background: var(--line); border-radius: 99px; overflow: hidden; }
.progress-fill {
  height: 100%; background: linear-gradient(90deg, var(--accent), var(--cyan));
  border-radius: 99px; width: 0%; transition: width 0.3s ease; position: relative;
}
.progress-fill::after {
  content: ''; position: absolute; top: 0; bottom: 0; width: 60px;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
  animation: sweep 1.2s linear infinite;
}
@keyframes sweep { from{left:-60px} to{left:100%} }
.btn-logout {
  display: flex; align-items: center; justify-content: center; gap: 8px;
  width: 100%; height: 42px; background: transparent;
  border: 1px solid rgba(185,64,64,0.22); border-radius: var(--r-sm);
  color: var(--red); font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 0.82rem; font-weight: 600; text-decoration: none;
  cursor: pointer; transition: all 0.2s; margin-top: 10px;
}
.btn-logout:hover { background: var(--red-dim); border-color: rgba(185,64,64,0.4); color: var(--red); }
.err-box {
  display: flex; align-items: center; gap: 10px;
  padding: 12px 16px; background: var(--red-dim);
  border: 1px solid rgba(185,64,64,0.22);
  border-radius: var(--r-sm); font-size: 0.8rem; color: var(--red); margin-top: 10px;
}
#resultPanel { display: none; animation: fadeUp 0.35s ease both; }
.result-stats { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; flex-wrap: wrap; }
.stat-chip {
  display: flex; align-items: center; gap: 6px;
  padding: 5px 12px; border-radius: 99px;
  border: 1px solid var(--line); background: var(--bg-surface);
  font-family: 'IBM Plex Mono', monospace; font-size: 0.69rem; font-weight: 600; color: var(--text-2);
}
.stat-chip.green { border-color: rgba(31,122,140,0.30); color: var(--accent); background: var(--accent-dim); }
.stat-chip.blue  { border-color: var(--line); color: var(--text-2); background: var(--bg-surface); }
#resultTextarea {
  width: 100%; min-height: 380px;
  background: var(--bg-input); border: 1px solid var(--line);
  border-radius: var(--r-sm); color: var(--text);
  font-family: 'IBM Plex Mono', monospace; font-size: 0.78rem; line-height: 1.65;
  padding: 18px 20px; outline: none; resize: vertical;
  transition: border-color 0.2s, box-shadow 0.2s; caret-color: var(--accent);
}
#resultTextarea:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-dim); }
#resultTextarea::placeholder { color: var(--text-3); }
.result-actions { display: flex; align-items: center; gap: 10px; margin-top: 14px; flex-wrap: wrap; }
.btn-action {
  display: flex; align-items: center; gap: 7px;
  padding: 10px 20px; border-radius: var(--r-sm);
  font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.82rem; font-weight: 700;
  border: none; cursor: pointer; transition: all 0.2s;
}
.btn-copy { background: var(--accent-dim); border: 1px solid rgba(31,122,140,0.28); color: var(--accent); }
.btn-copy:hover { background: var(--accent); color: #fff; border-color: var(--accent); box-shadow: 0 4px 16px var(--accent-glow); }
body.dm .btn-copy:hover { color: #10182a; }
body.pink .btn-copy:hover { color: #0d0008; }
body.pink-light .btn-copy:hover { color: #fff; }
body.pink-dark .btn-copy:hover { color: #0d0008; }
.btn-copy.copied { background: var(--green-dim); border-color: rgba(31,122,140,0.35); color: var(--accent); }
.btn-download { background: var(--bg-surface); border: 1px solid var(--line); color: var(--text-2); }
.btn-download:hover { background: var(--accent); color: #fff; border-color: var(--accent); box-shadow: 0 4px 16px var(--accent-glow); }
body.dm .btn-download:hover { color: #10182a; }
body.pink .btn-download:hover { color: #0d0008; }
body.pink-light .btn-download:hover { color: #fff; }
body.pink-dark .btn-download:hover { color: #0d0008; }
.btn-clear { background: transparent; border: 1px solid var(--line); color: var(--text-2); margin-left: auto; }
.btn-clear:hover { background: var(--red-dim); border-color: rgba(185,64,64,0.30); color: var(--red); }
.char-count { font-family: 'IBM Plex Mono', monospace; font-size: 0.68rem; color: var(--text-3); margin-left: auto; }
.foot {
  margin-top: 40px; padding-top: 28px;
  border-top: 1px solid var(--line);
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px;
}
.foot-brand { display: flex; align-items: center; gap: 10px; }
.foot-logo { width: 30px; height: 30px; border-radius: 9px; background: linear-gradient(140deg,#022b3a,#1f7a8c); display: flex; align-items: center; justify-content: center; font-size: 14px; }
.foot-name { font-size: 0.82rem; font-weight: 700; color: var(--text); }
.foot-copy { font-family: 'IBM Plex Mono', monospace; font-size: 0.65rem; color: var(--text-3); display: block; margin-top: 2px; }
.foot-links { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.foot-link { font-size: 0.75rem; font-weight: 500; color: var(--text-2); text-decoration: none; padding: 5px 12px; border-radius: 99px; border: 1px solid var(--line); transition: all 0.15s; }
.foot-link:hover { border-color: var(--accent); color: var(--accent); }
.foot-tg { font-size: 0.75rem; font-weight: 600; color: var(--accent); text-decoration: none; padding: 5px 14px; border-radius: 99px; border: 1px solid rgba(31,122,140,0.30); background: var(--accent-dim); display: flex; align-items: center; gap: 6px; transition: all 0.2s; }
.foot-tg:hover { background: var(--accent); color: #fff; border-color: var(--accent); }
body.dm .foot-tg:hover { color: #10182a; }
body.pink .foot-tg:hover { color: #0d0008; }
body.pink-light .foot-tg:hover { color: #fff; }
body.pink-dark .foot-tg:hover { color: #0d0008; }
.foot-link-wrap { position: relative; }
.mode3-pop {
  position: absolute; bottom: calc(100% + 10px); left: 50%; transform: translateX(-50%) translateY(4px);
  width: 216px; background: var(--bg-panel); border: 1px solid var(--line); border-radius: 14px;
  box-shadow: 0 12px 32px rgba(0,0,0,0.18); padding: 14px; text-align: left;
  opacity: 0; pointer-events: none; transition: opacity 0.18s, transform 0.18s; z-index: 20;
}
.mode3-pop.show { opacity: 1; pointer-events: auto; transform: translateX(-50%) translateY(0); }
.mode3-pop::after {
  content: ''; position: absolute; top: 100%; left: 50%; transform: translateX(-50%);
  border: 6px solid transparent; border-top-color: var(--bg-panel);
}
.mode3-title { font-size: 0.72rem; font-weight: 700; color: var(--text); display: flex; align-items: center; gap: 6px; }
.mode3-desc { font-size: 0.68rem; color: var(--text-3); margin-top: 4px; line-height: 1.4; }
.mode3-btns { display: flex; flex-direction: column; gap: 7px; margin-top: 10px; }
.mode3-btn {
  width: 100%; padding: 7px 0; border-radius: 99px; border: none; cursor: pointer;
  font-size: 0.7rem; font-weight: 700; color: #fff;
  transition: filter 0.15s, transform 0.15s;
}
.mode3-btn:hover { filter: brightness(1.1); transform: translateY(-1px); }
.mode3-btn:active { transform: translateY(0); }
.mode3-btn.is-active { opacity: 0.45; cursor: default; transform: none !important; filter: none !important; }
.mode3-btn-dark  { background: linear-gradient(135deg, #db2777 0%, #000000 100%); }
.mode3-btn-light { background: linear-gradient(135deg, #f472b6 0%, #fdf1f6 100%); color: #831843; }
.mode3-btn-dm    { background: linear-gradient(135deg, #f472b6 0%, #1a0014 100%); }
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--bg); }
::-webkit-scrollbar-thumb { background: var(--line); border-radius: 99px; }
::-webkit-scrollbar-thumb:hover { background: var(--accent); }

</style>
</head>

<body>

<div class="bg-fx" aria-hidden="true">
  <div class="bg-grid"></div>
  <div class="blob blob-1"></div>
  <div class="blob blob-2"></div>
  <div class="blob blob-3"></div>
</div>

<div class="wrap">
<div class="app-shell">
<%- include('sidebar', { navItems: navItems, activeNav: activeNav }) %>
<div class="app-main">

  <div class="topbar">
    <div class="brand">
      <div class="brand-logo">📧</div>
      <div>
        <div class="brand-name">Email Extraction #KRIMBOCH</div>
        <div class="brand-tag">KRIMBOCH &nbsp;·&nbsp; v2.3 &nbsp;·&nbsp; Admin</div>
      </div>
    </div>
    <div class="topbar-right">

      <!-- IMAP connection status -->
      <div class="status-pill">
        <div class="status-dot" id="connDot"></div>
        <span id="connLabel">Disconnected</span>
      </div>


      <!-- THEME -->
      <button id="themeBtn" onclick="toggleTheme()" title="Toggle theme">
        <i class="bi bi-sun-fill" id="themeIco"></i>
      </button>
    </div>
  </div>

  <form id="mainForm" method="POST">
  <div class="layout">

    <div style="display:flex;flex-direction:column;gap:20px;">

      <!-- CONNECTION -->
      <div class="panel">
        <div class="panel-head">
          <div class="panel-ico ico-blue">🔌</div>
          <span class="panel-title">Connection</span>
        </div>
        <div class="panel-body">
          <div class="field">
            <label class="f-label">Email Address</label>
            <input name="email" id="emailInput" class="f-input" type="email" placeholder="you@gmail.com" required value="<%= email || '' %>">
            <div class="field-hint" id="providerHint" style="display:none;">
              <i class="bi bi-info-circle-fill" style="font-size:10px;"></i>
              <span id="providerHintText"></span>
            </div>
          </div>
          <div class="field">
            <label class="f-label">App Password</label>
            <div class="input-wrap">
              <input type="password" name="password" id="passwordInput" class="f-input" style="padding-right:40px;" placeholder="xxxx xxxx xxxx xxxx" required value="<%= password || '' %>">
              <span class="eye-btn" onclick="togglePassword()">
                <i class="bi bi-eye" id="eyeIco"></i>
              </span>
            </div>
            <div class="field-hint">
              <i class="bi bi-info-circle" style="font-size:10px;"></i>
              <span>Gmail, Yahoo and Outlook/Hotmail all require an app-specific password, not your normal login password.</span>
            </div>
          </div>
          <button type="submit" formaction="/krimboch/connect" class="btn-connect">
            <i class="bi bi-plug-fill"></i> Connect to IMAP
          </button>
        </div>
      </div>

      <!-- NEWSLETTER REPLACE -->
      <div class="panel">
        <div class="panel-head">
          <div class="panel-ico ico-orange">🔄</div>
          <span class="panel-title">Newsletter Replace</span>
          <label class="switch">
            <input type="checkbox" id="newsletterToggle">
            <span class="switch-slider"></span>
          </label>
        </div>
        <div class="panel-body" id="newsletterBox" style="display:none;">
          <div class="field">
            <label class="f-label">Replace All Emails With</label>
            <div class="input-wrap">
              <input
                type="email"
                id="newsletterEmail"
                class="f-input"
                placeholder="target@example.com"
                autocomplete="off"
                oninput="onNlInput()"
              >
            </div>
          </div>
        </div>
      </div>

      <!-- MODE -->
      <div class="panel">
        <div class="panel-head">
          <div class="panel-ico ico-cyan">⚙️</div>
          <span class="panel-title">Download Mode</span>
        </div>
        <div class="panel-body">
          <div class="mode-stack">
            <label class="mode-card">
              <input type="radio" name="mode" value="clean" checked>
              <div class="mode-inner">
                <div class="mode-ico">🧹</div>
                <div><div class="mode-title">Clean Headers</div><div class="mode-desc">News-style with header rewrite</div></div>
                <div class="radio-ring"></div>
              </div>
            </label>
            <label class="mode-card">
              <input type="radio" name="mode" value="justtext">
              <div class="mode-inner">
                <div class="mode-ico">📝</div>
                <div><div class="mode-title">Extract TXT (with links)</div><div class="mode-desc">Plain text body extraction</div></div>
                <div class="radio-ring"></div>
              </div>
            </label>
            <label class="mode-card">
              <input type="radio" name="mode" value="plaintext">
              <div class="mode-inner">
                <div class="mode-ico">🔤</div>
                <div><div class="mode-title">Extract TXT (Plain Text)</div><div class="mode-desc">Readable text only — no links or URLs</div></div>
                <div class="radio-ring"></div>
              </div>
            </label>
            <label class="mode-card">
              <input type="radio" name="mode" value="original">
              <div class="mode-inner">
                <div class="mode-ico">📬</div>
                <div><div class="mode-title">Newsletter Original</div><div class="mode-desc">Raw newsletter format</div></div>
                <div class="radio-ring"></div>
              </div>
            </label>
            <label class="mode-card">
              <input type="radio" name="mode" value="headersonly">
              <div class="mode-inner">
                <div class="mode-ico">🗂️</div>
                <div><div class="mode-title">Headers Only</div><div class="mode-desc">Cleaned headers with custom params</div></div>
                <div class="radio-ring"></div>
              </div>
            </label>
            <label class="mode-card">
              <input type="radio" name="mode" value="bodyonly">
              <div class="mode-inner">
                <div class="mode-ico">📄</div>
                <div><div class="mode-title">Body Only</div><div class="mode-desc">Raw HTML/text body, no headers</div></div>
                <div class="radio-ring"></div>
              </div>
            </label>
            <label class="mode-card">
              <input type="radio" name="mode" value="receivedonly">
              <div class="mode-inner">
                <div class="mode-ico">📡</div>
                <div><div class="mode-title">Received Only</div><div class="mode-desc">Extract Received headers only</div></div>
                <div class="radio-ring"></div>
              </div>
            </label>
            <label class="mode-card">
              <input type="radio" name="mode" value="cssonly">
              <div class="mode-inner">
                <div class="mode-ico">🎨</div>
                <div><div class="mode-title">CSS + Markup</div><div class="mode-desc">From &lt;!DOCTYPE&gt; through &lt;/head&gt; — no body/table HTML</div></div>
                <div class="radio-ring"></div>
              </div>
            </label>
            <label class="mode-card" style="border-color: var(--red-dim);">
              <input type="radio" name="mode" value="delete">
              <div class="mode-inner">
                <div class="mode-ico">🗑️</div>
                <div><div class="mode-title" style="color: var(--red);">Delete Emails</div><div class="mode-desc">Permanently deletes the selected Start/Limit range, including purging it from Trash — no extraction</div></div>
                <div class="radio-ring"></div>
              </div>
            </label>
            <label class="mode-card">
              <input type="radio" name="mode" value="cssclean">
              <div class="mode-inner">
                <div class="mode-ico">✨</div>
                <div><div class="mode-title">CSS Only (Clean)</div><div class="mode-desc">Pure CSS code — no HTML tags at all</div></div>
                <div class="radio-ring"></div>
              </div>
            </label>
          </div>
        </div>
      </div>

    </div>

    <!-- RIGHT COLUMN -->
    <div class="right-col">

      <!-- PARAMETERS -->
      <div class="panel">
        <div class="panel-head">
          <div class="panel-ico ico-blue">🎛️</div>
          <span class="panel-title">Extraction Parameters</span>
        </div>
        <div class="panel-body">
          <div class="field">
            <label class="f-label">Label / Folder</label>
            <select name="label" id="labelSelect" class="f-input">
              <% if (labels.length > 0) { %>
                <% labels.forEach(function(label) { %>
                  <option value="<%= label.name %>" data-count="<%= label.count === null ? '' : label.count %>">
                    <%= label.name %><% if (label.count !== null) { %> (<%= label.count %>)<% } %>
                  </option>
                <% }) %>
              <% } else { %>
                <option>Connect First</option>
              <% } %>
            </select>
            <div class="field-hint" id="labelCount">
              <i class="bi bi-envelope-fill" style="font-size:10px;"></i>
              <span>0 emails in folder</span>
            </div>
          </div>
          <div class="field">
            <label class="f-label">Inbox Categories</label>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px;">
              <label class="check-tile"><input type="checkbox" name="category" value="primary" checked><span>🏠 Primary</span></label>
              <label class="check-tile"><input type="checkbox" name="category" value="promotions" checked><span>🏷️ Promotions</span></label>
              <label class="check-tile"><input type="checkbox" name="category" value="social" checked><span>👥 Social</span></label>
              <label class="check-tile"><input type="checkbox" name="category" value="updates" checked><span>📣 Updates</span></label>
              <label class="check-tile"><input type="checkbox" name="category" value="forums" checked><span>💬 Forums</span></label>
            </div>
            <div class="field-hint" style="margin-top:6px;">
              <i class="bi bi-info-circle-fill" style="font-size:10px;"></i>
              <span>Gmail only — ignored for Yahoo/Outlook accounts. Only applies to the INBOX label. Everything stays sorted newest → oldest regardless of which categories you include.</span>
            </div>
          </div>
          <div class="params-2col">
            <div class="field">
              <label class="f-label">Start From</label>
              <input type="number" name="start" value="1" class="f-input" min="1">
            </div>
            <div class="field">
              <label class="f-label">Limit</label>
              <input type="number" name="limit" value="10" class="f-input" min="1">
            </div>
          </div>
        </div>
      </div>

      <!-- CLEAN OPTIONS -->
      <div class="panel clean-box" id="cleanOptions">
        <div class="panel-head">
          <div class="panel-ico ico-cyan">🛠️</div>
          <span class="panel-title">Header Modification</span>
        </div>
        <div class="panel-body">
          <div class="field-hint" style="margin-bottom:10px;">
            <i class="bi bi-info-circle-fill" style="font-size:10px;"></i>
            <span>Leave a parameter unchecked to keep the default News format shown. Check it to customize.</span>
          </div>

          <div class="param-row">
            <label class="check-tile param-check"><input type="checkbox" name="custFrom" id="custFromChk"><span><b>1.</b> From</span></label>
            <input type="text" name="fromVal" id="fromValInput" class="f-input f-mono param-val" style="display:none;" value="[From] <[smtp]>">
          </div>
          <div class="param-row">
            <label class="check-tile param-check"><input type="checkbox" name="custSubject" id="custSubjectChk"><span><b>2.</b> Subject</span></label>
            <input type="text" name="subjectVal" id="subjectValInput" class="f-input f-mono param-val" style="display:none;" value="[Subject]">
          </div>
          <div class="param-row">
            <label class="check-tile param-check"><input type="checkbox" name="custDate" id="custDateChk"><span><b>3.</b> Date</span></label>
            <input type="text" name="dateVal" id="dateValInput" class="f-input f-mono param-val" style="display:none;" value="[Date]">
          </div>
          <div class="param-row">
            <label class="check-tile param-check"><input type="checkbox" name="custTo" id="custToChk"><span><b>4.</b> To</span></label>
            <input type="text" name="toVal" id="toValInput" class="f-input f-mono param-val" style="display:none;" value="<[to]>">
          </div>
          <div class="param-row">
            <label class="check-tile param-check"><input type="checkbox" name="custContentType" id="custContentTypeChk"><span><b>5.</b> Content-Type</span></label>
            <input type="text" name="contentTypeVal" id="contentTypeValInput" class="f-input f-mono param-val" style="display:none;" value="text/html; charset=UTF-8">
          </div>
          <div class="param-row">
            <label class="check-tile param-check"><input type="checkbox" name="addMessageId" id="addMessageIdChk" checked><span><b>6.</b> Message-ID</span></label>
            <input type="text" name="eidVal" id="eidValInput" class="f-input f-mono param-val" value="[EID]">
          </div>
          <div class="param-row">
            <label class="check-tile param-check"><input type="checkbox" name="keepReceived" id="keepReceivedChk"><span><b>7.</b> Received <small style="font-weight:400;">(keep original)</small></span></label>
          </div>
          <div class="param-row">
            <label class="check-tile param-check"><input type="checkbox" name="keepReplyTo" id="keepReplyToChk"><span><b>8.</b> Reply-To <small style="font-weight:400;">(keep original)</small></span></label>
          </div>
          <div class="param-row">
            <label class="check-tile param-check"><input type="checkbox" name="addSender" id="addSenderChk"><span><b>9.</b> Sender</span></label>
            <input type="text" name="senderVal" id="senderValInput" class="f-input f-mono param-val" style="display:none;" value="noreply@[RDNS]">
          </div>
          <div class="param-row">
            <label class="check-tile param-check"><input type="checkbox" name="addCc" id="addCcChk"><span><b>10.</b> Cc</span></label>
            <input type="text" name="ccVal" id="ccValInput" class="f-input f-mono param-val" style="display:none;" value="<[to]>">
          </div>

          <!-- EDIT PARAMS -->
          <div class="edit-params-head" style="margin-top:14px;">
            <span class="edit-params-label">Additional Parameters</span>
            <button type="button" class="btn-add-param" onclick="addEditParam('clean')">
              <i class="bi bi-plus-lg"></i> Add Param
            </button>
          </div>
          <div class="edit-param-rows" id="editParamRowsClean"></div>
          <!-- serialized JSON sent with form -->
          <input type="hidden" name="editParamsClean" id="editParamsJsonClean" value="[]">
        </div>
      </div>

      <!-- HEADERS ONLY OPTIONS -->
      <div class="panel headers-box" id="headersOptions">
        <div class="panel-head">
          <div class="panel-ico ico-cyan">🗂️</div>
          <span class="panel-title">Headers Parameters</span>
        </div>
        <div class="panel-body">
          <div class="field-hint" style="margin-bottom:10px;">
            <i class="bi bi-info-circle-fill" style="font-size:10px;"></i>
            <span>Leave a parameter unchecked to keep the default News format shown. Check it to customize.</span>
          </div>

          <div class="param-row">
            <label class="check-tile param-check"><input type="checkbox" name="custFrom2" id="custFrom2Chk"><span><b>1.</b> From</span></label>
            <input type="text" name="fromVal2" id="fromVal2Input" class="f-input f-mono param-val" style="display:none;" value="[From] <[smtp]>">
          </div>
          <div class="param-row">
            <label class="check-tile param-check"><input type="checkbox" name="custSubject2" id="custSubject2Chk"><span><b>2.</b> Subject</span></label>
            <input type="text" name="subjectVal2" id="subjectVal2Input" class="f-input f-mono param-val" style="display:none;" value="[Subject]">
          </div>
          <div class="param-row">
            <label class="check-tile param-check"><input type="checkbox" name="custDate2" id="custDate2Chk"><span><b>3.</b> Date</span></label>
            <input type="text" name="dateVal2" id="dateVal2Input" class="f-input f-mono param-val" style="display:none;" value="[Date]">
          </div>
          <div class="param-row">
            <label class="check-tile param-check"><input type="checkbox" name="custTo2" id="custTo2Chk"><span><b>4.</b> To</span></label>
            <input type="text" name="toVal2" id="toVal2Input" class="f-input f-mono param-val" style="display:none;" value="<[to]>">
          </div>
          <div class="param-row">
            <label class="check-tile param-check"><input type="checkbox" name="custContentType2" id="custContentType2Chk"><span><b>5.</b> Content-Type</span></label>
            <input type="text" name="contentTypeVal2" id="contentTypeVal2Input" class="f-input f-mono param-val" style="display:none;" value="text/html; charset=UTF-8">
          </div>
          <div class="param-row">
            <label class="check-tile param-check"><input type="checkbox" name="addMessageId2" id="addMessageId2Chk" checked><span><b>6.</b> Message-ID</span></label>
            <input type="text" name="eidVal2" id="eidVal2Input" class="f-input f-mono param-val" value="[EID]">
          </div>
          <div class="param-row">
            <label class="check-tile param-check"><input type="checkbox" name="keepReceived2" id="keepReceived2Chk"><span><b>7.</b> Received <small style="font-weight:400;">(keep original)</small></span></label>
          </div>
          <div class="param-row">
            <label class="check-tile param-check"><input type="checkbox" name="keepReplyTo2" id="keepReplyTo2Chk"><span><b>8.</b> Reply-To <small style="font-weight:400;">(keep original)</small></span></label>
          </div>
          <div class="param-row">
            <label class="check-tile param-check"><input type="checkbox" name="addSender2" id="addSender2Chk"><span><b>9.</b> Sender</span></label>
            <input type="text" name="senderVal2" id="senderVal2Input" class="f-input f-mono param-val" style="display:none;" value="noreply@[RDNS]">
          </div>
          <div class="param-row">
            <label class="check-tile param-check"><input type="checkbox" name="addCc2" id="addCc2Chk"><span><b>10.</b> Cc</span></label>
            <input type="text" name="ccVal2" id="ccVal2Input" class="f-input f-mono param-val" style="display:none;" value="<[to]>">
          </div>

          <!-- EDIT PARAMS -->
          <div class="edit-params-head" style="margin-top:14px;">
            <span class="edit-params-label">Additional Parameters</span>
            <button type="button" class="btn-add-param" onclick="addEditParam('headers')">
              <i class="bi bi-plus-lg"></i> Add Param
            </button>
          </div>
          <div class="edit-param-rows" id="editParamRows"></div>
          <!-- serialized JSON sent with form -->
          <input type="hidden" name="editParams" id="editParamsJson" value="[]">

          <div class="field-hint" style="margin-top:10px;">
            <i class="bi bi-info-circle" style="font-size:10px;"></i>
            <span>Outputs cleaned headers only — body is stripped</span>
          </div>
        </div>
      </div>

      <!-- CSS OPTIONS -->
      <div class="panel" id="cssOptions" style="display:none;">
        <div class="panel-head">
          <div class="panel-ico ico-cyan">🎨</div>
          <span class="panel-title">CSS Parameters</span>
        </div>
        <div class="panel-body">
          <div class="checks-grid">
            <label class="check-tile"><input type="checkbox" name="includeDoctype" id="includeDoctypeChk" checked><span>Include DOCTYPE</span></label>
            <label class="check-tile"><input type="checkbox" name="addLinks" id="addLinksChk"><span>Add Links</span></label>
          </div>
          <div class="field-hint" style="margin-top:10px;">
            <i class="bi bi-info-circle" style="font-size:10px;"></i>
            <span>Keeps the full &lt;html&gt;/&lt;head&gt; markup as-is, stopping at &lt;/head&gt; (body/table HTML is never included). Uncheck to strip the &lt;!DOCTYPE&gt; line and start from &lt;html&gt;</span>
          </div>
          <div class="field-hint" style="margin-top:6px;">
            <i class="bi bi-info-circle" style="font-size:10px;"></i>
            <span>Add Links: pulls every URL found anywhere in the news item (CSS or HTML) and inserts one formatted line per URL right before &lt;/head&gt;, without touching anything else.</span>
          </div>

          <!-- ADD LINKS: FORMAT SELECT + CUSTOM INPUT -->
          <div id="addLinksFormatBox" style="display:none; margin-top:10px;">
            <div class="param-row">
              <select name="addLinksFormat" id="addLinksFormatSelect" class="f-input f-mono param-val">
                <option value="@import url('[link]');">@import url('[link]'); selected</option>
                <option value="&lt;link href=&quot;[link]&quot; rel=&quot;stylesheet&quot; type=&quot;text/css&quot; /&gt;">&lt;"background-url('[link]')" /&gt;</option>
                <option value="__custom__">Custom Format…</option>
              </select>
            </div>
            <div class="param-row">
              <input type="text" name="addLinksCustom" id="addLinksCustomInput" class="f-input f-mono param-val" style="display:none;" placeholder="e.g. &lt;script src=&quot;[link]&quot;&gt;&lt;/script&gt;" value="">
            </div>
            <div class="field-hint" style="margin-top:6px;">
              <i class="bi bi-info-circle" style="font-size:10px;"></i>
              <span>Pick a predefined format, or choose "Custom Format…" and write your own using <code>[link]</code> as the placeholder — it gets replaced with each extracted URL.</span>
            </div>

            <div class="param-row" style="margin-top:10px;">
              <label class="check-tile" style="flex:none; width:auto; padding-right:10px;"><span>Max Links</span></label>
              <input type="number" name="maxLinks" id="maxLinksInput" class="f-input f-mono param-val" min="1" step="1" placeholder="All (no limit)" value="">
            </div>
            <div class="field-hint" style="margin-top:6px;">
              <i class="bi bi-info-circle" style="font-size:10px;"></i>
              <span>Enter a number to insert only that many links (the first ones found). Leave empty to insert every extracted link.</span>
            </div>

            <!-- WHERE TO INSERT THE LINKS -->
            <div class="edit-params-head" style="margin-top:14px;">
              <span class="edit-params-label">Insert Links Into</span>
            </div>
            <div class="checks-grid" style="grid-template-columns: 1fr; gap:6px; margin-top:8px;">
              <label class="check-tile"><input type="checkbox" name="linkPlacement" value="outsideCss" id="placeOutsideCssChk" checked><span>Outside the CSS (right after &lt;/style&gt;, still in &lt;head&gt;)</span></label>
              <label class="check-tile"><input type="checkbox" name="linkPlacement" value="insideHead" id="placeInsideHeadChk"><span>Inside the HEAD section (top of &lt;head&gt;)</span></label>
              <label class="check-tile"><input type="checkbox" name="linkPlacement" value="insideStyle" id="placeInsideStyleChk"><span>Inside the HEAD section and inside the CSS &lt;style&gt; tag</span></label>
            </div>
            <div class="field-hint" style="margin-top:6px;">
              <i class="bi bi-info-circle" style="font-size:10px;"></i>
              <span>Check any combination — the links are inserted at every spot you select. Letting all three stay checked inserts the same links three times, once per location.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- RESULT PANEL -->
      <div class="panel" id="resultPanel">
        <div class="panel-head">
          <div class="panel-ico ico-green">📋</div>
          <span class="panel-title">Extraction Result</span>
          <div class="result-stats" style="margin-left:auto;margin-bottom:0;">
            <span class="stat-chip green">
              <i class="bi bi-envelope-check-fill"></i>
              <span id="statEmailCount">0</span> emails
            </span>
            <span class="stat-chip blue">
              <i class="bi bi-file-earmark-text"></i>
              <span id="statSizeVal">0 B</span>
            </span>
          </div>
        </div>
        <div class="panel-body">
          <textarea
            id="resultTextarea"
            placeholder="Extracted content will appear here after clicking Start Extraction…"
            readonly
          ></textarea>
          <div class="result-actions">
            <button type="button" class="btn-action btn-copy" id="copyBtn" onclick="copyResult()">
              <i class="bi bi-clipboard"></i> Copy
            </button>
            <button type="button" class="btn-action" id="compressBtn" onclick="compressResult()">
              <i class="bi bi-arrows-angle-contract"></i> Compress
            </button>
            <button type="button" class="btn-action" id="titleCaseBtn" onclick="titleCaseResult()">
              <i class="bi bi-type"></i> Title Case
            </button>
            <button type="button" class="btn-action btn-download" id="downloadBtn" onclick="downloadResult()">
              <i class="bi bi-download"></i> Download
            </button>
            <span class="char-count" id="charCount">0 characters</span>
            <button type="button" class="btn-action btn-clear" onclick="clearResult()">
              <i class="bi bi-trash"></i> Clear
            </button>
          </div>
        </div>
      </div>

      <!-- ACTION -->
      <div class="panel">
        <div class="panel-body">
          <button type="button" class="btn-extract" id="extractBtn" onclick="startExtraction()">
            <i class="bi bi-lightning-charge-fill"></i> Start Extraction
          </button>
          <div class="loading-wrap" id="loadingBox">
            <div class="loading-top">
              <div class="spin"></div>
              <span class="loading-txt" id="loadingTxt">⏳ Extracting emails, please wait...</span>
            </div>
            <div class="progress-rail">
              <div class="progress-fill" id="progressBar"></div>
            </div>
          </div>
          <a href="/krimboch/logout" class="btn-logout">
            <i class="bi bi-box-arrow-left"></i> Logout
          </a>
          <div id="errBox" class="err-box" style="display:none;">
            <i class="bi bi-exclamation-triangle-fill"></i>
            <span id="errMsg"></span>
          </div>
        </div>
      </div>

    </div>
  </div>
  </form>

  <div class="foot">
    <div class="foot-brand">
      <div class="foot-logo">🚀</div>
      <div>
        <div class="foot-name">KRIMBOCH Extractor</div>
        <span class="foot-copy">© <span id="yr"></span> <span id="footAuthor">Karim Rachmoun </span> <span id="termsLink" style="cursor:pointer;">-</span> All rights
          <span class="foot-link-wrap" style="display:inline-block;">
            reserved
            <div class="mode3-pop" id="mode3Pop">
              <div class="mode3-title">🎀 Mode pink <span style="color:var(--text-3);font-weight:500;">— Secret</span></div>
              <div class="mode3-desc">Choose your pink mood 🌸</div>
              <div class="mode3-btns">
                <button type="button" class="mode3-btn mode3-btn-dark"  id="mode3BtnDark"  onclick="setMode3('pink')">🖤 Pink &amp; Black</button>
                <button type="button" class="mode3-btn mode3-btn-light" id="mode3BtnLight" onclick="setMode3('pink-light')">🌸 Pink Light</button>
                <button type="button" class="mode3-btn mode3-btn-dm"    id="mode3BtnDm"    onclick="setMode3('pink-dark')">🌷 Pink Dark</button>
              </div>
            </div>
          </span>.
        </span>
      </div>
    </div>
    <div class="foot-links">
      <a href="#" class="foot-link">Terms</a>
      <a href="#" class="foot-link">Privacy</a>
      <a href="#" class="foot-link">Support</a>
      <a href="https://t.me/karim_rachmoun" target="_blank" class="foot-tg">
        <i class="bi bi-telegram"></i> Telegram
      </a>
    </div>
  </div>

</div><!-- /app-main -->
</div><!-- /app-shell -->
</div><!-- /wrap -->

<!-- Toast notification -->



<script>
  document.getElementById('yr').textContent = new Date().getFullYear();



  function togglePassword() {
    const inp = document.getElementById('passwordInput');
    const ico = document.getElementById('eyeIco');
    inp.type = inp.type === 'password' ? 'text' : 'password';
    ico.className = inp.type === 'text' ? 'bi bi-eye-slash' : 'bi bi-eye';
  }

  function applyTheme(t) {
    const ico = document.getElementById('themeIco');
    document.body.classList.remove('dm', 'pink', 'pink-light', 'pink-dark');
    if (t === 'dark')       document.body.classList.add('dm');
    else if (t === 'pink')       document.body.classList.add('pink');
    else if (t === 'pink-light') document.body.classList.add('pink-light');
    else if (t === 'pink-dark')  document.body.classList.add('pink-dark');
    const isPink = ['pink','pink-light','pink-dark'].includes(t);
    ico.className = t === 'dark' ? 'bi bi-moon-stars-fill' : isPink ? 'bi bi-flower2' : 'bi bi-sun-fill';
    localStorage.setItem('KRIMBOCHtheme', t);
    // update active state on the 3 buttons
    const ids = { 'pink': 'mode3BtnDark', 'pink-light': 'mode3BtnLight', 'pink-dark': 'mode3BtnDm' };
    ['mode3BtnDark','mode3BtnLight','mode3BtnDm'].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.classList.remove('is-active');
    });
    if (ids[t]) {
      const active = document.getElementById(ids[t]);
      if (active) active.classList.add('is-active');
    }
    const footAuthor = document.getElementById('footAuthor');
    if (footAuthor) footAuthor.textContent = isPink ? 'pink Aassifar & Karim' : 'Karim Rachmoun';
  }
  function toggleTheme() {
    applyTheme(localStorage.getItem('KRIMBOCHtheme') === 'dark' ? 'light' : 'dark');
  }
  function setMode3(variant) {
    const cur = localStorage.getItem('KRIMBOCHtheme');
    applyTheme(cur === variant ? 'light' : variant);
    document.getElementById('mode3Pop').classList.remove('show');
  }
  const termsLink = document.getElementById('termsLink');
  const mode3Pop  = document.getElementById('mode3Pop');
  termsLink.addEventListener('click', (e) => {
    e.preventDefault();
    mode3Pop.classList.toggle('show');
  });
  document.addEventListener('click', (e) => {
    if (!mode3Pop.contains(e.target) && e.target !== termsLink) mode3Pop.classList.remove('show');
  });
  window.addEventListener('DOMContentLoaded', () => {
    applyTheme(localStorage.getItem('KRIMBOCHtheme') || 'light');
    const hasLabels = document.getElementById('labelSelect').options[0]?.text !== 'Connect First';
    if (hasLabels) setConnected(true);
  });

  const radios     = document.querySelectorAll("input[name='mode']");
  const cleanBox   = document.getElementById('cleanOptions');
  const headersBox = document.getElementById('headersOptions');
  const cssBox      = document.getElementById('cssOptions');
  function syncMode() {
    const val = document.querySelector("input[name='mode']:checked").value;
    cleanBox.style.display   = val === 'clean'       ? 'block' : 'none';
    headersBox.style.display = val === 'headersonly' ? 'block' : 'none';
    cssBox.style.display     = val === 'cssonly'     ? 'block' : 'none';
  }
  radios.forEach(r => r.addEventListener('change', syncMode));
  syncMode();

  function wireToggle(checkboxId, fieldId) {
    var chk = document.getElementById(checkboxId);
    var field = document.getElementById(fieldId);
    function sync() { field.style.display = chk.checked ? 'block' : 'none'; }
    chk.addEventListener('change', sync);
    sync();
  }
  // Clean Headers panel (1-10)
  wireToggle('custFromChk', 'fromValInput');
  wireToggle('custSubjectChk', 'subjectValInput');
  wireToggle('custDateChk', 'dateValInput');
  wireToggle('custToChk', 'toValInput');
  wireToggle('custContentTypeChk', 'contentTypeValInput');
  wireToggle('addSenderChk', 'senderValInput');
  wireToggle('addCcChk', 'ccValInput');
  // Headers Only panel (1-10)
  wireToggle('custFrom2Chk', 'fromVal2Input');
  wireToggle('custSubject2Chk', 'subjectVal2Input');
  wireToggle('custDate2Chk', 'dateVal2Input');
  wireToggle('custTo2Chk', 'toVal2Input');
  wireToggle('custContentType2Chk', 'contentTypeVal2Input');
  wireToggle('addSender2Chk', 'senderVal2Input');
  wireToggle('addCc2Chk', 'ccVal2Input');
  // CSS Options: Add Links format select + custom input
  wireToggle('addLinksChk', 'addLinksFormatBox');
  (function() {
    var sel = document.getElementById('addLinksFormatSelect');
    var customInput = document.getElementById('addLinksCustomInput');
    function syncCustom() { customInput.style.display = sel.value === '__custom__' ? 'block' : 'none'; }
    sel.addEventListener('change', syncCustom);
    syncCustom();
  })();

  // ── Edit Params (scoped: 'headers' = Header Only, 'clean' = Clean Headers) ─
  var editParamCount   = { headers: 0, clean: 0 };
  var editParamRowsId  = { headers: 'editParamRows', clean: 'editParamRowsClean' };
  var editParamsJsonId = { headers: 'editParamsJson', clean: 'editParamsJsonClean' };

  function addEditParam(scope, name, value, addIfMissing) {
    editParamCount[scope]++;
    var id = scope + '_ep_' + editParamCount[scope];
    var row = document.createElement('div');
    row.className = 'edit-param-row';
    row.id = id;
    row.innerHTML =
      '<div class="edit-param-fields">' +
        '<div>' +
          '<span class="edit-param-sub-label">Header Name</span>' +
          '<input type="text" class="f-input f-mono ep-name" placeholder="e.g. X-Mailer" value="' + (name || '') + '" oninput="serializeEditParams(\'' + scope + '\')">' +
        '</div>' +
        '<div>' +
          '<span class="edit-param-sub-label">New Value</span>' +
          '<input type="text" class="f-input f-mono ep-value" placeholder="e.g. My Mailer 1.0" value="' + (value || '') + '" oninput="serializeEditParams(\'' + scope + '\')">' +
        '</div>' +
      '</div>' +
      '<div class="edit-param-foot">' +
        '<label class="edit-param-check">' +
          '<input type="checkbox" class="ep-addif"' + (addIfMissing ? ' checked' : '') + ' onchange="serializeEditParams(\'' + scope + '\')"> ' +
          'Add if not found in headers' +
        '</label>' +
        '<button type="button" class="btn-remove-param" onclick="removeEditParam(\'' + scope + '\', \'' + id + '\')">' +
          '<i class="bi bi-x"></i> Remove' +
        '</button>' +
      '</div>';
    document.getElementById(editParamRowsId[scope]).appendChild(row);
    serializeEditParams(scope);
  }
  window.addEditParam = addEditParam;

  function removeEditParam(scope, id) {
    var el = document.getElementById(id);
    if (el) el.remove();
    serializeEditParams(scope);
  }
  window.removeEditParam = removeEditParam;

  function serializeEditParams(scope) {
    var container = document.getElementById(editParamRowsId[scope]);
    var rows = container.querySelectorAll('.edit-param-row');
    var params = [];
    rows.forEach(function(row) {
      var name  = row.querySelector('.ep-name').value.trim();
      var value = row.querySelector('.ep-value').value.trim();
      var addIf = row.querySelector('.ep-addif').checked;
      if (name) params.push({ name: name, value: value, addIfMissing: addIf });
    });
    document.getElementById(editParamsJsonId[scope]).value = JSON.stringify(params);
  }
  window.serializeEditParams = serializeEditParams;
  // ─────────────────────────────────────────────────────────────────────────

  const newsletterToggle = document.getElementById('newsletterToggle');
  const newsletterBox    = document.getElementById('newsletterBox');
  function syncNewsletterBox() {
    newsletterBox.style.display = newsletterToggle.checked ? 'block' : 'none';
  }
  newsletterToggle.addEventListener('change', syncNewsletterBox);
  syncNewsletterBox();

  const emailInput      = document.getElementById('emailInput');
  const providerHint    = document.getElementById('providerHint');
  const providerHintText = document.getElementById('providerHintText');
  function detectProvider() {
    const domain = (emailInput.value.split('@')[1] || '').toLowerCase();
    var name = null;
    if (/yahoo|ymail\.com|rocketmail\.com/.test(domain)) name = 'Yahoo';
    else if (/outlook|hotmail|live\.com|msn\.com|office365/.test(domain)) name = 'Outlook/Hotmail';
    else if (/gmail|googlemail/.test(domain)) name = 'Gmail';
    if (name) {
      providerHintText.textContent = 'Detected: ' + name + ' IMAP server';
      providerHint.style.display = 'flex';
    } else {
      providerHint.style.display = 'none';
    }
  }
  emailInput.addEventListener('input', detectProvider);
  detectProvider();

  const labelSel = document.getElementById('labelSelect');
  const labelCnt = document.getElementById('labelCount');
  let countFetchToken = 0; // guards against a slow earlier fetch overwriting a newer one
  async function updateCount() {
    if (!labelSel || !labelSel.value) return;
    // The count for every label was already fetched (concurrently) at
    // Connect time and is sitting right there on the selected <option> — use
    // it instantly instead of making a fresh round-trip for one we already have.
    const preCount = labelSel.options[labelSel.selectedIndex]?.getAttribute('data-count');
    if (preCount !== null && preCount !== '') {
      labelCnt.innerHTML = '<i class="bi bi-envelope-fill" style="font-size:10px;"></i> <span>' + preCount + ' emails in folder</span>';
      return;
    }
    const myToken = ++countFetchToken;
    labelCnt.innerHTML = '<i class="bi bi-envelope-fill" style="font-size:10px;"></i> <span>Loading count…</span>';
    try {
      const mainFormEl = document.getElementById('mainForm');
      const params = new URLSearchParams();
      params.append('email', mainFormEl.email.value || '');
      params.append('password', mainFormEl.password.value || '');
      params.append('label', labelSel.value);
      const resp = await fetch('/label-count', {
        method:  'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body:    params.toString()
      });
      const data = await resp.json();
      if (myToken !== countFetchToken) return; // a newer selection superseded this one
      if (resp.ok && data.ok) {
        labelCnt.innerHTML = '<i class="bi bi-envelope-fill" style="font-size:10px;"></i> <span>' + data.count + ' emails in folder</span>';
      } else {
        labelCnt.innerHTML = '<i class="bi bi-exclamation-triangle-fill" style="font-size:10px;"></i> <span>Could not load count</span>';
      }
    } catch (err) {
      if (myToken !== countFetchToken) return;
      labelCnt.innerHTML = '<i class="bi bi-exclamation-triangle-fill" style="font-size:10px;"></i> <span>Could not load count</span>';
    }
  }
  labelSel.addEventListener('change', updateCount);
  updateCount();

  const connDot   = document.getElementById('connDot');
  const connLabel = document.getElementById('connLabel');
  function setConnected(yes) {
    connDot.classList.toggle('on', yes);
    connLabel.textContent = yes ? 'Connected' : 'Disconnected';
  }

  function onNlInput() {
    const val   = document.getElementById('newsletterEmail').value.trim();
    const badge = document.getElementById('nlBadge');
    if (val) {
      badge.classList.add('nl-active');
      badge.innerHTML = '<i class="bi bi-check-circle-fill"></i> <span>Active — replacing with: ' + val + '</span>';
    } else {
      badge.classList.remove('nl-active');
      badge.innerHTML = '<i class="bi bi-x-circle-fill"></i> <span>Inactive — no replacement</span>';
    }
  }

  const fileNames = {
    justtext:     'file_TEXT.txt',
    plaintext:    'file_PlainText.txt',
    clean:        'file_NewsWarmUp.txt',
    headersonly:  'file_CleanHeadersOnly.txt',
    bodyonly:     'file_BodyOnly.txt',
    original:     'merged_emails.txt',
    receivedonly: 'file_ReceivedOnly.txt',
    cssonly:      'file_CSS_Markup.html',
    cssclean:     'file_CSS_Clean.css'
  };

  let lastContent  = '';
  let lastFilename = 'merged_emails.txt';

  const EMAIL_REGEX = /[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/g;

  async function startExtraction() {
    const form        = document.getElementById('mainForm');
    const extractBtn  = document.getElementById('extractBtn');
    const loadingBox  = document.getElementById('loadingBox');
    const progressBar = document.getElementById('progressBar');
    const loadingTxt  = document.getElementById('loadingTxt');
    const errBox      = document.getElementById('errBox');
    const errMsg      = document.getElementById('errMsg');

    errBox.style.display = 'none';
    loadingBox.style.display = 'block';
    extractBtn.disabled = true;
    extractBtn.innerHTML = '<i class="bi bi-hourglass-split"></i> Processing...';

    let p = 0;
    const iv = setInterval(() => {
      const step = p < 40 ? Math.random() * 8 : p < 70 ? Math.random() * 4 : p < 88 ? Math.random() * 1.2 : 0;
      p = Math.min(88, p + step);
      progressBar.style.width = p + '%';
    }, 300);

    const mode = document.querySelector("input[name='mode']:checked").value;
    lastFilename = fileNames[mode] || 'merged_emails.txt';

    const checkedCategories = form.querySelectorAll("input[name='category']:checked");
    if (checkedCategories.length === 0) {
      alert('Pick at least one inbox category (Primary, Promotions, Social, Updates, or Forums).');
      clearInterval(iv);
      loadingBox.style.display = 'none';
      extractBtn.disabled = false;
      extractBtn.innerHTML = '<i class="bi bi-lightning-charge-fill"></i> Start Extraction';
      return;
    }

    if (mode === 'delete') {
      const startVal = parseInt(form.start.value) || 1;
      const limitVal = parseInt(form.limit.value) || 0;
      const confirmed = confirm('This will PERMANENTLY delete the selected Start/Limit range (' + startVal + ' to ' + (startVal + limitVal - 1) + ') — including purging it from Trash. This cannot be undone. Continue?');
      if (!confirmed) {
        clearInterval(iv);
        loadingBox.style.display = 'none';
        extractBtn.disabled = false;
        extractBtn.innerHTML = '<i class="bi bi-lightning-charge-fill"></i> Start Extraction';
        return;
      }
    }

    try {
      // Always sync edit params JSON before submitting (both panels)
      if (typeof serializeEditParams === 'function') {
        serializeEditParams('headers');
        serializeEditParams('clean');
      }
      const formData = new FormData(form);
      const params   = new URLSearchParams();
      for (const [k, v] of formData.entries()) params.append(k, v);

      const resp = await fetch('/extract', {
        method:  'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body:    params.toString()
      });

      clearInterval(iv);
      let text = await resp.text();

      if (!resp.ok || text.startsWith('❌')) {
        errMsg.textContent = text.startsWith('❌') ? text : '❌ ' + text;
        errBox.style.display = 'flex';
        return;
      }

      const nlEmail = document.getElementById('newsletterToggle').checked
        ? document.getElementById('newsletterEmail').value.trim()
        : '';
      if (nlEmail) {
        text = text.replace(EMAIL_REGEX, nlEmail);
        const localPart = nlEmail.split('@')[0];

        let detectedName = null;

        // Replace text after greeting keywords, up to a separator (, : ! ; .)
        // Capture the first detected name (first word only) before replacing
        const GREETING_KEYWORDS = /\b(Dear|Bonjour|Hello|Hi|Hey|Username:|Username|Name)\s+([^,:!;.\n]+)/g;
        text = text.replace(GREETING_KEYWORDS, (match, kw, namePart) => {
          if (!detectedName) {
            const firstWord = namePart.trim().split(/\s+/)[0];
            if (firstWord) detectedName = firstWord;
          }
          return `${kw} ${localPart}`;
        });

        // Replace a standalone word immediately followed by a comma (e.g. "Karim,")
        // Capture the first detected name before replacing (if not already found)
        text = text.replace(/\b([A-Za-zÀ-ÿ'\-]+),/g, (match, word) => {
          if (!detectedName) detectedName = word;
          return `${localPart},`;
        });

        // Replace the entire word if it contains the detected first name anywhere inside it
        if (detectedName) {
          const escapedName = detectedName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const WORD_REGEX = new RegExp('\\S*' + escapedName + '\\S*', 'gi');
          text = text.replace(WORD_REGEX, localPart);
        }
      }

      lastContent = text;
      const ta    = document.getElementById('resultTextarea');
      ta.value    = text;

      const emailCount = (text.match(/__SEP__/g) || []).length + 1;
      document.getElementById('statEmailCount').textContent = emailCount;
      document.getElementById('statSizeVal').textContent    = formatBytes(new Blob([text]).size);
      document.getElementById('charCount').textContent      = text.length.toLocaleString() + ' characters';

      const panel = document.getElementById('resultPanel');
      panel.style.display = 'block';
      setTimeout(() => panel.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);

    } catch (err) {
      clearInterval(iv);
      errMsg.textContent = '❌ ' + err.message;
      errBox.style.display = 'flex';
    } finally {
      clearInterval(iv);
      progressBar.style.width = '100%';
      setTimeout(() => {
        loadingBox.style.display = 'none';
        progressBar.style.width  = '0%';
        extractBtn.disabled = false;
        extractBtn.innerHTML = '<i class="bi bi-lightning-charge-fill"></i> Start Extraction';
      }, 400);
    }
  }

  function copyResult() {
    const ta  = document.getElementById('resultTextarea');
    const btn = document.getElementById('copyBtn');
    navigator.clipboard.writeText(ta.value).then(() => {
      btn.innerHTML = '<i class="bi bi-clipboard-check"></i> Copied!';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.innerHTML = '<i class="bi bi-clipboard"></i> Copy';
        btn.classList.remove('copied');
      }, 2000);
    });
  }

  // Shared helper: both buttons below transform whatever's currently in the
  // textarea (so they chain/compose if clicked more than once), then write
  // the result back into the textarea, lastContent (so Copy/Download pick up
  // the transformed text), and the stats footer.
  function applyResultTransform(transformFn) {
    const ta = document.getElementById('resultTextarea');
    if (!ta.value) return;
    // Split on the __SEP__ separator (however much surrounding whitespace it
    // has), transform each news item's CSS on its own, then rejoin with the
    // same separator untouched — so items never get merged together and the
    // separator itself is never compressed/altered.
    const items = ta.value.split(/\r?\n?__SEP__\r?\n?/);
    const transformed = items.map(transformFn).join('\n__SEP__\n');
    ta.value = transformed;
    lastContent = transformed;
    document.getElementById('statSizeVal').textContent = formatBytes(new Blob([transformed]).size);
    document.getElementById('charCount').textContent   = transformed.length.toLocaleString() + ' characters';
  }

  function compressCss(css) {
    return css
      .replace(/\/\*[\s\S]*?\*\//g, '')   // strip /* comments */
      .replace(/\s*\{\s*/g, '{')
      .replace(/\s*\}\s*/g, '}')
      .replace(/\s*:\s*/g, ':')
      .replace(/\s*;\s*/g, ';')
      .replace(/\s*,\s*/g, ',')
      .replace(/;\}/g, '}')                // drop the now-redundant trailing semicolon
      .replace(/\s+/g, ' ')
      .trim();
  }

  function compressResult() {
    applyResultTransform(compressCss);
  }
  window.compressResult = compressResult;

  function toTitleCase(str) {
    return str.replace(/\w\S*/g, function(word) {
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    });
  }

  function titleCaseResult() {
    applyResultTransform(toTitleCase);
  }
  window.titleCaseResult = titleCaseResult;

  function downloadResult() {
    if (!lastContent) return;
    const blob = new Blob([lastContent], { type: 'text/plain' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = lastFilename;
    a.click();
    URL.revokeObjectURL(url);
  }

  function clearResult() {
    document.getElementById('resultTextarea').value = '';
    document.getElementById('resultPanel').style.display = 'none';
    lastContent = '';
    document.getElementById('charCount').textContent = '0 characters';
  }

  function formatBytes(b) {
    if (b < 1024) return b + ' B';
    if (b < 1048576) return (b / 1024).toFixed(1) + ' KB';
    return (b / 1048576).toFixed(2) + ' MB';
  }
</script>
</body>
</html>
