import React, { useState, useEffect } from 'react';
import { DEFAULT_CONTACT_SETTINGS, PRICING_PACKAGES } from './data/landingData';
import { ContactSettings, PricingPackage, OrderRecord } from './types';

// Import Modular Section Components
import { HeroSection } from './components/HeroSection';
import { VideoSection } from './components/VideoSection';
import { DailyStruggleSection } from './components/DailyStruggleSection';
import { SolutionSection } from './components/SolutionSection';
import { VideoDemoSection } from './components/VideoDemoSection';
import { FeaturesSection } from './components/FeaturesSection';
import { GallerySection } from './components/GallerySection';
import { AudienceSection } from './components/AudienceSection';
import { WhyPeopleLoveItSection } from './components/WhyPeopleLoveItSection';
import { PricingSection } from './components/PricingSection';
import { LimitedStockSection } from './components/LimitedStockSection';
import { FaqSection } from './components/FaqSection';
import { OrderFormSection } from './components/OrderFormSection';
import { TrustSection } from './components/TrustSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { StickyBottomCta } from './components/StickyBottomCta';
import { SectionDivider } from './components/SectionDivider';

export default function App() {
  const [contact] = useState<ContactSettings>(() => {
    const saved = localStorage.getItem('egg_cooker_contact');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_CONTACT_SETTINGS,
          ...parsed,
          googleSheetsWebhookUrl: parsed.googleSheetsWebhookUrl || DEFAULT_CONTACT_SETTINGS.googleSheetsWebhookUrl,
        };
      } catch (e) {
        console.error('Failed to parse saved contact settings', e);
      }
    }
    return DEFAULT_CONTACT_SETTINGS;
  });

  const [selectedPackage, setSelectedPackage] = useState<PricingPackage>(PRICING_PACKAGES[0]); // Default 1 Cooker

  // Inject Schema.org JSON-LD for rich snippets and search optimization
  useEffect(() => {
    const schemaData = {
      "@context": "https://schema.org/",
      "@type": "Product",
      "name": "Automatic Electric Egg Cooker (6 Egg Capacity)",
      "image": [
        "https://images.unsplash.com/photo-1525351484163-7529414344d8"
      ],
      "description": "Ultra-fast automatic electric egg cooker with one-touch steam cooking, automatic shut off, and easy peeling.",
      "brand": {
        "@type": "Brand",
        "name": contact.businessName || "Automatic Egg Cooker"
      },
      "offers": {
        "@type": "Offer",
        "url": window.location.href,
        "priceCurrency": "NGN",
        "price": "25000",
        "priceValidUntil": "2026-12-31",
        "itemCondition": "https://schema.org/NewCondition",
        "availability": "https://schema.org/InStock",
        "seller": {
          "@type": "Organization",
          "name": contact.businessName || "Automatic Egg Cooker Store"
        }
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "1420"
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schemaData);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, [contact.businessName]);

  const scrollToOrderForm = () => {
    const formElement = document.getElementById('order-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOrderSuccess = (_record: OrderRecord) => {
    // order handled
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-amber-500 selection:text-white pb-20 sm:pb-24">
      <main>
        {/* SECTION 1: FULL WIDTH HERO */}
        <HeroSection contact={contact} onOrderClick={scrollToOrderForm} />

        <SectionDivider variant="gold-node" icon="sparkles" />

        {/* SECTION 2: VIDEO */}
        <VideoSection />

        <SectionDivider variant="glowing-bar" />

        {/* SECTION 3: THE DAILY STRUGGLE */}
        <DailyStruggleSection onOrderClick={scrollToOrderForm} />

        <SectionDivider variant="gold-node" icon="flame" />

        {/* SECTION 4: INTRODUCE THE SOLUTION */}
        <SolutionSection onOrderClick={scrollToOrderForm} />

        <SectionDivider variant="slant" />

        {/* SECTION 5: VIDEO DEMONSTRATION */}
        <VideoDemoSection onOrderClick={scrollToOrderForm} />

        <SectionDivider variant="gold-node" icon="star" />

        {/* SECTION 6: FEATURES + BENEFITS */}
        <FeaturesSection />

        <SectionDivider variant="minimal-dots" />

        {/* SECTION 7: IMAGE GALLERY */}
        <GallerySection onOrderClick={scrollToOrderForm} />

        <SectionDivider variant="gold-node" icon="shield" />

        {/* SECTION 8: WHO IS THIS FOR */}
        <AudienceSection />

        <SectionDivider variant="glowing-bar" />

        {/* SECTION 9: WHY PEOPLE LOVE IT */}
        <WhyPeopleLoveItSection />

        <SectionDivider variant="gold-node" icon="zap" />

        {/* SECTION 10 & 11: PRICING & PACKAGES */}
        <PricingSection
          selectedPackageId={selectedPackage.id}
          onSelectPackage={setSelectedPackage}
          onOrderNowClick={scrollToOrderForm}
        />

        {/* SECTION 12: LIMITED STOCK */}
        <LimitedStockSection />

        <SectionDivider variant="gold-node" icon="sparkles" />

        {/* SECTION 13: FAQ */}
        <FaqSection />

        <SectionDivider variant="glowing-bar" />

        {/* SECTION 14: ORDER FORM & GOOGLE APPS SCRIPT BACKEND */}
        <OrderFormSection
          contact={contact}
          selectedPackage={selectedPackage}
          onSelectPackage={setSelectedPackage}
          onOrderSuccess={handleOrderSuccess}
        />

        <SectionDivider variant="gold-node" icon="shield" />

        {/* SECTION 15: TRUST SECTION */}
        <TrustSection onOrderClick={scrollToOrderForm} />

        {/* SECTION 16: FINAL CTA */}
        <FinalCtaSection onOrderClick={scrollToOrderForm} />
      </main>

      {/* Mobile Sticky Bottom CTA */}
      <StickyBottomCta
        onOrderClick={scrollToOrderForm}
        offerPrice={selectedPackage.offerPrice}
      />
    </div>
  );
}
