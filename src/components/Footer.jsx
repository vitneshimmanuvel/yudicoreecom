import { Link } from 'react-router-dom'
import { Globe } from 'lucide-react'

// Custom brand SVGs matching the corporate footer
const Linkedin = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const Twitter = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
)

const Youtube = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
)

export default function Footer() {
  return (
    <footer className="footer" style={{ borderTop: '1px solid var(--color-border)' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 1.5rem 1.5rem' }}>
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="logo">
              <img src="/logo.png" alt="YudiCore Technologies" style={{ height: '36px', width: 'auto', display: 'block', filter: 'brightness(0) invert(1)' }} />
            </Link>
            <p>
              Purchase carrier-certified 5G routers, intelligent edge AI modules, and custom telemetry sensors directly.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href="#" aria-label="Twitter"><Twitter size={18} /></a>
              <a href="#" aria-label="Website"><Globe size={18} /></a>
              <a href="#" aria-label="YouTube"><Youtube size={18} /></a>
            </div>
          </div>

          <div className="footer-col">
            <h4>E-Commerce Store</h4>
            <Link to="/">Browse Products</Link>
            <Link to="/warranty">Register Warranty</Link>
            <Link to="/account">Customer Account</Link>
            <Link to="/admin">Admin Portal</Link>
          </div>

          <div className="footer-col">
            <h4>Product Catalog</h4>
            <Link to="/product/mifi">5G MiFi System</Link>
            <Link to="/product/edge-ai">Edge AI Module</Link>
            <Link to="/product/gateway">IoT Gateway</Link>
            <Link to="/product/drone-ctrl">Drone Flight Controller</Link>
          </div>

          <div className="footer-col">
            <h4>Support & Help</h4>
            <Link to="/account">Track My Order</Link>
            <Link to="/warranty">Warranty Claims</Link>
            <Link to="/account">Download Invoices</Link>
            <Link to="/">Contact Sales</Link>
          </div>
        </div>

        <div className="footer-bottom" style={{ marginTop: '3rem', borderTop: '1px solid var(--color-dark-border)', paddingTop: '1.5rem' }}>
          <p>&copy; {new Date().getFullYear()} YudiCore Technologies E-Store. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
