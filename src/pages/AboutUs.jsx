function PageHeader({ bgImage, title, subtitle }) {
    return (
        <div
            className="relative flex items-center justify-center min-h-[40vh] overflow-hidden pt-20"
            style={{ backgroundImage: `url(${bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
        >
            <div className="absolute inset-0 bg-brand-red/70" />
            <div className="relative z-10 text-center py-12 px-4">
                {subtitle && (
                    <h2 className="font-script text-brand-gold text-4xl md:text-5xl mb-2">{subtitle}</h2>
                )}
                <h1 className="font-heading font-light text-white text-3xl tracking-widest uppercase">
                    {title}
                </h1>
            </div>
        </div>
    )
}

export default function AboutUs() {
    return (
        <main>
            <PageHeader bgImage="/images/three-col-1-2048x0.jpg" subtitle="Our" title="Heritage" />

            <section className="bg-brand-red py-16 px-4">
                <div className="max-w-site mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        {/* Story text */}
                        <div>
                            <h2 className="font-script text-brand-gold text-4xl mb-2">Discover</h2>
                            <h1 className="font-heading font-light text-white text-2xl tracking-widest uppercase mb-4">
                                Our Story
                            </h1>
                            <div className="text-brand-gold text-xl mb-6">✦</div>
                            <div className="text-brand-cream/90 leading-relaxed space-y-4">
                                <p>
                                   We proudly serve families across Tamil Nadu, bringing authentic flavors and traditional hospitality to every celebration.
                                </p>
                                <p>
                                    From grand wedding feasts to engagement ceremonies, birthday parties, and festive gatherings, we specialize in creating unforgettable dining experiences for life’s most important moments.
                                </p>
                                <p>
                                   Rooted in tradition and crafted with care, our catering combines classic Tamil cuisine with professional service and seamless execution. Every event is handled with dedication, quality ingredients, and attention to detail — just like we would for our own family.
                                </p>
                                {/* <p>
                                    Today, Thalappakatti has grown from a single outlet in Dindigul to a global
                                    brand with over 100 outlets across India, UAE, Malaysia, France, USA, and Sri
                                    Lanka, maintaining the same legendary taste and quality that Mr. Nagasamy Naidu
                                    first perfected.
                                </p> */}
                            </div>
                        </div>

                        {/* Images */}
                        <div className="space-y-6">
                            <img
                                src="/images/photo1.png"
                                alt="Thalappakatti Founder"
                                className="w-full rounded-[20px] shadow-xl object-cover"
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <img
                                    src="/images/photo3.jpg"
                                    alt="Thalappakatti Restaurant"
                                    className="rounded-[20px] shadow-md object-cover h-40 w-full"
                                />
                                <img
                                    src="/images/new3.jpg"
                                    alt="Thalappakatti Biryani"
                                    className="rounded-[20px] shadow-md object-cover h-40 w-full"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Awards section */}
                    <div className="mt-16 text-center">
                        <h2 className="font-script text-brand-gold text-4xl mb-2">Our</h2>
                        <h3 className="font-heading font-light text-white text-2xl tracking-widest uppercase mb-4">
                            Awards & Recognition
                        </h3>
                        <div className="text-brand-gold text-xl mb-8">✦</div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { src: '/images/most-iconic-265x250.png', alt: 'Most Iconic Award' },
                                { src: '/images/business_line-265x250.png', alt: 'Business Line Award' },
                                { src: '/images/retail-visionary.png', alt: 'Retail Visionary Award' },
                                { src: '/images/time-food.jpg', alt: 'Times Food Award' },
                            ].map((award) => (
                                <img
                                    key={award.alt}
                                    src={award.src}
                                    alt={award.alt}
                                    className="mx-auto max-h-36 object-contain rounded hover:scale-105 transition-transform duration-300"
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
