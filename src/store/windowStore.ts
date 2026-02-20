import { create } from 'zustand';

type AppId = 'Finder' | 'TextEdit' | 'Terminal' | 'Calculator' | 'Safari' | 'Settings' | 'Notes';

type WindowState = {
    id: AppId;
    isOpen: boolean;
    isMinimized: boolean;
    isMaximized: boolean;
    zIndex: number;
    title?: string;
    contextId?: string; // used for TextEdit to know which file is open, or Finder to know current directory
};

type WindowStoreState = {
    windows: Record<string, WindowState>;
    activeApp: AppId | 'Finder';
    topZ: number;
    openApp: (id: AppId, contextId?: string) => void;
    closeApp: (id: AppId) => void;
    minimizeApp: (id: AppId) => void;
    maximizeApp: (id: AppId) => void;
    bringToFront: (id: AppId) => void;
};

const initialWindows: Record<string, WindowState> = {
    Finder: { id: 'Finder', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 100 },
    TextEdit: { id: 'TextEdit', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 100 },
    Terminal: { id: 'Terminal', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 100 },
    Calculator: { id: 'Calculator', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 100 },
    Safari: { id: 'Safari', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 100 },
    Settings: { id: 'Settings', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 100 },
    Notes: { id: 'Notes', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 100 },
};

export const useWindowStore = create<WindowStoreState>((set, get) => ({
    windows: initialWindows,
    activeApp: 'Finder',
    topZ: 100,
    openApp: (id, contextId) => set((state) => {
        const newZ = state.topZ + 1;
        return {
            windows: {
                ...state.windows,
                [id]: {
                    ...state.windows[id],
                    isOpen: true,
                    isMinimized: false,
                    zIndex: newZ,
                    ...(contextId ? { contextId } : {})
                }
            },
            activeApp: id,
            topZ: newZ
        };
    }),
    closeApp: (id) => set((state) => {
        const newWindows = { ...state.windows, [id]: { ...state.windows[id], isOpen: false } };

        // determine new active app based on highest zIndex
        let nextActive: AppId | 'Finder' = 'Finder';
        let maxZ = 0;
        Object.values(newWindows).forEach(w => {
            if (w.isOpen && !w.isMinimized && w.zIndex > maxZ) {
                maxZ = w.zIndex;
                nextActive = w.id;
            }
        });

        return { windows: newWindows, activeApp: nextActive };
    }),
    minimizeApp: (id) => set((state) => {
        return {
            windows: { ...state.windows, [id]: { ...state.windows[id], isMinimized: true } }
        };
    }),
    maximizeApp: (id) => set((state) => {
        return {
            windows: { ...state.windows, [id]: { ...state.windows[id], isMaximized: !state.windows[id].isMaximized } }
        };
    }),
    bringToFront: (id) => set((state) => {
        const newZ = state.topZ + 1;
        return {
            windows: { ...state.windows, [id]: { ...state.windows[id], zIndex: newZ } },
            activeApp: id,
            topZ: newZ
        };
    })
}));
