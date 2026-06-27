import { useState } from 'react'
import './Calendar.css'

function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDay, setSelectedDay] = useState(null)

  // Названия месяцев (русский / английский)
  const months = [
    { ru: 'Январь', en: 'January' },
    { ru: 'Февраль', en: 'February' },
    { ru: 'Март', en: 'March' },
    { ru: 'Апрель', en: 'April' },
    { ru: 'Май', en: 'May' },
    { ru: 'Июнь', en: 'June' },
    { ru: 'Июль', en: 'July' },
    { ru: 'Август', en: 'August' },
    { ru: 'Сентябрь', en: 'September' },
    { ru: 'Октябрь', en: 'October' },
    { ru: 'Ноябрь', en: 'November' },
    { ru: 'Декабрь', en: 'December' },
  ]

  // Дни недели (Пн-Вс)
  const weekDays = [
    { ru: 'Пн', en: 'Mon' },
    { ru: 'Вт', en: 'Tue' },
    { ru: 'Ср', en: 'Wed' },
    { ru: 'Чт', en: 'Thu' },
    { ru: 'Пт', en: 'Fri' },
    { ru: 'Сб', en: 'Sat' },
    { ru: 'Вс', en: 'Sun' },
  ]

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  // Количество дней в месяце
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  // Первый день месяца (0=Вс, 1=Пн, ..., 6=Сб)
  // Преобразуем так, чтобы Пн = 0, Вт = 1, ..., Вс = 6
  const firstDay = (new Date(year, month, 1).getDay() + 6) % 7

  // Предыдущий месяц
  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
    setSelectedDay(null)
  }

  // Следующий месяц
  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
    setSelectedDay(null)
  }

  // Сегодняшний день
  const today = new Date()
  const isToday = (day) =>
    day === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear()

  // Проверка: день в прошлом?
  const isPastDay = (day) => {
    const dayDate = new Date(year, month, day)
    const todayStart = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
    )
    return dayDate < todayStart
  }

  // Клик по дню
  const handleDayClick = (day) => {
    if (!isPastDay(day)) {
      setSelectedDay(day)
    }
  }

  // Генерация ячеек календаря
  const calendarCells = []
  // Пустые ячейки до первого дня месяца
  for (let i = 0; i < firstDay; i++) {
    calendarCells.push(
      <div key={`empty-${i}`} className="calendar-cell empty"></div>,
    )
  }
  // Дни месяца
  for (let day = 1; day <= daysInMonth; day++) {
    const past = isPastDay(day)
    const todayCell = isToday(day)
    const selected = selectedDay === day

    calendarCells.push(
      <div
        key={day}
        className={`calendar-cell ${past ? 'past' : ''} ${todayCell ? 'today' : ''} ${selected ? 'selected' : ''}`}
        onClick={() => handleDayClick(day)}
      >
        {day}
      </div>,
    )
  }

  return (
    <div className="calendar-page">
      <main className="calendar-content">
        <div className="calendar-container">
          <div className="calendar-widget">
            {/* Навигация по месяцам */}
            <div className="calendar-header">
              <button
                className="nav-btn"
                onClick={prevMonth}
                aria-label="Предыдущий месяц"
              >
                ‹
              </button>
              <div className="month-year">
                <div className="month-name">{months[month].ru}</div>
                <div className="month-name-en">{months[month].en}</div>
                <div className="year-name">{year}</div>
              </div>
              <button
                className="nav-btn"
                onClick={nextMonth}
                aria-label="Следующий месяц"
              >
                ›
              </button>
            </div>

            {/* Дни недели */}
            <div className="weekdays">
              {weekDays.map((d, i) => (
                <div key={i} className={`weekday ${i >= 5 ? 'weekend' : ''}`}>
                  <span className="weekday-ru">{d.ru}</span>
                  <span className="weekday-en">{d.en}</span>
                </div>
              ))}
            </div>

            {/* Дни месяца */}
            <div className="days-grid">{calendarCells}</div>

            {/* Информация о выбранном дне */}
            {selectedDay && (
              <div className="selected-info">
                <p className="selected-text">
                  Вы выбрали:{' '}
                  <strong>
                    {selectedDay} {months[month].ru}
                  </strong>
                  <span className="selected-en">
                    (You selected: {selectedDay} {months[month].en})
                  </span>
                </p>
                <a href="tel:+79232344837" className="book-btn">
                  📞 Записаться
                </a>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default Calendar
