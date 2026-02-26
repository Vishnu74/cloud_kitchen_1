const articles = [
    {
        title: 'California Dreamin\' - The Hindu',
        image: '/images/the-hindu-california-dreamin-article-thumb.jpg',
        full: '/images/the-hindu-california-dreamin-article.jpg',
        date: '2018',
        source: 'The Hindu',
    },
    {
        title: 'Sun News Thinnai Program',
        image: '/images/sun-news-thinnai-program.jpg',
        videoUrl: 'https://www.youtube.com/watch?v=nuUkBtprmMA',
        date: '2017',
        source: 'Sun News',
    },
]

export default function MediaCoverage() {
    return (
        <main>
            <div
                className="relative flex items-center justify-center min-h-[40vh] overflow-hidden pt-20"
                style={{ backgroundImage: 'url(/images/three-col-1-2048x0.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
            >
                <div className="absolute inset-0 bg-brand-red/70" />
                <div className="relative z-10 text-center py-12">
                    <h2 className="font-script text-brand-gold text-5xl mb-2">Press &</h2>
                    <h1 className="font-heading font-light text-white text-3xl tracking-widest uppercase">Media Coverage</h1>
                </div>
            </div>

            <section className="bg-brand-red py-16 px-4">
                <div className="max-w-site mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {articles.map((article, i) => (
                            <div
                                key={i}
                                className="bg-brand-darkred/60 rounded-xl overflow-hidden shadow-lg hover:-translate-y-1 transition-transform duration-300"
                            >
                                <a
                                    href={article.videoUrl || article.full || '#'}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <img
                                        src={article.image}
                                        alt={article.title}
                                        className="w-full h-44 object-cover hover:opacity-90 transition-opacity"
                                    />
                                </a>
                                <div className="p-4">
                                    <p className="text-brand-gold text-xs font-heading tracking-wider uppercase mb-1">
                                        {article.source} · {article.date}
                                    </p>
                                    <h3 className="text-white font-heading font-semibold text-sm leading-snug mb-3">
                                        {article.title}
                                    </h3>
                                    <a
                                        href={article.videoUrl || article.full || '#'}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-text text-xs"
                                    >
                                        {article.videoUrl ? 'Watch Video' : 'Read More'}
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    )
}
