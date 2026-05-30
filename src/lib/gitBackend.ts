import { invoke } from "@tauri-apps/api/core";

// ─── Interfaces ─────────────────────────────────────────────────────────────

export interface GitFileStatus {
    path: string;
    status: "modified" | "new" | "deleted" | "renamed" | "untracked";
    staged: boolean;
}

export interface GitCommit {
    hash: string;
    short_hash: string;
    message: string;
    author: string;
    email: string;
    time: string;
}

export interface GitBranchInfo {
    name: string;
    is_current: boolean;
}

export interface GitRepoInfo {
    path: string;
    current_branch: string;
    is_clean: boolean;
}

// ─── Commands ────────────────────────────────────────────────────────────────

/**
 * Validate and open a git repo at the given path.
 * Throws a string error if the path is not a git repo.
 */
export async function gitOpenRepo(path: string): Promise<GitRepoInfo> {
    return invoke<GitRepoInfo>("git_open_repo", { path });
}

/**
 * Get all changed files (staged + unstaged) in the repo.
 */
export async function gitStatus(path: string): Promise<GitFileStatus[]> {
    return invoke<GitFileStatus[]>("git_status", { path });
}

/**
 * Get the last N commits from the current branch.
 */
export async function gitLog(path: string, limit = 20): Promise<GitCommit[]> {
    return invoke<GitCommit[]>("git_log", { path, limit });
}

/**
 * List all local branches and which one is currently checked out.
 */
export async function gitBranches(path: string): Promise<GitBranchInfo[]> {
    return invoke<GitBranchInfo[]>("git_branches", { path });
}

/**
 * Stage a single file (git add <filepath>).
 */
export async function gitStage(path: string, filepath: string): Promise<string> {
    return invoke<string>("git_stage", { path, filepath });
}

/**
 * Unstage a single file (git reset HEAD <filepath>).
 */
export async function gitUnstage(path: string, filepath: string): Promise<string> {
    return invoke<string>("git_unstage", { path, filepath });
}

/**
 * Commit staged changes with the provided message.
 */
export async function gitCommit(path: string, message: string): Promise<string> {
    return invoke<string>("git_commit", { path, message });
}
