import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { APP_CONFIG } from '../config/appConfig.js';
import App from './App.jsx';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';

const rootStyle = document.documentElement.style;
rootStyle.setProperty('--font-ui', APP_CONFIG.typography.uiFontFamily);
rootStyle.setProperty('--font-display', APP_CONFIG.typography.displayFontFamily);
rootStyle.setProperty('--font-mono', APP_CONFIG.typography.monoFontFamily);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
