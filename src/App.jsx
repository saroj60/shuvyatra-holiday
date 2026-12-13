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
import PackageDetailPage from './components/PackageDetailPage';
import CategoriesSection from './components/CategoriesSection';
import WhyUsSection from './components/WhyUsSection';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import GalleryPage from './components/GalleryPage';
import AdminDashboard from './components/AdminDashboard';
import AdminLogin from './components/AdminLogin';
import { DEFAULT_CRM_LEADS } from './components/CrmPanel';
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
  companyName: 'Suvayatra Holidays',
  phone: '+977 980-3997680',
  whatsapp: '+977 980-3997680',
  email: 'info@suvayatraholidays.com',
  website: 'suvayatratravel.com.np',
  instagram: 'suvayatraholidays',
  address: 'Koteshwor-32, Kathmandu, Nepal, 44600',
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
    return { page: 'home', pkg: null };
  }
  const slug = path.slice(1);
  if (VALID_PAGES.has(slug)) {
    return { page: slug, pkg: null };
  }
  return { page: 'home', pkg: null };
}

export default function App() {
  const [packages, setPackages] = useState(() =>
    loadStored('suvayatra_packages', DEFAULT_PACKAGES)
  );
  const initialRoute = parseRoute(getCleanPathFromLocation(), packages);
  const [currentPage, setCurrentPage] = useState(initialRoute.page);
  const [destinations, setDestinations] = useState(() =>
    loadStored('suvayatra_destinations', DEFAULT_DESTINATIONS)
  );
  const [enquiries, setEnquiries] = useState(() =>
    loadStored('suvayatra_enquiries', [])
  );
  const [siteSettings, setSiteSettings] = useState(() =>
    loadStored('suvayatra_settings', DEFAULT_SETTINGS)
  );
  const [crmLeads, setCrmLeads] = useState(() =>
    loadStored('suvayatra_crm_leads', DEFAULT_CRM_LEADS)
  );
  const [authUser, setAuthUser] = useState(() =>
    loadStored('suvayatra_auth_user', null)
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
    localStorage.setItem('suvayatra_packages', JSON.stringify(packages));
  }, [packages]);

  useEffect(() => {
    localStorage.setItem('suvayatra_destinations', JSON.stringify(destinations));
  }, [destinations]);

  useEffect(() => {
    localStorage.setItem('suvayatra_enquiries', JSON.stringify(enquiries));
  }, [enquiries]);

  useEffect(() => {
    localStorage.setItem('suvayatra_settings', JSON.stringify(siteSettings));
  }, [siteSettings]);

  useEffect(() => {
    localStorage.setItem('suvayatra_crm_leads', JSON.stringify(crmLeads));
  }, [crmLeads]);

  useEffect(() => {
    if (authUser) {
      localStorage.setItem('suvayatra_auth_user', JSON.stringify(authUser));
    } else {
      localStorage.removeItem('suvayatra_auth_user');
    }
  }, [authUser]);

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
    const nowId = Date.now();
    const newEntry = {
      id: `enq-${nowId}`,
      source,
      subject,
      details,
      status: 'New',
      createdAt: new Date().toLocaleString(),
    };
    setEnquiries((prev) => [newEntry, ...prev]);

    const phoneMatch = details?.match(/(\+?\d[\d\s-]{7,15}\d)/);
    const emailMatch = details?.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
    const newLead = {
      id: `crm-${nowId}`,
      name: subject || 'Website Enquiry',
      phone: phoneMatch ? phoneMatch[1].trim() : '',
      email: emailMatch ? emailMatch[0].trim() : '',
      destination: subject || source,
      travelDate: '',
      travelers: 1,
      estimatedValue: 0,
      paidAmount: 0,
      stage: 'New',
      priority: 'Medium',
      source: source || 'Website',
      assignedTo: 'Unassigned',
      followUpDate: new Date().toISOString().slice(0, 10),
      tags: ['Website Enquiry'],
      createdAt: new Date().toISOString().slice(0, 10),
      notes: [
        {
          id: `n-${nowId}`,
          type: 'System',
          text: details || 'Submitted via website form.',
          timestamp: new Date().toLocaleString(),
        },
      ],
      tasks: [
        {
          id: `t-${nowId}`,
          title: 'Follow up on new website enquiry',
          dueDate: new Date().toISOString().slice(0, 10),
          done: false,
        },
      ],
    };
    setCrmLeads((prev) => [newLead, ...prev]);
  };

  const handleAddCrmLead = (lead) => {
    setCrmLeads((prev) => [lead, ...prev]);
  };

  const handleUpdateCrmLead = (id, patch) => {
    setCrmLeads((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  };

  const handleDeleteCrmLead = (id) => {
    setCrmLeads((prev) => prev.filter((l) => l.id !== id));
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
    setCrmLeads(DEFAULT_CRM_LEADS);
    localStorage.removeItem('suvayatra_packages');
    localStorage.removeItem('suvayatra_destinations');
    localStorage.removeItem('suvayatra_settings');
    localStorage.removeItem('suvayatra_crm_leads');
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
      {currentPage !== 'admin' && (
        <Navbar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          siteSettings={siteSettings}
        />
      )}
      {currentPage === 'admin' ? (
        !authUser ? (
          <div key="admin-login" className="animate-page-enter flex-1 flex flex-col">
            <AdminLogin
              onLogin={(user) => setAuthUser(user)}
              onBackHome={() => handleNavigate('home', 'top')}
            />
          </div>
        ) : (
          <div key="admin" className="animate-page-enter flex-1 flex flex-col">
            <AdminDashboard
              user={authUser}
              onLogout={() => setAuthUser(null)}
              packages={packages}
              destinations={destinations}
              enquiries={enquiries}
              crmLeads={crmLeads}
              siteSettings={siteSettings}
              onSavePackages={setPackages}
              onSaveDestinations={setDestinations}
              onUpdateEnquiryStatus={handleUpdateEnquiryStatus}
              onDeleteEnquiry={handleDeleteEnquiry}
              onAddCrmLead={handleAddCrmLead}
              onUpdateCrmLead={handleUpdateCrmLead}
              onDeleteCrmLead={handleDeleteCrmLead}
              onSaveSettings={setSiteSettings}
              onResetDefaults={handleResetDefaults}
              onBackHome={() => handleNavigate('home', 'top')}
            />
          </div>
        )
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
              handleNavigate('home', 'packages');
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
              handleNavigate('home', 'packages');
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
            onBackPackages={() => handleNavigate('home', 'packages')}
            onAddEnquiry={handleAddEnquiry}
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
            onOpenPackages={() => handleNavigate('home', 'packages')}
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
      {!(currentPage === 'admin' && !authUser) && (
        <Footer
          onOpenAdmin={() => handleNavigate('admin')}
          siteSettings={siteSettings}
        />
      )}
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
      {currentPage !== 'admin' && (
        <>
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
        </>
      )}
    </div>
  );
}
