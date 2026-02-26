export default function TermsAndConditions() {
    return (
        <main>
            <div className="relative flex items-center justify-center min-h-[35vh] overflow-hidden pt-20"
                style={{ backgroundImage: 'url(/images/frontpage-menu-2048x0.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="absolute inset-0 bg-brand-red/75" />
                <div className="relative z-10 text-center py-12">
                    <h1 className="font-heading font-light text-white text-3xl tracking-widest uppercase">Terms & Conditions</h1>
                </div>
            </div>

            <section className="bg-brand-red py-16 px-4">
                <div className="max-w-3xl mx-auto bg-brand-darkred/40 rounded-xl p-8 md:p-12 shadow-lg">
                    <div className="text-brand-cream/90 space-y-5 leading-relaxed font-heading">
                        <h2 className="text-brand-gold text-xl font-semibold">Acceptance of Terms</h2>
                        <p>By accessing our website and services, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use our services.</p>

                        <h2 className="text-brand-gold text-xl font-semibold">Use of Website</h2>
                        <p>You may use our website for lawful purposes only. You must not use this site in any way that causes damage to the website or impairs the availability or accessibility of the website.</p>

                        <h2 className="text-brand-gold text-xl font-semibold">Intellectual Property</h2>
                        <p>All content on this website, including text, images, logos, and graphics, is the property of Thalappakatti Hotels Pvt Ltd. and protected by applicable intellectual property laws.</p>

                        <h2 className="text-brand-gold text-xl font-semibold">Limitation of Liability</h2>
                        <p>To the fullest extent permitted by law, we shall not be liable for any indirect, incidental, or consequential damages arising from your use of this website.</p>

                        <h2 className="text-brand-gold text-xl font-semibold">Governing Law</h2>
                        <p>These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Bengaluru, Karnataka, India.</p>

                        <p className="text-brand-cream/50 text-sm pt-4">Last Updated: February 2026</p>
                    </div>
                </div>
            </section>
        </main>
    )
}
