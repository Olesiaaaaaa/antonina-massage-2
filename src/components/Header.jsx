import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './Header.css'

function Header() {
  const location = useLocation()
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const isActive = (path) => (location.pathname === path ? 'active' : '')

  // Закрытие dropdown при клике вне его
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.nav-dropdown')) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  useEffect(() => {
    setDropdownOpen(false)
  }, [location])

  return (
    <header className="site-header">
      <div className="header-container">
        <Link to="/" className="logo-link">
          <img
            src="/images/leibl.png"
            alt="Логотип Волшебные руки Антонины"
            className="site-label"
          />
        </Link>
        <nav className="main-nav">
          <ul>
            <li>
              <Link to="/translator" className={isActive('/translator')}>
                Переводчик <br />
                <span className="eng-text">(Translator)</span>
              </Link>
            </li>
            <li>
              <Link to="/calendar" className={isActive('/calendar')}>
                Календарь
                <br />
                <span className="eng-text">(Calendar)</span>
              </Link>
            </li>
            <li>
              <Link to="/about" className={isActive('/about')}>
                Обо мне
                <br />
                <span className="eng-text">(About me)</span>
              </Link>
            </li>
            <li className={`nav-dropdown ${dropdownOpen ? 'open' : ''}`}>
              <Link
                to="/massage"
                className={`dropdown-toggle ${isActive('/massage')}`}
              >
                Массаж
                <br />
                <span className="eng-text">(Massage)</span>
              </Link>
              <ul className="dropdown-menu-custom">
                <li>
                  <Link to="/massage#classic">Классический (Classic)</Link>
                </li>
                <li>
                  <Link to="/massage#relax">Релакс-массаж (Relax)</Link>
                </li>
                <li>
                  <Link to="/massage#visceral">Висцеральный (Visceral)</Link>
                </li>
                <li>
                  <Link to="/massage#therapeutic">Лечебный (Therapeutic)</Link>
                </li>
                <li>
                  <Link to="/massage#yumeiho">Юмейхо (Yumeiho)</Link>
                </li>
                <li>
                  <Link to="/massage#percussion">
                    Ударно-динамический (Percussion)
                  </Link>
                </li>
                <li>
                  <Link to="/massage#peeling">Пилинг (Peeling)</Link>
                </li>
                <li>
                  <Link to="/massage#wrapping">Обертывание (Body Wrap)</Link>
                </li>
              </ul>
            </li>
            <li>
              <Link to="/prices" className={isActive('/prices')}>
                Цены <br />
                <span className="eng-text">(Price)</span>
              </Link>
            </li>
            <li>
              <Link to="/contacts" className={isActive('/contacts')}>
                Контакты
                <br />
                <span className="eng-text">(Contacts)</span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
