import Navbar from './Navbar';
import HeroSection from './HeroSection';
import AppShowcase from './AppShowcase';
import QuoteSection from './QuoteSection';
import Dashboard from './Dashboard';
import ValueProposition from './ValueProposition';
import PartnersSection from './PartnersSection';
import RadioMAG from './RadioMAG';
import PricingSection from './PricingSection';
import MayaChat from './MayaChat';
import CTASection from './CTASection';
import InspirationQuote from './InspirationQuote';
import ContactForm from './ContactForm';

export default function MAGApp() {
    return (
        <div className="min-h-screen bg-[#0a0e27] text-white">
            <Navbar />
            <HeroSection />
            <AppShowcase />
            <QuoteSection />
            <Dashboard />
            <RadioMAG />
            <ValueProposition />
            <PricingSection />
            <MayaChat />
            <PartnersSection />
            <CTASection />
            <InspirationQuote />
            <ContactForm />

            {/* Footer */}
            <footer className="relative py-12 border-t border-white/5">
                <div className="absolute inset-0 bg-[#0a0e27]" />
                <div className="relative z-10 max-w-7xl mx-auto px-4">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                                <span className="text-white text-xs font-bold">M</span>
                            </div>
                            <span className="text-white font-bold">MonAutoGestion</span>
                        </div>
                        <p className="text-white/30 text-sm">
                            &copy; 2026 MonAutoGestion. Tous droits reserves.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
