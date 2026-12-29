"use client";

import { useState, type FormEvent } from "react";
import { PROJECTS, SITE_CONFIG } from "@/config/site";

interface TerminalEntry {
  id: number;
  command: string;
  lines: string[];
}

const QUICK_COMMANDS = ["help", "pond", "koi", "work", "clear"] as const;

function runCommand(raw: string): string[] | "CLEAR" {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return [];
  if (cmd === "clear") return "CLEAR";
  if (cmd === "help") {
    return [
      "Available commands:",
      "  pond   — inspect water shader and ripple engine",
      "  koi    — inspect 3D lofted koi geometry & motion",
      "  work   — list configured project slots",
      "  clear  — clear terminal output",
    ];
  }
  if (cmd === "pond") {
    return [
      "surface: 92x92 custom GLSL plane",
      "ripples: up to 6 concurrent raycasted rings",
      "leaves : 58 tumbling 3D maple + 18 floating wave-synced",
      "canopy : 2 minimal framing branches (no full tree trunk)",
    ];
  }
  if (cmd === "koi") {
    return [
      "count  : 3 undulating 3D blue koi",
      "mesh   : 24-ring lofted body with spine wave & banking",
      "fins   : translucent pectoral & forked tail fins",
      "motion : smooth exponential damp() steering",
    ];
  }
  if (cmd === "work") {
    return PROJECTS.map(
      (p) => `${p.slot}  ${p.title.padEnd(22, " ")} ${p.kind} (${p.year})`
    );
  }
  return [`Unknown command: "${raw.trim()}". Type "help" for available commands.`];
}

export function StudioTerminal() {
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 0,
      command: "status",
      lines: [
        `${SITE_CONFIG.name} 3D WebGL stage online.`,
        "Type a command below or select a quick action.",
      ],
    },
  ]);

  const execute = (cmd: string) => {
    const res = runCommand(cmd);
    if (res === "CLEAR") {
      setEntries([]);
      return;
    }
    if (!res.length) return;
    setEntries((prev) => [
      ...prev.slice(-7),
      { id: Date.now() + prev.length, command: cmd.trim(), lines: res },
    ]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    execute(input);
    setInput("");
  };

  return (
    <section id="terminal" className="terminal-chapter" aria-labelledby="terminal-heading">
      <div className="section-shell">
        <div className="section-meta-row">
          <span className="section-index">04</span>
          <span className="section-eyebrow">Studio Monitor</span>
        </div>

        <h2 id="terminal-heading" className="section-heading">
          Inspect the live stage.
        </h2>

        <div className="terminal-frame">
          <div className="terminal-bar">
            <span className="terminal-title">bluekoi@webgl — pond-stage</span>
            <div className="terminal-actions" role="group" aria-label="Quick terminal commands">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  className="term-btn"
                  onClick={() => execute(cmd)}
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          <div className="terminal-body" aria-live="polite">
            {entries.length === 0 ? (
              <p className="term-muted">Output cleared. Run &quot;help&quot; to list commands.</p>
            ) : (
              entries.map((entry) => (
                <div key={entry.id} className="term-entry">
                  <div className="term-cmd">
                    <span className="term-prompt">$</span> {entry.command}
                  </div>
                  {entry.lines.map((line, idx) => (
                    <pre key={idx} className="term-line">
                      {line}
                    </pre>
                  ))}
                </div>
              ))
            )}
          </div>

          <form className="terminal-input-row" onSubmit={handleSubmit}>
            <span className="term-prompt" aria-hidden="true">
              $
            </span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="help, pond, koi, work, clear"
              aria-label="Terminal command input"
              className="terminal-input"
              spellCheck={false}
              autoComplete="off"
            />
            <button type="submit" className="term-submit">
              Run
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
