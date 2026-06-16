import { useState } from 'react'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import ScrollReveal from '../components/ScrollReveal'
import ProjectModal from '../components/ProjectModal'
import './VideoPage.css'

const YOUTUBE_BG_EMBED = 'https://www.youtube.com/embed/bLgjHzZNEuM?autoplay=1&mute=1&loop=1&playlist=bLgjHzZNEuM&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&playsinline=1&disablekb=1&fs=0'

const videos = [
  {
    id: 1,
    youtubeId: '8ONGZmKuBC0',
    title: 'TEMPLO FIT CORPORATIVO',
    category: 'Corporativo / Fitness',
    span: '8',
    aspect: '16/9',
    image: 'https://img.youtube.com/vi/8ONGZmKuBC0/maxresdefault.jpg',
    description: 'Video promocional e institucional para Templo Fit, capturando la intensidad, disciplina y dinamismo del entrenamiento de alto rendimiento con secuencias de cámara lenta e iluminación dramática.'
  },
  {
    id: 2,
    youtubeId: 'md2fhOg6RbM',
    title: 'Ink The Garden City 2026 - Rapingacho (Video Official)',
    category: 'Documental / Evento',
    span: '4',
    aspect: '1/1',
    image: 'https://img.youtube.com/vi/md2fhOg6RbM/maxresdefault.jpg',
    description: 'Video oficial para el evento Ink The Garden City 2026, documentando el arte corporal, la cultura del tatuaje y la identidad urbana con un ritmo dinámico.'
  },
  {
    id: 3,
    youtubeId: 'y8sdBbysbO8',
    title: 'AMY PENA   VIDEO 2026 4K',
    category: 'Moda / Promocional',
    span: '4',
    aspect: '1/1',
    image: 'https://img.youtube.com/vi/y8sdBbysbO8/maxresdefault.jpg',
    description: 'Producción de moda de primer nivel en resolución nativa 4K para Amy Peña, destacando tendencias, texturas y dirección de arte con corrección de color cinemática.'
  },
  {
    id: 4,
    youtubeId: 't68_Q711GbM',
    title: 'In site - Real State video 2025',
    category: 'Inmobiliario',
    span: '8',
    aspect: '16/9',
    image: 'https://img.youtube.com/vi/t68_Q711GbM/maxresdefault.jpg',
    description: 'Video de exhibición de bienes raíces de lujo para In Site, mostrando arquitectura, acabados y lifestyle con paneos suaves y tomas de drone estilizadas.'
  },
  {
    id: 5,
    youtubeId: 'q4tJbGsx1vI',
    title: 'Chiflido el Juego (Promotional Video)',
    category: 'Comercial / Spot',
    span: '4',
    aspect: '1/1',
    image: 'https://img.youtube.com/vi/q4tJbGsx1vI/maxresdefault.jpg',
    description: 'Spot comercial promocional de presentación para Chiflido el Juego, combinando animación gráfica, tomas de producto y actuación en set con una narrativa lúdica.'
  },
  {
    id: 6,
    youtubeId: 'ycv5Oqk_6TQ',
    title: 'Chiflido el Juego (Promotional video PT. 2)',
    category: 'Comercial / Spot',
    span: '4',
    aspect: '1/1',
    image: 'https://img.youtube.com/vi/ycv5Oqk_6TQ/maxresdefault.jpg',
    description: 'Segunda parte del spot promocional para Chiflido el Juego, profundizando en la experiencia de juego, diseño de cartas y risas compartidas.'
  },
  {
    id: 7,
    youtubeId: 'vo59jHubZ5U',
    title: 'KALIBRO FT DARAMOLA   DANCE TONIGHT',
    category: 'Video Musical',
    span: '4',
    aspect: '1/1',
    image: 'https://img.youtube.com/vi/vo59jHubZ5U/maxresdefault.jpg',
    description: 'Videoclip musical oficial del tema "Dance Tonight" por Kalibro ft. Daramola. Luces de neón, coreografía rítmica y narrativa nocturna en un entorno urbano.'
  },
  {
    id: 8,
    youtubeId: 'jHUxqJG4uc4',
    title: 'Comunidad Migrante Spot',
    category: 'Comercial / Social',
    span: '8',
    aspect: '16/9',
    image: 'https://img.youtube.com/vi/jHUxqJG4uc4/maxresdefault.jpg',
    description: 'Spot oficial de la campaña Comunidad Migrante, retratando historias de superación personal, identidad cultural y la fuerza colectiva en un formato narrativo íntimo.'
  },
  {
    id: 9,
    youtubeId: 'KkrBFbuT3sA',
    title: 'Comunidad Migrante Micro Documental',
    category: 'Documental',
    span: '4',
    aspect: '1/1',
    image: 'https://img.youtube.com/vi/KkrBFbuT3sA/maxresdefault.jpg',
    description: 'Micro documental de la serie de Comunidad Migrante, explorando la realidad, emociones y el sentido de pertenencia de migrantes a través de entrevistas profundas.'
  },
  {
    id: 10,
    youtubeId: 'OvUwVsF0lCU',
    title: 'Zoal Fashion Video',
    category: 'Moda / Concepto',
    span: '4',
    aspect: '1/1',
    image: 'https://img.youtube.com/vi/OvUwVsF0lCU/maxresdefault.jpg',
    description: 'Video conceptual de moda para Zoal, enfocado en el diseño contemporáneo, el movimiento de telas y el contraste visual de colores.'
  },
  {
    id: 11,
    youtubeId: 'QklvzmeGRf0',
    title: 'Congreso Internacional de Diseño 2023',
    category: 'Cobertura de Evento',
    span: '8',
    aspect: '16/9',
    image: 'https://img.youtube.com/vi/QklvzmeGRf0/maxresdefault.jpg',
    description: 'Resumen oficial del Congreso Internacional de Diseño 2023. Capturando conferencias, talleres y la atmósfera creativa de diseñadores de todo el mundo.'
  },
  {
    id: 12,
    youtubeId: 'UDPDrGUMTz8',
    title: 'Jhonatex Corporative Video',
    category: 'Corporativo / Industrial',
    span: '4',
    aspect: '1/1',
    image: 'https://img.youtube.com/vi/UDPDrGUMTz8/maxresdefault.jpg',
    description: 'Video institucional para la textil Jhonatex, mostrando sus procesos productivos automatizados, maquinaria pesada y la dedicación de su capital humano.'
  },
  {
    id: 13,
    youtubeId: 'ACYy52RK81o',
    title: 'Cooperativa Ambato Video Corporativo',
    category: 'Corporativo',
    span: '4',
    aspect: '1/1',
    image: 'https://img.youtube.com/vi/ACYy52RK81o/maxresdefault.jpg',
    description: 'Institucional para la Cooperativa Ambato, enfatizando el desarrollo financiero de la región, los sueños cumplidos de sus socios y su trayectoria de confianza.'
  },
  {
    id: 14,
    youtubeId: 'RN2VwiEDAKo',
    title: 'Ems Video promocional',
    category: 'Promocional / Comercial',
    span: '4',
    aspect: '1/1',
    image: 'https://img.youtube.com/vi/RN2VwiEDAKo/maxresdefault.jpg',
    description: 'Promocional de alta energía para la marca EMS, combinando transiciones rápidas, efectos especiales y postproducción de audio dinámica.'
  },
  {
    id: 15,
    youtubeId: '5OLN4ilF1JI',
    title: 'Comunidad Migrante Spot 3',
    category: 'Comercial / Social',
    span: '12',
    aspect: '16/9',
    image: 'https://img.youtube.com/vi/5OLN4ilF1JI/maxresdefault.jpg',
    description: 'Tercer spot para la campaña Comunidad Migrante, que cierra la trilogía con testimonios inspiradores y un enfoque cinematográfico de alto nivel emocional.'
  }
]

