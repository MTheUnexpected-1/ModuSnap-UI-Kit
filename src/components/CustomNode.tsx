import React, { memo, useEffect, useState } from 'react';
import { Handle, NodeResizer, Position } from '@xyflow/react';
import { Maximize2, Minimize2, PenSquare } from 'lucide-react';
import NodeWidgetRenderer from './NodeWidgetRenderer';

const getTypeColor = (type: string) => {
  const t = typeof type === 'string' ? type.toUpperCase() : 'DEFAULT';
  if (t === 'MODEL') return '#a855f7';
  if (t === 'CONDITIONING') return '#f97316';
  if (t === 'LATENT') return '#ec4899';
  if (t === 'IMAGE') return '#60a5fa';
  if (t === 'FLOAT') return '#3b82f6';
  if (t === 'INT') return '#2563eb';
  if (t === 'STRING') return '#14b8a6';
  if (t === 'MASK') return '#10b981';
  if (t === 'CONTROL_NET') return '#22d3ee';
  if (t === 'CLIP') return '#eab308';
  let hash = 0;
  for (let i = 0; i < t.length; i += 1) {
    hash = t.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue}, 80%, 60%)`;
};

function CustomNode({ data, selected }: any) {
  const displayName = data.workflowName || data.label || data.class_type;
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(displayName);
  const compact = Boolean(data.compact);

  useEffect(() => {
    setNameDraft(displayName);
  }, [displayName]);

  const saveName = () => {
    const nextName = String(nameDraft || '').trim();
    if (data.onRename) data.onRename(data.id, nextName || displayName);
    setIsEditingName(false);
  };

  return (
    <div
      className={`relative px-5 py-5 ${compact ? 'w-60' : 'w-72'} rounded-[24px] backdrop-blur-3xl transition-all duration-300 pointer-events-auto border overflow-hidden group
      ${selected
          ? 'bg-[#0a0a0a]/90 border-purple-500/80 shadow-[0_0_50px_rgba(168,85,247,0.4),0_15px_40px_-15px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.2)]'
          : 'bg-[#0f0f0f]/80 border-white/10 hover:border-purple-400/40 hover:shadow-[0_0_35px_rgba(168,85,247,0.2),0_15px_40px_-15px_rgba(0,0,0,0.8)] shadow-[0_15px_40px_-15px_rgba(0,0,0,0.8)]'
        }`}
    >
      <NodeResizer
        isVisible={selected}
        minWidth={compact ? 220 : 260}
        minHeight={compact ? 160 : 220}
        lineClassName="border-purple-400/60"
        handleClassName="!w-3 !h-3 !rounded-md !bg-purple-400 !border !border-black/60"
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-400/30 to-transparent opacity-50 transition-opacity group-hover:opacity-100" />
      <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-purple-400/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

      <div className="node-drag-handle flex items-center mb-4 pb-3 border-b border-white/10 cursor-grab active:cursor-grabbing">
        <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center mr-3 transition-colors ${selected ? 'bg-gradient-to-br from-purple-500 to-indigo-600 shadow-[inset_0_2px_4px_rgba(255,255,255,0.3),0_0_15px_rgba(168,85,247,0.6)] text-white' : 'bg-neutral-800 text-neutral-400 group-hover:bg-purple-900/50 group-hover:text-purple-200'}`}>
          <svg className="w-5 h-5 filter drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <div className="flex-1 overflow-hidden">
          {isEditingName ? (
            <input
              autoFocus
              value={nameDraft}
              onChange={(e) => setNameDraft(e.target.value)}
              onBlur={saveName}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => {
                e.stopPropagation();
                if (e.key === 'Enter') {
                  e.preventDefault();
                  saveName();
                }
                if (e.key === 'Escape') {
                  e.preventDefault();
                  setNameDraft(displayName);
                  setIsEditingName(false);
                }
              }}
              className="nodrag w-full bg-black/45 border border-purple-400/60 rounded-md px-2 py-1 text-sm font-bold text-gray-100 outline-none"
            />
          ) : (
            <h3
              title={displayName}
              className="font-bold text-base text-gray-100 tracking-wide truncate cursor-text"
              onDoubleClick={(e) => {
                e.stopPropagation();
                setIsEditingName(true);
              }}
            >
              {displayName}
            </h3>
          )}
          {!compact && (
            <p className="text-[10px] text-gray-400 font-mono tracking-wider mt-0.5 truncate">{data.class_type || 'Node'}</p>
          )}
        </div>
        <div className="ml-2 flex items-center gap-1 shrink-0">
          <button
            type="button"
            title={compact ? 'Expand node content' : 'Compact node content'}
            onClick={(e) => {
              e.stopPropagation();
              if (data.onToggleCompact) data.onToggleCompact(data.id, !compact);
            }}
            className="nodrag inline-flex h-7 items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 text-[10px] font-semibold tracking-wide text-gray-300 hover:text-white hover:bg-white/10"
          >
            {compact ? <Maximize2 className="h-3.5 w-3.5" /> : <Minimize2 className="h-3.5 w-3.5" />}
            {compact ? 'Expand' : 'Compact'}
          </button>
          <button
            type="button"
            title="Rename in this workflow"
            onClick={(e) => {
              e.stopPropagation();
              setIsEditingName(true);
            }}
            className="nodrag inline-flex h-7 items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 text-[10px] font-semibold tracking-wide text-gray-300 hover:text-white hover:bg-white/10"
          >
            <PenSquare className="h-3.5 w-3.5" />
            Rename
          </button>
          <div className="text-[10px] text-white/40 font-mono bg-white/5 px-2 py-1 rounded-md">#{data.id}</div>
        </div>
      </div>

      <div className="space-y-4">
        {data.inputs && data.inputs.length > 0 && (
          <div className="space-y-2">
            {data.inputs.map((input: any, idx: number) => (
              <div key={`in-${idx}`} className="flex items-center text-xs text-gray-300 relative group min-h-[20px] pl-3">
                <Handle
                  type="target"
                  position={Position.Left}
                  id={input.name}
                  onPointerDown={(event) => {
                    event.stopPropagation();
                  }}
                  className="!w-5 !h-5 !border-2 !border-[#050505] shadow-[0_0_12px_currentColor] transition-shadow duration-300 hover:shadow-[0_0_20px_currentColor]"
                  style={{ left: '2px', backgroundColor: getTypeColor(input.type), color: getTypeColor(input.type) }}
                />
                <span className={`font-semibold group-hover:text-white transition-colors tracking-wider ${compact ? 'text-[10px]' : 'text-[11px]'} break-all`}>
                  {input.name}
                  <span className="text-[9px] text-gray-500 lowercase opacity-50 ml-1">({input.type})</span>
                </span>
              </div>
            ))}
          </div>
        )}

        {!compact && data.widgets && data.widgets.length > 0 && (
          <div className="space-y-3 bg-black/30 p-3 rounded-xl border border-white/5">
            {data.widgets.map((widget: any, idx: number) => (
              <div key={`param-${idx}`} className="flex flex-col">
                <label className="text-[10px] text-gray-400 mb-1.5 font-semibold tracking-wider flex justify-between">
                  <span>{widget.name}</span>
                  {widget.config && widget.config[0] && Array.isArray(widget.config[0]) && <span className="text-[8px] opacity-50">Enum</span>}
                </label>

                <NodeWidgetRenderer
                  widget={widget}
                  onChange={(nextValue) => {
                    if (data.onChange) data.onChange(data.id, widget.name, nextValue);
                  }}
                />

                {widget.controlAfterGenerate && (
                  <div className="mt-2">
                    <label className="text-[9px] text-gray-500 tracking-wider block mb-1">After Generate</label>
                    <select
                      className="nodrag w-full bg-white/5 text-gray-200 text-[11px] px-2.5 py-1.5 rounded-lg border border-white/10 outline-none focus:border-purple-500 focus:bg-white/10 transition-all shadow-inner"
                      value={widget.controlAfterGenerate}
                      onChange={(e) => {
                        if (data.onChange) data.onChange(data.id, widget.name, widget.value, e.target.value);
                      }}
                    >
                      <option value="fixed" className="bg-gray-900 text-white">fixed</option>
                      <option value="increment" className="bg-gray-900 text-white">increment</option>
                      <option value="decrement" className="bg-gray-900 text-white">decrement</option>
                      <option value="randomize" className="bg-gray-900 text-white">randomize</option>
                    </select>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {data.outputs && data.outputs.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-white/5 mt-2">
            {data.outputs.map((output: any, idx: number) => (
              <div key={`out-${idx}`} className="flex items-center justify-end text-xs text-gray-300 relative group min-h-[20px] pr-3">
                <span className={`font-semibold group-hover:text-white transition-colors tracking-wider ${compact ? 'text-[10px]' : 'text-[11px]'} text-right break-all`}>
                  <span className="text-[9px] text-gray-500 lowercase opacity-50 mr-1">({output.type})</span> {output.name}
                </span>
                <Handle
                  type="source"
                  position={Position.Right}
                  id={output.name}
                  onPointerDown={(event) => {
                    event.stopPropagation();
                  }}
                  className="!w-5 !h-5 !border-2 !border-[#050505] shadow-[0_0_12px_currentColor] transition-shadow duration-300 hover:shadow-[0_0_20px_currentColor]"
                  style={{ right: '2px', backgroundColor: getTypeColor(output.type), color: getTypeColor(output.type) }}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default memo(CustomNode);
