import { MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Hero } from '../components/Hero'
import { HowItWorks } from '../components/HowItWorks'
import { InlineVideo } from '../components/InlineVideo'
import { ProductGrid } from '../components/ProductGrid'
import { SafeImage } from '../components/SafeImage'
import { ServiceCard, services } from '../components/ServiceCard'
import { ShopCategories } from '../components/ShopCategories'
import { business } from '../config/business'
import { products } from '../data/products'

export function Home() {
  const featured = [...products.filter((product) => product.category === 'optical').slice(0, 2), ...products.filter((product) => product.category === 'sunglasses').slice(0, 2)]

  return <>
    <Hero />
    <ShopCategories />
    <section className="section service-section" aria-labelledby="in-store-heading">
      <div className="container">
        <div className="section-heading split">
          <div>
            <h2 id="in-store-heading">Personal service, in store</h2>
            <p className="section-translation" lang="mr">दुकानातील सेवा</p>
          </div>
          <Link className="text-link" to="/services">View all services</Link>
        </div>
        <div className="service-grid">{services.map((service) => <ServiceCard key={service.id} service={service} />)}</div>
      </div>
    </section>
    <section className="section home-collection" aria-labelledby="featured-heading">
      <div className="container">
        <div className="section-heading split">
          <div><h2 id="featured-heading">Featured eyewear</h2><p>{featured.some(({ demo }) => demo) ? 'Demo styles and sample prices. Ask the store about current stock.' : 'A selection of optical frames and sunglasses.'}</p></div>
          <Link className="text-link" to="/collection">Browse the collection</Link>
        </div>
        <ProductGrid items={featured} />
      </div>
    </section>
    <section className="section eyewear-video-section" aria-labelledby="eyewear-video-heading">
      <div className="container video-feature-grid">
        <div className="section-heading">
          <h2 id="eyewear-video-heading">Take a closer look</h2>
          <p>See more of the spectacles available to explore in store.</p>
        </div>
        <div className="video-gallery">
          <InlineVideo src="/images/editorial/eyewear-showcase.mp4" poster="/images/editorial/store-showroom.jpeg" title="A video showing spectacles at Shree Sateri Optics" caption="A look at our spectacle collection" />
          <InlineVideo src="/images/editorial/shop-entry.mp4" title="Entering the Shree Sateri Optics shop" caption="Step inside our shop" />
        </div>
      </div>
    </section>
    <HowItWorks />
    <section className="section store-section" aria-labelledby="store-heading">
      <div className="container why-grid">
        <figure className="store-photo editorial-photo reveal">
          <SafeImage src="/images/editorial/store-owner.jpeg" alt={`${business.name} owner at the frame counter`} />
        </figure>
        <div className="store-copy">
          <h2 id="store-heading">Why choose us?</h2>
          <p>{business.name} is a neighbourhood optical shop in {business.locality}, {business.city}.</p>
          <ul className="store-reasons" role="list">
            <li>Bring an outside prescription or get your spectacle power checked in store.</li>
            <li>Try on frames and discuss lens options before choosing.</li>
            <li>Check the fit of your glasses when you collect them.</li>
          </ul>
          <Link className="button primary" to="/contact"><MapPin size={17} aria-hidden="true" /> Visit Store</Link>
        </div>
      </div>
    </section>
  </>
}
