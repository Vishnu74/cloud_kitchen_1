function LegalPage({ title, subtitle, children }) {
    return (
        <main>
            <div className="relative flex items-center justify-center min-h-[35vh] overflow-hidden pt-20"
                style={{ backgroundImage: 'url(/images/frontpage-menu-2048x0.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="absolute inset-0 bg-brand-red/75" />
                <div className="relative z-10 text-center py-12">
                    {subtitle && <h2 className="font-script text-brand-gold text-4xl mb-2">{subtitle}</h2>}
                    <h1 className="font-heading font-light text-white text-3xl tracking-widest uppercase">{title}</h1>
                </div>
            </div>
            <section className="bg-brand-red py-16 px-4">
                <div className="max-w-3xl mx-auto bg-brand-darkred/40 rounded-xl p-8 md:p-12 shadow-lg prose prose-invert max-w-none">
                    {children}
                </div>
            </section>
        </main>
    )
}

export default function PrivacyPolicy() {
    return (
        <LegalPage title="Privacy Policy">
            <div className="text-brand-cream/90 space-y-5 leading-relaxed font-heading">
                <h2 className="text-brand-gold text-xl font-semibold">Introduction</h2>
                <p>Dindigul Thalappakatti Restaurant ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and share information about you when you visit our website, use our services, or interact with us.</p>

                <h2 className="text-brand-gold text-xl font-semibold">Information We Collect</h2>
                <p>We may collect information you provide directly, such as your name, email address, phone number, and any other information you submit through our contact forms or feedback forms.</p>

                <h2 className="text-brand-gold text-xl font-semibold">How We Use Your Information</h2>
                <ul className="list-disc pl-5 space-y-2 text-brand-cream/80">
                    <li>To respond to your inquiries and provide customer support</li>
                    <li>To send you updates about our products, promotions, and events</li>
                    <li>To improve our services and website experience</li>
                    <li>To comply with legal obligations</li>
                </ul>

                <h2 className="text-brand-gold text-xl font-semibold">Cookies</h2>
                <p>Our website may use cookies to enhance your browsing experience. You can control cookie settings through your browser preferences.</p>

                <h2 className="text-brand-gold text-xl font-semibold">Contact</h2>
                <p>For any privacy-related queries, please email us at <a href="mailto:feedback@thalappakatti.com" className="text-brand-gold hover:underline">feedback@thalappakatti.com</a>.</p>

                <p className="text-brand-cream/50 text-sm pt-4">Last Updated: February 2026</p>
            </div>
        </LegalPage>
    )
}
