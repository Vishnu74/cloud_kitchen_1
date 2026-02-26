const nutritionItems = [
    { name: 'Seeraga Samba Rice (per serving)', calories: '180 kcal', protein: '3.5g', carbs: '38g', fat: '0.5g', fibre: '1.2g' },
    { name: 'Chicken Biryani (per serving)', calories: '480 kcal', protein: '32g', carbs: '52g', fat: '14g', fibre: '2.1g' },
    { name: 'Mutton Biryani (per serving)', calories: '540 kcal', protein: '35g', carbs: '52g', fat: '18g', fibre: '2.0g' },
    { name: 'Vegetable Biryani (per serving)', calories: '360 kcal', protein: '9g', carbs: '58g', fat: '8g', fibre: '4.5g' },
    { name: 'Chicken Curry (per serving)', calories: '310 kcal', protein: '28g', carbs: '12g', fat: '15g', fibre: '1.8g' },
    { name: 'Raita (per serving)', calories: '80 kcal', protein: '4g', carbs: '9g', fat: '2.5g', fibre: '0.5g' },
]

export default function NutritionalInfo() {
    return (
        <main>
            <div className="relative flex items-center justify-center min-h-[40vh] overflow-hidden pt-20"
                style={{ backgroundImage: 'url(/images/three-col-1-2048x0.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
                <div className="absolute inset-0 bg-brand-red/70" />
                <div className="relative z-10 text-center py-12">
                    <h2 className="font-script text-brand-gold text-5xl mb-2">Healthy &</h2>
                    <h1 className="font-heading font-light text-white text-3xl tracking-widest uppercase">Nutritional Information</h1>
                </div>
            </div>

            <section className="bg-brand-red py-16 px-4">
                <div className="max-w-site mx-auto">
                    <div className="mb-10 text-center">
                        <p className="text-brand-cream/80 font-heading max-w-2xl mx-auto">
                            We believe in transparency. Below are the approximate nutritional values for our key dishes.
                            Values are per serving and may vary slightly based on preparation.
                        </p>
                    </div>

                    {/* Nutrition highlight */}
                    <div className="bg-brand-darkred/50 rounded-xl p-6 mb-10 shadow-lg">
                        <h3 className="text-brand-gold font-heading font-semibold text-lg mb-3">Why Seeraga Samba Rice?</h3>
                        <p className="text-brand-cream/80 font-heading leading-relaxed">
                            Seeraga Samba is a special variety of aromatic rice grown in the Dindigul region of Tamil Nadu. It is naturally smaller in grain, rich in fiber, and has a lower glycemic index compared to regular white rice — making it a healthier choice without compromising on taste.
                        </p>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto rounded-xl shadow-lg">
                        <table className="w-full text-sm font-heading">
                            <thead>
                                <tr className="bg-brand-darkred">
                                    <th className="text-left px-5 py-3 text-brand-gold font-semibold tracking-wider uppercase">Dish</th>
                                    <th className="px-4 py-3 text-brand-gold font-semibold tracking-wider uppercase">Calories</th>
                                    <th className="px-4 py-3 text-brand-gold font-semibold tracking-wider uppercase">Protein</th>
                                    <th className="px-4 py-3 text-brand-gold font-semibold tracking-wider uppercase">Carbs</th>
                                    <th className="px-4 py-3 text-brand-gold font-semibold tracking-wider uppercase">Fat</th>
                                    <th className="px-4 py-3 text-brand-gold font-semibold tracking-wider uppercase">Fibre</th>
                                </tr>
                            </thead>
                            <tbody>
                                {nutritionItems.map((item, i) => (
                                    <tr key={i} className={`${i % 2 === 0 ? 'bg-brand-darkred/40' : 'bg-brand-darkred/20'} border-b border-white/5`}>
                                        <td className="px-5 py-3 text-white">{item.name}</td>
                                        <td className="px-4 py-3 text-brand-cream/80 text-center">{item.calories}</td>
                                        <td className="px-4 py-3 text-brand-cream/80 text-center">{item.protein}</td>
                                        <td className="px-4 py-3 text-brand-cream/80 text-center">{item.carbs}</td>
                                        <td className="px-4 py-3 text-brand-cream/80 text-center">{item.fat}</td>
                                        <td className="px-4 py-3 text-brand-cream/80 text-center">{item.fibre}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="text-brand-cream/40 text-xs text-center mt-4 font-heading">
                        * All values are approximate. Actual nutritional content may vary.
                    </p>
                </div>
            </section>
        </main>
    )
}
