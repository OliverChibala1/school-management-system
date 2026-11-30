import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

const savedMode = localStorage.getItem('twashuka_mode');
const initialMode = savedMode === 'dark' || savedMode === 'light'
  ? savedMode
  : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
document.documentElement.dataset.mode = initialMode;
if (savedMode !== initialMode) localStorage.setItem('twashuka_mode', initialMode);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => undefined);
  });
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
