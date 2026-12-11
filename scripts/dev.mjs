import { spawn } from 'node:child_process';
import { resolve } from 'node:path';

let stopping = false;
const workspace = process.cwd();

// Run JavaScript entry points directly instead of spawning npm.cmd. This is
// reliable on Windows as well as macOS/Linux.
const backend = spawn(process.execPath, [resolve(workspace, 'backend', 'server.js')], {
  cwd: workspace,
  stdio: 'inherit',
});
const frontend = spawn(process.execPath, [resolve(workspace, 'node_modules', 'vite', 'bin', 'vite.js')], {
  cwd: workspace,
  stdio: 'inherit',
});

const stop = (code = 0) => {
  if (stopping) return;
  stopping = true;
  backend.kill();
  frontend.kill();
  process.exit(code);
};

backend.on('exit', (code) => {
  if (!stopping) {
    console.error(`Gemini API process exited (${code ?? 'unknown'}).`);
    stop(code || 1);
  }
});

frontend.on('exit', (code) => {
  if (!stopping) stop(code || 0);
});

process.on('SIGINT', () => stop());
process.on('SIGTERM', () => stop());
