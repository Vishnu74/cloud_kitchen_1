import { useState } from 'react'

export default function ContactUs() {
    const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', message: '' })
    const [submitted, setSubmitted] = useState(false)

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitted(true)
    }

    return (
        <main>
            {/* Page Header */}
            <div className="relative flex items-center justify-center min-h-[40vh] overflow-hidden pt-20"
                style={{ backgroundImage: 'url(/images/outlet1-2048x0.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
                <div className="absolute inset-0 bg-brand-red/70" />
                <div className="relative z-10 text-center py-12">
                    <h2 className="font-script text-brand-gold text-5xl mb-2">Find us</h2>
                    <h1 className="font-heading font-light text-white text-3xl tracking-widest uppercase">Contact</h1>
                </div>
            </div>

            <section className="bg-brand-red py-16 px-4">
                <div className="max-w-site mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Address */}
                        <div>
                            <h3 className="font-heading font-semibold text-white uppercase tracking-widest text-sm mb-4">
                                Corporate Office
                            </h3>
                            <p className="text-brand-cream/90 leading-relaxed mb-4">
                                Thalappakatti Hotels Pvt Ltd.,<br />
                                No. 25/30, Fourth floor,<br />
                                Ramky House, Hennur Outer Ring Rd,<br />
                                Kalyan Nagar,<br />
                                Bengaluru, Karnataka – 560043.
                            </p>
                            <p className="text-brand-cream/90 mb-4">
                                Email:{' '}
                                <a href="mailto:feedback@thalappakatti.com" className="text-brand-gold hover:underline">
                                    feedback@thalappakatti.com
                                </a>
                            </p>
                            <a
                                href="https://api.whatsapp.com/send?phone=917825898898"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-[#455a62] text-white font-heading font-semibold tracking-wider uppercase text-sm px-5 py-2.5 hover:bg-[#3a4e57] transition-colors"
                            >
                                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                                WhatsApp Us
                            </a>

                            {/* Google Map */}
                            <div className="mt-8 rounded-xl overflow-hidden shadow-lg">
                                <iframe
                                    title="Thalappakatti Location"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.547!2d77.622!3d13.011!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAwJzM5LjYiTiA3N8KwMzUnMjMuMiJF!5e0!3m2!1sen!2sin!4v1234567890"
                                    width="100%"
                                    height="250"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                />
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div>
                            <h3 className="font-heading font-semibold text-white uppercase tracking-widest text-sm mb-6">
                                Reach Us
                            </h3>
                            {submitted ? (
                                <div className="bg-brand-gold/20 border border-brand-gold rounded-xl p-6 text-center">
                                    <p className="text-brand-gold font-heading font-semibold text-lg">
                                        Thank you! We'll be in touch soon.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    {[
                                        { label: 'Your Name *', name: 'name', type: 'text', required: true },
                                        { label: 'Your Email *', name: 'email', type: 'email', required: true },
                                        { label: 'Contact No *', name: 'phone', type: 'tel', required: true },
                                        { label: 'Company', name: 'company', type: 'text', required: false },
                                    ].map((field) => (
                                        <div key={field.name}>
                                            <label className="block text-brand-cream/80 text-sm font-heading mb-1">
                                                {field.label}
                                            </label>
                                            <input
                                                type={field.type}
                                                name={field.name}
                                                value={form[field.name]}
                                                onChange={handleChange}
                                                required={field.required}
                                                className="w-full bg-brand-darkred/60 border border-white/20 text-white placeholder-white/40 px-4 py-2.5 rounded focus:outline-none focus:border-brand-gold transition-colors"
                                            />
                                        </div>
                                    ))}
                                    <div>
                                        <label className="block text-brand-cream/80 text-sm font-heading mb-1">
                                            Your Message
                                        </label>
                                        <textarea
                                            name="message"
                                            value={form.message}
                                            onChange={handleChange}
                                            rows={5}
                                            className="w-full bg-brand-darkred/60 border border-white/20 text-white placeholder-white/40 px-4 py-2.5 rounded focus:outline-none focus:border-brand-gold transition-colors resize-none"
                                        />
                                    </div>
                                    <button type="submit" className="btn-primary w-full py-3">
                                        Send Message
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
