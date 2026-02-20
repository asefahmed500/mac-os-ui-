import { create } from 'zustand';
import { z } from 'zod';

export const NodeSchema = z.object({
    id: z.string(),
    p: z.string(), // parent folder id ('root', 'desk', etc)
    n: z.string(), // name
    t: z.enum(['d', 'f']), // 'd' = directory, 'f' = file
    c: z.string().optional(), // content
});

export type VFSNode = z.infer<typeof NodeSchema>;

type VFSState = {
    nodes: Record<string, VFSNode>;
    createNode: (type: 'd' | 'f', parentId: string, name: string) => string;
    deleteNode: (id: string) => void;
    renameNode: (id: string, newName: string) => void;
    updateText: (id: string, newText: string) => void;
};

const initialNodes: Record<string, VFSNode> = {
    'desk': { id: 'desk', p: 'root', n: 'Desktop', t: 'd' },
    'docs': { id: 'docs', p: 'root', n: 'Documents', t: 'd' },
    'pics': { id: 'pics', p: 'root', n: 'Pictures', t: 'd' },
    'trash': { id: 'trash', p: 'root', n: 'Trash', t: 'd' },
    'welcome': {
        id: 'welcome',
        p: 'desk',
        n: 'Welcome.txt',
        t: 'f',
        c: 'Welcome to the React macOS Web Simulation!\n\nRebuilt completely with Vite, Tailwind, Shadcn, Zod, and Zustand.'
    }
};

let _idCounter = 1000;

export const useVFSStore = create<VFSState>((set) => ({
    nodes: initialNodes,
    createNode: (type, parentId, name) => {
        const newId = `id${_idCounter++}`;
        const newNode = NodeSchema.parse({
            id: newId,
            p: parentId,
            n: name,
            t: type,
            c: type === 'f' ? '' : undefined
        });
        set((state) => ({ nodes: { ...state.nodes, [newId]: newNode } }));
        return newId;
    },
    deleteNode: (id) => set((state) => {
        const newNodes = { ...state.nodes };
        if (newNodes[id]) {
            if (newNodes[id].p === 'trash') {
                delete newNodes[id];
            } else {
                newNodes[id] = { ...newNodes[id], p: 'trash' };
            }
        }
        return { nodes: newNodes };
    }),
    renameNode: (id, newName) => set((state) => {
        const newNodes = { ...state.nodes };
        if (newNodes[id]) {
            newNodes[id] = { ...newNodes[id], n: newName };
        }
        return { nodes: newNodes };
    }),
    updateText: (id, newText) => set((state) => {
        const newNodes = { ...state.nodes };
        if (newNodes[id] && newNodes[id].t === 'f') {
            newNodes[id] = { ...newNodes[id], c: newText };
        }
        return { nodes: newNodes };
    })
}));
