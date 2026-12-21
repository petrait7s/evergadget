import { Link } from 'react-router-dom'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Brand from './Brand'
import business from '../data/business.json'

const mapSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address.display)}`

export default function Footer() {
  return (
    <footer className="site-footer" id="footer" data-tone="deep">
      <div className="container site-footer__main">
        <div className="site-footer__brand">
          <Brand />
          <p>Gadgets and electronics in Chittagong, Bangladesh.</p>
          <a className="footer-contact-link" href={business.tiktokUrl} target="_blank" rel="noopener noreferrer">
            TikTok
          </a>
        </div>

        <div>
          <h4>EXPLORE</h4>
          <Link to="/shop">All products</Link>
          <Link to="/#categories">Categories</Link>
          <Link to="/#featured">Featured</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/compare">Compare products</Link>
          <Link to="/find-gadget">Find my gadget</Link>
        </div>

        <div>
          <h4>HELP & SUPPORT</h4>
          <Link to="/info/contact">Contact us</Link>
          <Link to="/info/shipping">Shipping information</Link>
          <Link to="/info/returns">Returns & refunds</Link>
          <Link to="/info/faq">FAQs</Link>
        </div>

        <div className="site-footer__contact">
          <h4>CONTACT</h4>
          <a href={`tel:${business.mobileTel}`}><Phone size={15} />{business.mobileDisplay}</a>
          <a href={`mailto:${business.email}`}><Mail size={15} />{business.email}</a>
          <a href={business.whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={15} />WhatsApp {business.whatsappDisplay}</a>
          <a href={mapSearchUrl} target="_blank" rel="noopener noreferrer"><MapPin size={15} />{business.address.display}</a>
          <p>{business.businessHours} · {business.service}</p>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <span>© {new Date().getFullYear()} EVER GADGET. ALL RIGHTS RESERVED.</span>
        <span>BD / BDT ৳</span>
      </div>
    </footer>
  )
}
