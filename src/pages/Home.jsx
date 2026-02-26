import HeroSection from '../components/HeroSection'
import OurStorySection from '../components/OurStorySection'
import MenuPreviewSection from '../components/MenuPreviewSection'
import LocationsSection from '../components/LocationsSection'

export default function Home() {
    return (
        <main className="pt-20">
            <HeroSection />
            <OurStorySection />
            <MenuPreviewSection />
            <LocationsSection />
        </main>
    )
}
