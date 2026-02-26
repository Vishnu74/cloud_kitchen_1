import { useState } from 'react'

const celebImages = [
    '/images/celeb1.jpg', '/images/celeb2.jpg', '/images/celeb3.jpg', '/images/celeb4.jpg',
    '/images/celeb5.jpg', '/images/celeb6.jpg', '/images/celeb7.jpg', '/images/celeb8.jpg',
    '/images/celeb9.jpg', '/images/celeb10.jpg', '/images/celeb11.jpg', '/images/celeb12.jpg',
]

export default function CelebritiesGallery() {
    const [active, setActive] = useState(null)

    return (
        <main>
            <div
                className="relative flex items-center justify-center min-h-[40vh] overflow-hidden pt-20"
                style={{ backgroundImage: 'url(/images/three-col-1-2048x0.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
            >
                <div className="absolute inset-0 bg-brand-red/70" />
                <div className="relative z-10 text-center py-12">
                    <h2 className="font-script text-brand-gold text-5xl mb-2">Celebrity</h2>
                    <h1 className="font-heading font-light text-white text-3xl tracking-widest uppercase">Gallery</h1>
                </div>
            </div>

            <section className="bg-brand-red py-16 px-4">
                <div className="max-w-site mx-auto">
                    <div className="text-center mb-10">
                        <p className="text-brand-cream/80 font-heading max-w-xl mx-auto">
                            Celebrities from across India and beyond have visited our outlets to experience the legendary taste.
                        </p>
                    </div>

                    <div className="columns-2 sm:columns-3 md:columns-4 gap-3 space-y-3">
                        {celebImages.map((img, i) => (
                            <img
                                key={i}
                                src={img}
                                alt={`Celebrity Visit ${i + 1}`}
                                onClick={() => setActive(img)}
                                className="w-full rounded-xl cursor-pointer hover:scale-105 transition-transform duration-300 hover:opacity-90 shadow-md break-inside-avoid"
                                onError={(e) => { e.target.style.display = 'none' }}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {active && (
                <div className="fixed inset-0 bg-black/90 z-[999999] flex items-center justify-center p-4" onClick={() => setActive(null)}>
                    <img src={active} alt="Celebrity" className="max-w-full max-h-full rounded-xl shadow-2xl" />
                    <button className="absolute top-4 right-4 text-white text-3xl hover:text-brand-gold">✕</button>
                </div>
            )}
        </main>
    )
}
