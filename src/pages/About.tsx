import './About.css';

const About = () => {
  return (
    <div className="about">
      <div className="about-header">
        <h1 className="about-name">Иван Бихе | bikhe</h1>
        <p className="about-subtitle">Backend Python developer * ML beginning</p>
        <div className="about-links">
          <a href="https://github.com/bikhe" target="_blank" rel="noopener noreferrer" className="about-link">
            [github]
          </a>
          <a href="https://t.me/krn64nt" target="_blank" rel="noopener noreferrer" className="about-link">
            [telegram]
          </a>
          <a href="mailto:bikhe.i676@gmail.com" className="about-link">
            [email]
          </a>
          <a href="https://vk.com/kernel64dll" target="_blank" rel="noopener noreferrer" className="about-link">
            [vk]
          </a>
        </div>
      </div>

      <div className="about-content">
        <section className="about-section">
          <h2 className="section-title">Я кто?</h2>
          <p className="about-text">
            Junior backend Python developer. В какой то степени владею Dart, C++ и прочим.
          </p>
          <p className="about-text">
            На данный момент обучаюсь по программе 09.03.01 "Информатика и вычислительная техника"
            Профиль: "Анализ данных и машинное обучение" 
          </p>
        </section>

        <section className="about-section">
          <h2 className="section-title">Интересы</h2>
          <div className="interests-grid">
            <div className="interest-item">
              <div className="interest-icon">[ML]</div>
              <h3>Machine Learning</h3>
              <p>а хз чем они занимаются, узнаю - напишу</p>
            </div>
            <div className="interest-item">
              <div className="interest-icon">[AUTO]</div>
              <h3>Автоматизация</h3>
              <p>пишу на досуге скриптики на bash, пытаюсь экономить время</p>
            </div>
            <div className="interest-item">
              <div className="interest-icon">[SELF]</div>
              <h3>Самообразование</h3>
              <p>люблю почитать статейки про новые технологии и применить их на практике</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2 className="section-title">Проекты</h2>
          <div className="mini-projects">
            <a href="https://github.com/bikhe/neighbourhood_server" target="_blank" rel="noopener noreferrer" className="mini-project-link">
              <span className="mini-project-name">neighbourhood_server</span>
              <span className="mini-project-lang">Python / FastAPI</span>
            </a>
            <a href="https://github.com/bikhe/neighbourhood_app" target="_blank" rel="noopener noreferrer" className="mini-project-link">
              <span className="mini-project-name">neighbourhood_app</span>
              <span className="mini-project-lang">Flutter / Dart</span>
            </a>
            <a href="https://github.com/bikhe/feedbackhub" target="_blank" rel="noopener noreferrer" className="mini-project-link">
              <span className="mini-project-name">feedbackhub</span>
              <span className="mini-project-lang">Python</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
