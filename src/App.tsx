import { useEffect, useState, type MouseEvent } from "react";
import Catalog from "./catalog/Catalog";
import Toasts from "./Toasts";
import { currentTheme, toggleTheme, type Theme } from "./theme";

/**
 * One page: the catalogue, under a slim bar that holds the theme switch and
 * fills as the page is read.
 */
export default function App() {
  const [theme, setTheme] = useState<Theme>(currentTheme);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? Math.min(1, scrollY / max) : 0);
      setScrolled(scrollY > 4);
    }
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  function onTheme(e: MouseEvent<HTMLButtonElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 }, setTheme);
  }

  return (
    <>
      <header className="ws-top" data-scrolled={scrolled || undefined}>
        <div className="mx-auto flex h-full max-w-[760px] items-center gap-3 px-5 md:px-8 lg:max-w-[1080px]">
          <h1 className="sr-only">UI コンポーネント</h1>
          <span className="flex-1" />
          <button type="button" onClick={onTheme} className="ws-iconbtn" aria-label={theme === "dark" ? "ライトにする" : "ダークにする"}>
            <span key={theme} className="ws-spin-in">
              {theme === "dark" ? "☀" : "☾"}
            </span>
          </button>
        </div>
        <span className="ws-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden />
      </header>
      <main className="mx-auto max-w-[760px] px-5 pt-4 md:px-8 lg:max-w-[1080px]">
        <Catalog />
      </main>
      <Toasts />
    </>
  );
}
