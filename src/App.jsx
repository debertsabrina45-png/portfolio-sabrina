
import './App.css'

function App() {
  const skills = [
    {
      title: 'Développement web',
      items: [
        'HTML',
        'CSS',
        'JavaScript',
        'React',
        'Angular',
        'PHP',
        'Node.js',
        'Express',
        'API REST',
      ],
    },
    {
      title: 'Bases de données',
      items: ['MySQL', 'MongoDB', 'Sequelize'],
    },
    {
      title: 'Outils de développement',
      items: [
        'Visual Studio Code',
        'Terminal',
        'Git',
        'GitHub',
        'npm',
      ],
    },
    {
      title: 'Bureautique et navigation',
      items: [
        'Microsoft Word',
        'OpenOffice',
        'Navigateurs web',
      ],
    },
  ]

  const projects = [
    {
      number: '01',
      title: 'Trouve ton artisan',
      description:
        'Projet web réalisé dans le cadre de ma formation. Développement d’une application permettant de rechercher des artisans, avec une interface React et une API connectée à une base de données MySQL.',
      technologies: 'React · Node.js · Express · MySQL · Sequelize',
      githubUrl:
        'https://github.com/debertsabrina45-png/Trouve-ton-artisan',
    },
    {
      number: '02',
      title: 'Le Carnet Gourmand',
      description:
        'Création d’un site web de recettes de cuisine avec un formulaire interactif de commentaires, une validation des champs et la possibilité de supprimer les commentaires.',
      technologies: 'HTML · CSS · JavaScript',
      githubUrl:
        'https://github.com/debertsabrina45-png/Le-carnet-gourmand',
    },
  ]

  const experiences = [
    {
      title: 'Agent d’entretien',
      company: 'BS Anjou · Beauvais',
      period: 'Avril 2026 à mai 2026',
      description:
        'Nettoyage de locaux, entretien des sols et des surfaces, nettoyage des sanitaires et utilisation de matériel professionnel.',
    },
    {
      title: 'Factrice',
      company: 'La Poste',
      period: 'Janvier 2024 à décembre 2026',
      description: 'Distribution du courrier et des colis.',
    },
    {
      title: 'Manutentionnaire',
      company: 'Saverglass · Feuquières',
      period: 'Juin 2025',
      description:
        'Contrôle qualité, manutention et respect des consignes.',
    },
    {
      title: 'Préparatrice polyvalente',
      company: 'Dépôt Bingo · Oursel-Maison',
      period: 'Novembre 2024 à janvier 2025',
      description:
        'Préparation polyvalente et réalisation des tâches confiées.',
    },
    {
      title: 'Employée libre-service',
      company: 'C&A · Beauvais',
      period: 'Octobre 2024',
      description: 'Mise en rayon et réapprovisionnement des produits.',
    },
    {
      title: 'Vendeuse',
      company: 'Relay Mondial · Aéroport de Tillé',
      period: 'Août 2024 à septembre 2024',
      description: 'Accueil, conseil et service auprès des clients.',
    },
    {
      title: 'Employée de commerce',
      company: 'Carrefour City · Milly-sur-Thérain',
      period: 'Juin 2023 à juillet 2023',
      description:
        'Encaissement, inventaire, réapprovisionnement et accueil des clients.',
    },
    {
      title: 'Préparatrice de commandes',
      company: 'Dispeo · Beauvais',
      period: 'Février 2023 à mai 2023',
      description: 'Préparation, contrôle et emballage des commandes.',
    },
    {
      title: 'Manutentionnaire',
      company: 'Kiabi · Beauvais',
      period: 'Février 2023',
      description: 'Contrôle qualité, rangement et pliage de vêtements.',
    },
    {
      title: 'Préparatrice de commandes',
      company: 'Sogiphar · Grandvilliers',
      period: 'Janvier 2023',
      description: 'Préparation et contrôle des commandes.',
    },
    {
      title: 'Équipière polyvalente',
      company: 'McDonald’s · Grandvilliers',
      period: 'Mars 2022 à décembre 2022',
      description:
        'Préparation des produits, service et accueil des clients.',
    },
  ]

  return (
    <>
      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#accueil" className="logo">
          SD<span>.</span>
        </a>

        <nav>
          <a href="#accueil">Accueil</a>
          <a href="#apropos">À propos</a>
          <a href="#competences">Compétences</a>
          <a href="#projets">Projets</a>
          <a href="#experience">Expériences</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        {/* ACCUEIL */}
        <section className="hero" id="accueil">
          <div className="hero-content">
            <p className="intro">BONJOUR, JE SUIS</p>

            <h1>
              Sabrina <span>Debert</span>
            </h1>

            <h2>Développeuse web et web mobile en formation</h2>

            <p className="description">
              Passionnée par le développement web, je développe
              progressivement mes compétences pour concevoir
              des sites web et des applications modernes.
            </p>

            <div className="hero-buttons">
              <a href="#projets" className="btn-primary">
                Découvrir mes projets
              </a>

              <a href="#contact" className="btn-secondary">
                Me contacter
              </a>

              <a
                href="/CV-Sabrina-Debert.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Voir mon CV
              </a>

              <a
                href="/CV-Sabrina-Debert.pdf"
                download="CV-Sabrina-Debert.pdf"
                className="btn-secondary"
              >
                Télécharger mon CV
              </a>
            </div>
          </div>

          {/* PHOTO : À AJOUTER EN DERNIÈRE ÉTAPE */}
          <div className="hero-image">
            <div className="photo-placeholder">
              <span>SD</span>
              <p>Photo à venir</p>
            </div>
          </div>
        </section>

        {/* À PROPOS */}
        <section id="apropos" className="about section">
          <p className="section-subtitle">QUI SUIS-JE ?</p>

          <h2>À propos de moi</h2>

          <div className="about-content">
            <p>
              Je m'appelle Sabrina Debert et je suis actuellement
              en formation de développeuse web et web mobile
              au Centre Européen de Formation.
            </p>

            <p>
              Au cours de ma formation, j'apprends à concevoir
              et développer des sites web et des applications.
              Je travaille notamment avec HTML, CSS, JavaScript,
              PHP et différents outils de développement.
            </p>

            <p>
              Je souhaite continuer à progresser, développer
              mes compétences à travers des projets concrets
              et effectuer un stage dans le domaine du développement web.
            </p>
          </div>
        </section>

        {/* COMPÉTENCES */}
        <section id="competences" className="skills section">
          <p className="section-subtitle">MON SAVOIR-FAIRE</p>

          <h2>Mes compétences</h2>

          <p className="section-description">
            Les technologies et les outils que j'étudie et que
            je pratique pendant ma formation.
          </p>

          <div className="skills-grid">
            {skills.map((skill) => (
              <article className="skill-card" key={skill.title}>
                <h3>{skill.title}</h3>

                <ul>
                  {skill.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* PROJETS */}
        <section id="projets" className="projects section">
          <p className="section-subtitle">MES RÉALISATIONS</p>

          <h2>Mes projets</h2>

          <p className="section-description">
            Découvrez les projets réalisés dans le cadre
            de ma formation en développement web.
          </p>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <span className="project-number">
                  {project.number}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies}
                </div>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-github"
                >
                  Voir le code sur GitHub →
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* EXPÉRIENCES */}
        <section id="experience" className="experience section">
          <p className="section-subtitle">MON PARCOURS</p>

          <h2>Expériences professionnelles</h2>

          <p className="section-description">
            Mes différentes expériences m'ont permis de développer
            mon autonomie, mon organisation, ma polyvalence et mon
            sens du travail en équipe.
          </p>

          <div className="experience-grid">
            {experiences.map((experience, index) => (
              <article
                className="experience-card"
                key={`${experience.title}-${experience.company}-${index}`}
              >
                <h3>{experience.title}</h3>

                <p className="company">{experience.company}</p>

                <p className="period">{experience.period}</p>

                <p>{experience.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact section">
          <p className="section-subtitle">RESTONS EN CONTACT</p>

          <h2>Me contacter</h2>

          <p className="section-description">
            Vous souhaitez échanger avec moi au sujet d'un stage
            ou d'une opportunité professionnelle ?
            N'hésitez pas à me contacter.
          </p>

          <a
            href="mailto:Debertsabrina45@gmail.com"
            className="btn-primary"
          >
            M'envoyer un e-mail
          </a>
        </section>
      </main>

      {/* PIED DE PAGE */}
      <footer>
        <p>© 2026 Sabrina Debert · Portfolio</p>

        <a href="#accueil">Retour en haut ↑</a>
      </footer>
    </>
  )
}

export default App
