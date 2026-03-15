import React, { createContext, useContext, useEffect, useState } from 'react';

// The basic structure of a ModuSnap Theme
export interface ModuSnapTheme {
    id: string;
    name: string;
    colors: {
        primary: string;
        secondary: string;
        backgroundMaster: string;
        backgroundApp: string;
        backgroundGlass: string;
        textPrimary: string;
        textSecondary: string;
        accent: string;
        accentGlow: string;
        border: string;
        success: string;
        error: string;
        warning: string;
    };
    typography: {
        fontFamily: string;
        headingFont?: string;
        googleFonts?: string[]; // List of font families to load, e.g. ["Outfit:400,700", "Inter:400,700"]
    };
    effects: {
        glassBlur: string;
        borderRadius: string;
        transitionSpeed: string;
        glowIntensity: string;
    };
}

// Default Premium ModuSnap Theme: "Deep Space"
export const defaultTheme: ModuSnapTheme = {
    id: 'deep-space',
    name: 'Deep Space Premium',
    colors: {
        primary: '#6366f1',      // Indigo
        secondary: '#a855f7',    // Purple
        backgroundMaster: '#050510',
        backgroundApp: '#0a0a1a',
        backgroundGlass: 'rgba(10, 10, 26, 0.6)',
        textPrimary: '#ffffff',
        textSecondary: '#94a3b8',
        accent: '#22d3ee',       // Cyan
        accentGlow: 'rgba(34, 211, 238, 0.3)',
        border: 'rgba(255, 255, 255, 0.1)',
        success: '#10b981',
        error: '#f43f5e',
        warning: '#f59e0b',
    },
    typography: {
        fontFamily: '"Inter", sans-serif',
        headingFont: '"Outfit", sans-serif',
        googleFonts: ['Inter:wght@300;400;500;700', 'Outfit:wght@400;600;800', 'JetBrains+Mono:wght@400;700']
    },
    effects: {
        glassBlur: '16px',
        borderRadius: '16px',
        transitionSpeed: '0.3s',
        glowIntensity: '0.5'
    },
};

interface ThemeContextType {
    theme: ModuSnapTheme;
    setTheme: (theme: ModuSnapTheme) => void;
    isLoading: boolean;
}

const ThemeContext = createContext<ThemeContextType>({
    theme: defaultTheme,
    setTheme: () => { },
    isLoading: false,
});

export const useModuSnapTheme = () => useContext(ThemeContext);

interface GlobalThemeProviderProps {
    children: React.ReactNode;
    apiEndpoint?: string;
    appName?: string;
}

/**
 * Loads Google Fonts dynamically by injecting link tags into the document head.
 */
const loadGoogleFonts = (fonts: string[]) => {
    if (typeof document === 'undefined' || !fonts.length) return;

    const fontQuery = fonts.join('&family=');
    const linkId = 'ms-google-fonts';
    let link = document.getElementById(linkId) as HTMLLinkElement;

    const url = `https://fonts.googleapis.com/css2?family=${fontQuery}&display=swap`;

    if (link) {
        if (link.href === url) return;
        link.href = url;
    } else {
        link = document.createElement('link');
        link.id = linkId;
        link.rel = 'stylesheet';
        link.href = url;
        document.head.appendChild(link);
    }
};

/**
 * The GlobalThemeProvider wraps ModuSnap applications.
 * It manages the injection of CSS variables into the document root.
 */
export const GlobalThemeProvider: React.FC<GlobalThemeProviderProps> = ({ children, apiEndpoint }) => {
    const [theme, setThemeState] = useState<ModuSnapTheme>(defaultTheme);
    const [isLoading, setIsLoading] = useState(false);

    // Helper to inject theme into the DOM as CSS Variables
    const injectThemeVariables = (currentTheme: ModuSnapTheme) => {
        if (typeof document === 'undefined') return;
        const root = document.documentElement;

        // Load Fonts
        if (currentTheme.typography.googleFonts) {
            loadGoogleFonts(currentTheme.typography.googleFonts);
        }

        // Colors
        root.style.setProperty('--ms-primary', currentTheme.colors.primary);
        root.style.setProperty('--ms-secondary', currentTheme.colors.secondary);
        root.style.setProperty('--ms-bg-master', currentTheme.colors.backgroundMaster);
        root.style.setProperty('--ms-bg-app', currentTheme.colors.backgroundApp);
        root.style.setProperty('--ms-bg-glass', currentTheme.colors.backgroundGlass);
        root.style.setProperty('--ms-text-primary', currentTheme.colors.textPrimary);
        root.style.setProperty('--ms-text-secondary', currentTheme.colors.textSecondary);
        root.style.setProperty('--ms-accent', currentTheme.colors.accent);
        root.style.setProperty('--ms-accent-glow', currentTheme.colors.accentGlow);
        root.style.setProperty('--ms-border', currentTheme.colors.border);
        root.style.setProperty('--ms-success', currentTheme.colors.success);
        root.style.setProperty('--ms-error', currentTheme.colors.error);
        root.style.setProperty('--ms-warning', currentTheme.colors.warning);

        // Typography
        root.style.setProperty('--ms-font-family', currentTheme.typography.fontFamily);
        root.style.setProperty('--ms-heading-font', currentTheme.typography.headingFont || currentTheme.typography.fontFamily);

        // Effects
        root.style.setProperty('--ms-glass-blur', currentTheme.effects.glassBlur);
        root.style.setProperty('--ms-border-radius', currentTheme.effects.borderRadius);
        root.style.setProperty('--ms-transition-speed', currentTheme.effects.transitionSpeed);
        root.style.setProperty('--ms-glow-intensity', currentTheme.effects.glowIntensity);
    };

    const setTheme = (newTheme: ModuSnapTheme) => {
        setThemeState(newTheme);
        injectThemeVariables(newTheme);
    };

    useEffect(() => {
        // Initial injection
        injectThemeVariables(theme);

        // If an API endpoint is provided, fetch the master theme and potentially
        // set up a WebSocket or interval polling to listen for live theme updates
        // pushed by the ModuSnap-Builder.
        if (apiEndpoint) {
            // Setup dynamic fetching here using standard EventSource or fetch polling
            const fetchGlobalTheme = async () => {
                try {
                    setIsLoading(true);
                    const res = await fetch(apiEndpoint);
                    if (res.ok) {
                        const globalTheme = await res.json();
                        setTheme(globalTheme);
                    }
                } catch (err) {
                    console.error('[ModuSnap UI Kit] Failed to fetch global theme', err);
                } finally {
                    setIsLoading(false);
                }
            };

            fetchGlobalTheme();

            // Simple polling for real-time updates (can be upgraded to WS later)
            const interval = setInterval(fetchGlobalTheme, 5000);
            return () => clearInterval(interval);
        }
    }, [apiEndpoint]); // Only re-run if endpoint changes

    return (
        <ThemeContext.Provider value={{ theme, setTheme, isLoading }}>
            {children}
        </ThemeContext.Provider>
    );
};
