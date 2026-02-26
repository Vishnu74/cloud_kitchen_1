import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about-us' },
    { label: 'Menu', to: '/menu' },
    { label: 'Order Online', to: 'https://dindigulthalappakatti.uengage.in/', external: true },
    {
        label: 'Gallery',
        to: '/gallery/outlets',
        children: [
            { label: 'Outlets Gallery', to: '/gallery/outlets' },
            { label: 'Celebrities Gallery', to: '/gallery/celebrities' },
        ],
    },
    { label: 'Outlets', to: '/outlets' },
    {
        label: '💬 Whatsapp',
        to: 'https://api.whatsapp.com/send?phone=917825898898',
        external: true,
        whatsapp: true,
    },
]

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [galleryOpen, setGalleryOpen] = useState(false)

    const activeCls = 'text-brand-gold'
    const baseCls =
        'font-heading font-semibold tracking-wider uppercase text-sm text-white hover:text-brand-gold transition-colors duration-200'

    return (
        <header className="fixed top-0 left-0 right-0 z-[9999] bg-brand-darkred shadow-lg">
            <div className="max-w-site mx-auto px-4">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="flex-shrink-0">
                        <img
                            src="/images/logo-thalappakatti.gif"
                            alt="Dindigul Thalappakatti Restaurant"
                            className="h-16 w-auto"
                        />
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) =>
                            link.children ? (
                                <div
                                    key={link.label}
                                    className="relative group"
                                    onMouseEnter={() => setGalleryOpen(true)}
                                    onMouseLeave={() => setGalleryOpen(false)}
                                >
                                    <button className={`${baseCls} px-4 py-2 flex items-center gap-1`}>
                                        {link.label}
                                        <svg className="w-3 h-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                    {galleryOpen && (
                                        <div className="absolute top-full left-0 bg-brand-darkred border-t-2 border-brand-gold min-w-44 shadow-xl py-1 z-50">
                                            {link.children.map((child) => (
                                                <NavLink
                                                    key={child.label}
                                                    to={child.to}
                                                    className={({ isActive }) =>
                                                        `block px-4 py-2 text-xs font-heading font-semibold tracking-wider uppercase transition-colors duration-200 ${isActive ? 'text-brand-gold' : 'text-white hover:text-brand-gold hover:bg-brand-red/30'
                                                        }`
                                                    }
                                                    onClick={() => setGalleryOpen(false)}
                                                >
                                                    {child.label}
                                                </NavLink>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ) : link.external ? (
                                <a
                                    key={link.label}
                                    href={link.to}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`${baseCls} px-4 py-2 ${link.whatsapp ? 'bg-[#455a62] rounded' : ''}`}
                                >
                                    {link.label}
                                </a>
                            ) : (
                                <NavLink
                                    key={link.label}
                                    to={link.to}
                                    end={link.to === '/'}
                                    className={({ isActive }) =>
                                        `px-4 py-2 ${baseCls} ${isActive ? activeCls : ''}`
                                    }
                                >
                                    {link.label}
                                </NavLink>
                            )
                        )}
                        {/* Amenity icons */}
                        <img src="/images/creditcard.png" alt="Credit Card Accepted" className="h-5 ml-2" />
                        <img src="/images/halal.png" alt="Halal Certified" className="h-8 ml-1" />
                    </nav>

                    {/* Mobile hamburger */}
                    <button
                        className="lg:hidden flex flex-col gap-1.5 p-2"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                    >
                        <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
                        <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
                        <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
                <div className="lg:hidden bg-brand-darkred border-t border-brand-red/40 pb-4">
                    <nav className="flex flex-col px-4 pt-2 gap-1">
                        {navLinks.map((link) =>
                            link.children ? (
                                <div key={link.label}>
                                    <button
                                        className={`${baseCls} block w-full text-left py-2`}
                                        onClick={() => setGalleryOpen(!galleryOpen)}
                                    >
                                        {link.label}
                                    </button>
                                    {galleryOpen && (
                                        <div className="pl-4">
                                            {link.children.map((child) => (
                                                <NavLink
                                                    key={child.label}
                                                    to={child.to}
                                                    className={({ isActive }) =>
                                                        `block py-2 text-xs font-heading font-semibold tracking-wider uppercase ${isActive ? 'text-brand-gold' : 'text-white/80 hover:text-brand-gold'
                                                        }`
                                                    }
                                                    onClick={() => setMobileOpen(false)}
                                                >
                                                    {child.label}
                                                </NavLink>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ) : link.external ? (
                                <a
                                    key={link.label}
                                    href={link.to}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`${baseCls} block py-2`}
                                    onClick={() => setMobileOpen(false)}
                                >
                                    {link.label}
                                </a>
                            ) : (
                                <NavLink
                                    key={link.label}
                                    to={link.to}
                                    end={link.to === '/'}
                                    className={({ isActive }) =>
                                        `block py-2 ${baseCls} ${isActive ? activeCls : ''}`
                                    }
                                    onClick={() => setMobileOpen(false)}
                                >
                                    {link.label}
                                </NavLink>
                            )
                        )}
                    </nav>
                </div>
            )}
        </header>
    )
}
