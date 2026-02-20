import React, { useState } from 'react';
import { WindowFrame } from '../components/os/WindowFrame';

interface Note {
    id: string;
    title: string;
    content: string;
    date: string;
}

export function Notes() {
    const [notes, setNotes] = useState<Note[]>([
        { id: '1', title: 'Migration Ideas', content: 'Use Vite, React, Zustand, and Shadcn.', date: 'Today' }
    ]);
    const [activeId, setActiveId] = useState('1');

    const activeNote = notes.find(n => n.id === activeId) || null;

    const createNote = () => {
        const id = Date.now().toString();
        setNotes([{ id, title: 'New Note', content: '', date: 'Just now' }, ...notes]);
        setActiveId(id);
    };

    const updateNote = (content: string) => {
        if (!activeId) return;
        const lines = content.split('\n');
        const title = lines[0] || 'New Note';
        setNotes(notes.map(n => n.id === activeId ? { ...n, content, title } : n));
    };

    return (
        <WindowFrame id="Notes" title="Notes" defaultWidth={750} defaultHeight={500} defaultX={150} defaultY={70} bodyStyle={{ flexDirection: 'row' }}>
            <div className="nt-side">
                <div className="nt-hdr">
                    Notes
                    <i className="fa-solid fa-square-plus new-note-btn" onClick={createNote}></i>
                </div>
                <div className="nt-ls">
                    {notes.map(note => (
                        <div
                            key={note.id}
                            onClick={() => setActiveId(note.id)}
                            className={`nt-i ${activeId === note.id ? 'act' : ''}`}
                        >
                            <div className="nt-itit">{note.title}</div>
                            <div className="nt-ibd">{note.date}</div>
                        </div>
                    ))}
                    {notes.length === 0 && <div style={{ textAlign: 'center', fontSize: '13px', color: 'var(--txt-mut)', marginTop: '20px' }}>No Notes</div>}
                </div>
            </div>
            <div className="nt-main">
                <textarea
                    className="nt-area"
                    value={activeNote?.content || ''}
                    onChange={e => updateNote(e.target.value)}
                    disabled={!activeNote}
                    placeholder={activeNote ? "Start typing..." : ""}
                />
            </div>
        </WindowFrame>
    );
}
