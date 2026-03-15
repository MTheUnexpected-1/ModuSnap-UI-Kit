import React, { useState } from 'react';
import { Terminal, Box, Layers, MousePointer2, Settings2, Component, LayoutTemplate, Monitor, Download, Upload, Palette, Sparkles } from 'lucide-react';
import { HardwareWidget, OllamaWidget, Button, Input, Switch, Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Badge, SettingsModal, ConsoleModal, TemplatesModal, useModuSnapTheme } from '../src';

type Category = 'themes' | 'basic' | 'widgets' | 'modals';

function App() {
    const [activeCategory, setActiveCategory] = useState<Category>('basic');
    const [modalsState, setModalsState] = useState({
        settings: false,
        console: false,
        templates: false,
    });
    const [switchState, setSwitchState] = useState(false);

    return (
        <div className="flex min-h-screen bg-ms-bg text-ms-text font-sans selection:bg-ms-primary/30 selection:text-ms-text">
            {/* Sidebar */}
            <aside className="w-72 border-r border-ms-border bg-black/40 p-8 flex flex-col gap-8 flex-shrink-0 backdrop-blur-3xl">
                <div className="flex items-center gap-3 px-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ms-primary to-ms-secondary flex items-center justify-center shadow-[0_0_20px_var(--ms-accent-glow)]">
                        <Terminal size={20} className="text-white" />
                    </div>
                    <div>
                        <h1 className="text-sm font-black tracking-tighter uppercase leading-none">ModuSnap</h1>
                        <span className="text-[10px] text-ms-text-secondary font-bold uppercase tracking-widest">UI Kit v1.0</span>
                    </div>
                </div>

                <nav className="flex flex-col gap-1">
                    <SidebarItem icon={<Layers size={18} />} label="Theme Engine" active={activeCategory === 'themes'} onClick={() => setActiveCategory('themes')} />
                    <SidebarItem icon={<Component size={18} />} label="Components" active={activeCategory === 'basic'} onClick={() => setActiveCategory('basic')} />
                    <SidebarItem icon={<Box size={18} />} label="Widgets" active={activeCategory === 'widgets'} onClick={() => setActiveCategory('widgets')} />
                    <SidebarItem icon={<LayoutTemplate size={18} />} label="Modals" active={activeCategory === 'modals'} onClick={() => setActiveCategory('modals')} />
                </nav>

                <div className="mt-auto p-4 rounded-xl bg-ms-app/50 border border-ms-border text-[11px] text-ms-text-secondary leading-relaxed shadow-inner">
                    <p className="font-bold text-ms-text mb-1 uppercase tracking-wider">Preview Layer</p>
                    <p>Building high-end interfaces with the ModuSnap premium design system.</p>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 p-12 overflow-y-auto bg-gradient-to-b from-ms-primary/5 to-transparent">
                <div className="max-w-6xl mx-auto">
                    {activeCategory === 'themes' && <ThemesSection />}
                    {activeCategory === 'basic' && <BasicComponentsSection switchState={switchState} setSwitchState={setSwitchState} />}
                    {activeCategory === 'widgets' && <WidgetsSection />}
                    {activeCategory === 'modals' && <ModalsSection modalsState={modalsState} setModalsState={setModalsState} />}
                </div>
            </main>

            {/* Modals */}
            {modalsState.settings && (
                <SettingsModal
                    settings={{
                        snapToGrid: true, showMiniMap: true, modelsRoot: '', huggingFaceToken: '', civitaiApiKey: '',
                        modusnapUsername: '', modusnapPassword: '', comfyuiUsername: '', comfyuiPassword: '',
                        showTelemetryOverlay: true, telemetryShowCpu: true, telemetryShowMemory: true,
                        telemetryShowDisk: true, telemetryShowGpu: true, telemetryShowTemperature: true,
                        allowExplicitContent: false
                    }}
                    onUpdateSetting={() => { }}
                    onClose={() => setModalsState(s => ({ ...s, settings: false }))}
                />
            )}
            <ConsoleModal isOpen={modalsState.console} onClose={() => setModalsState(s => ({ ...s, console: false }))} />
            <TemplatesModal isOpen={modalsState.templates} onClose={() => setModalsState(s => ({ ...s, templates: false }))} />
        </div>
    );
}

// Support Components

