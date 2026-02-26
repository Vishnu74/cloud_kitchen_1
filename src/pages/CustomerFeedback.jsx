import { useState } from 'react'

export default function CustomerFeedback() {
    const [form, setForm] = useState({ name: '', email: '', outlet: '', rating: '5', message: '' })
    const [submitted, setSubmitted] = useState(false)

    return (
        <main>
            <div className="relative flex items-center justify-center min-h-[40vh] overflow-hidden pt-20"
                style={{ backgroundImage: 'url(/images/three-col-1-2048x0.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
                <div className="absolute inset-0 bg-brand-red/70" />
                <div className="relative z-10 text-center py-12">
                    <h2 className="font-script text-brand-gold text-5xl mb-2">Share</h2>
                    <h1 className="font-heading font-light text-white text-3xl tracking-widest uppercase">Your Feedback</h1>
                </div>
            </div>

            <section className="bg-brand-red py-16 px-4">
                <div className="max-w-lg mx-auto">
                    {submitted ? (
                        <div className="text-center py-16">
                            <div className="text-brand-gold text-6xl mb-4">⭐</div>
                            <h2 className="font-heading font-semibold text-white text-2xl mb-2">Thank you!</h2>
                            <p className="text-brand-cream/80">Your feedback means a lot to us.</p>
                        </div>
                    ) : (
                        <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="space-y-5 bg-brand-darkred/50 rounded-xl p-8 shadow-lg">
                            <h3 className="font-heading font-semibold text-white text-lg mb-2">We'd love to hear from you</h3>
                            {[
                                { label: 'Your Name *', name: 'name', type: 'text', required: true },
                                { label: 'Email', name: 'email', type: 'email', required: false },
                                { label: 'Outlet Visited', name: 'outlet', type: 'text', required: false },
                            ].map(f => (
                                <div key={f.name}>
                                    <label className="block text-brand-cream/80 text-sm mb-1 font-heading">{f.label}</label>
                                    <input type={f.type} required={f.required}
                                        className="w-full bg-brand-red/60 border border-white/20 text-white px-4 py-2.5 rounded focus:outline-none focus:border-brand-gold transition-colors" />
                                </div>
                            ))}
                            <div>
                                <label className="block text-brand-cream/80 text-sm mb-1 font-heading">Rating</label>
                                <div className="flex gap-2">
                                    {[1, 2, 3, 4, 5].map(r => (
                                        <button
                                            key={r}
                                            type="button"
                                            onClick={() => setForm({ ...form, rating: String(r) })}
                                            className={`text-2xl transition-transform hover:scale-125 ${Number(form.rating) >= r ? 'text-brand-gold' : 'text-white/30'}`}
                                        >★</button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className="block text-brand-cream/80 text-sm mb-1 font-heading">Your Feedback *</label>
                                <textarea required rows={5}
                                    className="w-full bg-brand-red/60 border border-white/20 text-white px-4 py-2.5 rounded focus:outline-none focus:border-brand-gold transition-colors resize-none" />
                            </div>
                            <button type="submit" className="btn-primary w-full py-3">Submit Feedback</button>
                        </form>
                    )}
                </div>
            </section>
        </main>
    )
}
