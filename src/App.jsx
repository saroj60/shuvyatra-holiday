import { useEffect, useState } from 'react';
import {
  DESTINATIONS as DEFAULT_DESTINATIONS,
  PACKAGES as DEFAULT_PACKAGES,
} from './data/travelData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import ServicesPage from './components/ServicesPage';
import DestinationsSection from './components/DestinationsSection';
import DestinationsPage from './components/DestinationsPage';
import PackagesSection from './components/PackagesSection';
import PackagesPage from './components/PackagesPage';
import PackageDetailPage from './components/PackageDetailPage';
import CategoriesSection from './components/CategoriesSection';
import WhyUsSection from './components/WhyUsSection';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import GalleryPage from './components/GalleryPage';
import AdminDashboard from './components/AdminDashboard';
import OffersSection from './components/OffersSection';
import PlannerSection from './components/PlannerSection';
import TestimonialsSection from './components/TestimonialsSection';
import StoriesSection from './components/StoriesSection';
import Footer from './components/Footer';
import ItineraryModal from './components/ItineraryModal';
import Reveal from './components/Reveal';
import TravelChatbot from './components/TravelChatbot';
import WhatsAppFloat from './components/WhatsAppFloat';

const DEFAULT_SETTINGS = {
  companyName: 'Seashell Tours and Travels Pvt. Ltd.',
  phone: '01-5401641',
  whatsapp: '+977 9714584128',
  address: 'Kumaripati-19, Lalitpur, Nepal',
  heroTitle: 'Your Next Adventure Begins Here',
};

