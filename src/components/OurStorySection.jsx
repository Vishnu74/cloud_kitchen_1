import { Link } from 'react-router-dom'

export default function OurStorySection() {
    return (
        <section className="bg-brand-red py-20 px-4">
            <div className="max-w-site mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    {/* Text */}
                    <div className="lg:col-span-6 text-center px-4">
                        <h2 className="font-script text-brand-gold text-4xl md:text-5xl mb-1">Discover</h2>
                        <h1 className="font-heading font-light text-white text-3xl tracking-widest uppercase mb-4">
                            Our Story
                        </h1>
                        <div className="text-brand-gold text-xl mb-6">✦</div>
                        <p className="text-brand-cream/90 leading-relaxed mb-4 text-center">
                            The Thalappakatti Biriyani Hotel's roots can be traced all the way back to 1957.
                            Founded by Mr. Nagasamy Naidu under the name Anandha Vilas Biriyani Hotel in
                            Dindigul. He always wore a turban called THALAPA (a traditional head dress), which
                            over the years became synonymous with his brand and cooking styles…
                        </p>
                        <Link to="/about-us" className="btn-text">
                            About Us
                        </Link>
                    </div>

                    {/* Portrait 1 */}
                    <div className="lg:col-span-3 flex justify-center">
                        <img
                            src="/images/vertical-photo1-2-200x300.jpg"
                            alt="Thalappakatti Story"
                            className="rounded-[20px] h-[300px] w-auto object-cover shadow-xl"
                        />
                    </div>

                    {/* Portrait 2 */}
                    <div className="lg:col-span-3 flex justify-center">
                        <img
                            src="/images/vertical-photo-3.jpg"
                            alt="Thalappakatti Story"
                            className="rounded-[20px] h-[300px] w-auto object-cover shadow-xl"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
