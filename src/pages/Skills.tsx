import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Backend',
      skills: [
        { name: 'Python', level: 75 },
        { name: 'FastAPI', level: 65 },
        { name: 'REST API', level: 70 },
        { name: 'SQL / Базы данных', level: 55 },
        { name: 'Django', level: 70}
      ],
    },
    {
      title: 'Mobile',
      skills: [
        { name: 'Flutter / Dart', level: 35 },
      ],
    },
    {
      title: 'Инструменты',
      skills: [
        { name: 'Git / GitHub', level: 65 },
        { name: 'Linux / Terminal', level: 80 },
        { name: 'Docker', level: 45 },
        { name: 'CI/CD', level: 40 },
      ],
    },
  ];

  return (
    <div className="skills">
      <h1 className="page-title">Навыки</h1>

      <div className="skills-content">
        {skillCategories.map((category, index) => (
          <div key={index} className="skills-category">
            <h2 className="category-title">{category.title}</h2>
            <div className="skills-list">
              {category.skills.map((skill, skillIndex) => (
                <div key={skillIndex} className="skill-item">
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percent">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div
                      className="skill-progress"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
