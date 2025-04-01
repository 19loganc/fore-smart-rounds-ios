
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Register the manifest.json for PWA
if ('serviceWorker' in navigator) {
  // This is a simplified approach - in a production app you would want a more robust service worker
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/manifest.json')
      .then(registration => {
        console.log('PWA manifest registered with scope:', registration.scope);
      })
      .catch(error => {
        console.error('PWA manifest registration failed:', error);
      });
  });
}

createRoot(document.getElementById("root")!).render(<App />);
