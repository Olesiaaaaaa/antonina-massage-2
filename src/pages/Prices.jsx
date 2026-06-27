import './Prices.css'

function Prices() {
  return (
    <div className="prices-page">
      <main className="prices-content">
        <div className="prices-container">
          <h1 className="prices-title">Цены (Price)</h1>

          <div className="prices-list">
            {/* Классический массаж */}
            <div className="price-item">
              <div className="price-header">
                <h3>Классический массаж</h3>
                <span className="price-category">(Classic Massage)</span>
              </div>
              <div className="price-row">
                <span className="service-name">30 минут (30 min)</span>
                <span className="service-dots"></span>
                <span className="service-price">2 500 ₽</span>
              </div>
              <div className="price-row">
                <span className="service-name">60 минут (60 min)</span>
                <span className="service-dots"></span>
                <span className="service-price">4 000 ₽</span>
              </div>
              <div className="price-row">
                <span className="service-name">90 минут (90 min)</span>
                <span className="service-dots"></span>
                <span className="service-price">5 500 ₽</span>
              </div>
            </div>

            {/* Релакс-массаж */}
            <div className="price-item">
              <div className="price-header">
                <h3>Релакс-массаж</h3>
                <span className="price-category">(Relax Massage)</span>
              </div>
              <div className="price-row">
                <span className="service-name">60 минут (60 min)</span>
                <span className="service-dots"></span>
                <span className="service-price">4 500 ₽</span>
              </div>
              <div className="price-row">
                <span className="service-name">90 минут (90 min)</span>
                <span className="service-dots"></span>
                <span className="service-price">6 000 ₽</span>
              </div>
            </div>

            {/* Висцеральный массаж */}
            <div className="price-item">
              <div className="price-header">
                <h3>Висцеральный массаж</h3>
                <span className="price-category">(Visceral Massage)</span>
              </div>
              <div className="price-row">
                <span className="service-name">60 минут (60 min)</span>
                <span className="service-dots"></span>
                <span className="service-price">5 000 ₽</span>
              </div>
            </div>

            {/* Лечебный массаж */}
            <div className="price-item">
              <div className="price-header">
                <h3>Лечебный массаж</h3>
                <span className="price-category">(Therapeutic Massage)</span>
              </div>
              <div className="price-row">
                <span className="service-name">60 минут (60 min)</span>
                <span className="service-dots"></span>
                <span className="service-price">5 500 ₽</span>
              </div>
              <div className="price-row">
                <span className="service-name">90 минут (90 min)</span>
                <span className="service-dots"></span>
                <span className="service-price">7 500 ₽</span>
              </div>
            </div>

            {/* Юмейхо */}
            <div className="price-item">
              <div className="price-header">
                <h3>Юмейхо</h3>
                <span className="price-category">(Yumeiho)</span>
              </div>
              <div className="price-row">
                <span className="service-name">90 минут (90 min)</span>
                <span className="service-dots"></span>
                <span className="service-price">7 000 ₽</span>
              </div>
            </div>

            {/* Ударно-динамический массаж */}
            <div className="price-item">
              <div className="price-header">
                <h3>Ударно-динамический массаж</h3>
                <span className="price-category">(Percussion Massage)</span>
              </div>
              <div className="price-row">
                <span className="service-name">30 минут (30 min)</span>
                <span className="service-dots"></span>
                <span className="service-price">3 000 ₽</span>
              </div>
              <div className="price-row">
                <span className="service-name">60 минут (60 min)</span>
                <span className="service-dots"></span>
                <span className="service-price">5 000 ₽</span>
              </div>
            </div>

            {/* Пилинг лица */}
            <div className="price-item">
              <div className="price-header">
                <h3>Пилинг лица</h3>
                <span className="price-category">(Face Peeling)</span>
              </div>
              <div className="price-row">
                <span className="service-name">
                  Поверхностный пилинг (Superficial)
                </span>
                <span className="service-dots"></span>
                <span className="service-price">2 500 ₽</span>
              </div>
              <div className="price-row">
                <span className="service-name">Срединный пилинг (Medium)</span>
                <span className="service-dots"></span>
                <span className="service-price">3 500 ₽</span>
              </div>
              <div className="price-row">
                <span className="service-name">Глубокий пилинг (Deep)</span>
                <span className="service-dots"></span>
                <span className="service-price">4 500 ₽</span>
              </div>
            </div>

            {/* Пилинг тела */}
            <div className="price-item">
              <div className="price-header">
                <h3>Пилинг тела</h3>
                <span className="price-category">(Body Peeling)</span>
              </div>
              <div className="price-row">
                <span className="service-name">
                  Пилинг всего тела (Full Body)
                </span>
                <span className="service-dots"></span>
                <span className="service-price">3 500 ₽</span>
              </div>
            </div>

            {/* Обёртывание */}
            <div className="price-item">
              <div className="price-header">
                <h3>Обёртывание</h3>
                <span className="price-category">(Body Wrap)</span>
              </div>
              <div className="price-row">
                <span className="service-name">
                  Шоколадное обёртывание (Chocolate)
                </span>
                <span className="service-dots"></span>
                <span className="service-price">4 000 ₽</span>
              </div>
              <div className="price-row">
                <span className="service-name">
                  Водорослевое обёртывание (Algae)
                </span>
                <span className="service-dots"></span>
                <span className="service-price">4 500 ₽</span>
              </div>
              <div className="price-row">
                <span className="service-name">Грязевое обёртывание (Mud)</span>
                <span className="service-dots"></span>
                <span className="service-price">4 000 ₽</span>
              </div>
            </div>
          </div>

          <div className="prices-footer">
            <p className="contact-note">
              📞 Запись по телефону:
              <br />
              <a href="tel:+79232344837">+7 (923) 234-48-37</a>
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Prices
