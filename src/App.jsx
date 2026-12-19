
import { useState, useEffect } from 'react'
import wines from './data/wines.json'
import './App.css'

function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('すべて')

  // 広告の表示状態
  const [showAd, setShowAd] = useState(false)
  const [closedAd, setClosedAd] = useState(false)

  // アプリを開いて3秒後に広告を表示
  useEffect(() => {
    if (closedAd) return

    const timer = setTimeout(() => {
      setShowAd(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [closedAd])

  // 広告を閉じる
  const closeAd = () => {
    setShowAd(false)
    setClosedAd(true)
  }

  const categories = ['すべて', '赤', '白', 'ロゼ', 'スパークリング']

  const filteredWines = wines.filter((wine) => {
    const searchText = `
      ${wine.name}
      ${wine.variety}
      ${wine.country}
    `.toLowerCase()

    const matchesSearch = searchText.includes(search.toLowerCase())

    const matchesCategory =
      category === 'すべて' || wine.type === category

    return matchesSearch && matchesCategory
  })

  return (
    <div id="center">

      {/* アプリ名 */}
      <header className="app-header">
        <h1 className="app-title">WINE COLLECTION</h1>
        <p className="app-subtitle">
          DISCOVER YOUR FAVORITE WINE
        </p>
      </header>

      {/* 検索 */}
      <input
        className="search-box"
        type="search"
        placeholder="ワイン名・品種・産地で検索..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* カテゴリ */}
      <div className="category-list">
        {categories.map((item) => (
          <button
            key={item}
            className={`category-button ${
              category === item ? 'active' : ''
            }`}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {/* ワイン一覧 */}
      <section>
        <div className="list-header">
          <h2 className="list-title">WINE LIST</h2>
          <span className="wine-count">
            {filteredWines.length} WINES
          </span>
        </div>

        <div className="wine-grid">
          {filteredWines.map((wine) => (
            <article
              className="wine-card"
              key={wine.name}
            >
              <div className="wine-image">
                <img
  src={`${import.meta.env.BASE_URL}${wine.image.replace(/^\//, '')}`}
  alt={wine.name}
/>
              </div>

              <div className="wine-name">{wine.name}</div>
              <div className="wine-origin">{wine.country}</div>

              <span className="wine-type">
                {wine.type || 'ワイン'}
              </span>
            </article>
          ))}
        </div>

        {filteredWines.length === 0 && (
          <p>該当するワインがありません。</p>
        )}
      </section>

      {/* 下から出てくる自社イベント広告 */}
      {showAd && (
        <div className="event-ad">
          <button
            className="event-ad-close"
            onClick={closeAd}
            aria-label="広告を閉じる"
          >
            ×
          </button>

          <a
            className="event-ad-link"
            href="https://wine-link.net/event/detail/9445"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="event-ad-image">
              <img
                src={`${import.meta.env.BASE_URL}images/event-banner.jpg`}
                alt="自社イベント"
              />
            </div>

            <div className="event-ad-content">
              <span className="event-ad-label">SPECIAL EVENT</span>
              <h3>1月11日ワイン好き交流会開催中</h3>
              <p>１００種類のワインが飲み放題<br />
              豪華景品等も用意してます</p>
              <span className="event-ad-more">
                詳細・お申し込み →
              </span>
            </div>
          </a>
        </div>
      )}

    </div>
  )
}

export default App
