import { useLayoutEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getLanguage, setLanguage, getRole, setRole, previewStorage, resetDemoSession } from '../../services/demoSession.js';

// Scope the original preview interactions to the mounted React screen.
// All listeners and timers are removed when navigating away.
export default function PageFrame({ init, title, section, children }) {
  const root = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  useLayoutEffect(() => {
    document.title = title;
    const node = root.current;
    const abort = new AbortController();
    const timers = new Set();
    const intervals = new Set();
    const scopedDocument = {
      documentElement: document.documentElement,
      getElementById: id => node.querySelector('#' + CSS.escape(id)),
      querySelector: selector => node.querySelector(selector),
      querySelectorAll: selector => node.querySelectorAll(selector),
      addEventListener: (...args) => node.addEventListener(...args),
    };
    const listen = (target, event, callback, options = {}) => {
      if (!target) return;
      const element = target === scopedDocument ? node : target;
      element.addEventListener(event, callback, { ...(typeof options === 'boolean' ? {capture: options} : options), signal: abort.signal });
    };
    const schedule = (callback, delay, ...args) => {
      const timer = window.setTimeout(() => { timers.delete(timer); callback(...args); }, delay);
      timers.add(timer); return timer;
    };
    const repeat = (callback, delay, ...args) => {
      const id = window.setInterval(callback, delay, ...args); intervals.add(id); return id;
    };
    init({
      document: scopedDocument, listen, setTimeout: schedule, setInterval: repeat,
      clearTimeout: window.clearTimeout.bind(window), clearInterval: window.clearInterval.bind(window),
      getLanguage, syncLanguage: setLanguage, getRole, syncRole: setRole, sessionStorage: previewStorage,
    });
    if (section === "operator" && getRole() !== "owner") node.querySelectorAll("[data-owner-only=true]").forEach(el => { el.hidden = true; });
    return () => {
      abort.abort();
      timers.forEach(id => window.clearTimeout(id));
      intervals.forEach(id => window.clearInterval(id));
    };
  }, [init, title, section]);

  useLayoutEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
    } else window.scrollTo(0,0);
  }, [location.pathname, location.hash]);

  function handleNavigation(event) {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || link.target === '_blank') return;
    const href = link.getAttribute('href');
    if (link.getAttribute('aria-disabled') === 'true' || link.classList.contains('pointer-events-none')) { event.preventDefault(); return; }
    if (!href || href === '#') { event.preventDefault(); return; }
    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) return;
    event.preventDefault();
    if (link.dataset.signOut || /sign out|تسجيل الخروج/i.test(link.textContent)) resetDemoSession();
    if (url.pathname === location.pathname && url.search === location.search && url.hash === location.hash) {
      if (url.hash) document.getElementById(decodeURIComponent(url.hash.slice(1)))?.scrollIntoView();
      else window.scrollTo(0,0);
      return;
    }
    navigate(url.pathname + url.search + url.hash);
  }

  return <div ref={root} id={section === 'public' || section === 'auth' ? 'top' : undefined} className="bg-light-background text-light-on-surface font-body antialiased min-h-screen" onClick={handleNavigation}>
    {children}
  </div>;
}
