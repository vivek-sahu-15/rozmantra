import HeroSection from "../components/hero";
import ServicesSection from "../components/services";
import RozMantraAboutSection from "../components/section";
import RozMantraTimeline from "../components/test2";
import PortfolioSection from "../components/projects";
import TestimonialsFooter from "../components/testimonial";


function Home() {
    return (
        <>
            <HeroSection />
            <ServicesSection />
            <RozMantraAboutSection />
            <RozMantraTimeline />
            <PortfolioSection />
            <TestimonialsFooter />

        </>
    );
}

export default Home;