# Technical Requirements Document: Aether Core

## 1. System Architecture
Aether Core is built as a **Tauri-based Hybrid Desktop Application**. It leverages Rust for low-level system access and React/Typescript for the high-fidelity UI.

### 1.1 Components
- **Frontend**: React 19 + Vite (Speed and modern rendering).
- **Backend (Sidecar)**: Tauri Rust Core (Filesystem, Shell, Stronghold).
- **Styling**: Tailwind CSS v4 (Using the new JIT engine for performance).
- **Logic**: Custom hooks for state management (local-first focus).

## 2. Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Runtime** | Tauri v2 | Cross-platform desktop shell (Native speed, small bundle). |
| **Framework** | React 19 | UI component architecture and state management. |
| **Editor** | Monaco Editor | High-performance code editing (same as VS Code). |
| **Terminal** | Xterm.js | Web-based terminal emulator for sidecar shell access. |
| **Auth** | Clerk | Sovereign identity and user management. |
| **Backend** | Supabase/Postgres | Persistence layer and real-time data sync. |
| **Animations** | Framer Motion | Smooth, "Cosmic" UI transitions and interactions. |
| **VCS** | Isomorphic-git | Client-side git implementation for sovereign control. |

## 3. Data Flow & Sovereignty
1. **Local State**: All project configuration and infra metadata are stored in a local SQLite database or encrypted Stronghold store.
2. **Cloud Sync**: Optional sync to Supabase for multi-device access.
3. **Agent Communication**: WebSockets/RPC used for local agent execution to avoid latency.

## 4. Integration Specifications

### 4.1 Supabase Integration
- Use `@supabase/supabase-js`.
- Manage Edge Functions, Database Schemas, and Storage Buckets.
- Real-time listeners for infrastructure health updates.

### 4.2 Filesystem API
- Use `@tauri-apps/plugin-fs` for secure local directory access.
- Sandboxed access to user-specified "Workspaces".

### 4.3 Git Integration
- Perform commits, pushes, and pulls using `isomorphic-git` and `simple-git`.
- Monitor "Temporal Streams" (Git history) to allow infra rollbacks.

## 5. Security Model
- **Zero-Trust Infrastructure**: All remote commands require signed tokens.
- **Stronghold**: Sensitive keys (API keys, SSH keys) are never stored in plain text.
- **Isomorphic Auth**: Identity is verified locally before cloud synchronization.

## 6. Deployment Strategy
- **Distribution**: GitHub Releases (Native installers for Windows, macOS, Linux).
- **Update Mechanism**: Tauri Auto-updater for seamless evolution.
- **CI/CD**: Vercel for the web-based "Showcase" and GitHub Actions for native builds.

## 7. Performance Benchmarks
- **Lighthouse Score**: 95+ for the web component.
- **Memory Footprint**: < 150MB at idle.
- **Cold Boot Time**: < 1.5 seconds.
