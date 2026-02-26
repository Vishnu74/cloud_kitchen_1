import { useState } from 'react'

const jobs = [
    { title: 'Restaurant Manager', location: 'Chennai / Bengaluru', type: 'Full Time', dept: 'Operations' },
    { title: 'Head Chef – Biryani Specialist', location: 'Dindigul / Pan India', type: 'Full Time', dept: 'Kitchen' },
    { title: 'Kitchen Staff', location: 'Pan India', type: 'Full Time', dept: 'Kitchen' },
    { title: 'Cashier / Counter Staff', location: 'Pan India', type: 'Full Time', dept: 'Operations' },
    { title: 'Delivery Executive', location: 'Chennai / Bengaluru', type: 'Full Time', dept: 'Delivery' },
    { title: 'Marketing Executive', location: 'Bengaluru', type: 'Full Time', dept: 'Marketing' },
]

function SimplePageHeader({ title, subtitle }) {
    return (
        <div className="relative flex items-center justify-center min-h-[40vh] overflow-hidden pt-20"
            style={{ backgroundImage: 'url(/images/three-col-1-2048x0.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
            <div className="absolute inset-0 bg-brand-red/70" />
            <div className="relative z-10 text-center py-12">
                {subtitle && <h2 className="font-script text-brand-gold text-5xl mb-2">{subtitle}</h2>}
                <h1 className="font-heading font-light text-white text-3xl tracking-widest uppercase">{title}</h1>
            </div>
        </div>
    )
}

export default function Career() {
    const [selected, setSelected] = useState(null)
    const [form, setForm] = useState({ name: '', email: '', phone: '', resume: '' })

    return (
        <main>
            <SimplePageHeader title="Career" subtitle="Join Us" />

            <section className="bg-brand-red py-16 px-4">
                <div className="max-w-site mx-auto">
                    <div className="text-center mb-12">
                        <p className="text-brand-cream/80 max-w-xl mx-auto font-heading">
                            Be part of a legendary team. We are always looking for passionate people to join the Thalappakatti family.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {jobs.map((job, i) => (
                            <div key={i} className="bg-brand-darkred/60 rounded-xl p-6 shadow-lg hover:-translate-y-1 transition-transform duration-300">
                                <span className="text-xs text-brand-gold font-heading tracking-wider uppercase">{job.dept}</span>
                                <h3 className="text-white font-heading font-semibold text-base my-2">{job.title}</h3>
                                <p className="text-brand-cream/70 text-sm mb-1">📍 {job.location}</p>
                                <p className="text-brand-cream/70 text-sm mb-4">⏰ {job.type}</p>
                                <button
                                    onClick={() => setSelected(job)}
                                    className="btn-text text-xs"
                                >
                                    Apply Now
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Apply modal */}
            {selected && (
                <div className="fixed inset-0 bg-black/80 z-[999999] flex items-center justify-center p-4">
                    <div className="bg-brand-darkred rounded-xl p-8 w-full max-w-md shadow-2xl">
                        <h3 className="font-heading font-semibold text-white text-lg mb-1">Apply for</h3>
                        <p className="text-brand-gold font-heading text-sm mb-6">{selected.title}</p>
                        <form onSubmit={(e) => { e.preventDefault(); setSelected(null) }} className="space-y-4">
                            {[{ label: 'Name', name: 'name' }, { label: 'Email', name: 'email', type: 'email' }, { label: 'Phone', name: 'phone', type: 'tel' }].map(f => (
                                <input
                                    key={f.name}
                                    type={f.type || 'text'}
                                    placeholder={f.label}
                                    className="w-full bg-brand-red/60 border border-white/20 text-white placeholder-white/40 px-4 py-2.5 rounded focus:outline-none focus:border-brand-gold"
                                    required
                                />
                            ))}
                            <textarea
                                placeholder="Cover letter (optional)"
                                rows={3}
                                className="w-full bg-brand-red/60 border border-white/20 text-white placeholder-white/40 px-4 py-2.5 rounded focus:outline-none focus:border-brand-gold resize-none"
                            />
                            <div className="flex gap-3">
                                <button type="submit" className="btn-primary flex-1 py-2.5">Submit</button>
                                <button type="button" onClick={() => setSelected(null)} className="flex-1 py-2.5 border border-white/30 text-white font-heading text-sm uppercase tracking-wider hover:border-brand-gold transition-colors">Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </main>
    )
}
