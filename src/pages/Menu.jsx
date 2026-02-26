const menuCategories = [
    { name: 'Soups', image: '/images/670556371.jpg', count: 7 },
    { name: 'Starters / Appetizers', image: '/images/3943429664.jpg', count: 29 },
    { name: 'Biryani Variety', image: '/images/2530990885.jpg', count: 8 },
    { name: 'Curries & Gravies', image: '/images/3790050782.jpg', count: 13 },
    { name: 'Kebabs & Barbeque', image: '/images/25278590.jpg', count: 6 },
    { name: 'Biryani Buckets (Super Savers)', image: '/images/727455663.jpg', count: 12 },
    { name: 'Combos', image: '/images/2536004765.jpg', count: 14 },
    { name: 'Biryani Party Combo', image: '/images/1072481234.jpg', count: 1 },
    { name: 'Special Meals', image: '/images/317286522.jpg', count: 1 },
    { name: 'Rice & Noodles', image: '/images/3518990107.jpg', count: 3 },
    { name: 'Breads & Parottas', image: '/images/668115564.jpg', count: 9 },
    { name: 'Egg Items', image: '/images/1876195373.jpg', count: 5 },
    { name: 'Dosa & Idiyappam', image: '/images/1456111888.jpg', count: 8 },
    { name: 'Desserts', image: '/images/1510795186.jpg', count: 4 },
    { name: 'Beverages', image: '/images/1768590089.jpg', count: 8 },
]

export default function Menu() {
    return (
        <main>
            {/* Page Header */}
            <div
                className="relative flex items-center justify-center min-h-[40vh] overflow-hidden pt-20"
                style={{ backgroundImage: 'url(/images/three-col-1-2048x0.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
            >
                <div className="absolute inset-0 bg-brand-red/70" />
                <div className="relative z-10 text-center py-12">
                    <h1 className="font-heading font-light text-white text-4xl tracking-widest uppercase">
                        Menu
                    </h1>
                </div>
            </div>

            {/* Categories Grid */}
            <section className="bg-brand-red py-16 px-4">
                <div className="max-w-site mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="font-script text-brand-gold text-4xl mb-2">Our</h2>
                        <h3 className="font-heading font-light text-white text-2xl tracking-widest uppercase mb-4">
                            Delicacies
                        </h3>
                        <div className="text-brand-gold text-xl">✦</div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
                        {menuCategories.map((cat) => (
                            <div
                                key={cat.name}
                                className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer hover:shadow-2xl transition-shadow duration-300"
                            >
                                <img
                                    src={cat.image}
                                    alt={cat.name}
                                    className="w-full h-36 object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-3">
                                    <h3 className="font-heading font-semibold text-white text-sm leading-tight">
                                        {cat.name}
                                    </h3>
                                    <p className="text-brand-gold text-xs mt-0.5">{cat.count} items</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Order Online CTA */}
                    <div className="text-center mt-16">
                        <p className="text-brand-cream/80 mb-6 font-heading text-lg">
                            Ready to order? Try our online ordering platform!
                        </p>
                        <a
                            href="https://dindigulthalappakatti.uengage.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary text-base px-10 py-3"
                        >
                            Order Online Now
                        </a>
                    </div>
                </div>
            </section>
        </main>
    )
}
