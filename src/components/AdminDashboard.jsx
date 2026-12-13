import { useState } from 'react';
import CrmPanel from './CrmPanel';

const AVAILABLE_IMAGES = [
  { label: 'Singapore Marina Bay', value: '/images/singapore.jpg' },
  { label: 'Dubai Skyline', value: '/images/dubai.jpg' },
  { label: 'Bali Island', value: '/images/bali.jpg' },
  { label: 'Thailand Beaches', value: '/images/thailand.jpg' },
  { label: 'Japan Kyoto', value: '/images/japan.jpg' },
  { label: 'Swiss Alps', value: '/images/switzerland.jpg' },
  { label: 'Malaysia Kuala Lumpur', value: '/images/malaysia.jpg' },
  { label: 'Vietnam Ha Long Bay', value: '/images/vietnam.jpg' },
  { label: 'South Korea Seoul', value: '/images/south-korea.jpg' },
  { label: 'Australia Sydney', value: '/images/australia.jpg' },
];

const DEFAULT_INCLUSIONS_TEXT = [
  'Return international airfare from Kathmandu (TIA) with airport taxes',
  'Handpicked 4-star / 5-star hotel accommodation with daily breakfast',
  'Private airport transfers & air-conditioned sightseeing transport',
  'Complete visa documentation & embassy / e-Visa filing assistance',
  'All flagship attraction entry tickets mentioned in the itinerary',
  '24/7 WhatsApp concierge support from Suvayatra Holidays',
].join('\n');

const DEFAULT_EXCLUSIONS_TEXT = [
  'Personal expenses, laundry, minibar & telephone calls',
  'Optional adventure activities or extra excursions not listed',
  'Travel medical insurance (available on request)',
  'Excess baggage charges beyond airline allowance',
].join('\n');

const EMPTY_PKG = {
  id: '',
  destination: 'Singapore',
  locationLabel: '',
  title: '',
  duration: '4 Nights / 5 Days',
  price: 'NPR ',
  image: '/images/singapore.jpg',
  alt: '',
  overview: '',
  departure: 'Kathmandu (TIA)',
  accommodation: '4★ / 5★ Central Hotels',
  transport: 'Private AC Transfers',
  visaSupport: 'Included (Full Filing)',
  tripStyle: 'Private / Family / Group',
  gallery: ['/images/singapore.jpg', '/images/story-passport.jpg', '/images/festive-dubai.jpg'],
  itinerary: [
    { day: 'Day 1', detail: 'Departure from Kathmandu, arrival & private hotel transfer.' },
    { day: 'Day 2–3', detail: 'Curated sightseeing highlights & leisure activities.' },
    { day: 'Final Day', detail: 'Breakfast, shopping & return airport transfer.' },
  ],
  highlightsText: '4-star hotel with breakfast\nAirport transfers included\nVisa assistance',
  inclusionsText: DEFAULT_INCLUSIONS_TEXT,
  exclusionsText: DEFAULT_EXCLUSIONS_TEXT,
};

const EMPTY_DEST = {
  id: '',
  name: '',
  filterKey: '',
  tagline: '',
  description: '',
  image: '/images/singapore.jpg',
  alt: '',
  featured: false,
};

