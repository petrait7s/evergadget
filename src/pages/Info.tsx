import { Link, useParams } from 'react-router-dom'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import business from '../data/business.json'

const pages: Record<string, { eyebrow: string; title: string; body: string[] }> = {
  shipping: {
    eyebrow: 'DELIVERY',
    title: 'Shipping information.',
    body: [
      'EVER GADGET offers delivery service. Delivery availability, charges and timing should be confirmed with the store before placing an order.',
      'Any delivery amount shown in the shopping experience is a demo estimate, not a confirmed courier quotation.',
    ],
  },
  returns: {
    eyebrow: 'RETURNS',
    title: 'Returns & warranty.',
    body: [
      'Please contact EVER GADGET to confirm the applicable return, replacement and warranty terms for a specific product before purchase.',
      'Warranty labels shown in the catalogue are category information only. Serial or IMEI entry on this website does not verify manufacturer coverage.',
    ],
  },
  faq: {
    eyebrow: 'HELP',
    title: 'Frequently asked questions.',
    body: [
      'For product availability, current pricing, delivery arrangements and warranty terms, contact EVER GADGET directly.',
      'Checkout on this website is a demonstration flow. It does not collect payment or submit a live order to the store.',
    ],
  },
}

const mapSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address.display)}`

function ContactDetails() {
  return (
    <main className="page container contact-page">
      <header className="page-head">
        <h1>Contact EVER GADGET</h1>
        <p>For product, availability and delivery enquiries, contact the store directly.</p>
      </header>

      <section className="contact-details" aria-label="EVER GADGET business contact information">
        <div className="contact-details__item">
          <MapPin size={20} aria-hidden="true" />
          <div>
            <h2>Address</h2>
            <p>{business.address.display}</p>
            <a href={mapSearchUrl} target="_blank" rel="noopener noreferrer">Search this address on Google Maps</a>
          </div>
        </div>
        <div className="contact-details__item">
          <Phone size={20} aria-hidden="true" />
          <div>
            <h2>Mobile</h2>
            <a href={`tel:${business.mobileTel}`}>{business.mobileDisplay}</a>
          </div>
        </div>
        <div className="contact-details__item">
          <Mail size={20} aria-hidden="true" />
          <div>
            <h2>Email</h2>
            <a href={`mailto:${business.email}`}>{business.email}</a>
          </div>
        </div>
        <div className="contact-details__item">
          <MessageCircle size={20} aria-hidden="true" />
          <div>
            <h2>WhatsApp</h2>
            <a href={business.whatsappUrl} target="_blank" rel="noopener noreferrer">{business.whatsappDisplay}</a>
          </div>
        </div>
        <div className="contact-details__item">
          <div>
            <h2>TikTok</h2>
            <a href={business.tiktokUrl} target="_blank" rel="noopener noreferrer">@ever.gadget</a>
          </div>
        </div>
        <div className="contact-details__item">
          <div>
            <h2>Business hours</h2>
            <p>{business.businessHours}</p>
            <p>Service: {business.service}</p>
          </div>
        </div>
      </section>
      <p className="contact-page__recommendation">
        Customer recommendation information supplied by the business: <strong>{business.recommendationInformation}</strong>.
      </p>
    </main>
  )
}

export default function Info() {
  const { slug = '' } = useParams()

  if (slug === 'contact') return <ContactDetails />

  const page = pages[slug]
  if (!page) {
    return (
      <main className="empty-page container">
        <h2>Page not found</h2>
        <Link to="/" className="btn btn-primary">Back home</Link>
      </main>
    )
  }

  return (
    <main className="page container">
      <header className="page-head">
        <h1>{page.title}</h1>
        {page.body.map(line => <p key={line}>{line}</p>)}
      </header>
    </main>
  )
}
