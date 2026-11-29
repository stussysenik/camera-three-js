export const viewerCss = `
.atelier {
  --ink: #171719;
  --muted: #707075;
  --line: #dededc;
  --paper: #f5f5f3;
  --accent: #a88038;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px;
  background: var(--paper);
  color: var(--ink);
  font: 12px/1.35 -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
  min-height: 100%;
}
.atelier *, .atelier *::before, .atelier *::after { box-sizing: border-box; }
.atelier button {
  font: inherit;
  color: inherit;
  background: transparent;
  border: 0;
  cursor: pointer;
  padding: 4px 6px;
}
.atelier button:focus-visible { outline: 1px solid var(--accent); outline-offset: -1px; }
.atelier-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 24px;
  border-bottom: 1px solid var(--line);
  padding-bottom: 6px;
}
.atelier-mark { font-size: 12px; font-weight: 600; letter-spacing: .18em; }
.atelier-state { font-size: 11px; color: var(--muted); letter-spacing: .1em; }
.atelier-state[data-status="error"] { color: #9b3b32; }
.atelier-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 218px;
  gap: 8px;
  flex: 1;
  min-height: 0;
}
.atelier-stage {
  position: relative;
  min-height: 420px;
  border: 1px solid var(--line);
  background: radial-gradient(circle at 50% 38%, #fdfdfc 0%, #e9e9e6 74%, #dcdcd8 100%);
  overflow: hidden;
}
.atelier-canvas { position: absolute; inset: 0; }
.atelier-veil {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: rgba(245,245,243,.92);
  font-size: 11px;
  letter-spacing: .12em;
  color: var(--muted);
}
.atelier-veil button {
  border: 1px solid var(--ink);
  border-radius: 2px;
  padding: 5px 12px;
  letter-spacing: .08em;
}
.atelier-progress { width: 120px; height: 2px; background: var(--line); }
.atelier-progress span { display: block; height: 100%; background: var(--accent); }
.atelier-hint {
  position: absolute;
  left: 8px;
  bottom: 6px;
  font-size: 10px;
  letter-spacing: .1em;
  color: var(--muted);
  pointer-events: none;
}
.atelier-parts {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.atelier-label {
  min-height: 24px;
  display: flex;
  align-items: center;
  font-size: 10px;
  letter-spacing: .14em;
  color: var(--muted);
  border-bottom: 1px solid var(--line);
  margin-top: 6px;
}
.atelier-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-height: 24px;
  border-bottom: 1px solid var(--line);
  text-align: left;
  border-radius: 2px;
}
.atelier-row:hover { background: #ebebe8; }
.atelier-row[aria-pressed="true"] { color: var(--accent); }
.atelier-row small { color: var(--muted); font-size: 10px; }
.atelier-action {
  min-height: 24px;
  border: 1px solid var(--line);
  border-radius: 2px;
  text-align: center;
  letter-spacing: .08em;
}
.atelier-action[aria-pressed="true"] { border-color: var(--accent); color: var(--accent); }
.atelier-nav {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  border-top: 1px solid var(--line);
  padding-top: 6px;
}
.atelier-nav button {
  min-height: 24px;
  font-size: 11px;
  color: var(--muted);
  letter-spacing: .06em;
  border-bottom: 2px solid transparent;
}
.atelier-nav button[aria-current="true"] { color: var(--ink); border-bottom-color: var(--accent); }
@media (max-width: 640px) {
  .atelier-grid { grid-template-columns: minmax(0, 1fr); }
  .atelier-stage { min-height: 52vh; }
  .atelier-parts { flex-direction: row; flex-wrap: wrap; }
  .atelier-label { width: 100%; margin-top: 2px; }
  .atelier-row { min-width: 44%; }
  .atelier-action { min-width: 44%; }
}
`;
