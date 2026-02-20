# macOS React UI Simulation

This project is a pixel-perfect, highly interactive recreation of the macOS Sequoia desktop experience, built purely with modern web technologies. 

It replicates the precise visual fidelity of a native macOS interface—complete with glassmorphism, responsive dock animations, context menus, and a fully functional file system—all driven by robust React global state.

## 🚀 Live Features
- **Authentic Boot & Login Screen**: Animated entry with password simulation.
- **Draggable Window Management**: Utilizes `framer-motion` for absolute boundaries, ensuring windows respect the bounds of the MenuBar. Includes functional traffic light controls (minimize, maximize, close).
- **Zustand Global State**: Powers an application-wide router that controls window z-indexing, rendering optimization, and system-wide settings like Dark Mode.
- **Virtual File System (VFS)**: A custom React store built with Zustand and validated with Zod schemas. Allows real-time creation, renaming, and deletion of text files and folders directly from the Desktop context menus, persisting those changes universally across apps like Finder.
- **Functional Applications**:
  - `Finder`: Navigate your local virtual storage via a split-sidebar view.
  - `Terminal`: A bash simulator to browse your VFS directory tree (`ls`, `cd`, `mkdir`, `touch`, `rm`, `cat`).
  - `Safari`: Interactive web interface wrapper.
  - `Calculator`: Native logic calculator engine binding React states to a CSS grid.
  - `Notes`: Seamless localized text note persistence.
  - `TextEdit`: Opens natively when Double-Clicking text files from your desktop.
  - `Settings`: Toggle Apple's native Dark/Light mode and hot-swap active wallpapers effortlessly.

## 🛠 Tech Stack
- **Framework**: `React 18` + `Vite` (TypeScript)
- **Styling**: `Vanilla CSS Guidelines` strictly scoped via `Tailwind CSS v3`.
- **Components**: `shadcn/ui` (Context Menus, Dropdowns Component Logic)
- **State Engine**: `Zustand`
- **Validation**: `Zod`
- **Physics**: `framer-motion`
- **Icons**: `FontAwesome 6`

## 📦 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/asefahmed500/mac-os-ui-.git
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the Development Server:**
   ```bash
   npm run dev
   ```

Open your browser to the local Vite URL to access the simulated desktop!
