import { useState } from 'react'

const galleryImages = [
    '/images/nung1.jpg', '/images/tnagar1.jpg', '/images/omr1.jpg', '/images/velachery1.jpg',
    '/images/mountroad1.jpg', '/images/jayanagar_branch_00.jpg', '/images/marathahalli01.jpg',
    '/images/vikravandi-outlet-image-1-1024x683.jpg', '/images/hennur-outlet-image-4-1024x768.jpg',
    '/images/dindigul-bypass1.jpg', '/images/trichy01.jpg', '/images/coimbatore1.jpg',
]

export default function OutletsGallery() {
    const [active, setActive] = useState(null)

    return (
        <main>
            <div
                className="relative flex items-center justify-center min-h-[40vh] overflow-hidden pt-20"
                style={{ backgroundImage: 'url(/images/outlet1-2048x0.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
            >
                <div className="absolute inset-0 bg-brand-red/70" />
                <div className="relative z-10 text-center py-12">
                    <h2 className="font-script text-brand-gold text-5xl mb-2">Our</h2>
                    <h1 className="font-heading font-light text-white text-3xl tracking-widest uppercase">Outlets Gallery</h1>
                </div>
            </div>

            <section className="bg-brand-red py-16 px-4">
                <div className="max-w-site mx-auto">
                    <div className="columns-2 sm:columns-3 md:columns-4 gap-3 space-y-3">
                        {galleryImages.map((img, i) => (
                            <img
                                key={i}
                                src={img}
                                alt={`Outlet ${i + 1}`}
                                onClick={() => setActive(img)}
                                className="w-full rounded-xl cursor-pointer hover:scale-105 transition-transform duration-300 hover:opacity-90 shadow-md break-inside-avoid"
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Lightbox */}
            {active && (
                <div className="fixed inset-0 bg-black/90 z-[999999] flex items-center justify-center p-4" onClick={() => setActive(null)}>
                    <img src={active} alt="Gallery" className="max-w-full max-h-full rounded-xl shadow-2xl" />
                    <button className="absolute top-4 right-4 text-white text-3xl hover:text-brand-gold">✕</button>
                </div>
            )}
        </main>
    )
}
