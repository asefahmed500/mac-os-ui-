import React, { useState, useEffect } from 'react';
import { useVFSStore } from '@/store/vfsStore';
import { useWindowStore } from '@/store/windowStore';
import {
    ContextMenu,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuSeparator,
    ContextMenuTrigger,
} from "@/components/ui/context-menu";

export function Desktop() {
    const { nodes, createNode, renameNode, deleteNode } = useVFSStore();
    const { openApp } = useWindowStore();
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [renamingId, setRenamingId] = useState<string | null>(null);
    const [renameVal, setRenameVal] = useState('');

    const desktopNodes = Object.values(nodes).filter(n => n.p === 'desk');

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

    const toggleDark = () => document.documentElement.classList.toggle('dark-mode');

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Enter' && renamingId) {
                finishRename();
            }
            if (e.key === 'Escape') setRenamingId(null);
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [renamingId, renameVal]);

    return (
        <>
            <div
                className="desktop"
                id="desktop-area"
                onClick={() => { setSelectedId(null); setRenamingId(null); finishRename(); }}
            >
                <ContextMenu>
                    <ContextMenuTrigger className="w-full h-full block relative z-10 outline-none">
                        <div className="dk-grid" id="desktop-grid">
                            {desktopNodes.map(node => {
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
                                                    if (node.t === 'd') {
                                                        openApp('Finder');
                                                    } else {
                                                        openApp('TextEdit', node.id);
                                                    }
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
                                                if (node.t === 'd') openApp('Finder');
                                                else openApp('TextEdit', node.id);
                                            }}>Open</ContextMenuItem>
                                            <ContextMenuItem onClick={() => startRename(node.id, node.n)}>Rename</ContextMenuItem>
                                            <ContextMenuSeparator />
                                            <ContextMenuItem className="text-destructive focus:bg-destructive focus:text-destructive-foreground" onClick={() => deleteNode(node.id)}>
                                                Move to Trash
                                            </ContextMenuItem>
                                        </ContextMenuContent>
                                    </ContextMenu>
                                );
                            })}
                        </div>
                    </ContextMenuTrigger>

                    <ContextMenuContent className="w-56 z-[20000] shadow-xl border-border bg-menu backdrop-blur-3xl text-[13px]">
                        <ContextMenuItem onClick={() => createNode('d', 'desk', 'New Folder')}>New Folder</ContextMenuItem>
                        <ContextMenuItem onClick={() => createNode('f', 'desk', 'New Document')}>New Text Document</ContextMenuItem>
                        <ContextMenuSeparator />
                        <ContextMenuItem onClick={() => openApp('Settings')}>Change Desktop Background...</ContextMenuItem>
                        <ContextMenuItem onClick={toggleDark}>Toggle Dark Mode</ContextMenuItem>
                    </ContextMenuContent>
                </ContextMenu>
            </div>

            {/* Spotlight Overlay */}
            <div id="spotlight" onClick={(e) => e.stopPropagation()}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <i className="fa-solid fa-magnifying-glass spot-icon-main"></i>
                    <input
                        type="text"
                        id="spot-inp"
                        placeholder="Spotlight Search"
                        autoComplete="off"
                        onKeyDown={(e) => {
                            if (e.key === 'Escape') {
                                const el = document.getElementById('spotlight');
                                if (el) el.style.display = 'none';
                            }
                        }}
                    />
                </div>
                <div className="spot-res" id="spot-res"></div>
            </div>

            {/* Launchpad Overlay */}
            <div id="launchpad" onClick={() => {
                const el = document.getElementById('launchpad');
                if (el) el.classList.remove('show');
            }}>
                <input type="text" placeholder="Search" className="lp-search" onClick={(e) => e.stopPropagation()} />
                <div className="lp-grid" onClick={(e) => e.stopPropagation()}>
                    <div className="lp-app" onClick={() => { openApp('Finder'); document.getElementById('launchpad')?.classList.remove('show'); }}><div className="lp-c ic-find"><i className="fa-solid fa-face-smile"></i></div><span>Finder</span></div>
                    <div className="lp-app" onClick={() => { openApp('Safari'); document.getElementById('launchpad')?.classList.remove('show'); }}><div className="lp-c ic-saf"><i className="fa-regular fa-compass"></i></div><span>Safari</span></div>
                    <div className="lp-app" onClick={() => { openApp('Notes'); document.getElementById('launchpad')?.classList.remove('show'); }}><div className="lp-c ic-note"><i className="fa-solid fa-note-sticky"></i></div><span>Notes</span></div>
                    <div className="lp-app" onClick={() => { openApp('Terminal'); document.getElementById('launchpad')?.classList.remove('show'); }}><div className="lp-c ic-term"><i className="fa-solid fa-terminal"></i></div><span>Terminal</span></div>
                    <div className="lp-app" onClick={() => { openApp('Calculator'); document.getElementById('launchpad')?.classList.remove('show'); }}><div className="lp-c ic-calc"><i className="fa-solid fa-calculator"></i></div><span>Calculator</span></div>
                    <div className="lp-app" onClick={() => { openApp('TextEdit'); document.getElementById('launchpad')?.classList.remove('show'); }}><div className="lp-c ic-txt"><i className="fa-solid fa-pen-nib"></i></div><span>TextEdit</span></div>
                    <div className="lp-app" onClick={() => { openApp('Settings'); document.getElementById('launchpad')?.classList.remove('show'); }}><div className="lp-c ic-set"><i className="fa-solid fa-gear"></i></div><span>System Settings</span></div>
                </div>
            </div>
        </>
    );
}
