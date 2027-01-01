import { useState } from 'react'
import ProductCard from '../components/ProductCard'
import { siteConfig } from '../data/site'
import { products } from '../data/products'
import { usePageSeo } from '../hooks/usePageSeo'
import { buildPhoneHref } from '../utils/commerce'

function HomePage() {
  const [filter, select] = useState('')
  const shown = products.filter(item => !filter || item.category === filter)

  usePageSeo({
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    jsonLd: siteConfig.defaultJsonLd,
    pathname: '/',
    image: siteConfig.seo.defaultImage,
  })

  return (
    <div className="market">
      <nav>
        <a href="/" className="brand">Linh Hải <small>SEAFOOD</small></a>
        <a className="phone" href={buildPhoneHref(siteConfig.phoneNumber)}>{siteConfig.phoneNumber}</a>
        <a className="solid-button" href={siteConfig.zaloLink}>Nhắn Zalo ↗</a>
      </nav>
      <header>
        <div>
          <p className="eyebrow">Linh Hải • Chợ hải sản</p>
          <h1>Vị biển <em>về nhà.</em></h1>
          <a href="#san-pham">Chọn hải sản ↓</a>
        </div>
        <svg viewBox="0 0 420 220" aria-hidden="true">
          <circle cx="225" cy="110" r="103" fill="#ff7048"/>
          <g transform="rotate(-12 210 110)" stroke="#082f42" strokeWidth="4" fill="#fff4d9" strokeLinejoin="round">
            <path d="M130 72Q195 0 270 44L237 74M161 155L251 193L236 150"/>
            <path d="M22 106Q130 -1 330 99L403 53L380 111L402 169L330 124Q140 222 22 115L47 111Z"/>
            <path d="M101 64Q145 105 99 158M128 111L201 94L168 128Z"/>
            <circle cx="73" cy="94" r="9" fill="#082f42"/>
            {Array.from({length: 15}, (_, i) => (
              <path key={i} d={`M${128+i*12} ${57+i*2.8} q17 11 7 25`} fill="none"/>
            ))}
            <path d="M185 135Q260 130 329 111L381 85M330 111L379 139" fill="none"/>
          </g>
        </svg>
      </header>
      <main id="san-pham">
        <h2>Bảng giá <sup aria-live="polite">{shown.length} món</sup></h2>
        <div className="filters">
          {['', ...new Set(products.map(item => item.category))].map(category => (
            <button key={category} aria-pressed={filter === category} onClick={() => select(category)}>
              {category.replace('Hải sản ', '') || 'Tất cả'}
            </button>
          ))}
        </div>
        <div className="product-grid">
          {shown.map(product => <ProductCard key={product.slug} product={product} />)}
        </div>
      </main>
      <footer id="lien-he">
        <h2>Đặt hải sản</h2>
        <a href={buildPhoneHref(siteConfig.phoneNumber)}>Gọi {siteConfig.phoneNumber}</a>
        <a href={siteConfig.zaloLink}>Zalo: {siteConfig.zaloLabel} ↗</a>
      </footer>
    </div>
  )
}

export default HomePage
