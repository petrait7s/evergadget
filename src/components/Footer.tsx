import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Brand from './Brand'
import business from '../data/business.json'
import { taxonomy } from '../data/taxonomy'

const mapSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address.display)}`

export default function Footer() {
  return (
    <footer className="site-footer" id="footer" data-tone="deep">
      <div className="container site-footer__main">
        <div className="site-footer__brand site-footer__column">
          <Brand />
          <p>Gadgets and electronics in Chittagong, Bangladesh.</p>
          <a className="site-footer__social" href={business.tiktokUrl} target="_blank" rel="noopener noreferrer">
            <span>TikTok</span><ArrowUpRight size={14} aria-hidden="true"/>
          </a>
        </div>

        <nav className="site-footer__column site-footer__links" aria-label="Shop">
          <h4>Shop</h4>
          <Link to="/shop">All products</Link>
          <Link to="/categories">All categories</Link>
          {taxonomy.map(category => <Link key={category.slug} to={`/category/${category.slug}`}>{category.name}</Link>)}
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/compare">Compare products</Link>
        </nav>

        <nav className="site-footer__column site-footer__links" aria-label="Customer care">
          <h4>Customer care</h4>
          <Link to="/find-gadget">Find my gadget</Link>
          <Link to="/info/contact">Contact us</Link>
          <Link to="/info/shipping">Shipping &amp; delivery</Link>
          <Link to="/info/returns">Returns &amp; refunds</Link>
          <Link to="/info/faq">FAQs</Link>
        </nav>

        <div className="site-footer__column site-footer__contact">
          <h4>Contact</h4>
          <a href={`tel:${business.mobileTel}`}><span className="site-footer__contact-icon"><Phone size={16}/></span><span>{business.mobileDisplay}</span></a>
          <a href={`mailto:${business.email}`}><span className="site-footer__contact-icon"><Mail size={16}/></span><span>{business.email}</span></a>
          <a href={business.whatsappUrl} target="_blank" rel="noopener noreferrer"><span className="site-footer__contact-icon"><MessageCircle size={16}/></span><span>WhatsApp {business.whatsappDisplay}</span></a>
          <a href={mapSearchUrl} target="_blank" rel="noopener noreferrer"><span className="site-footer__contact-icon"><MapPin size={16}/></span><span>{business.address.display}</span></a>
          <p className="site-footer__hours">{business.businessHours} · {business.service}</p>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <span>© {new Date().getFullYear()} EVER GADGET. All rights reserved.</span>
        <span>Bangladesh <b>·</b> BDT ৳</span>
      </div>
    </footer>
  )
}
