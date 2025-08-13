import React from 'react';
import './projects.css';
import portfolioImage from '../assets/porfolio.png';
import spedocity from '../assets/Spedocity.png';
import Azelic from '../assets/azelic.png';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const galleryImages = [
  require('../assets/meerise certi.jpg'),
  require('../assets/meerise.jpg'),
  require('../assets/profile.jpg'),
  require('../assets/tcstechbytes.jpg'),
  require('../assets/womens day awardee.jpg'),
  require('../assets/best out.jpg'),


  // Add more if needed
];

const projectList = [
  {
    title: 'Spedocity',
    description: 'A Django-based platform which supports logistics and Home shifting.',
    technologies: ['Django', 'SQLite', 'CSS'],
    github: 'https://github.com/azelictechnologies/TG',
    demo: '',
    image: spedocity,
  },
  {
    title: 'Portfolio Website',
    description: 'A portfolio developed by using ReactJs. This very site built using React and styled with CSS.',
    technologies: ['ReactJS', 'CSS', 'FontAwesome'],
    github: 'https://github.com/SahanaG2003/portfolio',
    demo: '',
    image: portfolioImage,
  },
  {
    title: 'Azelic Technologies',
    description: 'A Startup company website, which offers IT end to end services.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    github: 'https://github.com/azelictechnologies/Azelic_Technologies',
    demo: 'https://yourdemo.com/iv-monitor',
    image: Azelic,
  },
  {
    title: 'IV Bag Monitoring System',
    description: 'A real-time IV fluid monitoring web app using Flask and Arduino.',
    technologies: ['Flask', 'MySQL', 'Socket.IO', 'Arduino'],
    github: 'https://github.com/SahanaG2003/iv-monitor',
    demo: 'https://yourdemo.com/iv-monitor',
    image: portfolioImage,
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2 className="section-title">My Projects</h2>

      {/* Project Cards Slider */}
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={2}
        spaceBetween={30}
        loop={true}
        freeMode={true} 
        speed={3000} 
        autoplay={{ delay: 0, disableOnInteraction: false }}
        pagination={{ clickable: false }}
        className="projects-container"
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {projectList.map((project, index) => (
          <SwiperSlide key={index}>
            <div className="project-card">
              <img src={project.image} alt={project.title} />
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="tech-stack">
                  {project.technologies.map((tech, i) => (
                    <li key={i}>{tech}</li>
                  ))}
                </ul>
                <div className="project-links">
                  {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
                  {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer">Live Demo</a>}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Gallery Section Slider */}
      <h3 className="gallery-title">Photo Gallery</h3>
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={4}
        spaceBetween={6}
        loop={true}
        freeMode={true} 
        speed={3000}  
        autoplay={{ delay: 0, disableOnInteraction: false }}
        pagination={{ clickable: false }}
        className="gallery-container"
        breakpoints={{
          480: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
        }}
      >
        {galleryImages.map((img, i) => (
          <SwiperSlide key={i}>
            <img src={img} alt={`Gallery ${i + 1}`} className="gallery-image" />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default Projects;
