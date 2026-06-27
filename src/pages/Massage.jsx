import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import './Massage.css'

function Massage() {
  const location = useLocation()

  // Открываем нужный пункт аккордеона по якорю из URL
  useEffect(() => {
    const hash = location.hash.replace('#', '')
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
          const button = element.querySelector('.accordion-button')
          const collapse = element.querySelector('.accordion-collapse')
          if (button && collapse) {
            button.classList.remove('collapsed')
            collapse.classList.add('show')
          }
        }
      }, 300)
    }
  }, [location])

  return (
    <div className="massage-page">
      <main className="massage-main">
        <div className="massage-container">
          <h1 className="massage-title">
            Виды массажа
            <br />
            <span className="massage-subtitle">(Types of Massage)</span>
          </h1>

          <p className="massage-intro">
            Нажмите на любой вид массажа, чтобы узнать подробнее о процедуре.
            <br />
            <span className="eng-small">
              Click on any type of massage to learn more about the procedure.
            </span>
          </p>

          {/* BOOTSTRAP ACCORDION */}
          <div className="accordion" id="massageAccordion">
            {/* 1. КЛАССИЧЕСКИЙ */}
            <div className="accordion-item" id="classic">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseClassic"
                >
                  <span className="massage-number">01</span>
                  Классический массаж
                  <span className="eng-badge">(Classic Massage)</span>
                </button>
              </h2>
              <div
                id="collapseClassic"
                className="accordion-collapse collapse"
                data-bs-parent="#massageAccordion"
              >
                <div className="accordion-body">
                  <div className="massage-content">
                    <div className="massage-photo">
                      <img
                        src="/images/classic-massage.jpg"
                        alt="Классический массаж"
                        className="massage-img"
                      />
                    </div>
                    <article className="massage-description classic-desc">
                      <p>
                        Классический массаж применяется как для профилактики
                        различных заболеваний, так и в составе комплексной
                        терапии. Он улучшает кровообращение, снимает мышечное
                        напряжение, уменьшает боли в спине и шее, помогает
                        справиться со стрессом, бессонницей и хронической
                        усталостью. Регулярные процедуры укрепляют иммунитет и
                        повышают общий тонус организма.
                        <span className="eng-small">
                          (Classic massage is used both for preventing various
                          health conditions and as part of comprehensive
                          therapy. It improves blood circulation, relieves
                          muscle tension, reduces back and neck pain, helps
                          manage stress, insomnia, and chronic fatigue. Regular
                          sessions strengthen the immune system and enhance
                          overall body tone.)
                        </span>
                      </p>
                      <p>
                        Благодаря универсальности и мягкому воздействию
                        классический массаж подходит практически каждому — от
                        молодых спортсменов до пожилых людей. Это идеальный
                        способ позаботиться о своём теле, подарить себе минуты
                        глубокого расслабления и вернуться к повседневным делам
                        с новыми силами.
                        <span className="eng-small">
                          (Thanks to its versatility and gentle approach,
                          classic massage is suitable for virtually everyone —
                          from young athletes to elderly people. It's an ideal
                          way to take care of your body, give yourself moments
                          of deep relaxation, and return to daily activities
                          with renewed energy.)
                        </span>
                      </p>
                    </article>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. РЕЛАКС */}
            <div className="accordion-item" id="relax">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseRelax"
                >
                  <span className="massage-number">02</span>
                  Релакс-массаж
                  <span className="eng-badge">(Relaxation Massage)</span>
                </button>
              </h2>
              <div
                id="collapseRelax"
                className="accordion-collapse collapse"
                data-bs-parent="#massageAccordion"
              >
                <div className="accordion-body">
                  <div className="massage-content">
                    <div className="massage-photo">
                      <img
                        src="/images/relax-massage.jpg"
                        alt="Релакс-массаж"
                        className="massage-img"
                      />
                    </div>
                    <article className="massage-description relax-desc">
                      <p>
                        Релакс-массаж — это мягкая и расслабляющая техника,
                        созданная для глубокого снятия напряжения и
                        восстановления душевного равновесия. В отличие от
                        интенсивных видов массажа, здесь используются плавные,
                        медленные движения, которые мягко воздействуют на
                        поверхностные слои мышц, позволяя телу постепенно
                        отпустить накопленный стресс.
                        <span className="eng-small">
                          (Relaxation massage is a gentle and soothing technique
                          designed for deep tension relief and restoration of
                          inner balance.)
                        </span>
                      </p>
                      <p>
                        Релакс-массаж помогает снять мышечные зажимы, уменьшить
                        тревожность и улучшить качество сна. Это идеальный выбор
                        для тех, кто хочет подарить себе время настоящего
                        отдыха, восстановить силы и вернуться к жизни в
                        состоянии лёгкости и гармонии.
                        <span className="eng-small">
                          (Relaxation massage helps relieve muscle tension,
                          reduce anxiety, and improve sleep quality.)
                        </span>
                      </p>
                    </article>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. ВИСЦЕРАЛЬНЫЙ */}
            <div className="accordion-item" id="visceral">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseVisceral"
                >
                  <span className="massage-number">03</span>
                  Висцеральный массаж
                  <span className="eng-badge">(Visceral Massage)</span>
                </button>
              </h2>
              <div
                id="collapseVisceral"
                className="accordion-collapse collapse"
                data-bs-parent="#massageAccordion"
              >
                <div className="accordion-body">
                  <div className="massage-content">
                    <div className="massage-photo">
                      <img
                        src="/images/visceral-massage.jpg"
                        alt="Висцеральный массаж"
                        className="massage-img"
                      />
                    </div>
                    <article className="massage-description visceral-desc">
                      <p>
                        Висцеральный массаж помогает уменьшить чувство тяжести в
                        животе, наладить пищеварение, избавиться от вздутия и
                        запоров, снять хронические боли в спине и пояснице.
                        <span className="eng-small">
                          (Visceral massage helps reduce abdominal heaviness,
                          improve digestion, relieve bloating and constipation,
                          and ease chronic back and lower back pain.)
                        </span>
                      </p>
                      <p>
                        Благодаря комплексному воздействию на организм,
                        висцеральный массаж рекомендуется как часть общей
                        оздоровительной программы.
                        <span className="eng-small">
                          (Thanks to its complex effect on the body, visceral
                          massage is recommended as part of an overall wellness
                          program.)
                        </span>
                      </p>
                    </article>
                  </div>
                </div>
              </div>
            </div>

            {/* 4. ЛЕЧЕБНЫЙ */}
            <div className="accordion-item" id="therapeutic">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseTherapeutic"
                >
                  <span className="massage-number">04</span>
                  Лечебный массаж и промывание кишечника
                  <span className="eng-badge">
                    (Therapeutic & Colon Hydrotherapy)
                  </span>
                </button>
              </h2>
              <div
                id="collapseTherapeutic"
                className="accordion-collapse collapse"
                data-bs-parent="#massageAccordion"
              >
                <div className="accordion-body">
                  <div className="massage-content">
                    <div className="massage-photo">
                      <img
                        src="/images/therapeutic massage-bowel cleansing.png"
                        alt="Лечебный массаж и промывание кишечника"
                        className="massage-img"
                      />
                    </div>
                    <article className="massage-description therapeutic-desc">
                      <p>
                        Промывание кишечника представляет собой бережную
                        процедуру очищения толстой кишки с помощью тёплой
                        очищенной воды.
                        <span className="eng-small">
                          (Colon cleansing is a gentle procedure for purifying
                          the large intestine using warm purified water.)
                        </span>
                      </p>
                      <p>
                        В сочетании с лечебным массажем достигается двойной
                        эффект: механическое очищение кишечника дополняется
                        улучшением кровообращения, снятием спазмов и
                        восстановлением естественной перистальтики.
                        <span className="eng-small">
                          (Combined with therapeutic massage, a double effect is
                          achieved: mechanical cleansing is complemented by
                          improved blood circulation and relief of spasms.)
                        </span>
                      </p>
                    </article>
                  </div>
                </div>
              </div>
            </div>

            {/* 5. ЮМЕЙХО */}
            <div className="accordion-item" id="yumeiho">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseYumeiho"
                >
                  <span className="massage-number">05</span>
                  Японский массаж Юмейхо
                  <span className="eng-badge">(Japanese Yumeiho)</span>
                </button>
              </h2>
              <div
                id="collapseYumeiho"
                className="accordion-collapse collapse"
                data-bs-parent="#massageAccordion"
              >
                <div className="accordion-body">
                  <div className="massage-content">
                    <div className="massage-photo">
                      <img
                        src="/images/Japanese-massage (yumeiho).png"
                        alt="Японский массаж Юмейхо"
                        className="massage-img"
                      />
                    </div>
                    <article className="massage-description yumeiho-desc">
                      <p>
                        Основой техники является мягкое воздействие на суставы,
                        мышцы и связки, направленное на устранение перекосов
                        таза и искривлений позвоночника.
                        <span className="eng-small">
                          (The basis of the technique is gentle manipulation of
                          joints, muscles, and ligaments, aimed at eliminating
                          pelvic tilts and spinal curvatures.)
                        </span>
                      </p>
                      <p>
                        Особое внимание в Юмейхо уделяется выравниванию таза —
                        именно его смещение, по мнению восточных целителей,
                        является причиной большинства проблем со здоровьем.
                        <span className="eng-small">
                          (Special attention in Yumeiho is given to pelvic
                          alignment — according to Eastern healers, its
                          displacement is the cause of most health problems.)
                        </span>
                      </p>
                    </article>
                  </div>
                </div>
              </div>
            </div>

            {/* 6. УДАРНО-ДИНАМИЧЕСКИЙ */}
            <div className="accordion-item" id="percussion">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapsePercussion"
                >
                  <span className="massage-number">06</span>
                  Ударно-динамический массаж
                  <span className="eng-badge">(Percussion Massage)</span>
                </button>
              </h2>
              <div
                id="collapsePercussion"
                className="accordion-collapse collapse"
                data-bs-parent="#massageAccordion"
              >
                <div className="accordion-body">
                  <div className="massage-content">
                    <div className="massage-photo">
                      <img
                        src="/images/shock-dynamic-massage.jpg"
                        alt="Ударно-динамический массаж"
                        className="massage-img"
                      />
                    </div>
                    <article className="massage-description percussion-desc">
                      <p>
                        Ударно-динамический массаж — это интенсивная техника
                        глубокой проработки мышц и соединительных тканей,
                        основанная на ритмичных ударных и вибрационных
                        воздействиях.
                        <span className="eng-small">
                          (Percussion massage is an intensive technique for deep
                          muscle and connective tissue work, based on rhythmic
                          striking and vibrational impacts.)
                        </span>
                      </p>
                      <p>
                        Благодаря активному воздействию улучшается
                        кровообращение и лимфоток, ускоряется восстановление
                        после физических нагрузок, снимается мышечная усталость
                        и болезненность.
                        <span className="eng-small">
                          (Thanks to the active impact, blood circulation and
                          lymph flow improve, recovery after physical exertion
                          accelerates, and muscle fatigue and soreness are
                          relieved.)
                        </span>
                      </p>
                    </article>
                  </div>
                </div>
              </div>
            </div>

            {/* 7. ПИЛИНГ */}
            <div className="accordion-item" id="peeling">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapsePeeling"
                >
                  <span className="massage-number">07</span>
                  Пилинг лица и тела
                  <span className="eng-badge">(Face & Body Peeling)</span>
                </button>
              </h2>
              <div
                id="collapsePeeling"
                className="accordion-collapse collapse"
                data-bs-parent="#massageAccordion"
              >
                <div className="accordion-body">
                  <div className="massage-content">
                    <div className="massage-photo">
                      <img
                        src="/images/peelings.png"
                        alt="Пилинг лица и тела"
                        className="massage-img"
                      />
                    </div>
                    <article className="massage-description peeling-desc">
                      <p>
                        Пилинг лица и тела — это косметическая процедура
                        глубокого очищения кожи, которая помогает удалить
                        омертвевшие клетки, загрязнения и ороговевшие частицы.
                        <span className="eng-small">
                          (Face and body peeling is a cosmetic procedure for
                          deep skin cleansing that helps remove dead cells,
                          impurities, and keratinized particles.)
                        </span>
                      </p>
                      <p>
                        Процедура также стимулирует процессы обновления кожи,
                        усиливает выработку коллагена и эластина, что
                        способствует повышению упругости и эластичности.
                        <span className="eng-small">
                          (The procedure also stimulates skin renewal processes,
                          enhances collagen and elastin production, which helps
                          improve firmness and elasticity.)
                        </span>
                      </p>
                    </article>
                  </div>
                </div>
              </div>
            </div>

            {/* 8. ОБЁРТЫВАНИЕ */}
            <div className="accordion-item" id="wrapping">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseWrapping"
                >
                  <span className="massage-number">08</span>
                  Обертывание тела
                  <span className="eng-badge">(Body Wrap)</span>
                </button>
              </h2>
              <div
                id="collapseWrapping"
                className="accordion-collapse collapse"
                data-bs-parent="#massageAccordion"
              >
                <div className="accordion-body">
                  <div className="massage-content">
                    <div className="massage-photo">
                      <img
                        src="/images/obertovanie.png"
                        alt="Обертывание тела"
                        className="massage-img"
                      />
                    </div>
                    <article className="massage-description wrapping-desc">
                      <p>
                        Во время процедуры на кожу наносятся специальные
                        составы, которые под воздействием тепла активно
                        проникают в глубокие слои кожи, насыщая её полезными
                        веществами, витаминами и минералами.
                        <span className="eng-small">
                          (During the procedure, special compositions are
                          applied to the skin, which under the influence of heat
                          actively penetrate the deep layers of the skin,
                          saturating it with beneficial substances, vitamins,
                          and minerals.)
                        </span>
                      </p>
                      <p>
                        Такое воздействие помогает улучшить микроциркуляцию
                        крови и лимфы, уменьшить отёчность, подтянуть кожу,
                        сделать её более упругой и эластичной.
                        <span className="eng-small">
                          (This effect helps improve blood and lymph
                          microcirculation, reduce swelling, tighten the skin,
                          and make it more firm and elastic.)
                        </span>
                      </p>
                    </article>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Massage