function ThemesSection() {
    const { theme, setTheme } = useModuSnapTheme();

    const handleExport = () => {
        const themePack = {
            ...theme,
            version: '1.0',
            exportedAt: new Date().toISOString()
        };
        const blob = new Blob([JSON.stringify(themePack, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${theme.id || 'custom'}.themepack`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const imported = JSON.parse(event.target?.result as string);
                setTheme(imported);
            } catch (err) {
                alert('Invalid .themepack file');
            }
        };
        reader.readAsText(file);
    };

    const updateColor = (key: keyof typeof theme.colors, value: string) => {
        setTheme({
            ...theme,
            colors: { ...theme.colors, [key]: value } as any
        });
    };

    const updateEffect = (key: keyof typeof theme.effects, value: string) => {
        setTheme({
            ...theme,
            effects: { ...theme.effects, [key]: value }
        });
    };

    return (
        <div className="flex flex-col gap-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <header className="flex items-center justify-between">
                <div>
                    <h2 className="text-4xl font-black tracking-tighter font-heading text-ms-text">Theme Engine</h2>
                    <p className="text-ms-text-secondary mt-2 text-lg font-medium">Live design system configuration & portable theme packs.</p>
                </div>
                <div className="flex gap-3">
                    <label className="cursor-pointer">
                        <input type="file" className="hidden" onChange={handleImport} accept=".themepack" />
                        <Button variant="outline" size="default" leftIcon={<Upload size={16} />} onClick={() => (document.querySelector('input[type="file"]') as any)?.click()}>
                            Import Pack
                        </Button>
                    </label>
                    <Button variant="primary" size="default" leftIcon={<Download size={16} />} onClick={handleExport}>
                        Export Pack
                    </Button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-1 flex flex-col gap-8">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Palette size={20} className="text-ms-primary" /> Colors</CardTitle>
                            <CardDescription>Main brand and interface colors</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-6">
                            <ThemeColorInput label="Primary" value={theme.colors.primary} onChange={(v) => updateColor('primary', v)} />
                            <ThemeColorInput label="Secondary" value={theme.colors.secondary} onChange={(v) => updateColor('secondary', v)} />
                            <ThemeColorInput label="Accent" value={theme.colors.accent} onChange={(v) => updateColor('accent', v)} />
                            <ThemeColorInput label="Background" value={theme.colors.backgroundMaster} onChange={(v) => updateColor('backgroundMaster', v)} />
                            <ThemeColorInput label="App Surface" value={theme.colors.backgroundApp} onChange={(v) => updateColor('backgroundApp', v)} />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Sparkles size={20} className="text-ms-secondary" /> Effects</CardTitle>
                            <CardDescription>Visual polish and intensity</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-6">
                            <div className="flex flex-col gap-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-ms-text-secondary">Glass Blur ({theme.effects.glassBlur})</label>
                                <input type="range" min="0" max="40" value={parseInt(theme.effects.glassBlur)} onChange={(e) => updateEffect('glassBlur', `${e.target.value}px`)} className="w-full h-1 bg-ms-app rounded-full appearance-none accent-ms-primary cursor-pointer" />
                            </div>
                            <div className="flex flex-col gap-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-ms-text-secondary">Glow Intensity ({theme.effects.glowIntensity})</label>
                                <input type="range" min="0" max="100" value={parseFloat(theme.effects.glowIntensity) * 100} onChange={(e) => updateEffect('glowIntensity', (parseFloat(e.target.value) / 100).toString())} className="w-full h-1 bg-ms-app rounded-full appearance-none accent-ms-primary cursor-pointer" />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="lg:col-span-2 flex flex-col gap-8">
                    <Card className="min-h-[500px] flex flex-col items-center justify-center p-16 bg-ms-bg relative overflow-hidden group">
                        <div className="absolute inset-0 opacity-40 transition-opacity duration-700 group-hover:opacity-60" style={{ backgroundImage: `radial-gradient(circle at 50% 10%, var(--ms-primary) 0%, transparent 70%)` }} />
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] mix-blend-overlay" />

                        <div className="relative z-10 text-center flex flex-col items-center gap-8">
                            <div className="w-24 h-24 rounded-[2.5rem] bg-ms-primary shadow-[0_0_60px_var(--ms-accent-glow)] flex items-center justify-center transform hover:rotate-12 transition-all duration-700 cursor-pointer hover:scale-110">
                                <Monitor size={48} className="text-white" />
                            </div>
                            <div>
                                <h1 className="text-7xl font-heading font-black tracking-tighter mb-4 text-ms-text drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]">MODERN CORE</h1>
                                <p className="text-xl text-ms-text-secondary max-w-lg font-medium leading-relaxed">Experience the premium, agentic design language of the ModuSnap ecosystem.</p>
                            </div>
                            <div className="flex gap-4">
                                <Button size="lg" className="px-10 h-14 text-lg font-bold">Get Started</Button>
                                <Button variant="outline" size="lg" className="px-10 h-14 text-lg font-bold">View Components</Button>
                            </div>
                        </div>
                    </Card>

                    <div className="grid grid-cols-2 gap-6">
                        <Card className="p-8 flex items-center gap-6 hover:shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-shadow">
                            <div className="w-14 h-14 rounded-2xl bg-ms-success/20 flex items-center justify-center text-ms-success shadow-[0_0_20px_rgba(16,185,129,0.2)]"><Download size={28} /></div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-ms-text-secondary mb-1">System Health</p>
                                <p className="text-2xl font-black text-ms-text">Optimal</p>
                            </div>
                        </Card>
                        <Card className="p-8 flex items-center gap-6 hover:shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-shadow">
                            <div className="w-14 h-14 rounded-2xl bg-ms-primary/20 flex items-center justify-center text-ms-primary shadow-[0_0_20px_var(--ms-accent-glow)]"><Palette size={28} /></div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-ms-text-secondary mb-1">Theme Status</p>
                                <p className="text-2xl font-black text-ms-text">Premium</p>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ThemeColorInput({ label, value, onChange }: { label: string, value: string, onChange: (v: string) => void }) {
    return (
        <div className="group flex flex-col gap-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-ms-text-secondary group-focus-within:text-ms-primary transition-colors">{label}</label>
            <div className="flex gap-2">
                <input type="color" value={value.startsWith('rgba') ? '#6366f1' : value} onChange={(e) => onChange(e.target.value)} className="w-11 h-11 rounded-lg border-2 border-ms-border cursor-pointer bg-ms-app overflow-hidden appearance-none transition-transform hover:scale-105 active:scale-95" />
                <Input value={value} onChange={(e) => onChange(e.target.value)} className="font-mono text-xs h-11 bg-ms-app/50 border-ms-border" />
            </div>
        </div>
    );
}

function BasicComponentsSection({ switchState, setSwitchState }: { switchState: boolean, setSwitchState: (val: boolean) => void }) {
    return (
        <div className="flex flex-col gap-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <header>
                <h2 className="text-4xl font-black tracking-tighter font-heading text-ms-text">Core Components</h2>
                <p className="text-ms-text-secondary mt-2 text-lg font-medium">Generic building blocks refined for high-end web applications.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Buttons</CardTitle>
                        <CardDescription>Variants and interactive states</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-8">
                        <div className="flex flex-wrap gap-4">
                            <Button variant="primary">Primary Action</Button>
                            <Button variant="secondary">Secondary</Button>
                            <Button variant="outline">Outline</Button>
                            <Button variant="danger">Destructive</Button>
                            <Button variant="ghost">Ghost</Button>
                        </div>
                        <div className="flex flex-wrap gap-4 items-center">
                            <Button size="lg">Large Size</Button>
                            <Button size="default">Default</Button>
                            <Button size="sm">Small</Button>
                            <Button size="icon" className="rounded-full"><MousePointer2 size={18} /></Button>
                            <Button isLoading>Processing</Button>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Inputs & Selection</CardTitle>
                        <CardDescription>Form controls and switching</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-6">
                        <Input placeholder="Standard entry field..." />
                        <Input placeholder="Search records..." icon={<Monitor size={18} />} />
                        <Input placeholder="Validation error" error defaultValue="invalid_entry" />
                        <div className="flex items-center justify-between p-5 rounded-xl border border-ms-border bg-ms-app/30 backdrop-blur-sm group hover:border-ms-primary/50 transition-colors">
                            <div className="flex flex-col">
                                <span className="font-bold text-sm text-ms-text">Hardware Acceleration</span>
                                <span className="text-xs text-ms-text-secondary mt-1">Boost performance via local GPU</span>
                            </div>
                            <Switch checked={switchState} onCheckedChange={setSwitchState} />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Badges & Indicators</CardTitle>
                        <CardDescription>Status visibility and tagging</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-wrap gap-3">
                        <Badge variant="default">Beta</Badge>
                        <Badge variant="secondary">V1.0.4</Badge>
                        <Badge variant="outline">Optional</Badge>
                        <Badge variant="success">Active</Badge>
                        <Badge variant="destructive">Critical</Badge>
                    </CardContent>
                </Card>

                <Card className="border-ms-primary/30 shadow-[0_0_30px_var(--ms-accent-glow)] relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-ms-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Monitor className="w-5 h-5 text-ms-primary" /> Glass Showcase</CardTitle>
                        <CardDescription>High-intensity glassmorphism</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-ms-text-secondary leading-relaxed font-medium">This card demonstrates the accent glow and high-blur glass effect. Perfect for highlighting premium features or critical information.</p>
                    </CardContent>
                    <CardFooter className="justify-end gap-3 pt-4 border-t border-ms-border/50">
                        <Button variant="ghost" size="sm">Dismiss</Button>
                        <Button size="sm">Upgrade Now</Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}

function WidgetsSection() {
    return (
        <div className="flex flex-col gap-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <header>
                <h2 className="text-4xl font-black tracking-tighter font-heading text-ms-text">Ecosystem Widgets</h2>
                <p className="text-ms-text-secondary mt-2 text-lg font-medium">Complex interactive modules used across all workspace apps.</p>
            </header>

            <div className="flex flex-col gap-10">
                <div className="flex flex-col gap-4">
                    <h3 className="text-xs font-black uppercase tracking-widest text-ms-text-secondary px-2">Hardware Profiling</h3>
                    <HardwareWidget
                        telemetry={{
                            ok: true,
                            cpu: { usagePercent: 12, tempC: 38 },
                            gpu: { usagePercent: 94, tempC: 68, memoryUsedMiB: 8192, memoryTotalMiB: 12288, name: 'RTX 4070' },
                            memory: { usagePercent: 42 },
                            disk: { usagePercent: 58, freeBytes: 250000000000 }
                        }}
                    />
                </div>

                <div className="max-w-md flex flex-col gap-4">
                    <h3 className="text-xs font-black uppercase tracking-widest text-ms-text-secondary px-2">Local LLM Engine</h3>
                    <OllamaWidget />
                </div>
            </div>
        </div>
    );
}

function ModalsSection({ modalsState, setModalsState }: any) {
    return (
        <div className="flex flex-col gap-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <header>
                <h2 className="text-4xl font-black tracking-tighter font-heading text-ms-text">Dialog Systems</h2>
                <p className="text-ms-text-secondary mt-2 text-lg font-medium">Universal floating panels for complex user workflows.</p>
            </header>

            <Card className="p-10 bg-ms-app/20 backdrop-blur-xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <Button onClick={() => setModalsState((s: any) => ({ ...s, settings: true }))} leftIcon={<Settings2 size={18} />} className="h-20 text-xl font-black tracking-tight shadow-xl">
                        Global Settings
                    </Button>
                    <Button onClick={() => setModalsState((s: any) => ({ ...s, console: true }))} variant="secondary" leftIcon={<Terminal size={18} />} className="h-20 text-xl font-black tracking-tight shadow-xl">
                        Master Console
                    </Button>
                    <Button onClick={() => setModalsState((s: any) => ({ ...s, templates: true }))} variant="outline" leftIcon={<LayoutTemplate size={18} />} className="h-20 text-xl font-black tracking-tight shadow-xl">
                        Template Gallery
                    </Button>
                </div>
            </Card>
        </div>
    );
}

function SidebarItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className={`
                flex items-center gap-3 w-full p-4 rounded-xl transition-all duration-300 group relative
                ${active ? 'bg-ms-primary/10 text-ms-primary ring-1 ring-ms-primary/30 shadow-[0_4px_20px_var(--ms-accent-glow)]' : 'text-ms-text-secondary hover:bg-ms-app hover:text-ms-text'}
            `}
        >
            {active && <div className="absolute left-0 w-1 h-6 bg-ms-primary rounded-r-full shadow-[0_0_10px_var(--ms-accent-glow)]" />}
            <span className={`${active ? 'text-ms-primary' : 'text-ms-text-secondary group-hover:text-ms-text'} transition-colors`}>{icon}</span>
            <span className="font-bold text-sm tracking-tight">{label}</span>
        </button>
    )
}

export default App;