export default function VideoPage() {
  const [modalProject, setModalProject] = useState(null)

  return (
    <PageTransition>
      <main className="video-page">
        {/* Cinematic Video Hero Header */}
        <section className="video-hero">
          <div className="video-hero__video-wrap">
            <iframe
              src={YOUTUBE_BG_EMBED}
              className="video-hero__video-iframe"
              allow="autoplay; encrypted-media"
              allowFullScreen={false}
              title="Mango Films Video Page Background"
              frameBorder="0"
            />
            <div className="video-hero__video-overlay" />
            <div className="video-hero__video-gradient" />
          </div>

          <div className="video-hero__content container-main">
            <ScrollReveal>
              <div className="video-hero__portfolio-box">
                <span className="video-portfolio-title">Video Portfolio</span>
                <div className="scroll-indicator-sub">
                  <svg className="arrow-down-icon" viewBox="0 0 24 24" width="14" height="14">
                    <path d="M12 5v14M19 12l-7 7-7-7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                  <span>scroll</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Bento Grid */}
        <section className="video-grid">
          <div className="video-grid__inner">
            {videos.map((v, i) => (
              <ScrollReveal
                key={v.id}
                delay={i * 0.08}
                className={`video-grid__item video-grid__item--span-${v.span}`}
              >
                <motion.div
                  className="video-card"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setModalProject(v)}
                  style={{ aspectRatio: v.aspect }}
                >
                  <img 
                    src={v.image} 
                    alt={v.title} 
                    loading="lazy"
                    onLoad={(e) => {
                      // Si YouTube no tiene maxresdefault.jpg, devuelve una imagen gris de 120x90 px con status 200.
                      // Verificamos si el ancho natural es 120px para forzar el fallback a hqdefault.jpg
                      if (e.target.naturalWidth === 120 && !e.target.src.includes('hqdefault.jpg')) {
                        e.target.src = `https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg`;
                      }
                    }}
                    onError={(e) => {
                      if (!e.target.src.includes('hqdefault.jpg')) {
                        e.target.src = `https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg`;
                      }
                    }}
                  />
                  <div className="video-card__overlay">
                    <span className="text-label-sm" style={{ color: 'var(--primary)', marginBottom: 8 }}>{v.category}</span>
                    <h3 className="text-headline-mobile" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{v.title}</h3>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </main>

      <ProjectModal
        isOpen={!!modalProject}
        onClose={() => setModalProject(null)}
        project={modalProject}
      />
    </PageTransition>
  )
}
