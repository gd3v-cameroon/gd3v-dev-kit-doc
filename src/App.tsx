import { useCallback, useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { useKeyboardShortcut } from "@gd3v/hooks";
import { Header } from "./components/layout/Header";
import { Sidebar } from "./components/layout/Sidebar";
import { MobileNav } from "./components/layout/MobileNav";
import { Footer } from "./components/layout/Footer";
import { ScrollToTop } from "./components/layout/ScrollToTop";
import { SearchPalette } from "./components/search/SearchPalette";
import { SearchPage } from "./components/search/SearchPage";
import { NotFound } from "./components/NotFound";
import { OverviewPage } from "./components/OverviewPage";
import { DocPageView } from "./components/docs/DocPageView";
import { DOC_PAGES } from "./content";
import { useTheme } from "./lib/theme";

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openedPath, setOpenedPath] = useState<string | null>(null);
  const location = useLocation();

  const isSearchOpen = searchOpen && openedPath === location.pathname;
  const isMenuOpen = menuOpen && openedPath === location.pathname;

  const openSearch = useCallback(() => {
    setOpenedPath(location.pathname);
    setMenuOpen(false);
    setSearchOpen(true);
  }, [location.pathname]);

  const closeSearch = useCallback(() => setSearchOpen(false), []);

  const openMenu = useCallback(() => {
    setOpenedPath(location.pathname);
    setSearchOpen(false);
    setMenuOpen(true);
  }, [location.pathname]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const toggleSearch = useCallback(() => {
    if (isSearchOpen) {
      setSearchOpen(false);
      return;
    }
    setOpenedPath(location.pathname);
    setMenuOpen(false);
    setSearchOpen(true);
  }, [isSearchOpen, location.pathname]);

  useKeyboardShortcut("mod+k", toggleSearch);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      if (
        target?.closest(
          'input, textarea, select, [contenteditable="true"], [contenteditable=""]'
        )
      ) {
        return;
      }

      event.preventDefault();
      setSearchOpen(true);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-background focus:px-4 focus:py-3 focus:text-[13px] focus:font-medium focus:text-foreground focus:shadow"
      >
        Skip to content
      </a>

      <Header
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenSearch={openSearch}
        onOpenMenu={openMenu}
      />

      <div className="mx-auto flex w-full max-w-[1440px] items-start">
        <Sidebar />
        <main id="main-content" className="min-w-0 flex-1">
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<OverviewPage />} />
            {DOC_PAGES.map((page) => (
              <Route
                key={page.slug}
                path={`/${page.slug}`}
                element={<DocPageView page={page} />}
              />
            ))}
            <Route path="/search" element={<SearchPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>

      <Footer />

      <MobileNav
        open={isMenuOpen}
        onClose={closeMenu}
        onOpenSearch={openSearch}
      />
      {isSearchOpen ? <SearchPalette onClose={closeSearch} /> : null}
    </div>
  );
}
