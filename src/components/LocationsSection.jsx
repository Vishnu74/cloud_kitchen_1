import { Link } from 'react-router-dom'

export default function LocationsSection() {
    return (
        <>
            {/* Parallax banner */}
            <div
                className="relative flex items-center justify-center min-h-[50vh] overflow-hidden"
                style={{ backgroundImage: 'url(/images/frontpage-menu-2048x0.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
            >
                <div className="absolute inset-0 bg-brand-red/60" />
                <div className="relative z-10 text-center">
                    <h2 className="font-script text-brand-gold text-5xl md:text-6xl mb-2">The perfect</h2>
                    <h1 className="font-heading font-light text-white text-3xl tracking-widest uppercase">
                        Blend
                    </h1>
                </div>
            </div>

            {/* Content */}
            <section className="bg-brand-red py-20 px-4">
                <div className="max-w-site mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        {/* Text */}
                        <div className="lg:col-span-6 text-center px-4">
                            <h2 className="font-script text-brand-gold text-4xl md:text-5xl mb-1">Discover</h2>
                            <h1 className="font-heading font-light text-white text-3xl tracking-widest uppercase mb-4">
                                Locations
                            </h1>
                            <div className="text-brand-gold text-xl mb-6">✦</div>
                            <p className="text-brand-cream/90 leading-relaxed mb-6 text-center">
                                We promise an intimate and relaxed dining experience that offers something different
                                to local and foreign patrons and ensures you enjoy a memorable food experience every
                                time.
                            </p>
                            <Link to="/outlets" className="btn-text">
                                View our outlets
                            </Link>
                        </div>

                        {/* Outlet images */}
                        <div className="lg:col-span-3 flex justify-center">
                            <img
                                src="/images/vikravandi-outlet-image-1-1024x683.jpg"
                                alt="Vikravandi Outlet"
                                className="rounded-[20px] h-[300px] w-full object-cover shadow-xl"
                            />
                        </div>
                        <div className="lg:col-span-3 flex justify-center">
                            <img
                                src="/images/hennur-outlet-image-4-1024x768.jpg"
                                alt="Hennur Outlet"
                                className="rounded-[20px] h-[300px] w-full object-cover shadow-xl"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
