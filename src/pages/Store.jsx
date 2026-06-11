import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, ArrowRight, Search, ChevronLeft, ChevronRight, Cpu, Globe, Shield, Zap, Terminal, Wifi, Brain, Camera, Plane, Wrench, Factory, CheckCircle2 } from 'lucide-react'

export const initialProducts = [
  {
    id: 'mifi',
    title: 'Defence-Grade 5G MiFi System',
    category: 'Communication',
    price: 899.00,
    image: '/mifi_system.png',
    desc: 'US product and carrier certified 5G MiFi system designed for rugged defence mission control operations, featuring LDS antenna technology and global compliance certifications.',
    features: ['Tactical Rugged Housing', 'LDS Antenna Tech', 'Global Carrier Certified'],
    specs: { model: 'YC-MIFI-5G', certs: 'CE, FCC, TUV', warranty: '3 Years' },
    stock: 42
  },
  {
    id: 'edge-ai',
    title: 'Multi-Camera Edge AI System',
    category: 'Edge AI',
    price: 1299.00,
    image: '/edge_ai_system.png',
    desc: 'Advanced high-accuracy edge computer vision intelligence module, designed to support multiple global shutter cameras with real-time tracking performance of up to 15 FPS.',
    features: ['Up to 15 FPS Inference', 'Global Shutter Cameras', 'Edge AI Analytics Engine'],
    specs: { model: 'YC-EDGE-AI4', certs: 'FCC, CE', warranty: '2 Years' },
    stock: 18
  },
  {
    id: 'gateway',
    title: 'Turnkey IoT Gateway & Sensor Hub',
    category: 'IoT',
    price: 450.00,
    image: '/iot_gateway.png',
    desc: 'Industrial-grade sensor data collection gateway that builds secure and reliable device-to-cloud telemetry pipelines using REST, MQTT, Websockets, and AWS IoT.',
    features: ['MQTT / Websockets / REST', 'AWS IoT Core Integration', 'DIN-rail Mountable'],
    specs: { model: 'YC-GW-IIOT', certs: 'UL, CE', warranty: '2 Years' },
    stock: 75
  },
  {
    id: 'drone-ctrl',
    title: 'Autonomous Drone Compute Platform',
    category: 'Robotics',
    price: 1450.00,
    image: '/drone_compute.png',
    desc: 'Custom payload computer and autopilot controller module featuring a 3-camera drone vision setup, successfully deployed and proven for a Unicorn startup.',
    features: ['3-Camera Sensor Deck', 'Custom Flight Control BSP', 'Unicorn Proven'],
    specs: { model: 'YC-DRN-X1', certs: 'FCC, MIL-STD', warranty: '1 Year' },
    stock: 12
  },
  {
    id: 'deception-det',
    title: 'Multi-Sensor Deception Detection',
    category: 'Security',
    price: 2499.00,
    image: '/deception_detection.png',
    desc: 'Cloud-based multi-sensor AI threat evaluation solution designed for border security, high-stakes airport checkpoints, corporate interviews, and law enforcement.',
    features: ['Multi-Sensor Fusion', 'Physiological Analytics', 'Cloud Web Dashboard'],
    specs: { model: 'YC-SEC-DED1', certs: 'Airport & Border Certified', warranty: '3 Years' },
    stock: 5
  },
  {
    id: 'dms',
    title: 'Automotive Driver Monitoring (DMS)',
    category: 'Automotive',
    price: 799.00,
    image: '/dms_system.png',
    desc: 'A next-generation 4-camera automotive vision processing unit running high-speed tracking and drowsiness alerts, certified and proven for an automotive Unicorn startup.',
    features: ['4-Camera Cabin Array', 'Real-Time Tracking (15 FPS)', 'ARAI Certified'],
    specs: { model: 'YC-AUTO-DMS', certs: 'ARAI, E-Mark', warranty: '2 Years' },
    stock: 30
  }
]

