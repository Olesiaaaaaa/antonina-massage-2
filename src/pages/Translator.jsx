import { useState } from 'react'
import './Translator.css'

function Translator() {
  const [sourceText, setSourceText] = useState('')
  const [translatedText, setTranslatedText] = useState('')
  const [sourceLang, setSourceLang] = useState('ru')
  const [targetLang, setTargetLang] = useState('en')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Поддерживаемые языки
  const languages = [
    { code: 'ru', name: 'Русский', en: 'Russian', flag: '🇷🇺' },
    { code: 'en', name: 'Английский', en: 'English', flag: '🇬🇧' },
    { code: 'zh', name: 'Китайский', en: 'Chinese', flag: '🇨🇳' },
    { code: 'ko', name: 'Корейский', en: 'Korean', flag: '🇰🇷' },
    { code: 'tg', name: 'Таджикский', en: 'Tajik', flag: '🇹🇯' },
    { code: 'fi', name: 'Финский', en: 'Finnish', flag: '🇫🇮' },
  ]

  // Перевод текста через MyMemory API
  const handleTranslate = async () => {
    if (!sourceText.trim()) {
      setError('Введите текст для перевода')
      return
    }

    setLoading(true)
    setError('')
    setTranslatedText('')

    try {
      const langPair = `${sourceLang}|${targetLang}`
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        sourceText,
      )}&langpair=${langPair}`

      const response = await fetch(url)
      const data = await response.json()

      if (data.responseStatus === 200 && data.responseData) {
        setTranslatedText(data.responseData.translatedText)
      } else {
        setError('Не удалось перевести. Попробуйте ещё раз.')
      }
    } catch (err) {
      setError('Ошибка соединения. Проверьте интернет.')
    } finally {
      setLoading(false)
    }
  }

  // Поменять языки местами
  const handleSwap = () => {
    setSourceLang(targetLang)
    setTargetLang(sourceLang)
    setSourceText(translatedText)
    setTranslatedText(sourceText)
    setError('')
  }

  // Очистить всё
  const handleClear = () => {
    setSourceText('')
    setTranslatedText('')
    setError('')
  }

  // Перевод по Enter (Ctrl+Enter)
  const handleKeyDown = (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
      handleTranslate()
    }
  }

  return (
    <div className="translator-page">
      <main className="translator-content">
        <div className="translator-container">
          <h1 className="translator-title">
            Переводчик
            <br />
            <span className="translator-subtitle">(Translator)</span>
          </h1>

          <div className="translator-widget">
            {/* Выбор языков */}
            <div className="lang-selector">
              <div className="lang-box">
                <label className="lang-label">
                  С языка <span className="lang-label-en">(From)</span>
                </label>
                <select
                  className="lang-select"
                  value={sourceLang}
                  onChange={(e) => setSourceLang(e.target.value)}
                >
                  {languages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.flag} {lang.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                className="swap-btn"
                onClick={handleSwap}
                aria-label="Поменять языки местами"
                title="Поменять языки местами"
              >
                ⇄
              </button>

              <div className="lang-box">
                <label className="lang-label">
                  На язык <span className="lang-label-en">(To)</span>
                </label>
                <select
                  className="lang-select"
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value)}
                >
                  {languages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.flag} {lang.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Поле ввода */}
            <div className="text-area-wrapper">
              <textarea
                className="text-area source"
                placeholder="Введите текст..."
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                onKeyDown={handleKeyDown}
                rows="5"
              />
              {sourceText && (
                <button
                  className="clear-input-btn"
                  onClick={handleClear}
                  title="Очистить"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Кнопка перевода */}
            <button
              className="translate-btn"
              onClick={handleTranslate}
              disabled={loading}
            >
              {loading ? (
                <span className="loading-spinner">⟳ Перевожу...</span>
              ) : (
                <>
                  Перевести <span className="btn-en">(Translate)</span>
                </>
              )}
            </button>

            {/* Ошибка */}
            {error && <div className="error-message">{error}</div>}

            {/* Результат перевода */}
            {translatedText && (
              <div className="text-area-wrapper result">
                <div className="text-area translated">{translatedText}</div>
              </div>
            )}

            {/* Подсказка */}
            <p className="hint">
              💡 Совет: нажмите <kbd>Ctrl</kbd> + <kbd>Enter</kbd> для быстрого
              перевода
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Translator
