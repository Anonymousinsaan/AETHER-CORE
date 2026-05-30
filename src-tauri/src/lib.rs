use git2::{Repository, Status, StatusOptions, Signature};
use serde::{Deserialize, Serialize};
use std::path::Path;

// ─── Data Structures ────────────────────────────────────────────────────────

#[derive(Serialize, Deserialize, Debug)]
pub struct GitFileStatus {
    pub path: String,
    pub status: String, // "modified" | "new" | "deleted" | "renamed" | "untracked"
    pub staged: bool,
}

#[derive(Serialize, Deserialize, Debug)]
pub struct GitCommit {
    pub hash: String,
    pub short_hash: String,
    pub message: String,
    pub author: String,
    pub email: String,
    pub time: String,
}

#[derive(Serialize, Deserialize, Debug)]
pub struct GitBranchInfo {
    pub name: String,
    pub is_current: bool,
}

#[derive(Serialize, Deserialize, Debug)]
pub struct GitRepoInfo {
    pub path: String,
    pub current_branch: String,
    pub is_clean: bool,
}

#[derive(Serialize, Deserialize, Debug)]
pub struct AetherLogicHash {
    pub hash: String,
    pub resonance: f32,
    pub timestamp: String,
}

#[derive(Serialize, Deserialize, Debug)]
pub struct ShadowNode {
    pub id: String,
    pub status: String,
    pub latency_ms: u32,
}

// ─── Helper ─────────────────────────────────────────────────────────────────

fn map_status_flag(flags: Status, staged: bool) -> String {
    if staged {
        if flags.contains(Status::INDEX_NEW) { return "new".into(); }
        if flags.contains(Status::INDEX_MODIFIED) { return "modified".into(); }
        if flags.contains(Status::INDEX_DELETED) { return "deleted".into(); }
        if flags.contains(Status::INDEX_RENAMED) { return "renamed".into(); }
        "modified".into()
    } else {
        if flags.contains(Status::WT_NEW) { return "untracked".into(); }
        if flags.contains(Status::WT_MODIFIED) { return "modified".into(); }
        if flags.contains(Status::WT_DELETED) { return "deleted".into(); }
        if flags.contains(Status::WT_RENAMED) { return "renamed".into(); }
        "modified".into()
    }
}

// ─── Tauri Commands ─────────────────────────────────────────────────────────

/// Open and validate a git repository at the given path.
#[tauri::command]
pub fn git_open_repo(path: String) -> Result<GitRepoInfo, String> {
    let repo = Repository::open(Path::new(&path))
        .map_err(|e| format!("Not a git repository: {}", e))?;

    let head = repo.head().map_err(|e| format!("No HEAD: {}", e))?;
    let branch = head.shorthand().unwrap_or("HEAD").to_string();
    let statuses = repo.statuses(None).map_err(|e| e.to_string())?;
    let is_clean = statuses.is_empty();

    Ok(GitRepoInfo {
        path,
        current_branch: branch,
        is_clean,
    })
}

/// Get the current file status of the repository (staged + unstaged changes).
#[tauri::command]
pub fn git_status(path: String) -> Result<Vec<GitFileStatus>, String> {
    let repo = Repository::open(Path::new(&path))
        .map_err(|e| format!("Cannot open repo: {}", e))?;

    let mut opts = StatusOptions::new();
    opts.include_untracked(true)
        .recurse_untracked_dirs(true)
        .include_ignored(false);

    let statuses = repo
        .statuses(Some(&mut opts))
        .map_err(|e| e.to_string())?;

    let mut result: Vec<GitFileStatus> = Vec::new();

    for entry in statuses.iter() {
        let flags = entry.status();
        let file_path = entry.path().unwrap_or("").to_string();

        // Staged changes (index)
        let is_staged = flags.intersects(
            Status::INDEX_NEW
                | Status::INDEX_MODIFIED
                | Status::INDEX_DELETED
                | Status::INDEX_RENAMED,
        );
        if is_staged {
            result.push(GitFileStatus {
                path: file_path.clone(),
                status: map_status_flag(flags, true),
                staged: true,
            });
        }

        // Unstaged / working tree changes
        let is_unstaged = flags.intersects(
            Status::WT_NEW | Status::WT_MODIFIED | Status::WT_DELETED | Status::WT_RENAMED,
        );
        if is_unstaged {
            result.push(GitFileStatus {
                path: file_path,
                status: map_status_flag(flags, false),
                staged: false,
            });
        }
    }

    Ok(result)
}