export const servicesData = [
  {
    icon: Wifi,
    title: 'IoT Solutions',
    category: 'IoT',
    desc: 'Complete IoT ecosystem development from sensor nodes to secure cloud dashboards.',
    options: [
      'Sensor Integration & Edge Gateways',
      'Cloud Integration (AWS IoT / Azure)',
      'Real-Time Telemetry & Monitoring'
    ]
  },
  {
    icon: Cpu,
    title: 'Embedded Systems',
    category: 'Communication',
    desc: 'Custom embedded solutions built for performance, reliability, and longevity.',
    options: [
      'ARM Cortex Firmware & RTOS',
      'LDS Antenna & RF Engineering',
      'Multilayer PCB Design & Schematics'
    ]
  },
  {
    icon: Brain,
    title: 'AI & Edge Computing',
    category: 'Edge AI',
    desc: 'On-device machine learning models running high-speed tracking and analytics.',
    options: [
      'TensorFlow Lite / ONNX Models',
      'Computer Vision & Object Tracking',
      'Physiological Threat Evaluation'
    ]
  },
  {
    icon: Camera,
    title: 'Camera Systems',
    category: 'Automotive',
    desc: 'Industrial-grade camera calibration and vision processing arrays.',
    options: [
      'Machine Vision Systems',
      'Multi-Camera Calibration Deck',
      'Real-Time Video Analytics'
    ]
  },
  {
    icon: Plane,
    title: 'Drone Solutions',
    category: 'Robotics',
    desc: 'Autonomous UAV flight control payload computers and software.',
    options: [
      'Custom Autopilot Flight Control BSP',
      '3-Camera Autonomous Sensor Decks',
      'Mission Planning & Navigation'
    ]
  },
  {
    icon: Wrench,
    title: 'Hardware Development',
    category: 'All',
    desc: 'Full product engineering lifecycle from concept to mass manufacturing.',
    options: [
      'DFM-Optimized Enclosures & PCB',
      'EMC/EMI & Carrier Certifications',
      'BOM Cost Optimization & Verification'
    ]
  },
  {
    icon: Factory,
    title: 'Manufacturing Services',
    category: 'All',
    desc: 'Small-to-medium batch assembly with strict quality assurance.',
    options: [
      'SMT & Through-Hole PCB Assembly',
      'Rigorous Hardware Sourcing & QC',
      'Box-Build Packaging & Fulfillment'
    ]
  }
]

