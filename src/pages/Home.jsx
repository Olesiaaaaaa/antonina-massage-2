import './Home.css'

function Home() {
  return (
    <main>
      <section className="hero" id="hero">
        <div className="hero-background">
          <img
            src="/images/yacht.jpg"
            alt=""
            className="hero-bg"
            aria-hidden="true"
          />
        </div>

        <div className="overlay-image">
          <img
            src="/images/Antonina3.png"
            alt="Антонина - мастер профессионального массажа"
            className="antonina-overlay"
          />
        </div>
      </section>
    </main>
  )
}

export default Home
