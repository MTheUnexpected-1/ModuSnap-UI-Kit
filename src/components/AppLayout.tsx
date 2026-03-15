import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface AppLayoutProps {
    children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
    return (
        <html lang="en">
            <body className="antialiased font-sans">
                <div className="min-h-screen bg-[#050505] text-[#f0f0f0] selection:bg-ms-primary/30">
                    {/* Minimal Glossy Header */}
                    <header className="fixed top-0 left-0 right-0 h-16 border-b border-white/5 bg-[#050505]/80 backdrop-blur-xl z-50 flex items-center px-6 justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-ms-primary to-ms-secondary shadow-lg shadow-ms-primary/20 flex items-center justify-center font-black text-white italic">
                                M
                            </div>
                            <span className="font-black uppercase tracking-widest text-sm bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50">
                                ModuSnap
                            </span>
                        </div>
                    </header>

                    {/* Sidebar Placeholder */}
                    <aside className="fixed left-0 top-16 bottom-0 w-20 border-r border-white/5 bg-[#050505]/50 backdrop-blur-sm z-40 hidden md:flex flex-col items-center py-8 gap-6">
                        {/* Navigation icons would go here */}
                    </aside>

                    {/* Main Content Area */}
                    <main className="pt-16 md:pl-20 min-h-screen">
                        <div className="max-w-[1600px] mx-auto p-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                            {children}
                        </div>
                    </main>

                    {/* Subtle Gradient Glows */}
                    <div className="fixed top-[-10%] right-[-10%] w-[40%] h-[40%] bg-ms-primary/5 blur-[120px] pointer-events-none rounded-full" />
                    <div className="fixed bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-ms-secondary/5 blur-[120px] pointer-events-none rounded-full" />
                </div>
            </body>
        </html>
    );
};

export default AppLayout;
