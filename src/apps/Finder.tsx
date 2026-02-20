import React, { useState, useEffect } from 'react';
import { WindowFrame } from '../components/os/WindowFrame';
import { useVFSStore } from '@/store/vfsStore';
import { useWindowStore } from '@/store/windowStore';
import {
    ContextMenu,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuSeparator,
    ContextMenuTrigger,
} from "@/components/ui/context-menu";

export function Finder() {
    const { nodes, deleteNode, createNode, renameNode } = useVFSStore();
    const { openApp } = useWindowStore();
    const [currentFolder, setCurrentFolder] = useState('desk');
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [renamingId, setRenamingId] = useState<string | null>(null);
    const [renameVal, setRenameVal] = useState('');

    const dirNodes = Object.values(nodes).filter(n => n.p === currentFolder);
    const currentFolderName = nodes[currentFolder]?.n || 'Unknown';

    const startRename = (id: string, currentName: string) => {
        setRenamingId(id);
        setRenameVal(currentName);
    };

    const finishRename = () => {
        if (renamingId && renameVal.trim()) {
            renameNode(renamingId, renameVal.trim());
        }
        setRenamingId(null);
    };

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Enter' && renamingId) finishRename();
            if (e.key === 'Escape') setRenamingId(null);
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [renamingId, renameVal]);

    return (
        <WindowFrame
            id="Finder"
            title={currentFolderName}
            defaultWidth={700}
            defaultHeight={450}
            defaultX={100}
            defaultY={60}
            bodyStyle={{ display: 'flex', flex: 1 }}
        >
            <div className="sidebar" style={{ width: '160px' }}>
                <div className="sb-tit">Favorites</div>
                <div className={`sb-itm ${currentFolder === 'desk' ? 'active' : ''}`} onClick={() => setCurrentFolder('desk')}>
                    <i className="fa-solid fa-desktop" style={{ color: currentFolder === 'desk' ? '#fff' : '#007aff' }}></i> Desktop
                </div>
                <div className={`sb-itm ${currentFolder === 'docs' ? 'active' : ''}`} onClick={() => setCurrentFolder('docs')}>
                    <i className="fa-solid fa-file-lines" style={{ color: currentFolder === 'docs' ? '#fff' : '#007aff' }}></i> Documents
                </div>
                <div className={`sb-itm ${currentFolder === 'pics' ? 'active' : ''}`} onClick={() => setCurrentFolder('pics')}>
                    <i className="fa-solid fa-image" style={{ color: currentFolder === 'pics' ? '#fff' : '#2ecc71' }}></i> Pictures
                </div>
                <div className={`sb-itm ${currentFolder === 'trash' ? 'active' : ''}`} onClick={() => setCurrentFolder('trash')}>
                    <i className="fa-solid fa-trash-can" style={{ color: currentFolder === 'trash' ? '#fff' : '#555' }}></i> Trash
                </div>
            </div>

            <div className="content" onClick={() => { setSelectedId(null); setRenamingId(null); finishRename(); }}>
                <ContextMenu>
                    <ContextMenuTrigger className="w-full h-full block">
                        <div className="c-hdr">{currentFolderName}</div>
                        <div className="c-grid">
                            {dirNodes.map(node => {
                                const isSelected = selectedId === node.id;
                                const isRenaming = renamingId === node.id;
                                return (
                                    <ContextMenu key={node.id}>
                                        <ContextMenuTrigger>
                                            <div
                                                className={`icon-box ${node.t === 'd' ? 'folder' : ''} ${isSelected ? 'selected' : ''}`}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    if (selectedId === node.id && !isRenaming) {
                                                        startRename(node.id, node.n);
                                                    } else {
                                                        setSelectedId(node.id);
                                                        finishRename();
                                                    }
                                                }}
                                                onDoubleClick={(e) => {
                                                    e.stopPropagation();
                                                    if (node.t === 'd') setCurrentFolder(node.id);
                                                    else openApp('TextEdit', node.id);
                                                }}
                                            >
                                                <i className={`fa-solid ${node.t === 'd' ? 'fa-folder' : 'fa-file-lines'}`}></i>
                                                {isRenaming ? (
                                                    <input
                                                        autoFocus
                                                        className="rn-input"
                                                        value={renameVal}
                                                        onChange={(e) => setRenameVal(e.target.value)}
                                                        onBlur={finishRename}
                                                        onClick={e => e.stopPropagation()}
                                                    />
                                                ) : (
                                                    <span>{node.n}</span>
                                                )}
                                            </div>
                                        </ContextMenuTrigger>
                                        <ContextMenuContent className="w-48 z-[20000] shadow-xl border-border bg-menu backdrop-blur-3xl text-[13px]">
                                            <ContextMenuItem onClick={() => {
                                                if (node.t === 'd') setCurrentFolder(node.id);
                                                else openApp('TextEdit', node.id);
                                            }}>Open</ContextMenuItem>
                                            <ContextMenuItem onClick={() => startRename(node.id, node.n)}>Rename</ContextMenuItem>
                                            <ContextMenuSeparator />
                                            <ContextMenuItem className="text-destructive focus:bg-destructive focus:text-destructive-foreground" onClick={() => deleteNode(node.id)}>
                                                Move to Trash
                                            </ContextMenuItem>
                                        </ContextMenuContent>
                                    </ContextMenu>
                                )
                            })}
                        </div>
                    </ContextMenuTrigger>
                    <ContextMenuContent className="w-56 z-[20000] shadow-xl border-border bg-menu backdrop-blur-3xl text-[13px]">
                        <ContextMenuItem onClick={() => createNode('d', currentFolder, 'New Folder')}>New Folder</ContextMenuItem>
                        <ContextMenuItem onClick={() => createNode('f', currentFolder, 'New Document')}>New Text Document</ContextMenuItem>
                    </ContextMenuContent>
                </ContextMenu>
            </div>
        </WindowFrame>
    );
}
