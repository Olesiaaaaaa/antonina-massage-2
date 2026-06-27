import './Contacts.css'

function Contacts() {
  return (
    <div className="contacts-page">
      <main className="contacts-main">
        <div className="contacts-container">
          <h1 className="contacts-title">
            Контакты
            <br />
            <span className="contacts-subtitle">(Contacts)</span>
          </h1>

          <div className="contacts-card">
            <div className="contact-item">
              <div className="contact-icon">🕐</div>
              <div className="contact-details">
                <h3>
                  Режим работы <span className="eng">(Working Hours)</span>
                </h3>
                <p className="contact-text">
                  Пн–Пт: 10:00 – 20:00
                  <br />
                  Сб: 10:00 – 18:00
                  <br />
                  Вс: выходной
                  <br />
                  <span className="eng-small">
                    Mon–Fri: 10:00 AM – 8:00 PM
                    <br />
                    Sat: 10:00 AM – 6:00 PM · Sun: closed
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="map-container">
            <h2 className="map-title">
              Как меня найти
              <br />
              <span className="map-subtitle">(How to find me)</span>
            </h2>
            <div className="map-wrapper">
              <iframe
                src="https://yandex.ru/map-widget/v1/?ll=30.246611%2C59.970544&masstransit%5BstopId%5D=station__9805910&mode=masstransit&tab=overview&z=12"
                width="100%"
                height="400"
                frameBorder="0"
                allowFullScreen="true"
                loading="lazy"
                title="Яндекс Карта — местоположение"
              ></iframe>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Contacts
