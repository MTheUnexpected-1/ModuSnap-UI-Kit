import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { GlobalThemeProvider } from '../src/theme/ThemeProvider';
import App from './App.tsx';

// Assuming global CSS isn't provided locally, or we can just run without it
createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <GlobalThemeProvider appName="ModuSnap UI-Kit Showcase">
            <App />
        </GlobalThemeProvider>
    </StrictMode>,
);
