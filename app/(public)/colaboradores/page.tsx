import styles from './page.module.css'

export const metadata = { title: 'Colaboradores | Agro Plants NOW' }

const developers = [
  { name: 'Eduardo Riberio Lopez', role: 'Front-End Developer', specialties: ['JS', 'PHP', 'HTML', 'CSS'], github: 'https://github.com/Eduardo31-del', linkedin: 'https://linkedin.com/in/eduardoribeiro' },
  { name: 'João Vitor da Silva Oliveira', role: 'Front-End Developer', specialties: ['JS', 'PHP', 'HTML', 'CSS'], github: 'https://github.com/guaxinim-1', linkedin: 'https://linkedin.com/in/guaxinim-1' },
  { name: 'Lucas Santos Pereira de Oliveira', role: 'Full Stack Developer', specialties: ['JS', 'PHP', 'HTML', 'CSS'], github: 'https://github.com/LucasConfortavel', linkedin: 'https://linkedin.com/in/Lucasconfortavel' },
  { name: 'Luiz Fernando Vilalba Queiros Gonçalves', role: 'Back End Developer - Analista de Dados', specialties: ['JS', 'PHP', 'MySQL'], github: 'https://github.com/Luf3r', linkedin: 'https://linkedin.com/in/Luizfernando' },
  { name: 'Paulo Otávio Câmara Rojas', role: 'Full Stack Developer - Analista de Dados', specialties: ['JS', 'PHP', 'HTML', 'CSS', 'MySQL'], github: 'https://github.com/Madarauos', linkedin: 'https://linkedin.com/in/paulootavio' },
  { name: 'Yuri Yochifumi de Lara Maeda', role: 'Full Stack Developer', specialties: ['JS', 'PHP', 'HTML', 'CSS', 'MySQL'], github: 'https://github.com/yuh-maeda', linkedin: 'https://www.linkedin.com/in/yuri-maeda-306551316/' },
  { name: 'Gustavo Francisco Scarton dos Santos', role: 'Front-End Developer', specialties: ['JS', 'PHP', 'HTML', 'CSS', 'MySQL'], github: 'https://github.com/Gustavo65157', linkedin: 'https://linkedin.com/in/Gustavo65157' },
  { name: 'Luã Carlos dos Santos Abreu', role: 'Full Stack Developer', specialties: ['JS', 'PHP', 'HTML', 'CSS', 'MySQL'], github: 'https://github.com/luacarlos', linkedin: 'https://www.linkedin.com/in/lu%C3%A3-carlos-dos-santos-848384333' },
  { name: 'Sabrina Luana de Melo Araújo', role: 'Frontend Developer', specialties: ['JS', 'PHP', 'HTML', 'CSS', 'MySQL'], github: 'https://github.com/SabrinaLuana', linkedin: 'https://www.linkedin.com/in/sabrina-ara%C3%BAjo-921475328/' },
  { name: 'Vinícius Cruz Lopes', role: 'Full Stack Developer', specialties: ['JS', 'PHP', 'HTML', 'CSS', 'MySQL'], github: 'https://github.com/ViniciusCZL', linkedin: 'https://www.linkedin.com/in/vin%C3%ADcius-cruz-lopes-786021190/' },
  { name: 'João Pedro Ramos Corrêa', role: 'DevOps Engineer', specialties: ['JS', 'PHP', 'HTML', 'CSS', 'MySQL'], github: 'https://github.com/joao860', linkedin: 'https://www.linkedin.com/in/joao-pedro404/' },
  { name: 'José Carlos Ferreira da Silva Júnior', role: 'Frontend Developer', specialties: ['JS', 'PHP', 'HTML', 'CSS', 'MySQL'], github: 'https://github.com/juniorsamp4io', linkedin: 'https://www.linkedin.com/in/jos%C3%A9-junior-3867631a3' },
  { name: 'Ezequiel Alves Rocha', role: 'Frontend Developer', specialties: ['JS', 'PHP', 'HTML', 'CSS', 'MySQL'], github: 'https://github.com/eze-alrc', linkedin: 'https://www.linkedin.com/in/ezequiel-alves-rocha-53624b324' },
]

function getInitials(name: string) {
  return name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase()
}

const colors = ['#45734b', '#2b723d', '#3f704d', '#1b5e20', '#388e3c', '#4caf50', '#2e7d32', '#66bb6a']

export default function Colaboradores() {
  return (
    <div className={styles.container}>
      <div className={styles.container_hero}>
        <header className={styles.hero}>
          <h1>Nossa Equipe de Desenvolvimento</h1>
          <p>Conheça os desenvolvedores que tornaram este sistema possível</p>
        </header>
        <section className={styles.thank_you}>
          <h2>Agradecimento Especial</h2>
          <p>
            Somos gratos a cada membro desta equipe talentosa que dedicou tempo, esforço e expertise
            para criar este sistema agrícola. Seu comprometimento com a excelência e trabalho em equipe
            resultou em uma plataforma robusta e eficiente que serve nossa comunidade agrícola.
          </p>
        </section>
      </div>

      <section className={styles.developers_grid}>
        {developers.map((dev, idx) => (
          <div key={idx} className={styles.dev_card}>
            <div className={styles.dev_image_wrapper}>
              <div className={styles.dev_avatar} style={{ background: colors[idx % colors.length] }}>
                <span>{getInitials(dev.name)}</span>
              </div>
              <div className={styles.dev_overlay}>
                <div className={styles.social_links}>
                  <a href={dev.github} target="_blank" rel="noopener noreferrer" className={styles.social_link} aria-label="GitHub">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                    </svg>
                  </a>
                  <a href={dev.linkedin} target="_blank" rel="noopener noreferrer" className={styles.social_link} aria-label="LinkedIn">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                      <rect x="2" y="9" width="4" height="12"/>
                      <circle cx="4" cy="4" r="2"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            <div className={styles.dev_content}>
              <h3 className={styles.dev_name}>{dev.name}</h3>
              <p className={styles.dev_role}>{dev.role}</p>
              <div className={styles.dev_specialties}>
                {dev.specialties.map((s, i) => (
                  <span key={i} className={styles.specialty_tag}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className={styles.tech_stack}>
        <h2>Tecnologias Utilizadas</h2>
        <div className={styles.tech_grid}>
          {['JS', 'PHP', 'HTML', 'CSS', 'MySQL', 'Next.js'].map(t => (
            <div key={t} className={styles.tech_item}>{t}</div>
          ))}
        </div>
      </section>
    </div>
  )
}
