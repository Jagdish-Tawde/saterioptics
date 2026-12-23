import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { business } from '../config/business'
import { PageIntro } from '../components/PageIntro'
import { SafeImage } from '../components/SafeImage'

export function About() {
  const photos = [
    { title: 'Our showroom', src: '/images/editorial/store-showroom.jpeg', alt: 'a wide view of the eyewear displays inside the showroom' },
    { title: 'The shop owner', src: '/images/editorial/store-owner-portrait.jpeg', alt: 'the shop owner standing behind the frame counter' },
    { title: 'Frames in store', src: '/images/editorial/store-wide.jpeg', alt: 'rows of optical frames displayed in the showroom' },
  ]
  return <>
    <PageIntro title={`About ${business.name}`}>A local optical shop for eye-power checks, prescription spectacles, frame fitting and sunglasses.</PageIntro>
    <section className="section"><div className="container about-grid">
      <div>
        <div className="section-heading"><h2>Our story</h2><p className="preserve-lines">{business.story || `${business.name} has been serving customers since ${business.establishedYear}. Visit our shop in ${business.locality}, ${business.city}, for eye-power testing, prescription spectacles, frames and sunglasses.`}</p></div>
        <h2 className="subheading">What to expect in store</h2>
        <p>Bring your prescription or ask about an eye-power check. You can try on frames, compare how they sit and discuss which lenses suit your prescription and daily routine.</p>
        <p className="mt-4">When your spectacles are ready, you can check the fit in store. If you’re choosing sunglasses, you can compare styles and fit before deciding.</p>
        <Link to="/contact" className="button primary mt-6"><MapPin size={18} aria-hidden="true" /> Plan your visit</Link>
      </div>
      <div className="photo-grid">{photos.map(({ title, src, alt }) => <figure key={title} className="about-photo">
        <SafeImage src={src} alt={`${business.name} — ${alt}`} />
        <figcaption>{title}</figcaption>
      </figure>)}</div>
    </div></section>
    <section className="section credential-section" aria-labelledby="credential-heading">
      <div className="container credential-grid">
        <div className="section-heading">
          <h2 id="credential-heading">Optometry qualification</h2>
          <p>Bachelor of Vocation in Optometry, awarded by SNDT Women’s University.</p>
        </div>
        <figure className="credential-card">
          <img src="/images/editorial/optometry-certificate.jpeg" alt="Bachelor of Vocation in Optometry certificate from SNDT Women’s University" loading="lazy" decoding="async" />
          <figcaption>Optometry qualification</figcaption>
        </figure>
      </div>
    </section>
  </>
}
