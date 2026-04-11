import { useState } from 'react';
import Footer from './components/Footer';
import MatrixBackground from './components/MatrixBackground';
import About from './pages/About';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import './App.css';

type Page = 'about' | 'projects' | 'skills';

function App() {
  const [page, setPage] = useState<Page>('about');

  const renderPage = () => {
    switch (page) {
      case 'about': return <About />;
      case 'projects': return <Projects />;
      case 'skills': return <Skills />;
    }
  };

  return (
    <div className="app">
      <MatrixBackground />
      <nav className="nav">
        <button
          className={`nav-logo ${page === 'about' ? 'active' : ''}`}
          onClick={() => setPage('about')}
        >
          ~/bikhe
        </button>
        <div className="nav-links">
          <button
            className={`nav-link ${page === 'projects' ? 'active' : ''}`}
            onClick={() => setPage('projects')}
          >
            проекты
          </button>
          <button
            className={`nav-link ${page === 'skills' ? 'active' : ''}`}
            onClick={() => setPage('skills')}
          >
            навыки
          </button>
        </div>
      </nav>
      <main className="main-content">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
