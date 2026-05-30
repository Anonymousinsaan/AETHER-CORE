import git from "isomorphic-git";
import { readDir, readTextFile, writeTextFile, remove, mkdir, stat, BaseDirectory } from "@tauri-apps/plugin-fs";

// Minimal FS adapter for isomorphic-git using Tauri v2 FS plugin
const fs = {
    readFile: async (path: string) => {
        const data = await readTextFile(path, { baseDir: BaseDirectory.AppLocalData });
        return new TextEncoder().encode(data);
    },
    writeFile: async (path: string, data: Uint8Array) => {
        const text = new TextDecoder().decode(data);
        await writeTextFile(path, text, { baseDir: BaseDirectory.AppLocalData });
    },
    readdir: async (path: string) => {
        const entries = await readDir(path, { baseDir: BaseDirectory.AppLocalData });
        return entries.map(e => e.name);
    },
    mkdir: async (path: string) => {
        await mkdir(path, { baseDir: BaseDirectory.AppLocalData, recursive: true });
    },
    rmdir: async (path: string) => {
        await remove(path, { baseDir: BaseDirectory.AppLocalData });
    },
    stat: async (path: string) => {
        const s = await stat(path, { baseDir: BaseDirectory.AppLocalData });
        return {
            ctimeMs: s.mtime ? new Date(s.mtime).getTime() : Date.now(),
            mtimeMs: s.mtime ? new Date(s.mtime).getTime() : Date.now(),
            dev: 1,
            ino: 1,
            mode: s.isDirectory ? 0o40755 : 0o100644,
            nlink: 1,
            uid: 1,
            gid: 1,
            rdev: 0,
            size: s.size,
            blksize: 4096,
            blocks: Math.ceil(s.size / 4096),
            isFile: () => !s.isDirectory,
            isDirectory: () => s.isDirectory,
            isSymbolicLink: () => false,
        };
    },
    lstat: async (path: string) => {
        return fs.stat(path); // Tauri FS doesn't distinguish lstat easily in v2 without more effort
    },
    unlink: async (path: string) => {
        await remove(path, { baseDir: BaseDirectory.AppLocalData });
    }
};

export async function getGitStatus() {
    try {
        const status = await git.statusMatrix({ fs, dir: "." });
        return status.map(row => ({
            filepath: row[0],
            status: row[1] === row[2] && row[2] === row[3] ? "unmodified" : "modified"
        }));
    } catch (err) {
        console.error("Git status error:", err);
        return [];
    }
}

export async function getGitLog() {
    try {
        return await git.log({ fs, dir: ".", depth: 10 });
    } catch (err) {
        console.error("Git log error:", err);
        return [];
    }
}

export async function getBranches() {
    try {
        return await git.listBranches({ fs, dir: "." });
    } catch (err) {
        console.error("Git error:", err);
        return ["main"];
    }
}
