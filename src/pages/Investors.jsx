export default function Investors() {
    return (
        <main>
            <div className="relative flex items-center justify-center min-h-[40vh] overflow-hidden pt-20"
                style={{ backgroundImage: 'url(/images/three-col-1-2048x0.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
                <div className="absolute inset-0 bg-brand-red/70" />
                <div className="relative z-10 text-center py-12">
                    <h2 className="font-script text-brand-gold text-5xl mb-2">Grow with</h2>
                    <h1 className="font-heading font-light text-white text-3xl tracking-widest uppercase">Investors</h1>
                </div>
            </div>

            <section className="bg-brand-red py-16 px-4">
                <div className="max-w-site mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
                        <div>
                            <h2 className="font-script text-brand-gold text-4xl mb-2">Why Invest in</h2>
                            <h3 className="font-heading font-light text-white text-2xl tracking-widest uppercase mb-4">Thalappakatti?</h3>
                            <div className="text-brand-gold text-xl mb-6">✦</div>
                            <div className="text-brand-cream/90 space-y-4 leading-relaxed font-heading">
                                <p>Founded in 1957, Thalappakatti is one of India's most iconic restaurant brands with over 6 decades of proven success. Our franchise model offers an unparalleled opportunity to be part of a legendary legacy.</p>
                                <p>With operations in <strong className="text-brand-gold">India, UAE, Malaysia, France, USA, and Sri Lanka</strong>, we have demonstrated international scalability while maintaining the authentic taste that customers love.</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { number: '60+', label: 'Years of Legacy' },
                                { number: '100+', label: 'Outlets Worldwide' },
                                { number: '6', label: 'Countries' },
                                { number: '1957', label: 'Founded' },
                            ].map((stat) => (
                                <div key={stat.label} className="bg-brand-darkred/60 rounded-xl p-6 text-center shadow-lg">
                                    <div className="font-heading font-bold text-brand-gold text-3xl">{stat.number}</div>
                                    <div className="text-brand-cream/70 text-sm font-heading mt-1">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-brand-darkred/50 rounded-xl p-8 text-center shadow-lg">
                        <h3 className="font-heading font-semibold text-white text-xl mb-2">Interested in Franchising?</h3>
                        <p className="text-brand-cream/80 font-heading mb-6">Contact us to learn about our franchise and investment opportunities.</p>
                        <a href="mailto:feedback@thalappakatti.com" className="btn-primary text-base px-8 py-3">
                            Contact Our Investor Relations Team
                        </a>
                    </div>
                </div>
            </section>
        </main>
    )
}
