import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'

export default function HeroSection() {
    const videoRef = useRef(null)
    const [paused, setPaused] = useState(false)

    const togglePause = () => {
        if (!videoRef.current) return
        if (videoRef.current.paused) {
            videoRef.current.play()
            setPaused(false)
        } else {
            videoRef.current.pause()
            setPaused(true)
        }
    }

    return (
        <section className="relative w-full h-screen overflow-hidden flex items-center justify-center">
            {/* Video background */}
            <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                poster="/images/poster.png"
                className="absolute inset-0 w-full h-full object-cover"
            >
                <source src="/images/the-legend-tvc.mp4" type="video/mp4" />
            </video>

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/40" />

            {/* Pause button */}
            <button
                onClick={togglePause}
                className="absolute left-4 bottom-8 z-10 w-8 h-8 bg-white/20 hover:bg-white/40 flex items-center justify-center transition-colors"
                aria-label={paused ? 'Play' : 'Pause'}
            >
                {paused ? (
                    <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                ) : (
                    <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
                )}
            </button>

            {/* Content overlay */}
            <div className="relative z-10 text-center px-4">
                <h2 className="font-script text-brand-gold text-5xl md:text-7xl mb-2 leading-none">
                    Welcome
                </h2>
                <h1 className="font-heading font-extralight text-white text-3xl md:text-5xl tracking-widest uppercase mb-6">
                    Legendary Biriyani
                </h1>

                {/* Separator */}
                <div className="flex items-center justify-center gap-4 mb-4">
                    <div className="h-px w-20 bg-brand-gold/60" />
                    <span className="text-brand-gold text-2xl">✦</span>
                    <div className="h-px w-20 bg-brand-gold/60" />
                </div>

                <h5 className="font-heading font-semibold text-white tracking-widest uppercase text-sm mb-8">
                    THE LEGENDARY TASTE OF DINDIGUL
                </h5>

                <a
                    href="https://dindigulthalappakatti.uengage.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-brand-red text-white font-heading font-semibold tracking-widest uppercase text-sm px-8 py-3 hover:bg-brand-gold transition-colors duration-300"
                >
                    Order Online
                </a>
            </div>

            {/* Down arrow */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </div>
        </section>
    )
}
