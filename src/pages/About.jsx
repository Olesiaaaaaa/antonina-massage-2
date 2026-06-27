import './About.css'

function About() {
  return (
    <div className="about-page">
      <main className="about-content">
        <div className="about-blocks">
          {/* Блок 1 - Фото */}
          <div className="about-card about-card-photo">
            <img
              src="/images/Antonina4.png"
              alt="Антонина в позе дерева"
              className="about-card-img"
            />
          </div>

          {/* Блок 2 - Фото */}
          <div className="about-card about-card-photo">
            <img
              src="/images/Antonina8.png"
              alt="Антонина в медитации"
              className="about-card-img"
            />
          </div>

          {/* Блок 3 - Фото */}
          <div className="about-card about-card-photo">
            <img
              src="/images/Antonina9.png"
              alt="Антонина"
              className="about-card-img"
            />
          </div>

          {/* Блок 4 - Фото */}
          <div className="about-card about-card-photo">
            <img
              src="/images/Antonina5.png"
              alt="Антонина"
              className="about-card-img"
            />
          </div>

          {/* Блок 5 - Фото */}
          <div className="about-card about-card-photo">
            <img
              src="/images/lymphatic-drainage-massage.jpg"
              alt="Лимфодренажный массаж"
              className="about-card-img"
            />
          </div>

          {/* Блок 6 - Видео */}
          <div className="about-card about-card-video">
            <video
              src="/images/video-banki.mp4"
              className="about-card-video-player"
              controls
              autoPlay
              loop
              muted
              playsInline
            >
              Ваш браузер не поддерживает видео.
            </video>
          </div>
        </div>
      </main>
    </div>
  )
}

export default About
