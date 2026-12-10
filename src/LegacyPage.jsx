import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function executeScript(code) {
  if (!code?.trim()) return;
  const script = document.createElement('script');
  script.textContent = code;
  document.body.appendChild(script);
  return () => script.remove();
}

export default function LegacyPage({ page }) {
  const location = useLocation();
  useEffect(() => {
    document.title = page.title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.appendChild(meta); }
    meta.content = page.description || '';
    const style = document.createElement('style');
    style.dataset.pageStyles = location.pathname;
    style.textContent = page.styles;
    document.head.appendChild(style);
    document.body.className = page.tailwind ? 'bg-white' : '';
    document.body.dataset.route = location.pathname;
    const cleanups = [];
    if (page.tailwind) {
      const icons = document.createElement('link');
      icons.rel = 'stylesheet';
      icons.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css';
      document.head.appendChild(icons);
      const tailwind = document.createElement('script');
      tailwind.src = 'https://cdn.tailwindcss.com';
      document.head.appendChild(tailwind);
      cleanups.push(() => icons.remove(), () => tailwind.remove());
    }
    if (page.legacy) {
      const legacy = document.createElement('script');
      legacy.src = '/js/main.js';
      legacy.async = false;
      legacy.onload = () => document.dispatchEvent(new Event('DOMContentLoaded'));
      document.body.appendChild(legacy);
      cleanups.push(() => legacy.remove());
    }
    if (page.inlineScript) {
      const run = () => { const clean = executeScript(page.inlineScript); if (clean) cleanups.push(clean); };
      if (page.legacy) setTimeout(run, 0); else run();
    }
    return () => { style.remove(); document.body.className = ''; delete document.body.dataset.route; cleanups.forEach(fn => fn()); };
  }, [page, location.pathname]);
  return <div className="legacy-page" dangerouslySetInnerHTML={{ __html: page.html }} />;
}
