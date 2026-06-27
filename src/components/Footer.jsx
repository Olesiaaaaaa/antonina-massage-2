import './Footer.css'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-column">
          <h4>
            Волшебные руки Антонины
            <br />
            (Antonina's Magic Hands)
          </h4>
          <p>
            Профессиональный массаж для вашего здоровья, глубокого расслабления
            и гармонии тела.
            <br />
            (Professional massage for your health, deep relaxation and body
            harmony.)
          </p>
        </div>

        <div className="footer-column">
          <h4>
            Контакты <br />
            (Contacts)
          </h4>
          <ul className="footer-contacts">
            <li>
              📞 <a href="tel:+79232344837">+7 (923) 234-48-37</a>
            </li>
            <li>
              ✉️
              <a href="mailto:Yakubova.antonina@mail.ru" className="email-link">
                Yakubova.antonina@mail.ru
              </a>
            </li>
            <li>
              📍 г.Санкт-Петербург, метро Старая Деревня (7 минут от метро),
              SPA- салон, оздоровительный центр.
              <br />
              (St. Petersburg)
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Волшебные руки Антонины. Все права защищены.</p>
      </div>
    </footer>
  )
}

export default Footer
