import { useState, useEffect } from 'react';
import './Projects.css';

interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

const Projects = () => {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch(
          'https://api.github.com/users/bikhe/repos?per_page=100&sort=updated&type=owner'
        );
        if (!response.ok) throw new Error('Ошибка загрузки');
        const data: GitHubRepo[] = await response.json();
        setRepos(data.filter((repo) => !repo.fork));
      } catch {
        setError('Не удалось загрузить репозитории');
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  return (
    <div className="projects">
      <h1 className="page-title">Мои проекты</h1>

      {loading && <p className="loading">Загрузка репозиториев...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="projects-grid">
          {repos.map((repo) => (
            <div key={repo.name} className="project-card">
              <div className="project-header">
                <h3 className="project-title">{repo.name}</h3>
                {repo.stargazers_count > 0 && (
                  <span className="project-stars">
                    ★ {repo.stargazers_count}
                  </span>
                )}
              </div>
              <p className="project-description">
                {repo.description || 'Без описания'}
              </p>
              <div className="project-tech">
                {repo.language && (
                  <span className="tech-tag">{repo.language}</span>
                )}
                {repo.topics?.slice(0, 5).map((topic) => (
                  <span key={topic} className="tech-tag">{topic}</span>
                ))}
              </div>
              <div className="project-links">
                <a
                  href={repo.html_url}
                  className="project-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub →
                </a>
                {repo.homepage && (
                  <a
                    href={repo.homepage}
                    className="project-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Site →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Projects;
