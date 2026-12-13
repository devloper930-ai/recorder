import { spawn } from 'child_process';
import http from 'http';
import { createRequire } from 'module';
import path from 'path';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const DEV_BIND_HOST = '0.0.0.0';
const DEV_LOCAL_HOST = '127.0.0.1';
const DEV_PORT = 3000;
const DEV_URL = `http://${DEV_LOCAL_HOST}:${DEV_PORT}`;

function hasDesktopDisplay() {
  if (process.platform === 'win32' || process.platform === 'darwin') {
    return true;
  }
  return Boolean(process.env.DISPLAY || process.env.WAYLAND_DISPLAY);
}

function waitForServer(url, timeoutMs = 30000) {
  const startedAt = Date.now();

  return new Promise((resolve, reject) => {
    const probe = () => {
      const req = http.get(url, (res) => {
        res.resume();
        if (res.statusCode && res.statusCode < 500) {
          resolve();
          return;
        }
        retry();
      });

      req.on('error', retry);
      req.setTimeout(1500, () => {
        req.destroy();
      });
    };

    const retry = () => {
      if (Date.now() - startedAt > timeoutMs) {
        reject(new Error(`Timed out waiting for Vite dev server at ${url}`));
        return;
      }
      setTimeout(probe, 250);
    };

    probe();
  });
}

async function run() {
  const viteBin = path.resolve(ROOT_DIR, 'node_modules/vite/bin/vite.js');
  const electronBinary = require('electron');

  let electronProcess = null;
  let isShuttingDown = false;

  const viteProcess = spawn(
    process.execPath,
    [viteBin, '--port', String(DEV_PORT), '--host', DEV_BIND_HOST],
    {
      cwd: ROOT_DIR,
      stdio: 'inherit',
      env: {
        ...process.env,
        NODE_ENV: 'development',
      },
    }
  );

  const shutdown = (exitCode = 0) => {
    if (isShuttingDown) {
      return;
    }
    isShuttingDown = true;

    if (electronProcess && !electronProcess.killed) {
      electronProcess.kill();
    }
    if (!viteProcess.killed) {
      viteProcess.kill();
    }
    process.exit(exitCode);
  };

  viteProcess.on('exit', (code) => {
    if (!isShuttingDown) {
      shutdown(code || 0);
    }
  });

  process.on('SIGINT', () => shutdown(0));
  process.on('SIGTERM', () => shutdown(0));

  try {
    await waitForServer(DEV_URL);
  } catch (error) {
    console.error(error.message);
    shutdown(1);
    return;
  }

  if (!hasDesktopDisplay()) {
    console.log(
      `No desktop display server detected on ${process.platform}; keeping Vite dev server running at ${DEV_URL}.`
    );
    return;
  }

  const launchedAt = Date.now();
  electronProcess = spawn(electronBinary, ['.'], {
    cwd: ROOT_DIR,
    stdio: 'inherit',
    env: {
      ...process.env,
      NODE_ENV: 'development',
      VITE_DEV_SERVER_URL: DEV_URL,
    },
  });

  electronProcess.on('exit', (code) => {
    const ranMs = Date.now() - launchedAt;
    // If Electron failed immediately on Linux due to missing desktop libs, keep Vite alive
    if (process.platform === 'linux' && code !== 0 && ranMs < 3000) {
      console.warn(
        `Electron exited immediately (code ${code}); keeping Vite dev server running at ${DEV_URL}.`
      );
      electronProcess = null;
      return;
    }
    shutdown(code || 0);
  });
}

run();
