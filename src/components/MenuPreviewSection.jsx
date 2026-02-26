import { Link } from 'react-router-dom'

const foodItems = [
    { src: '/images/chettinadu-milagu-nalli-chops-kulambu-300x200.jpg', alt: 'Chettinadu Milagu Nalli Chops Kulambu' },
    { src: '/images/moru-moru-stick-chicken-300x200.jpg', alt: 'Moru Moru Stick Chicken' },
    { src: '/images/seer-fish-fry-300x200.jpg', alt: 'Seer Fish Fry' },
    { src: '/images/thalappakatti-chicken-biriyani--300x200.jpg', alt: 'Thalappakatti Chicken Biriyani' },
]

export default function MenuPreviewSection() {
    return (
        <>
            {/* Parallax banner */}
            <div
                className="relative flex items-center justify-center min-h-[50vh] overflow-hidden"
                style={{ backgroundImage: 'url(/images/three-col-1-2048x0.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
            >
                <div className="absolute inset-0 bg-brand-red/60" />
                <div className="relative z-10 text-center">
                    <h2 className="font-script text-brand-gold text-5xl md:text-6xl mb-2">Tasteful</h2>
                    <h1 className="font-heading font-light text-white text-3xl tracking-widest uppercase">
                        Delicacies
                    </h1>
                </div>
            </div>

            {/* Content */}
            <section className="bg-brand-red py-20 px-4">
                <div className="max-w-site mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Food gallery grid */}
                        <div className="grid grid-cols-2 gap-3">
                            {foodItems.map((item) => (
                                <img
                                    key={item.alt}
                                    src={item.src}
                                    alt={item.alt}
                                    className="w-full h-36 object-cover rounded-[20px] shadow-md hover:scale-105 transition-transform duration-300"
                                />
                            ))}
                        </div>

                        {/* Text */}
                        <div className="text-center lg:text-left px-4">
                            <h2 className="font-script text-brand-gold text-4xl md:text-5xl mb-1">Discover</h2>
                            <h1 className="font-heading font-light text-white text-3xl tracking-widest uppercase mb-4">
                                Menu
                            </h1>
                            <div className="text-brand-gold text-xl mb-6">✦</div>
                            <p className="text-brand-cream/90 leading-relaxed mb-6 text-center lg:text-left">
                                For those with pure food indulgence in mind, come and sate your desires with our
                                ever changing internationally and seasonally inspired dishes. We love food, lots of
                                different food, just like you.
                            </p>
                            <Link to="/menu" className="btn-text">
                                View The Full Menu
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
