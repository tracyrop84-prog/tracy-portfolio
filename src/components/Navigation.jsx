import { useEffect } from 'react';

export default function Navigation() {
  useEffect(() => {
    const hero = document.querySelector('.hero');
    if (!hero) return undefined;

    const updateNavTheme = () => {
      const heroStart = hero.offsetTop;
      const heroEnd = heroStart + hero.offsetHeight;
      const lightStripStart = heroStart + hero.offsetHeight * 0.718;
      document.body.classList.toggle('nav-light', window.scrollY >= lightStripStart && window.scrollY < heroEnd);
    };

    updateNavTheme();
    window.addEventListener('scroll', updateNavTheme, { passive: true });
    window.addEventListener('resize', updateNavTheme);
    return () => {
      window.removeEventListener('scroll', updateNavTheme);
      window.removeEventListener('resize', updateNavTheme);
    };
  }, []);

  return <><a className="home-dots" href="#top" aria-label="Home" title="Home"><span /><span /><span /></a><nav className="poster-nav" aria-label="Primary navigation"><a href="#projects">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav></>;
}
