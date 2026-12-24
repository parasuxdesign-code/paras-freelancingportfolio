import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/**
 * Scrolls to the element matching location.hash after navigation.
 * New pages without a hash open at the top; Back/Forward is left to the browser.
 * Enables hash-based scroll-on-navigate without arbitrary setTimeout.
 */
export function ScrollToHash() {
  const location = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (!location.hash) {
      if (navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const id = location.hash.slice(1); // strip the '#'
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.hash, location.pathname, navigationType]);

  return null;
}