function loadStored(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

const VALID_PAGES = new Set([
  'services',
  'destinations',
  'packages',
  'gallery',
  'about',
  'contact',
  'admin',
]);

function getCleanPathFromLocation() {
  if (window.location.hash.startsWith('#/')) {
    return window.location.hash.slice(1).replace(/\/+$/, '') || '/';
  }
  return window.location.pathname.replace(/\/+$/, '') || '/';
}

function parseRoute(path, packagesList) {
  if (path.startsWith('/package/')) {
    const id = decodeURIComponent(path.slice('/package/'.length));
    const pkg = packagesList.find((p) => String(p.id) === id) || null;
    if (pkg) return { page: 'package-detail', pkg };
    return { page: 'packages', pkg: null };
  }
  const slug = path.slice(1);
  if (VALID_PAGES.has(slug)) {
    return { page: slug, pkg: null };
  }
  return { page: 'home', pkg: null };
}

export default function App() {
  const [packages, setPackages] = useState(() =>
    loadStored('seashell_packages', DEFAULT_PACKAGES)
  );
  const initialRoute = parseRoute(getCleanPathFromLocation(), packages);
  const [currentPage, setCurrentPage] = useState(initialRoute.page);
  const [destinations, setDestinations] = useState(() =>
    loadStored('seashell_destinations', DEFAULT_DESTINATIONS)
  );
  const [enquiries, setEnquiries] = useState(() =>
    loadStored('seashell_enquiries', [])
  );
  const [siteSettings, setSiteSettings] = useState(() =>
    loadStored('seashell_settings', DEFAULT_SETTINGS)
  );

  const [activeDestination, setActiveDestination] = useState('all');
  const [selectedPackage, setSelectedPackage] = useState(initialRoute.pkg);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchSummary, setSearchSummary] = useState('');
  const [modalPackage, setModalPackage] = useState(null);
  const [plannerPreset, setPlannerPreset] = useState({ country: '', preference: '' });

  const scrollToPageContent = (fallbackToTop = true) => {
    setTimeout(() => {
      const contentEl = document.getElementById('page-content');
      if (contentEl) {
        contentEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (fallbackToTop) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 50);
  };

  const openPackageDetail = (pkg) => {
    setSelectedPackage(pkg);
    setCurrentPage('package-detail');
    const targetPath = `/package/${encodeURIComponent(pkg.id)}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    scrollToPageContent();
  };

  useEffect(() => {
    localStorage.setItem('seashell_packages', JSON.stringify(packages));
  }, [packages]);

  useEffect(() => {
    localStorage.setItem('seashell_destinations', JSON.stringify(destinations));
  }, [destinations]);

  useEffect(() => {
    localStorage.setItem('seashell_enquiries', JSON.stringify(enquiries));
  }, [enquiries]);

  useEffect(() => {
    localStorage.setItem('seashell_settings', JSON.stringify(siteSettings));
  }, [siteSettings]);

  useEffect(() => {
    if (window.location.hash.startsWith('#/')) {
      window.history.replaceState(null, '', getCleanPathFromLocation());
    }

    const handlePopState = () => {
      const next = parseRoute(getCleanPathFromLocation(), packages);
      setCurrentPage(next.page);
      setSelectedPackage(next.pkg);
      if (next.page === 'home' || next.page === 'admin') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        scrollToPageContent();
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [packages]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigate = (page, sectionId) => {
    if (VALID_PAGES.has(page)) {
      setCurrentPage(page);
      setSelectedPackage(null);
      const targetPath = `/${page}`;
      if (window.location.pathname !== targetPath || window.location.hash) {
        window.history.pushState(null, '', targetPath);
      }
      if (page === 'admin') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        scrollToPageContent();
      }
      return;
    }

    setCurrentPage('home');
    setSelectedPackage(null);
    if (window.location.pathname !== '/' || window.location.hash) {
      window.history.pushState(null, '', '/');
    }
    setTimeout(() => {
      if (sectionId && sectionId !== 'top') {
        scrollToSection(sectionId);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 40);
  };

  const handleAddEnquiry = ({ source, subject, details }) => {
    const newEntry = {
      id: `enq-${Date.now()}`,
      source,
      subject,
      details,
      status: 'New',
      createdAt: new Date().toLocaleString(),
    };
    setEnquiries((prev) => [newEntry, ...prev]);
  };

  const handleUpdateEnquiryStatus = (id, status) => {
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
  };

  const handleDeleteEnquiry = (id) => {
    setEnquiries((prev) => prev.filter((e) => e.id !== id));
  };

  const handleResetDefaults = () => {
    setPackages(DEFAULT_PACKAGES);
    setDestinations(DEFAULT_DESTINATIONS);
    setSiteSettings(DEFAULT_SETTINGS);
    localStorage.removeItem('seashell_packages');
    localStorage.removeItem('seashell_destinations');
    localStorage.removeItem('seashell_settings');
  };

  const handleSearchPackages = (query) => {
    setActiveDestination('all');
    setSearchQuery(query);
    if (query) {
      setSearchSummary(`Showing packages matching "${query}".`);
      scrollToSection('packages');
    } else {
      setSearchSummary('');
    }
  };

  const handleSelectDestination = (destKey) => {
    setActiveDestination(destKey);
    setSearchQuery('');
    setSearchSummary('');
    scrollToSection('packages');
  };

  const handleFilterChange = (destKey) => {
    setActiveDestination(destKey);
    setSearchQuery('');
    setSearchSummary('');
  };

  const handleEnquirePackage = (titleOrDest) => {
    setPlannerPreset({
      country: titleOrDest,
      preference: `Interested in "${titleOrDest}" package departing from Kathmandu.`,
    });
  };

  const handleSelectCategory = (categoryName) => {
    setPlannerPreset({
      country: '',
      preference: `Looking for a tailored ${categoryName} itinerary.`,
    });
  };

  const handleSelectOffer = (country, preference) => {
    setPlannerPreset({ country, preference });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        siteSettings={siteSettings}
      />
      {currentPage === 'admin' ? (
        <div key="admin" className="animate-page-enter flex-1 flex flex-col">
          <AdminDashboard
            packages={packages}
            destinations={destinations}
            enquiries={enquiries}
            siteSettings={siteSettings}
            onSavePackages={setPackages}
            onSaveDestinations={setDestinations}
            onUpdateEnquiryStatus={handleUpdateEnquiryStatus}
            onDeleteEnquiry={handleDeleteEnquiry}
            onSaveSettings={setSiteSettings}
            onResetDefaults={handleResetDefaults}
            onBackHome={() => handleNavigate('home', 'top')}
          />
        </div>
      ) : currentPage === 'services' ? (
        <div key="services" className="animate-page-enter flex-1 flex flex-col">
          <ServicesPage
            onBackHome={() => handleNavigate('home', 'top')}
            onRequestService={(country, preference) => {
              handleSelectOffer(country, preference);
              handleNavigate('home', 'planner');
            }}
            onExplorePackages={() => {
              setActiveDestination('all');
              setSearchSummary('');
              handleNavigate('packages');
            }}
          />
        </div>
      ) : currentPage === 'destinations' ? (
        <div key="destinations" className="animate-page-enter flex-1 flex flex-col">
          <DestinationsPage
            destinations={destinations}
            packages={packages}
            onBackHome={() => handleNavigate('home', 'top')}
            onExploreDestinationPackages={(destKey) => {
              setActiveDestination(destKey);
              setSearchSummary('');
              handleNavigate('packages');
            }}
            onEnquireDestination={(country, preference) => {
              handleSelectOffer(country, preference);
              handleNavigate('home', 'planner');
            }}
          />
        </div>
      ) : currentPage === 'package-detail' && selectedPackage ? (
        <div key={`pkg-${selectedPackage.id}`} className="animate-page-enter flex-1 flex flex-col">
          <PackageDetailPage
            pkg={selectedPackage}
            onBackPackages={() => handleNavigate('packages')}
            onAddEnquiry={handleAddEnquiry}
          />
        </div>
      ) : currentPage === 'packages' ? (
        <div key="packages" className="animate-page-enter flex-1 flex flex-col">
          <PackagesPage
            packages={packages}
            activeDestination={activeDestination}
            onFilterChange={handleFilterChange}
            onBackHome={() => handleNavigate('home', 'top')}
            onViewItinerary={openPackageDetail}
            onEnquirePackage={(titleOrDest) => {
              handleEnquirePackage(titleOrDest);
              handleNavigate('home', 'planner');
            }}
          />
        </div>
      ) : currentPage === 'gallery' ? (
        <div key="gallery" className="animate-page-enter flex-1 flex flex-col">
          <GalleryPage
            onBackHome={() => handleNavigate('home', 'top')}
            onPlanDestination={(country, preference) => {
              handleSelectOffer(country, preference);
              handleNavigate('home', 'planner');
            }}
          />
        </div>
      ) : currentPage === 'about' ? (
        <div key="about" className="animate-page-enter flex-1 flex flex-col">
          <AboutPage
            onBackHome={() => handleNavigate('home', 'top')}
            onOpenServices={() => handleNavigate('services')}
            onOpenPlanner={() => handleNavigate('home', 'planner')}
          />
        </div>
      ) : currentPage === 'contact' ? (
        <div key="contact" className="animate-page-enter flex-1 flex flex-col">
          <ContactPage
            onBackHome={() => handleNavigate('home', 'top')}
            onAddEnquiry={handleAddEnquiry}
          />
        </div>
      ) : (
        <main key="home" id="top" className="animate-page-enter flex-1">
          <Hero
            heroTitle={siteSettings.heroTitle}
            onSearchPackages={handleSearchPackages}
            onOpenServices={() => handleNavigate('services')}
            onOpenPackages={() => handleNavigate('packages')}
          />
          <Reveal>
            <ServicesSection
              onRequestService={handleSelectOffer}
              onExplorePackages={() => {
                setActiveDestination('all');
                setSearchSummary('');
              }}
            />
          </Reveal>
          <Reveal>
            <DestinationsSection
              destinations={destinations}
              onSelectDestination={handleSelectDestination}
              onViewAllDestinations={() => handleNavigate('destinations')}
            />
          </Reveal>
          <Reveal>
            <PackagesSection
              packages={packages}
              activeDestination={activeDestination}
              searchQuery={searchQuery}
              searchSummary={searchSummary}
              onFilterChange={handleFilterChange}
              onViewItinerary={openPackageDetail}
              onEnquirePackage={handleEnquirePackage}
              onViewAllPackages={() => handleNavigate('packages')}
            />
          </Reveal>
          <Reveal>
            <CategoriesSection onSelectCategory={handleSelectCategory} />
          </Reveal>
          <Reveal>
            <WhyUsSection />
          </Reveal>
          <Reveal>
            <OffersSection onSelectOffer={handleSelectOffer} />
          </Reveal>
          <Reveal>
            <PlannerSection
              presetCountry={plannerPreset.country}
              presetPreference={plannerPreset.preference}
              onAddEnquiry={handleAddEnquiry}
            />
          </Reveal>
          <Reveal>
            <TestimonialsSection />
          </Reveal>
          <Reveal>
            <StoriesSection />
          </Reveal>
        </main>
      )}
      <Footer
        onOpenAdmin={() => handleNavigate('admin')}
        siteSettings={siteSettings}
      />
      <ItineraryModal
        pkg={modalPackage}
        onClose={() => setModalPackage(null)}
        onRequestQuote={(pkg) =>
          setPlannerPreset({
            country: pkg.destination,
            preference: `Requesting full PDF itinerary & NPR quote for "${pkg.title}" (${pkg.duration}, ${pkg.price}).`,
          })
        }
      />
      <TravelChatbot
        packages={packages}
        siteSettings={siteSettings}
        onNavigate={handleNavigate}
        onOpenPlanner={(country, preference) => {
          handleSelectOffer(country, preference);
          handleNavigate('home', 'planner');
        }}
      />
      <WhatsAppFloat whatsapp={siteSettings.whatsapp} />
    </div>
  );
}