export default function AdminDashboard({
  user,
  onLogout,
  packages,
  destinations,
  enquiries,
  crmLeads = [],
  siteSettings,
  onSavePackages,
  onSaveDestinations,
  onUpdateEnquiryStatus,
  onDeleteEnquiry,
  onAddCrmLead,
  onUpdateCrmLead,
  onDeleteCrmLead,
  onSaveSettings,
  onResetDefaults,
  onBackHome,
}) {
  const allowedTabs = user?.allowedTabs || ['crm', 'packages', 'destinations', 'enquiries', 'settings'];
  const [activeTab, setActiveTab] = useState(allowedTabs[0] || 'crm');
  const [editingPkg, setEditingPkg] = useState(null);
  const [pkgForm, setPkgForm] = useState(EMPTY_PKG);
  const [showPkgForm, setShowPkgForm] = useState(false);

  const [editingDest, setEditingDest] = useState(null);
  const [destForm, setDestForm] = useState(EMPTY_DEST);
  const [showDestForm, setShowDestForm] = useState(false);

  const [settingsForm, setSettingsForm] = useState(siteSettings);
  const [settingsSaved, setSettingsSaved] = useState(false);

  const openNewPackage = () => {
    setEditingPkg(null);
    setPkgForm(EMPTY_PKG);
    setShowPkgForm(true);
  };

  const openEditPackage = (pkg) => {
    setEditingPkg(pkg.id);
    setPkgForm({
      ...EMPTY_PKG,
      ...pkg,
      overview:
        pkg.overview ||
        `Experience the best of ${pkg.destination} with our ${pkg.duration} curated holiday departing from Kathmandu. Thoughtfully balanced for families, couples, and first-time international travelers.`,
      departure: pkg.tripInfo?.departure || 'Kathmandu (TIA)',
      accommodation: pkg.tripInfo?.accommodation || '4★ / 5★ Central Hotels',
      transport: pkg.tripInfo?.transport || 'Private AC Transfers',
      visaSupport: pkg.tripInfo?.visaSupport || 'Included (Full Filing)',
      tripStyle: pkg.tripInfo?.tripStyle || 'Private / Family / Group',
      gallery:
        pkg.gallery && pkg.gallery.length
          ? pkg.gallery
          : [pkg.image, '/images/story-passport.jpg', '/images/festive-dubai.jpg'],
      itinerary:
        pkg.itinerary && pkg.itinerary.length
          ? pkg.itinerary.map((step) => ({ ...step }))
          : EMPTY_PKG.itinerary,
      highlightsText: pkg.highlights.join('\n'),
      inclusionsText: pkg.inclusions ? pkg.inclusions.join('\n') : DEFAULT_INCLUSIONS_TEXT,
      exclusionsText: pkg.exclusions ? pkg.exclusions.join('\n') : DEFAULT_EXCLUSIONS_TEXT,
    });
    setShowPkgForm(true);
  };

  const toggleGalleryImage = (imgUrl) => {
    setPkgForm((prev) => {
      const exists = prev.gallery.includes(imgUrl);
      if (exists) {
        return { ...prev, gallery: prev.gallery.filter((g) => g !== imgUrl) };
      }
      return { ...prev, gallery: [...prev.gallery, imgUrl] };
    });
  };

  const updateItineraryRow = (idx, field, val) => {
    setPkgForm((prev) => ({
      ...prev,
      itinerary: prev.itinerary.map((row, i) => (i === idx ? { ...row, [field]: val } : row)),
    }));
  };

  const addItineraryRow = () => {
    setPkgForm((prev) => ({
      ...prev,
      itinerary: [
        ...prev.itinerary,
        { day: `Day ${prev.itinerary.length + 1}`, detail: '' },
      ],
    }));
  };

  const removeItineraryRow = (idx) => {
    setPkgForm((prev) => ({
      ...prev,
      itinerary: prev.itinerary.filter((_, i) => i !== idx),
    }));
  };

  const handlePkgSubmit = (e) => {
    e.preventDefault();
    const parseLines = (txt) =>
      txt
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);

    const highlights = parseLines(pkgForm.highlightsText);
    const inclusions = parseLines(pkgForm.inclusionsText);
    const exclusions = parseLines(pkgForm.exclusionsText);
    const cleanItinerary = pkgForm.itinerary
      .map((r) => ({ day: r.day.trim(), detail: r.detail.trim() }))
      .filter((r) => r.day && r.detail);

    const newPkg = {
      id: editingPkg || `pkg-${Date.now()}`,
      destination: pkgForm.destination.trim(),
      locationLabel: pkgForm.locationLabel.trim() || pkgForm.destination.trim(),
      title: pkgForm.title.trim(),
      duration: pkgForm.duration.trim(),
      price: pkgForm.price.trim(),
      image: pkgForm.image,
      alt: pkgForm.alt.trim() || pkgForm.title.trim(),
      overview: pkgForm.overview.trim(),
      tripInfo: {
        departure: pkgForm.departure.trim(),
        accommodation: pkgForm.accommodation.trim(),
        transport: pkgForm.transport.trim(),
        visaSupport: pkgForm.visaSupport.trim(),
        tripStyle: pkgForm.tripStyle.trim(),
      },
      gallery: pkgForm.gallery.length ? pkgForm.gallery : [pkgForm.image],
      highlights: highlights.length ? highlights : ['Flights, Hotel & Visa Support'],
      itinerary: cleanItinerary.length ? cleanItinerary : EMPTY_PKG.itinerary,
      inclusions: inclusions.length ? inclusions : parseLines(DEFAULT_INCLUSIONS_TEXT),
      exclusions: exclusions.length ? exclusions : parseLines(DEFAULT_EXCLUSIONS_TEXT),
    };

    if (editingPkg) {
      onSavePackages(packages.map((p) => (p.id === editingPkg ? newPkg : p)));
    } else {
      onSavePackages([newPkg, ...packages]);
    }
    setShowPkgForm(false);
    setEditingPkg(null);
  };

  const handleDeletePackage = (id) => {
    onSavePackages(packages.filter((p) => p.id !== id));
  };

  const openNewDest = () => {
    setEditingDest(null);
    setDestForm(EMPTY_DEST);
    setShowDestForm(true);
  };

  const openEditDest = (dest) => {
    setEditingDest(dest.id);
    setDestForm({ ...dest });
    setShowDestForm(true);
  };

  const handleDestSubmit = (e) => {
    e.preventDefault();
    const newDest = {
      id: editingDest || `dest-${Date.now()}`,
      name: destForm.name.trim(),
      filterKey: destForm.filterKey.trim() || destForm.name.trim(),
      tagline: destForm.tagline.trim(),
      description: destForm.description.trim(),
      image: destForm.image,
      alt: destForm.alt.trim() || destForm.name.trim(),
      featured: Boolean(destForm.featured),
    };

    if (editingDest) {
      onSaveDestinations(destinations.map((d) => (d.id === editingDest ? newDest : d)));
    } else {
      onSaveDestinations([...destinations, newDest]);
    }
    setShowDestForm(false);
    setEditingDest(null);
  };

  const handleDeleteDest = (id) => {
    onSaveDestinations(destinations.filter((d) => d.id !== id));
  };

  const handleSettingsSubmit = (e) => {
    e.preventDefault();
    onSaveSettings(settingsForm);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 3000);
  };

  return (
    <div className="flex-1 bg-white text-slate-900">
      {/* Admin Header */}
      <section className="bg-deep-midnight-blue text-light-on-primary py-10 border-b border-champagne-gold/30">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 font-label text-label-lg text-champagne-gold hover:text-light-secondary-container transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
              <span>Back to Live Website</span>
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              {user && (
                <div className="inline-flex items-center gap-2 bg-light-primary-container/90 border border-champagne-gold/40 rounded-full px-3.5 py-1.5 text-[12px]">
                  <span className="material-symbols-outlined text-[16px] text-champagne-gold" aria-hidden="true">
                    {user.icon || 'person'}
                  </span>
                  <span className="font-label text-white">{user.name}</span>
                  <span className="px-2 py-0.5 rounded-full bg-champagne-gold/20 text-champagne-gold font-label text-[10px] uppercase">
                    {user.roleLabel}
                  </span>
                </div>
              )}

              {user?.role === 'admin' && (
                <button
                  type="button"
                  onClick={onResetDefaults}
                  className="inline-flex items-center gap-1.5 border border-champagne-gold/50 text-champagne-gold px-4 py-2 rounded font-label text-label-md hover:bg-champagne-gold/15 transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    restart_alt
                  </span>
                  <span>Reset Demo Data</span>
                </button>
              )}

              {onLogout && (
                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex items-center gap-1.5 bg-champagne-gold text-deep-midnight-blue px-4 py-2 rounded font-label text-label-md hover:bg-light-secondary-container transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    logout
                  </span>
                  <span>Sign Out</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-label text-label-md text-champagne-gold uppercase">
                Suvayatra Control Center
              </span>
              <h1 className="font-display text-display-md-mobile md:text-display-md font-bold text-white mt-1">
                Admin Dashboard
              </h1>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-light-primary-container/90 border border-champagne-gold/30 rounded-md px-4 py-2.5">
                <span className="block font-headline text-title-lg text-champagne-gold tabular-nums">
                  {crmLeads.length}
                </span>
                <span className="font-label text-label-sm text-soft-sky-blue">CRM Leads</span>
              </div>
              <div className="bg-light-primary-container/90 border border-champagne-gold/30 rounded-md px-4 py-2.5">
                <span className="block font-headline text-title-lg text-champagne-gold tabular-nums">
                  {packages.length}
                </span>
                <span className="font-label text-label-sm text-soft-sky-blue">Packages</span>
              </div>
              <div className="bg-light-primary-container/90 border border-champagne-gold/30 rounded-md px-4 py-2.5">
                <span className="block font-headline text-title-lg text-champagne-gold tabular-nums">
                  {destinations.length}
                </span>
                <span className="font-label text-label-sm text-soft-sky-blue">Destinations</span>
              </div>
              <div className="bg-light-primary-container/90 border border-champagne-gold/30 rounded-md px-4 py-2.5">
                <span className="block font-headline text-title-lg text-champagne-gold tabular-nums">
                  {enquiries.length}
                </span>
                <span className="font-label text-label-sm text-soft-sky-blue">Enquiries</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Tabs & Content */}
      <section className="py-10 max-w-[1280px] mx-auto px-4 md:px-6">
        <div className="flex flex-wrap items-center gap-2 border-b border-light-outline-variant pb-4 mb-8">
          {[
            { id: 'crm', label: `CRM Pipeline (${crmLeads.length})`, icon: 'view_kanban' },
            { id: 'packages', label: 'Holiday Packages', icon: 'luggage' },
            { id: 'destinations', label: 'Destinations', icon: 'public' },
            { id: 'enquiries', label: `Enquiries (${enquiries.length})`, icon: 'inbox' },
            { id: 'settings', label: 'Site & Contact Info', icon: 'tune' },
          ]
            .filter((tab) => allowedTabs.includes(tab.id))
            .map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-label text-label-md transition-colors ${
                  isActive
                    ? 'bg-deep-midnight-blue text-champagne-gold'
                    : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 0: CRM PIPELINE */}
        {activeTab === 'crm' && (
          <CrmPanel
            leads={crmLeads}
            packages={packages}
            onAddLead={onAddCrmLead}
            onUpdateLead={onUpdateCrmLead}
            onDeleteLead={onDeleteCrmLead}
          />
        )}

        {/* TAB 1: HOLIDAY PACKAGES */}
        {activeTab === 'packages' && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-headline text-headline-md text-light-primary">
                  Manage Holiday Packages
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Add, edit, or remove packages — updates appear immediately on the Home and Packages pages.
                </p>
              </div>
              <button
                type="button"
                onClick={openNewPackage}
                className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary px-5 py-2.5 rounded font-label text-label-lg hover:bg-light-primary-container transition-colors"
              >
                <span className="material-symbols-outlined text-[18px] text-champagne-gold" aria-hidden="true">
                  add
                </span>
                <span>Add New Package</span>
              </button>
            </div>

            {showPkgForm && (
              <form
                onSubmit={handlePkgSubmit}
                className="bg-light-surface-container-low border border-champagne-gold/60 rounded-md p-6 grid grid-cols-1 md:grid-cols-2 gap-4 shadow-sm"
              >
                <h3 className="md:col-span-2 font-headline text-headline-sm text-light-primary">
                  {editingPkg ? 'Edit Holiday Package' : 'Create New Holiday Package'}
                </h3>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-primary">Package Title</span>
                  <input
                    type="text"
                    required
                    value={pkgForm.title}
                    onChange={(e) => setPkgForm({ ...pkgForm, title: e.target.value })}
                    placeholder="e.g. Dubai Family Escape"
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-primary">Destination Country</span>
                  <input
                    type="text"
                    required
                    value={pkgForm.destination}
                    onChange={(e) => setPkgForm({ ...pkgForm, destination: e.target.value })}
                    placeholder="e.g. Dubai"
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-primary">Location Subtitle</span>
                  <input
                    type="text"
                    value={pkgForm.locationLabel}
                    onChange={(e) => setPkgForm({ ...pkgForm, locationLabel: e.target.value })}
                    placeholder="e.g. UAE • Dubai & Abu Dhabi"
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-primary">Duration</span>
                  <input
                    type="text"
                    required
                    value={pkgForm.duration}
                    onChange={(e) => setPkgForm({ ...pkgForm, duration: e.target.value })}
                    placeholder="e.g. 5 Nights / 6 Days"
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-primary">Price (NPR)</span>
                  <input
                    type="text"
                    required
                    value={pkgForm.price}
                    onChange={(e) => setPkgForm({ ...pkgForm, price: e.target.value })}
                    placeholder="e.g. NPR 114,000"
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-primary">Cover Photo</span>
                  <select
                    value={pkgForm.image}
                    onChange={(e) => setPkgForm({ ...pkgForm, image: e.target.value })}
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
                  >
                    {AVAILABLE_IMAGES.map((img) => (
                      <option key={img.value} value={img.value}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="md:col-span-2 flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-primary">
                    Package Overview
                  </span>
                  <textarea
                    rows={3}
                    value={pkgForm.overview}
                    onChange={(e) => setPkgForm({ ...pkgForm, overview: e.target.value })}
                    placeholder="Describe the trip overview shown on the Package Detail page..."
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
                  />
                </label>

                {/* Trip Information Fields */}
                <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2 border-t border-light-outline-variant">
                  <span className="sm:col-span-2 lg:col-span-3 font-label text-label-md text-gold-text uppercase">
                    Trip Information
                  </span>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-primary">Departure</span>
                    <input
                      type="text"
                      value={pkgForm.departure}
                      onChange={(e) => setPkgForm({ ...pkgForm, departure: e.target.value })}
                      className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-1.5 font-body text-body-md"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-primary">Accommodation</span>
                    <input
                      type="text"
                      value={pkgForm.accommodation}
                      onChange={(e) => setPkgForm({ ...pkgForm, accommodation: e.target.value })}
                      className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-1.5 font-body text-body-md"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-primary">Transport</span>
                    <input
                      type="text"
                      value={pkgForm.transport}
                      onChange={(e) => setPkgForm({ ...pkgForm, transport: e.target.value })}
                      className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-1.5 font-body text-body-md"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-primary">Visa Support</span>
                    <input
                      type="text"
                      value={pkgForm.visaSupport}
                      onChange={(e) => setPkgForm({ ...pkgForm, visaSupport: e.target.value })}
                      className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-1.5 font-body text-body-md"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-primary">Trip Style</span>
                    <input
                      type="text"
                      value={pkgForm.tripStyle}
                      onChange={(e) => setPkgForm({ ...pkgForm, tripStyle: e.target.value })}
                      className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-1.5 font-body text-body-md"
                    />
                  </label>
                </div>

                {/* Gallery Selector */}
                <div className="md:col-span-2 flex flex-col gap-2 pt-2 border-t border-light-outline-variant">
                  <span className="font-label text-label-md text-gold-text uppercase">
                    Package Gallery Images ({pkgForm.gallery.length} selected)
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {AVAILABLE_IMAGES.map((img) => {
                      const selected = pkgForm.gallery.includes(img.value);
                      return (
                        <button
                          key={img.value}
                          type="button"
                          onClick={() => toggleGalleryImage(img.value)}
                          className={`relative rounded overflow-hidden border-2 text-left transition-all ${
                            selected
                              ? 'border-champagne-gold ring-2 ring-champagne-gold/40'
                              : 'border-light-outline-variant opacity-75 hover:opacity-100'
                          }`}
                        >
                          <img src={img.value} alt={img.label} className="w-full h-16 object-cover" />
                          <span className="block px-1.5 py-1 text-[11px] font-label truncate bg-light-surface">
                            {selected ? '✓ ' : ''}
                            {img.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Day-by-Day Itinerary Editor */}
                <div className="md:col-span-2 flex flex-col gap-3 pt-2 border-t border-light-outline-variant">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-md text-gold-text uppercase">
                      Outline &amp; Detailed Itinerary
                    </span>
                    <button
                      type="button"
                      onClick={addItineraryRow}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded border border-light-primary text-light-primary font-label text-label-sm hover:bg-soft-sky-blue"
                    >
                      <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                        add
                      </span>
                      <span>Add Day</span>
                    </button>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    {pkgForm.itinerary.map((row, idx) => (
                      <div key={idx} className="flex flex-col sm:flex-row gap-2 items-start">
                        <input
                          type="text"
                          value={row.day}
                          onChange={(e) => updateItineraryRow(idx, 'day', e.target.value)}
                          placeholder="Day 1"
                          className="w-full sm:w-32 rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-label text-label-md"
                        />
                        <input
                          type="text"
                          value={row.detail}
                          onChange={(e) => updateItineraryRow(idx, 'detail', e.target.value)}
                          placeholder="Day activity & transfer details..."
                          className="flex-1 w-full rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
                        />
                        {pkgForm.itinerary.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeItineraryRow(idx)}
                            aria-label="Remove day"
                            className="p-2 rounded border border-error/40 text-error hover:bg-error/10 shrink-0"
                          >
                            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                              delete
                            </span>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <label className="md:col-span-2 flex flex-col gap-1 pt-2 border-t border-light-outline-variant">
                  <span className="font-label text-label-md text-light-primary">
                    Card Highlights (one per line)
                  </span>
                  <textarea
                    rows={3}
                    value={pkgForm.highlightsText}
                    onChange={(e) => setPkgForm({ ...pkgForm, highlightsText: e.target.value })}
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-success">
                    Inclusions (one per line)
                  </span>
                  <textarea
                    rows={4}
                    value={pkgForm.inclusionsText}
                    onChange={(e) => setPkgForm({ ...pkgForm, inclusionsText: e.target.value })}
                    className="rounded-sm border border-success/40 bg-light-surface px-3 py-2 font-body text-body-md"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-error">
                    Exclusions (one per line)
                  </span>
                  <textarea
                    rows={4}
                    value={pkgForm.exclusionsText}
                    onChange={(e) => setPkgForm({ ...pkgForm, exclusionsText: e.target.value })}
                    className="rounded-sm border border-error/40 bg-light-surface px-3 py-2 font-body text-body-md"
                  />
                </label>

                <div className="md:col-span-2 flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowPkgForm(false)}
                    className="px-4 py-2 rounded border border-light-outline-variant font-label text-label-md text-light-on-surface-variant hover:bg-light-surface-container"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container"
                  >
                    {editingPkg ? 'Save Changes' : 'Create Package'}
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {packages.map((pkg) => (
                <article
                  key={pkg.id}
                  className="bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-40 overflow-hidden">
                      <img src={pkg.image} alt={pkg.alt} className="w-full h-full object-cover" />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-deep-midnight-blue text-champagne-gold font-label text-label-sm">
                        {pkg.duration}
                      </span>
                    </div>
                    <div className="p-4 flex flex-col gap-1">
                      <span className="font-label text-label-sm text-gold-text">
                        {pkg.destination}
                      </span>
                      <h3 className="font-title text-title-md text-light-primary">{pkg.title}</h3>
                      <span className="font-title text-title-md text-[#0A8FD3] tabular-nums">
                        {pkg.price}
                      </span>
                    </div>
                  </div>
                  <div className="px-4 py-3 bg-light-surface-container border-t border-light-outline-variant flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEditPackage(pkg)}
                      className="flex-1 inline-flex items-center justify-center gap-1 border border-light-primary text-light-primary px-3 py-1.5 rounded font-label text-label-md hover:bg-soft-sky-blue"
                    >
                      <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                        edit
                      </span>
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeletePackage(pkg.id)}
                      className="inline-flex items-center justify-center gap-1 border border-error/40 text-error px-3 py-1.5 rounded font-label text-label-md hover:bg-error/10"
                    >
                      <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                        delete
                      </span>
                      <span>Delete</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: DESTINATIONS */}
        {activeTab === 'destinations' && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-headline text-headline-md text-light-primary">
                  Manage International Destinations
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Control the countries displayed in your Destinations grid and page.
                </p>
              </div>
              <button
                type="button"
                onClick={openNewDest}
                className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary px-5 py-2.5 rounded font-label text-label-lg hover:bg-light-primary-container transition-colors"
              >
                <span className="material-symbols-outlined text-[18px] text-champagne-gold" aria-hidden="true">
                  add
                </span>
                <span>Add Destination</span>
              </button>
            </div>

            {showDestForm && (
              <form
                onSubmit={handleDestSubmit}
                className="bg-light-surface-container-low border border-champagne-gold/60 rounded-md p-6 grid grid-cols-1 md:grid-cols-2 gap-4 shadow-sm"
              >
                <h3 className="md:col-span-2 font-headline text-headline-sm text-light-primary">
                  {editingDest ? 'Edit Destination' : 'Add New Destination'}
                </h3>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-primary">Country / Name</span>
                  <input
                    type="text"
                    required
                    value={destForm.name}
                    onChange={(e) =>
                      setDestForm({ ...destForm, name: e.target.value, filterKey: e.target.value })
                    }
                    placeholder="e.g. Maldives"
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-primary">Photo</span>
                  <select
                    value={destForm.image}
                    onChange={(e) => setDestForm({ ...destForm, image: e.target.value })}
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
                  >
                    {AVAILABLE_IMAGES.map((img) => (
                      <option key={img.value} value={img.value}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="md:col-span-2 flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-primary">Description</span>
                  <textarea
                    rows={2}
                    required
                    value={destForm.description}
                    onChange={(e) => setDestForm({ ...destForm, description: e.target.value })}
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
                  />
                </label>

                <div className="md:col-span-2 flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowDestForm(false)}
                    className="px-4 py-2 rounded border border-light-outline-variant font-label text-label-md text-light-on-surface-variant hover:bg-light-surface-container"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container"
                  >
                    {editingDest ? 'Save Destination' : 'Add Destination'}
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {destinations.map((dest) => (
                <div
                  key={dest.id}
                  className="bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <img src={dest.image} alt={dest.alt} className="w-full h-32 object-cover" />
                    <div className="p-4">
                      <h3 className="font-title text-title-md text-light-primary">{dest.name}</h3>
                      <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 mt-1">
                        {dest.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-4 py-2.5 bg-light-surface-container border-t border-light-outline-variant flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEditDest(dest)}
                      className="flex-1 border border-light-primary text-light-primary px-2.5 py-1 rounded font-label text-label-sm hover:bg-soft-sky-blue"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteDest(dest.id)}
                      className="border border-error/40 text-error px-2.5 py-1 rounded font-label text-label-sm hover:bg-error/10"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: ENQUIRIES INBOX */}
        {activeTab === 'enquiries' && (
          <div className="flex flex-col gap-5">
            <div>
              <h2 className="font-headline text-headline-md text-light-primary">
                Customer Enquiries &amp; Holiday Requests
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Requests submitted through the Holiday Planner or Contact Us page appear here automatically.
              </p>
            </div>

            {enquiries.length === 0 ? (
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-10 text-center">
                <span className="material-symbols-outlined text-[36px] text-gold-text" aria-hidden="true">
                  inbox
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant mt-2">
                  No customer enquiries yet. Try submitting the Holiday Planner or Contact form to see it here live.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {enquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="flex flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-gold-text font-label text-label-sm">
                          {enq.source}
                        </span>
                        <span className="font-title text-title-md text-light-primary">
                          {enq.subject}
                        </span>
                        <span className="font-body text-body-md text-light-on-surface-variant">
                          • {enq.createdAt}
                        </span>
                      </div>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {enq.details}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={enq.status}
                        onChange={(e) => onUpdateEnquiryStatus(enq.id, e.target.value)}
                        aria-label="Enquiry status"
                        className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-1.5 font-label text-label-md text-light-primary"
                      >
                        <option>New</option>
                        <option>In Progress</option>
                        <option>Quoted</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => onDeleteEnquiry(enq.id)}
                        aria-label="Delete enquiry"
                        className="p-2 rounded border border-error/40 text-error hover:bg-error/10"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          delete
                        </span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: SITE & CONTACT SETTINGS */}
        {activeTab === 'settings' && (
          <form
            onSubmit={handleSettingsSubmit}
            className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 md:p-8 max-w-2xl flex flex-col gap-5"
          >
            <div>
              <h2 className="font-headline text-headline-md text-light-primary">
                Website &amp; Contact Information
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Update your business details shown in the header, hero, and footer.
              </p>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-primary">Company Name</span>
              <input
                type="text"
                required
                value={settingsForm.companyName}
                onChange={(e) => setSettingsForm({ ...settingsForm, companyName: e.target.value })}
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-primary">Phone</span>
                <input
                  type="text"
                  required
                  value={settingsForm.phone}
                  onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                  className="rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-primary">WhatsApp Number</span>
                <input
                  type="text"
                  required
                  value={settingsForm.whatsapp}
                  onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp: e.target.value })}
                  className="rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-primary">Email</span>
                <input
                  type="email"
                  value={settingsForm.email || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                  className="rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-primary">Website</span>
                <input
                  type="text"
                  value={settingsForm.website || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, website: e.target.value })}
                  className="rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-primary">Instagram Handle</span>
                <input
                  type="text"
                  value={settingsForm.instagram || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, instagram: e.target.value })}
                  className="rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-primary">Office Address</span>
              <input
                type="text"
                required
                value={settingsForm.address}
                onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-primary">Hero Headline</span>
              <input
                type="text"
                required
                value={settingsForm.heroTitle}
                onChange={(e) => setSettingsForm({ ...settingsForm, heroTitle: e.target.value })}
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md"
              />
            </label>

            <div className="flex items-center justify-between gap-4 pt-2">
              {settingsSaved ? (
                <span className="font-body text-body-md text-success font-medium" role="status">
                  Settings saved and applied across the website!
                </span>
              ) : (
                <span />
              )}
              <button
                type="submit"
                className="bg-light-primary text-light-on-primary px-6 py-2.5 rounded font-label text-label-lg hover:bg-light-primary-container transition-colors"
              >
                Save Settings
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
