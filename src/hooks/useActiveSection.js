import { useEffect, useState } from 'react';

/**
 * Observe page sections and return the currently active section ID.
 * @param {string[]} sectionIds
 * @returns {string}
 */
export function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    if (typeof window === 'undefined' || !sectionIds.length) return undefined;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY < 100) {
        setActiveSection(sectionIds[0]);
        return;
      }

      if (scrollY + windowHeight >= docHeight - 80) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      const probeY = scrollY + windowHeight * 0.34;
      let current = sectionIds[0];

      for (const el of elements) {
        if (el.offsetTop <= probeY) {
          current = el.id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [sectionIds]);

  return activeSection;
}
