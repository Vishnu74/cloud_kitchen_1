import { Link } from 'react-router-dom'

const footerLinks = [
    { label: 'About Us', to: '/about-us' },
    { label: 'Customer Feedback', to: '/customer-feedback' },
    { label: 'Career', to: '/career' },
    { label: 'Media Coverage', to: '/media-coverage' },
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms and Conditions', to: '/terms-and-conditions' },
    { label: 'Contact', to: '/contact-us' },
    { label: 'Investors', to: '/investors' },
    { label: 'Nutritional Information', to: '/nutritional-info' },
]

const socialLinks = [
    { label: 'Facebook', href: 'https://www.facebook.com/DindigulThalappakatti', icon: 'f' },
    { label: 'Twitter', href: 'https://twitter.com/thalappakatti', icon: 't' },
    { label: 'YouTube', href: 'https://www.youtube.com/user/thalappakatti', icon: 'y' },
    { label: 'Instagram', href: 'https://instagram.com/dindigulthalappakatti_/', icon: 'i' },
]

const socialIcons = {
    f: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.378 14.192 5 15.115 5H18V0h-3.808C10.596 0 9 1.583 9 4.615V8z" /></svg>
    ),
    t: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M23.954 4.569a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723 9.99 9.99 0 01-3.127 1.195 4.929 4.929 0 00-8.384 4.482C7.691 8.094 4.066 6.13 1.64 3.161a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.061a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.937 4.937 0 004.604 3.417 9.868 9.868 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.054 0 13.999-7.496 13.999-13.986 0-.209 0-.42-.015-.63a9.936 9.936 0 002.46-2.548l-.047-.02z" /></svg>
    ),
    y: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z" /></svg>
    ),
    i: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
    ),
}

export default function Footer() {
    return (
        <footer className="bg-brand-dark">
            {/* Widget Area */}
            <div
                className="py-12"
                style={{ background: 'url(/images/footer-bg.jpg) no-repeat center top / cover' }}
            >
                <div className="max-w-site mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        {/* Latest Article */}
                        <div className="flex flex-col items-center gap-3">
                            <a href="/media-coverage">
                                <img
                                    src="/images/the-hindu-california-dreamin-article-thumb.jpg"
                                    alt="Latest Article"
                                    className="rounded-2xl mx-auto hover:opacity-90 transition-opacity"
                                />
                            </a>
                            <p className="text-brand-cream text-sm">Latest Article</p>
                            <Link to="/media-coverage" className="btn-text text-xs">
                                Read More
                            </Link>
                        </div>

                        {/* Media coverage video */}
                        <div className="flex flex-col items-center gap-3">
                            <a
                                href="https://www.youtube.com/watch?v=nuUkBtprmMA"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <img
                                    src="/images/sun-news-thinnai-program.jpg"
                                    alt="Sun News Thinnai Program"
                                    className="rounded-2xl mx-auto hover:opacity-90 transition-opacity"
                                    width="250"
                                    height="150"
                                />
                            </a>
                            <p className="text-brand-cream text-sm">Sun News Thinnai Program</p>
                            <Link to="/media-coverage" className="btn-text text-xs">
                                Read More
                            </Link>
                        </div>

                        {/* Follow Along */}
                        <div className="flex flex-col items-center gap-4">
                            <h4 className="text-white font-heading font-semibold tracking-widest uppercase text-sm">
                                Follow Along
                            </h4>
                            <div className="flex gap-4 justify-center">
                                {socialLinks.map((s) => (
                                    <a
                                        key={s.label}
                                        href={s.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={s.label}
                                        className="text-white hover:text-brand-gold transition-colors duration-200 text-2xl"
                                    >
                                        {socialIcons[s.icon]}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Copyright Area */}
            <div className="bg-brand-darkred py-6">
                <div className="max-w-site mx-auto px-4">
                    <nav className="mb-4">
                        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2">
                            {footerLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        to={link.to}
                                        className="text-brand-cream/70 hover:text-brand-gold text-xs font-heading tracking-wider uppercase transition-colors duration-200"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <p className="text-center text-brand-cream/50 text-xs font-heading">
                        krishnacatering © {new Date().getFullYear()}
                    </p>
                </div>
            </div>

            {/* Scroll to top */}
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="fixed bottom-6 right-6 w-10 h-10 bg-brand-gold text-white flex items-center justify-center rounded-full shadow-lg hover:bg-yellow-500 transition-colors z-50"
                aria-label="Scroll to top"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
            </button>
        </footer>
    )
}