export default function Store({ 
  searchQuery, 
  setSearchQuery, 
  categoryFilter, 
  setCategoryFilter 
}) {
  const [products, setProducts] = useState(() => {
    const stored = localStorage.getItem('yudicore_ecom_products')
    if (stored) return JSON.parse(stored)
    localStorage.setItem('yudicore_ecom_products', JSON.stringify(initialProducts))
    return initialProducts
  })

  const [currentSlide, setCurrentSlide] = useState(0)

  const handleServiceClick = (category) => {
    if (category) {
      setCategoryFilter(category)
      const catalogSection = document.getElementById('shop-catalog')
      if (catalogSection) {
        catalogSection.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  // Carousel Slides
  const slides = [
    {
      image: '/hero_iot.png',
      title: 'Enterprise Industrial IoT Systems',
      subtitle: 'Secure device-to-cloud telemetry pipelines, hardware sensors, and turnkey AWS integration.',
      ctaText: 'Configure IoT Gateways',
      link: '/product/gateway'
    },
    {
      image: '/robotics_dev.png',
      title: 'Autonomous Robotics Autopilots',
      subtitle: 'Custom flight payload computers and 3-camera drone navigation units proven in startup labs.',
      ctaText: 'Deploy Flight Controllers',
      link: '/product/drone-ctrl'
    },
    {
      image: '/workspace_lab.png',
      title: 'Defence-Grade 5G Communications',
      subtitle: 'US product & carrier certified LDS antenna networks designed for rugged defence missions.',
      ctaText: 'View 5G Routers',
      link: '/product/mifi'
    }
  ]

  // Slideshow timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length)
  }

  // Filter products by category AND search query
  const filteredProducts = products.filter(p => {
    const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.specs.model.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleAddToCart = (product, e) => {
    e.preventDefault()
    e.stopPropagation()

    let cart = []
    try {
      cart = JSON.parse(localStorage.getItem('yudicore_cart') || '[]')
    } catch (err) {
      cart = []
    }

    const idx = cart.findIndex(item => item.id === product.id)
    if (idx > -1) {
      cart[idx].qty += 1
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        qty: 1
      })
    }

    localStorage.setItem('yudicore_cart', JSON.stringify(cart))
    window.dispatchEvent(new Event('yudicore_cart_update'))
    window.dispatchEvent(new Event('yudicore_cart_open'))
  }

  return (
    <>
      {/* Moving Slideshow Carousel */}
      <section style={{ position: 'relative', height: '340px', background: '#0f172a', overflow: 'hidden' }}>
        {slides.map((slide, idx) => {
          const isActive = idx === currentSlide
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.78), rgba(15, 23, 42, 0.88)), url('${slide.image}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: isActive ? 1 : 0,
                transition: 'opacity 0.8s ease-in-out',
                zIndex: isActive ? 1 : 0,
                display: 'flex',
                alignItems: 'center',
                color: '#ffffff',
                pointerEvents: isActive ? 'auto' : 'none'
              }}
            >
              <div className="container" style={{ maxWidth: '850px', margin: '0 auto', textAlign: 'center', padding: '0 2rem' }}>
                <h1 style={{ color: '#ffffff', fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.75rem', lineHeight: '1.2' }}>
                  {slide.title}
                </h1>
                <p style={{ color: '#cbd5e1', fontSize: '1.05rem', lineHeight: '1.6', marginBottom: '1.5rem', maxWidth: '700px', marginLeft: 'auto', marginRight: 'auto' }}>
                  {slide.subtitle}
                </p>
                <Link
                  to={slide.link}
                  className="btn btn-primary"
                  style={{
                    padding: '0.65rem 1.5rem',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    border: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    textDecoration: 'none'
                  }}
                >
                  {slide.ctaText} <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          )
        })}

        {/* Carousel Prev/Next Buttons */}
        <button
          onClick={prevSlide}
          style={{
            position: 'absolute',
            left: '1.5rem',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 10,
            background: 'rgba(255, 255, 255, 0.1)',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            color: '#ffffff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background 0.2s'
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
          aria-label="Previous slide"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={nextSlide}
          style={{
            position: 'absolute',
            right: '1.5rem',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 10,
            background: 'rgba(255, 255, 255, 0.1)',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            color: '#ffffff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background 0.2s'
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
          aria-label="Next slide"
        >
          <ChevronRight size={20} />
        </button>

        {/* Slide Indicators / Dots */}
        <div style={{ position: 'absolute', bottom: '1rem', left: '50%', transform: 'translateX(-50%)', zIndex: 10, display: 'flex', gap: '0.5rem' }}>
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: currentSlide === idx ? 'var(--color-primary)' : 'rgba(255, 255, 255, 0.4)',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                transition: 'background 0.2s'
              }}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Services Provided Section */}
      <section style={{ padding: '3.5rem 0', background: '#ffffff', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-primary)', fontWeight: '700' }}>Capabilities</span>
            <h2 style={{ fontSize: '1.75rem', fontWeight: '850', color: 'var(--color-text)', marginTop: '0.25rem' }}>Engineering Services & Sourcing Solutions</h2>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', maxWidth: '650px', margin: '0.5rem auto 0', lineHeight: '1.5' }}>
              YudiCore Technologies delivers state-of-the-art product customization, certified compliance testing, and secure hardware-software system integrations. Click any service card to view related hardware products.
            </p>
          </div>

          <div className="grid grid-3" style={{ gap: '1.5rem' }}>
            {servicesData.map((s, i) => (
              <div 
                key={i} 
                onClick={() => handleServiceClick(s.category)}
                style={{ 
                  background: 'var(--color-bg-alt)', 
                  border: '1px solid var(--color-border)', 
                  borderRadius: 'var(--radius-lg)', 
                  padding: '1.75rem', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '0.75rem', 
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-sm)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-5px)'
                  e.currentTarget.style.borderColor = 'var(--color-primary)'
                  e.currentTarget.style.background = '#ffffff'
                  e.currentTarget.style.boxShadow = 'var(--shadow-lg)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.borderColor = 'var(--color-border)'
                  e.currentTarget.style.background = 'var(--color-bg-alt)'
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ 
                    display: 'inline-flex', 
                    width: '44px', 
                    height: '44px', 
                    borderRadius: 'var(--radius-sm)', 
                    background: 'rgba(204,27,27,0.06)', 
                    color: 'var(--color-primary)', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <s.icon size={22} />
                  </div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--color-text)', margin: 0 }}>{s.title}</h4>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', lineHeight: '1.5', margin: 0, flexGrow: 1 }}>
                  {s.desc}
                </p>
                
                {/* Options List */}
                <ul style={{ 
                  marginTop: '0.5rem', 
                  paddingTop: '0.75rem', 
                  borderTop: '1px dashed var(--color-border)', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '0.4rem',
                  listStyle: 'none',
                  paddingLeft: 0
                }}>
                  {s.options.map((opt, oIdx) => (
                    <li key={oIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                      <span style={{ color: 'var(--color-primary)', marginTop: '2px', display: 'flex', alignItems: 'center' }}>
                        <CheckCircle2 size={12} strokeWidth={2.5} />
                      </span>
                      <span>{opt}</span>
                    </li>
                  ))}
                </ul>

                {/* Interaction CTA */}
                <div style={{ 
                  marginTop: '0.5rem', 
                  fontSize: '0.75rem', 
                  fontWeight: '600', 
                  color: 'var(--color-primary)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.25rem' 
                }}>
                  {s.category === 'All' ? 'Browse all products' : `View ${s.category} systems`}
                  <ArrowRight size={12} />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Main Shop Catalog Layout */}
      <section className="section" id="shop-catalog" style={{ background: 'var(--color-bg-alt)' }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
          
          {/* Section Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--color-text)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>{categoryFilter === 'All' ? 'All Hardware Systems' : `${categoryFilter} Systems`}</span>
              {searchQuery && (
                <span style={{ fontSize: '1rem', fontWeight: '400', color: 'var(--color-text-secondary)' }}>
                  for "{searchQuery}"
                </span>
              )}
            </h2>
            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
              Showing <strong>{filteredProducts.length}</strong> of <strong>{products.length}</strong> modules
            </div>
          </div>

          {/* Product Grid Area */}
          {filteredProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '5rem 2rem', background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)' }}>
              <Search size={40} strokeWidth={1} style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.25rem' }}>No products match your search filters</h3>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Try clearing the search query or selecting a different category from the Products dropdown.</p>
              <button 
                onClick={() => {
                  setSearchQuery('')
                  setCategoryFilter('All')
                }}
                className="btn btn-secondary btn-sm"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-3" style={{ gap: '1.5rem' }}>
              {filteredProducts.map(p => (
                <Link to={`/product/${p.id}`} key={p.id} className="product-card" style={{ display: 'flex', flexDirection: 'column', height: '100%', textDecoration: 'none' }}>
                  <div className="product-image" style={{ height: '180px', overflow: 'hidden', position: 'relative' }}>
                    <img src={p.image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div className="product-body" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between', background: '#ffffff' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <h3 style={{ fontSize: '1.05rem', fontWeight: '600', color: 'var(--color-text)', lineHeight: '1.3' }}>{p.title}</h3>
                        <span className="badge badge-success" style={{ fontSize: '0.6rem', background: p.stock > 0 ? 'rgba(16,185,129,0.08)' : 'rgba(239,68,68,0.08)', color: p.stock > 0 ? '#10b981' : '#ef4444', border: p.stock > 0 ? '1px solid rgba(16,185,129,0.15)' : '1px solid rgba(239,68,68,0.15)' }}>
                          {p.stock > 0 ? 'In Stock' : 'Out of Stock'}
                        </span>
                      </div>
                      <div className="product-price" style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>
                        ${p.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: '1.5', minHeight: '60px', marginBottom: '1rem' }}>{p.desc}</p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', marginBottom: '1rem' }}>
                        {p.features.map((f, i) => (
                          <span key={i} style={{ fontSize: '0.7rem', background: 'var(--color-bg-alt)', padding: '0.15rem 0.4rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>{f}</span>
                        ))}
                      </div>
                    </div>

                    <button 
                      onClick={(e) => handleAddToCart(p, e)}
                      disabled={p.stock <= 0}
                      className="btn btn-primary btn-sm" 
                      style={{ 
                        width: '100%', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        gap: '0.35rem', 
                        padding: '0.5rem',
                        background: p.stock <= 0 ? 'var(--color-border)' : 'var(--color-primary)',
                        border: 'none',
                        cursor: p.stock <= 0 ? 'not-allowed' : 'pointer'
                      }}
                    >
                      <ShoppingCart size={14} /> Add to Cart
                    </button>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
