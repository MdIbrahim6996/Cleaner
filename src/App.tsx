import Contact from "./elements/Contact";
import FaqFooterSection from "./elements/FAQs";
import Hero from "./elements/Hero";
import CleaningOfferSection from "./elements/Offer";
import PricingTestimonials from "./elements/Pricing";
import ServicesSection from "./elements/Services";
import SpecializeSection from "./elements/Specialization";

const App = () => {
    return (
        <div>
            <Hero />
            <SpecializeSection />
            <PricingTestimonials />
            <ServicesSection />
            <CleaningOfferSection />
            <Contact />
            <FaqFooterSection />
        </div>
    );
};

export default App;
