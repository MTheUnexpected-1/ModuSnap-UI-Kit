import React from 'react';
import {
    Copy, Trash2, Plus, Settings, EyeOff, Pin, Palette,
    Minimize2, Maximize2, ClipboardPaste, FolderPlus,
    LayoutGrid, Layers, Scissors, ArrowRightLeft
} from 'lucide-react';

interface ContextMenuProps {
    top: number;
    left: number;
    type: 'canvas' | 'node' | 'edge';
    onAction: (action: string) => void;
    onClose: () => void;
}

const colors = [
    { name: 'Red', value: '#ef4444' },
    { name: 'Orange', value: '#f97316' },
    { name: 'Yellow', value: '#eab308' },
    { name: 'Green', value: '#22c55e' },
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Purple', value: '#a855f7' },
    { name: 'Pink', value: '#ec4899' },
    { name: 'Cyan', value: '#06b6d4' },
];

function MenuItem({ icon: Icon, label, shortcut, onClick, danger, sub }: {
    icon?: React.ElementType;
    label: string;
    shortcut?: string;
    onClick?: () => void;
    danger?: boolean;
    sub?: React.ReactNode;
}) {
    const [hovered, setHovered] = React.useState(false);
    return (
        <div className="relative" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
            <button
                onClick={onClick}
                className={`w-full flex items-center px-4 py-1.5 text-[13px] transition-colors ${danger ? 'text-red-400 hover:bg-red-500/20 hover:text-red-300' : 'text-gray-300 hover:bg-white/10 hover:text-white'}`}
            >
                {Icon && <Icon className="w-3.5 h-3.5 mr-2.5 shrink-0" />}
                <span className="flex-1 text-left">{label}</span>
                {shortcut && <span className="ml-4 text-[10px] text-gray-500 font-mono">{shortcut}</span>}
                {sub && <span className="ml-2 text-gray-500">›</span>}
            </button>
            {sub && hovered && (
                <div className="absolute left-full top-0 ml-1 z-50 min-w-[140px] bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/5 rounded-xl overflow-hidden shadow-2xl py-1">
                    {sub}
                </div>
            )}
        </div>
    );
}

function Divider() {
    return <div className="h-px bg-white/10 my-1 mx-2" />;
}

export default function ContextMenu({ top, left, type, onAction, onClose }: ContextMenuProps) {
    React.useEffect(() => {
        const handleClickOutside = () => onClose();
        window.addEventListener('click', handleClickOutside);
        return () => window.removeEventListener('click', handleClickOutside);
    }, [onClose]);

    // Ensure menu doesn't overflow viewport
    const menuStyle: React.CSSProperties = {
        top: Math.min(top, window.innerHeight - 400),
        left: Math.min(left, window.innerWidth - 220),
    };

    return (
        <div
            className="absolute z-50 min-w-[200px] bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/5 rounded-xl overflow-visible shadow-[0_15px_40px_-10px_rgba(0,0,0,0.8)] py-1.5 transition-all w-max hover:border-purple-500/30"
            style={menuStyle}
            onClick={(e) => e.stopPropagation()}
        >
            {type === 'canvas' && (
                <>
                    <MenuItem icon={Plus} label="Add Node" shortcut="Tab" onClick={() => onAction('add_node')} />
                    <MenuItem icon={FolderPlus} label="Add Group" onClick={() => onAction('add_group')} />
                    <Divider />
                    <MenuItem icon={ClipboardPaste} label="Paste" shortcut="⌘V" onClick={() => onAction('paste')} />
                    <Divider />
                    <MenuItem icon={Layers} label="Convert to Group Node" onClick={() => onAction('convert_group')} />
                    <MenuItem icon={LayoutGrid} label="Manage Group Nodes" onClick={() => onAction('manage_groups')} />
                    <Divider />
                    <MenuItem icon={Settings} label="Settings" onClick={() => onAction('open_settings')} />
                </>
            )}

            {type === 'node' && (
                <>
                    <MenuItem icon={Copy} label="Duplicate" shortcut="⌘D" onClick={() => onAction('duplicate')} />
                    <MenuItem icon={Scissors} label="Cut" shortcut="⌘X" onClick={() => onAction('cut')} />
                    <Divider />
                    <MenuItem icon={EyeOff} label="Bypass" shortcut="B" onClick={() => onAction('bypass')} />
                    <MenuItem icon={Pin} label="Pin" onClick={() => onAction('pin')} />
                    <MenuItem icon={Minimize2} label="Collapse" onClick={() => onAction('collapse')} />
                    <MenuItem icon={ArrowRightLeft} label="Resize" onClick={() => onAction('resize')} />
                    <Divider />
                    <MenuItem
                        icon={Palette}
                        label="Colors"
                        sub={
                            <>
                                {colors.map((c) => (
                                    <button
                                        key={c.value}
                                        onClick={() => onAction(`color:${c.value}`)}
                                        className="w-full flex items-center px-3 py-1.5 text-[13px] text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
                                    >
                                        <span className="w-3 h-3 rounded-full mr-2.5 shrink-0" style={{ backgroundColor: c.value }} />
                                        {c.name}
                                    </button>
                                ))}
                                <div className="h-px bg-white/10 my-1 mx-2" />
                                <button
                                    onClick={() => onAction('color:reset')}
                                    className="w-full flex items-center px-3 py-1.5 text-[13px] text-gray-400 hover:bg-white/10 hover:text-white transition-colors"
                                >
                                    Reset Color
                                </button>
                            </>
                        }
                    />
                    <Divider />
                    <MenuItem icon={Trash2} label="Delete" shortcut="Del" onClick={() => onAction('delete')} danger />
                </>
            )}

            {type === 'edge' && (
                <>
                    <MenuItem icon={Trash2} label="Delete Link" onClick={() => onAction('delete')} danger />
                </>
            )}
        </div>
    );
}
