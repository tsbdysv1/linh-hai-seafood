import { Link } from 'react-router-dom'
import './Market.css'
import { categories, siteConfig } from '../data/site'
import { getDisplayPrice, products } from '../data/products'
import { usePageSeo } from '../hooks/usePageSeo'
import { buildPhoneHref, buildZaloProductLink } from '../utils/commerce'

function HomePage() {

  usePageSeo({
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    jsonLd: siteConfig.defaultJsonLd,
    pathname: '/',
    image: siteConfig.seo.defaultImage,
  })

  return (
    <div className="market">
      <nav aria-label="Điều hướng chính">
        <a className="identity" href="/">
          <svg viewBox="0 0 56 40" width="50" fill="none" stroke="currentColor" strokeWidth="2.8" aria-hidden="true">
            <path d="M3 20 Q19 -2 41 17 L53 9 50 20 53 31 41 23 Q19 42 3 20Z" />
            <path d="M18 9 Q28 20 18 31 M25 11 Q35 20 25 29 M32 13 Q41 20 32 27" />
            <circle cx="13" cy="19" r="1.5" />
          </svg>
          Linh Hải
        </a>
        <div className="jump">
          <a href="#san-pham">Bảng giá</a>
          <a href="#danh-muc">Danh mục</a>
          <a href="#lien-he">Liên hệ</a>
        </div>
        <a className="pill" href={siteConfig.zaloLink} target="_blank" rel="noreferrer">Đặt qua Zalo ↗</a>
      </nav>
      <main>
        <header>
          <div>
            <h1>{siteConfig.heroTitle}</h1>
            <p>Chọn hải sản cho bữa cơm gia đình hay thực đơn của quán. Nhắn Linh Hải để hỏi giá và hẹn giờ giao.</p>
            <div className="order">
              <a href="#san-pham" className="pill">Xem bảng giá ↓</a>
              <a href={buildPhoneHref(siteConfig.phoneNumber)}>Gọi ngay</a>
            </div>
          </div>
          <img src="https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=1200&q=80"
            width="1200" height="900" fetchPriority="high" alt="Cá, tôm hùm và hải sản trên đá lạnh" />
        </header>
        <ul>{siteConfig.trustPoints.map(point => <li key={point}>{point}</li>)}</ul>
        <section id="san-pham">
          <h2>Bảng giá hải sản</h2>
          {products.map(product => (
            <article key={product.slug}>
              <div>
                <h3><Link to={`/san-pham/${product.slug}`}>{product.name} <span aria-hidden="true">→</span></Link></h3>
                <p>{product.shortDescription}</p>
              </div>
              <div>
                <strong>{getDisplayPrice(product)}</strong>
                <p>Còn {product.stock} {product.unit}</p>
              </div>
              <a href={buildZaloProductLink(product)} target="_blank" rel="noreferrer"
                aria-label={`Hỏi qua Zalo về ${product.name}`}>Hỏi qua Zalo ↗</a>
            </article>
          ))}
        </section>
        <section id="danh-muc">
          <h2>Danh mục</h2>
          <div>{categories.map(item => (
            <div key={item.title}><h3>{item.title}</h3><p>{item.description}</p></div>
          ))}</div>
        </section>
        <section id="lien-he">
          <h2>Liên hệ Linh Hải</h2>
          <div className="order">
            <a className="pill" href={siteConfig.zaloLink} target="_blank" rel="noreferrer">Nhắn Zalo ↗</a>
            <a href={buildPhoneHref(siteConfig.phoneNumber)}>Gọi {siteConfig.phoneNumber}</a>
          </div>
        </section>
      </main>
      <footer>© Linh Hải Seafood</footer>
    </div>
  )
}

export default HomePage