/// Get the last N commits from the current branch.
#[tauri::command]
pub fn git_log(path: String, limit: usize) -> Result<Vec<GitCommit>, String> {
    let repo = Repository::open(Path::new(&path))
        .map_err(|e| format!("Cannot open repo: {}", e))?;

    let mut revwalk = repo.revwalk().map_err(|e| e.to_string())?;
    revwalk.push_head().map_err(|e| e.to_string())?;

    let mut commits: Vec<GitCommit> = Vec::new();
    for (i, oid) in revwalk.enumerate() {
        if i >= limit {
            break;
        }
        let oid = oid.map_err(|e| e.to_string())?;
        let commit = repo.find_commit(oid).map_err(|e| e.to_string())?;

        let hash = oid.to_string();
        let short_hash = hash[..7].to_string();
        let message = commit.summary().unwrap_or("(no message)").to_string();
        let author = commit.author().name().unwrap_or("Unknown").to_string();
        let email = commit.author().email().unwrap_or("").to_string();

        // Format time as readable string
        let timestamp = commit.time().seconds();
        let dt = chrono::DateTime::from_timestamp(timestamp, 0)
            .unwrap_or_else(chrono::Utc::now);
        let time = dt.format("%b %d, %Y %H:%M").to_string();

        commits.push(GitCommit {
            hash,
            short_hash,
            message,
            author,
            email,
            time,
        });
    }

    Ok(commits)
}

/// List all branches and indicate which is current.
#[tauri::command]
pub fn git_branches(path: String) -> Result<Vec<GitBranchInfo>, String> {
    let repo = Repository::open(Path::new(&path))
        .map_err(|e| format!("Cannot open repo: {}", e))?;

    let head = repo.head().ok();
    let current = head
        .as_ref()
        .and_then(|h| h.shorthand())
        .unwrap_or("")
        .to_string();

    let branches = repo
        .branches(Some(git2::BranchType::Local))
        .map_err(|e| e.to_string())?;

    let mut result: Vec<GitBranchInfo> = Vec::new();
    for b in branches {
        let (branch, _) = b.map_err(|e| e.to_string())?;
        let name = branch.name().map_err(|e| e.to_string())?
            .unwrap_or("unnamed")
            .to_string();
        let is_current = name == current;
        result.push(GitBranchInfo { name, is_current });
    }

    Ok(result)
}

/// Stage (git add) a single file.
#[tauri::command]
pub fn git_stage(path: String, filepath: String) -> Result<String, String> {
    let repo = Repository::open(Path::new(&path))
        .map_err(|e| format!("Cannot open repo: {}", e))?;

    let mut index = repo.index().map_err(|e| e.to_string())?;
    index
        .add_path(Path::new(&filepath))
        .map_err(|e| format!("Failed to stage '{}': {}", filepath, e))?;
    index.write().map_err(|e| e.to_string())?;

    Ok(format!("Staged: {}", filepath))
}

/// Unstage (git reset HEAD) a single file.
#[tauri::command]
pub fn git_unstage(path: String, filepath: String) -> Result<String, String> {
    let repo = Repository::open(Path::new(&path))
        .map_err(|e| format!("Cannot open repo: {}", e))?;

    let head = repo.head().map_err(|e| e.to_string())?;
    let head_commit = head.peel_to_commit().map_err(|e| e.to_string())?;
    let head_tree = head_commit.tree().map_err(|e| e.to_string())?;
    repo.reset_default(Some(head_tree.as_object()), [filepath.as_str()])
        .map_err(|e| format!("Failed to unstage '{}': {}", filepath, e))?;

    Ok(format!("Unstaged: {}", filepath))
}

