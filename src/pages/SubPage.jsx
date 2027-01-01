
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import AboutSection from '../sections/AboutSection';
import FleetSection from '../sections/FleetSection';
import ServicesSection from '../sections/ServicesSection';
import TourPackagesSection from '../sections/TourPackagesSection';
import DestinationsSection from '../sections/DestinationsSection';
import ContactSection from '../sections/ContactSection';
import BookingProcessSection from '../sections/BookingProcessSection';
import FaqSection from '../sections/FaqSection';

const SITE_URL = 'https://www.tirumalatirupaticab.com';

const PAGE_META = {
  about: {
    path: '/about',
    title: 'About Us | Tirumala Tirupati Cab',
    heading: 'About TIRUMALA TIRUPATI CABS',
    subtitle: 'Your trusted travel partner in Tirupati for Tirumala Darshan, airport transfers, and South India tours.',
  },
  vehicles: {
    path: '/vehicles',
    title: 'Tirupati Cab Fleet & Rates | Tirumala Tirupati Cab',
    heading: 'Our Vehicle Fleet & Rental Rates',
    subtitle: 'Sedans, SUVs/MPVs, Tempo Travellers, Force Urbania, and 22-seater Mini Buses with transparent per-km tariffs.',
  },
  services: {
    path: '/services',
    title: 'Cab Rental Services in Tirupati | Tirumala Tirupati Cab',
    heading: 'Tirupati Cab Rental Services',
    subtitle: 'Tirupati to Tirumala cabs, airport & railway station pickups, local sightseeing, and outstation taxis.',
  },
  packages: {
    path: '/tour-packages',
    title: 'Tirupati Tour Packages | Tirumala Tirupati Cab',
    heading: 'Tirupati & Tirumala Tour Packages',
    subtitle: 'Private vehicle pilgrimage circuits tailored around your Tirumala Darshan and family schedule.',
  },
  destinations: {
    path: '/destinations',
    title: 'Temples & Tourist Places | Tirumala Tirupati Cab',
    heading: 'Popular Temples & Tourist Destinations',
    subtitle: 'Explore Tirumala, Tirupati local temples, Srikalahasti, Kanipakam, Vellore Golden Temple, and Chandragiri Fort.',
  },
  contact: {
    path: '/contact',
    title: 'Contact Tirumala Tirupati Cab | Call 8886707046',
    heading: 'Contact TIRUMALA TIRUPATI CABS',
    subtitle: 'Call 8886707046, message on WhatsApp, or visit our office in Korlagunta, Maruthi Nagar, Tirupati.',
  },
};

export default function SubPage({ pageKey, onOpenBooking }) {
  const meta = PAGE_META[pageKey] || PAGE_META.about;

  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${meta.path}`;

    document.title = meta.title;

    const setMeta = (selector, attribute, key, content) => {
      let element = document.querySelector(selector);

      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }

      element.setAttribute('content', content);
    };

    setMeta(
      'meta[name="description"]',
      'name',
      'description',
      meta.subtitle
    );

    setMeta(
      'meta[property="og:title"]',
      'property',
      'og:title',
      meta.title
    );

    setMeta(
      'meta[property="og:description"]',
      'property',
      'og:description',
      meta.subtitle
    );

    setMeta(
      'meta[property="og:url"]',
      'property',
      'og:url',
      canonicalUrl
    );

    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }

    canonical.setAttribute('href', canonicalUrl);

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [meta]);

  return (
    <>
      <section className="bg-navy-900 text-white py-12 sm:py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-400 hover:underline mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-[1.28]">
                {meta.heading}
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 max-w-2xl">
                {meta.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={BUSINESS_INFO.telLink}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/15"
              >
                <Phone className="w-4 h-4 text-gold-400" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book a Cab</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {pageKey === 'about' && (
        <>
          <AboutSection onOpenBooking={onOpenBooking} />
          <BookingProcessSection onOpenBooking={onOpenBooking} />
        </>
      )}

      {pageKey === 'vehicles' && (
        <>
          <FleetSection onBookVehicle={(vehicleName) => onOpenBooking({ vehicle: vehicleName })} />
          <FaqSection />
        </>
      )}

      {pageKey === 'services' && (
        <>
          <ServicesSection onEnquireService={(destination) => onOpenBooking({ destination })} />
          <BookingProcessSection onOpenBooking={onOpenBooking} />
        </>
      )}

      {pageKey === 'packages' && (
        <>
          <TourPackagesSection onEnquirePackage={(pkgTitle) => onOpenBooking({ destination: pkgTitle })} />
          <DestinationsSection onSelectDestination={(destName) => onOpenBooking({ destination: destName })} />
        </>
      )}

      {pageKey === 'destinations' && (
        <DestinationsSection onSelectDestination={(destName) => onOpenBooking({ destination: destName })} />
      )}

      {pageKey === 'contact' && <ContactSection />}
    </>
  );
}
