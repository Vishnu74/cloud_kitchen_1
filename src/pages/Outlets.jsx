// Sample outlets data extracted from the original site
const outlets = [
    { id: 1, city: 'Chennai – Anna Nagar', address: 'Anna Nagar, Chennai', phone: '+91 44 2626 2626', img: '/images/nung1.jpg' },
    { id: 2, city: 'Chennai – T.Nagar', address: 'T.Nagar, Chennai', phone: '+91 44 2433 2433', img: '/images/tnagar1.jpg' },
    { id: 3, city: 'Chennai – OMR', address: 'OMR, Chennai', phone: '+91 44 4556 4556', img: '/images/omr1.jpg' },
    { id: 4, city: 'Chennai – Velachery', address: 'Velachery, Chennai', phone: '+91 44 2244 2244', img: '/images/velachery1.jpg' },
    { id: 5, city: 'Chennai – Mount Road', address: 'Mount Road, Chennai', phone: '+91 44 2833 2833', img: '/images/mountroad1.jpg' },
    { id: 6, city: 'Dindigul – Bypass', address: 'Bypass Road, Dindigul', phone: '+91 451 000 0001', img: '/images/dindigul-bypass1.jpg' },
    { id: 7, city: 'Bengaluru – Jayanagar', address: 'Jayanagar, Bengaluru', phone: '+91 80 2653 2653', img: '/images/jayanagar_branch_00.jpg' },
    { id: 8, city: 'Bengaluru – Marathahalli', address: 'Marathahalli, Bengaluru', phone: '+91 80 4567 4567', img: '/images/marathahalli01.jpg' },
    { id: 9, city: 'Coimbatore', address: 'Coimbatore, Tamil Nadu', phone: '+91 422 000 0002', img: '/images/coimbatore1.jpg' },
    { id: 10, city: 'Madurai', address: 'Madurai, Tamil Nadu', phone: '+91 452 000 0003', img: '/images/madurai1.jpg' },
    { id: 11, city: 'Trichy', address: 'Trichy, Tamil Nadu', phone: '+91 431 000 0004', img: '/images/trichy01.jpg' },
    { id: 12, city: 'Dubai', address: 'Al Karama, Dubai, UAE', phone: '+971 4 000 0001', img: '/images/dubai1.jpg' },
    { id: 13, city: 'Malaysia – Kuala Lumpur', address: 'Brickfields, Kuala Lumpur', phone: '+603 000 0001', img: '/images/malaysia1.jpg' },
    { id: 14, city: 'France – Paris', address: 'Rue du Faubourg-Saint-Denis, Paris', phone: '+33 1 000 0001', img: '/images/france1.jpg' },
    { id: 15, city: 'USA – California', address: 'Milpitas, California', phone: '+1 408 000 0001', img: '/images/milpitas1.jpg' },
]

export default function Outlets() {
    return (
        <main>
            {/* Page Header */}
            <div
                className="relative flex items-center justify-center min-h-[40vh] overflow-hidden pt-20"
                style={{ backgroundImage: 'url(/images/outlet1-2048x0.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
            >
                <div className="absolute inset-0 bg-brand-red/70" />
                <div className="relative z-10 text-center py-12">
                    <h2 className="font-script text-brand-gold text-5xl mb-2">Find</h2>
                    <h1 className="font-heading font-light text-white text-3xl tracking-widest uppercase">Our Outlets</h1>
                </div>
            </div>

            <section className="bg-brand-red py-16 px-4">
                <div className="max-w-site mx-auto">
                    <div className="text-center mb-12">
                        <p className="text-brand-cream/80 max-w-xl mx-auto font-heading">
                            We have over <span className="text-brand-gold font-semibold">100+ outlets</span> across
                            India and internationally. Find the one nearest to you.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {outlets.map((outlet) => (
                            <div
                                key={outlet.id}
                                className="bg-brand-darkred/60 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group"
                            >
                                <div className="overflow-hidden h-40">
                                    <img
                                        src={outlet.img}
                                        alt={outlet.city}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>
                                <div className="p-4">
                                    <h3 className="text-brand-gold font-heading font-semibold uppercase tracking-wider text-sm mb-2">
                                        {outlet.city}
                                    </h3>
                                    <p className="text-brand-cream/70 text-xs leading-relaxed mb-2">{outlet.address}</p>
                                    <a
                                        href={`tel:${outlet.phone}`}
                                        className="text-brand-gold text-xs hover:underline"
                                    >
                                        {outlet.phone}
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    )
}