/// Create a commit with the provided message from staged changes.
#[tauri::command]
pub fn git_commit(path: String, message: String) -> Result<String, String> {
    if message.trim().is_empty() {
        return Err("Commit message cannot be empty.".into());
    }

    let repo = Repository::open(Path::new(&path))
        .map_err(|e| format!("Cannot open repo: {}", e))?;

    let mut index = repo.index().map_err(|e| e.to_string())?;
    let tree_id = index.write_tree().map_err(|e| e.to_string())?;
    let tree = repo.find_tree(tree_id).map_err(|e| e.to_string())?;

    let sig = repo
        .signature()
        .or_else(|_| Signature::now("AETHER GIT", "aether@git.dev"))
        .map_err(|e| e.to_string())?;

    let parent_commits: Vec<git2::Commit> = match repo.head() {
        Ok(head) => vec![head.peel_to_commit().map_err(|e| e.to_string())?],
        Err(_) => vec![], // Initial commit has no parent
    };
    let parent_refs: Vec<&git2::Commit> = parent_commits.iter().collect();

    let oid = repo
        .commit(Some("HEAD"), &sig, &sig, &message, &tree, &parent_refs)
        .map_err(|e| format!("Commit failed: {}", e))?;

    Ok(format!("Committed: {}", &oid.to_string()[..7]))
}

// ─── AetherGit OS Service Handlers ──────────────────────────────────────────

/// Pulse discovery for Shadow-Mesh nodes.
#[tauri::command]
pub fn aether_pulse() -> Result<Vec<ShadowNode>, String> {
    println!("[PULSE] Broadcasting discovery signal to Shadow Web...");
    // Simulate mesh node discovery
    Ok(vec![
        ShadowNode { id: "node-primary".into(), status: "STABLE".into(), latency_ms: 12 },
        ShadowNode { id: "node-nia".into(), status: "ACTIVE".into(), latency_ms: 4 },
        ShadowNode { id: "node-mesh-2".into(), status: "SYNCING".into(), latency_ms: 42 },
    ])
}

/// Direct Bridge to NIA Sovereign Engine (Python Sidecar)
#[tauri::command]
pub fn nia_invoke(task: String, data: serde_json::Value) -> Result<serde_json::Value, String> {
    println!("[SHADOW] Invoking NIA Soul Task: {}", task);
    
    // In a production scenario, we use a persistent WebSocket,
    // but for the 'Tabula Rasa' boot, we use a Direct Command Invocation bridge.
    let output = std::process::Command::new("python")
        .arg("C:\\Users\\Admin\\OneDrive\\Anonymousinsaan\\NIA\\agent-core\\runtime\\chat.py")
        .arg("--task")
        .arg(&task)
        .arg("--data")
        .arg(data.to_string())
        .output()
        .map_err(|e| format!("Failed to reach NIA Core: {}", e))?;

    if output.status.success() {
        let res_str = String::from_utf8_lossy(&output.stdout);
        serde_json::from_str(&res_str).map_err(|e| format!("NIA Logic Parse Error: {}", e))
    } else {
        Err(String::from_utf8_lossy(&output.stderr).to_string())
    }
}

// ─── Legacy commands ────────────────────────────────────────────────────────

#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[tauri::command]
fn process_instruction(instruction: String, window: tauri::Window) {
    println!("Received instruction: {}", instruction);

    let _ = window.emit(
        "agent-log",
        serde_json::json!({
            "id": format!("{}", chrono::Utc::now().timestamp_millis()),
            "agent": "RefactorGhost",
            "message": format!("Processing: {}", instruction),
            "timestamp": chrono::Local::now().format("%H:%M").to_string(),
            "type": "log"
        }),
    );

    let _ = window.emit(
        "agent-log",
        serde_json::json!({
            "id": format!("{}_done", chrono::Utc::now().timestamp_millis()),
            "agent": "RefactorGhost",
            "message": "Step complete. Mesh state reconciled.",
            "timestamp": chrono::Local::now().format("%H:%M").to_string(),
            "type": "success"
        }),
    );
}

// ─── App Entry ──────────────────────────────────────────────────────────────

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_path::init())
        .plugin(tauri_plugin_stronghold::init())
        .invoke_handler(tauri::generate_handler![
            greet,
            process_instruction,
            git_open_repo,
            git_status,
            git_log,
            git_branches,
            git_stage,
            git_unstage,
            git_commit,
            aether_pulse,
            nia_invoke
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application")
}
