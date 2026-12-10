import React, { useState, useEffect, lazy, Suspense } from 'react';
import { DEFAULT_CONTACT_SETTINGS, PRICING_PACKAGES } from './data/landingData';
import { ContactSettings, PricingPackage, OrderRecord } from './types';

// Import Modular Section Components
import { HeroSection } from './components/HeroSection';
import { VideoSection } from './components/VideoSection';
import { DailyStruggleSection } from './components/DailyStruggleSection';
import { SolutionSection } from './components/SolutionSection';
import { VideoDemoSection } from './components/VideoDemoSection';
import { TrustSection } from './components/TrustSection';
import { PricingSection } from './components/PricingSection';
import { OrderFormSection } from './components/OrderFormSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { StickyBottomCta } from './components/StickyBottomCta';
import { OrderToastNotification } from './components/OrderToastNotification';

// Lazy-load admin sheet and Firebase SDK so storefront visitors download far less JS
const AdminSheetPage = lazy(() =>
  import('./components/AdminSheetPage').then((m) => ({ default: m.AdminSheetPage }))
);

function isSheetRoute(): boolean {
  const path = window.location.pathname.replace(/\/+$/, '');
  return path === '/sheet';
}

export default function App() {
  const [onSheetRoute, setOnSheetRoute] = useState<boolean>(() => isSheetRoute());

  useEffect(() => {
    const handlePopState = () => setOnSheetRoute(isSheetRoute());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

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

  const [selectedPackage, setSelectedPackage] = useState<PricingPackage>(PRICING_PACKAGES[0]);

  useEffect(() => {
    if (onSheetRoute) return;

    const schemaData = {
      "@context": "https://schema.org/",
      "@type": "Product",
      "name": "Automatic Electric Egg Cooker (6 Egg Capacity)",
      "description": "Ultra-fast automatic electric egg cooker with one-touch steam cooking, automatic shut off, and easy peeling.",
      "brand": {
        "@type": "Brand",
        "name": contact.businessName || "Automatic Egg Cooker"
      },
      "offers": {
        "@type": "Offer",
        "url": window.location.href,
        "priceCurrency": "NGN",
        "price": "45000",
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
  }, [contact.businessName, onSheetRoute]);

  if (onSheetRoute) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#f4f7fb]" />}>
        <AdminSheetPage />
      </Suspense>
    );
  }

  const scrollToOrderForm = () => {
    const formElement = document.getElementById('order-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOrderSuccess = (record: OrderRecord) => {
    import('./firebase')
      .then(({ saveOrderToFirestore }) => saveOrderToFirestore(record))
      .catch((err) => {
        console.error('Failed to persist order to Firestore:', err);
      });
  };

  return (
    <div className="min-h-screen bg-[#021d3a] text-slate-900 selection:bg-[#f8e71c] selection:text-[#021d3a] pb-20">
      <main>
        {/* SECTION 1: NAVY HERO */}
        <HeroSection onOrderClick={scrollToOrderForm} />

        {/* SECTION 2: WHITE VIDEO SHOWCASE */}
        <VideoSection onOrderClick={scrollToOrderForm} />

        {/* SECTION 3: ICE SLATE DAILY STRUGGLE */}
        <DailyStruggleSection onOrderClick={scrollToOrderForm} />

        {/* SECTION 4: NAVY SOLUTION */}
        <SolutionSection onOrderClick={scrollToOrderForm} />

        {/* SECTION 5: WHITE VIDEO DEMO & 3 SIMPLE STEPS */}
        <VideoDemoSection onOrderClick={scrollToOrderForm} />

        {/* SECTION 6: ICE SLATE VERIFIED VIDEO REVIEWS & PROOF (BEFORE PRICING) */}
        <TrustSection onOrderClick={scrollToOrderForm} />

        {/* SECTION 7: WHITE PRICING */}
        <PricingSection
          selectedPackageId={selectedPackage.id}
          onSelectPackage={setSelectedPackage}
          onOrderNowClick={scrollToOrderForm}
        />

        {/* SECTION 8: WHITE ORDER FORM */}
        <OrderFormSection
          contact={contact}
          selectedPackage={selectedPackage}
          onSelectPackage={setSelectedPackage}
          onOrderSuccess={handleOrderSuccess}
        />

        {/* SECTION 9: ICE SLATE FAQ */}
        <FaqSection />

        {/* SECTION 10: NAVY FINAL CTA */}
        <FinalCtaSection onOrderClick={scrollToOrderForm} />
      </main>

      <StickyBottomCta
        onOrderClick={scrollToOrderForm}
        offerPrice={selectedPackage.offerPrice}
      />
      <OrderToastNotification />
    </div>
  );
}
