import React from 'react';

export type WidgetRenderSpec = {
  name: string;
  value: unknown;
  type?: string;
  control?: 'combo' | 'int' | 'float' | 'bool' | 'string' | 'textarea' | 'model' | 'unknown';
  options?: Array<string | number | boolean>;
  min?: number;
  max?: number;
  step?: number;
  multiline?: boolean;
  config?: unknown;
};

function clampNumber(value: number, min?: number, max?: number) {
  let out = value;
  if (Number.isFinite(min)) out = Math.max(out, Number(min));
  if (Number.isFinite(max)) out = Math.min(out, Number(max));
  return out;
}

function deriveLegacyOptions(widget: WidgetRenderSpec) {
  const cfg = widget.config as any[] | undefined;
  if (Array.isArray(cfg?.[0])) {
    return cfg?.[0].filter((entry: unknown) => ['string', 'number', 'boolean'].includes(typeof entry));
  }
  return [];
}

export function mapWidgetToControl(widget: WidgetRenderSpec) {
  const options = Array.isArray(widget.options) ? widget.options : deriveLegacyOptions(widget);
  if (options.length > 0 || widget.control === 'combo') return { control: 'combo', options } as const;

  if (widget.control === 'model') return { control: 'model', options } as const;
  if (widget.control === 'int' || widget.type === 'INT') return { control: 'int', options } as const;
  if (widget.control === 'float' || widget.type === 'FLOAT') return { control: 'float', options } as const;
  if (widget.control === 'bool' || widget.type === 'BOOLEAN') return { control: 'bool', options } as const;
  if (widget.control === 'textarea' || widget.multiline) return { control: 'textarea', options } as const;
  return { control: 'string', options } as const;
}

export default function NodeWidgetRenderer({
  widget,
  onChange,
}: {
  widget: WidgetRenderSpec;
  onChange: (value: string | number | boolean) => void;
}) {
  const mapped = mapWidgetToControl(widget);
  const stopEventBubbling = (event: React.SyntheticEvent) => {
    event.stopPropagation();
  };

  if (mapped.control === 'combo' || mapped.control === 'model') {
    return (
      <select
        className="nodrag w-full bg-white/5 text-gray-200 text-xs px-2.5 py-2 rounded-lg border border-white/10 outline-none focus:border-purple-500 focus:bg-white/10 transition-all shadow-inner appearance-none custom-select"
        value={widget.value == null ? '' : String(widget.value)}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={stopEventBubbling}
        onPointerDown={stopEventBubbling}
        onClick={stopEventBubbling}
      >
        {mapped.options.length === 0 ? <option value="">No options available (refresh backend catalog)</option> : null}
        {mapped.options.map((opt) => (
          <option key={`${widget.name}:${String(opt)}`} value={String(opt)} className="bg-gray-900 text-white">
            {String(opt)}
          </option>
        ))}
      </select>
    );
  }

  if (mapped.control === 'int' || mapped.control === 'float') {
    const step = mapped.control === 'float' ? (Number.isFinite(widget.step) ? String(widget.step) : '0.01') : (Number.isFinite(widget.step) ? String(widget.step) : '1');
    return (
      <input
        type="number"
        step={step}
        min={Number.isFinite(widget.min) ? Number(widget.min) : undefined}
        max={Number.isFinite(widget.max) ? Number(widget.max) : undefined}
        className="nodrag w-full bg-white/5 text-gray-200 text-xs px-2.5 py-2 rounded-lg border border-white/10 outline-none focus:border-purple-500 focus:bg-white/10 transition-all shadow-inner"
        value={typeof widget.value === 'number' ? widget.value : Number(widget.value ?? 0)}
        onChange={(e) => {
          const parsed = Number(e.target.value);
          if (!Number.isFinite(parsed)) {
            onChange(mapped.control === 'int' ? 0 : 0.0);
            return;
          }
          const clamped = clampNumber(parsed, widget.min, widget.max);
          onChange(mapped.control === 'int' ? Math.trunc(clamped) : clamped);
        }}
        onKeyDown={stopEventBubbling}
        onPointerDown={stopEventBubbling}
        onClick={stopEventBubbling}
      />
    );
  }

  if (mapped.control === 'bool') {
    return (
      <label className="flex items-center space-x-2 cursor-pointer nodrag relative">
        <input
          type="checkbox"
          className="sr-only peer"
          checked={Boolean(widget.value)}
          onChange={(e) => onChange(e.target.checked)}
          onKeyDown={stopEventBubbling}
          onPointerDown={stopEventBubbling}
          onClick={stopEventBubbling}
        />
        <div className="w-8 h-4 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-purple-500 shadow-inner" />
        <span className="text-[10px] text-gray-400 font-mono tracking-wider">{widget.value ? 'True' : 'False'}</span>
      </label>
    );
  }

  if (mapped.control === 'textarea') {
    return (
      <textarea
        className="nodrag w-full min-h-[72px] bg-white/5 text-gray-200 text-xs px-2.5 py-2 rounded-lg border border-white/10 outline-none focus:border-purple-500 focus:bg-white/10 transition-all shadow-inner"
        value={widget.value == null ? '' : String(widget.value)}
        onChange={(e) => onChange(e.target.value)}
        placeholder={`Enter ${widget.name}...`}
        onKeyDown={stopEventBubbling}
        onPointerDown={stopEventBubbling}
        onClick={stopEventBubbling}
      />
    );
  }

  return (
    <input
      type="text"
      className="nodrag w-full bg-white/5 text-gray-200 text-xs px-2.5 py-2 rounded-lg border border-white/10 outline-none focus:border-purple-500 focus:bg-white/10 transition-all shadow-inner"
      value={widget.value == null ? '' : String(widget.value)}
      onChange={(e) => onChange(e.target.value)}
      placeholder={`Enter ${widget.name}...`}
      onKeyDown={stopEventBubbling}
      onPointerDown={stopEventBubbling}
      onClick={stopEventBubbling}
    />
  );
}
