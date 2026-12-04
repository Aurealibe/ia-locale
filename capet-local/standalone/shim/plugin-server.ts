// "@getpaseo/plugin/server" hors de Paseo, pour Linux et macOS : le comportement du SDK 0.11.4
// (dist/server/process.js) sans sa partie Windows, où l'IA locale passe par Paseo.
import { execFile, spawn, type ChildProcess, type ExecFileOptions, type SpawnOptions } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

export function spawnProcess(command: string, args: string[], options: SpawnOptions = {}): ChildProcess {
  return spawn(command, args, { ...options, env: options.env, signal: options.signal, windowsHide: true });
}

export async function execCommand(
  command: string,
  args: string[],
  options: ExecFileOptions & { encoding?: BufferEncoding } = {},
): Promise<{ stdout: string; stderr: string }> {
  const { stdout, stderr } = await execFileAsync(command, args, {
    cwd: options.cwd,
    env: options.env,
    encoding: options.encoding ?? "utf8",
    signal: options.signal,
    killSignal: options.killSignal,
    timeout: options.timeout,
    maxBuffer: options.maxBuffer,
    windowsHide: true,
  });
  return { stdout: String(stdout), stderr: String(stderr) };
}

/** Force-stop a process (SIGKILL, as the SDK does). */
export async function terminateProcess(child: ChildProcess, signal: NodeJS.Signals = "SIGKILL"): Promise<void> {
  child.kill(signal);
}
