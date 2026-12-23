import { useState } from 'react';
import { HashRouter, Link, Route, Routes } from 'react-router-dom';
import { EMPTY_QUERY, type Query } from './lib/filter';
import { DetailPage } from './pages/DetailPage';
import { ListPage } from './pages/ListPage';

const REPO_URL = 'https://github.com/minsungchu/claude-skill-collection';

export function App() {
  // 상세 화면에 다녀와도 검색 조건이 유지되도록 목록 조건을 여기서 보관합니다.
  const [query, setQuery] = useState<Query>(EMPTY_QUERY);

  return (
    <HashRouter>
      <header className="site-header">
        <div className="site-header-inner">
          <Link to="/" className="site-title">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h5l2 2.5h8A1.5 1.5 0 0 1 21 9v8.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M8 13h8M8 16h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            Claude Code 스킬 모음
          </Link>
          <a className="site-link" href={REPO_URL} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<ListPage query={query} onQueryChange={setQuery} />} />
        <Route path="/skill/:id" element={<DetailPage />} />
        <Route path="*" element={<ListPage query={query} onQueryChange={setQuery} />} />
      </Routes>

      <footer className="site-footer">
        <p>각 스킬의 저작권은 원저작자에게 있습니다. 이 사이트는 링크와 요약만 제공합니다.</p>
      </footer>
    </HashRouter>
  );
}
