export const CRM_STAGES = [
  { id: 'New', label: 'New Lead', color: 'bg-sky-100 text-sky-900 border-sky-300', dot: 'bg-sky-500' },
  { id: 'Contacted', label: 'Contacted', color: 'bg-indigo-100 text-indigo-900 border-indigo-300', dot: 'bg-indigo-500' },
  { id: 'Quoted', label: 'Quoted', color: 'bg-amber-100 text-amber-900 border-amber-300', dot: 'bg-amber-500' },
  { id: 'Visa / Docs', label: 'Visa / Docs', color: 'bg-purple-100 text-purple-900 border-purple-300', dot: 'bg-purple-500' },
  { id: 'Booked', label: 'Booked', color: 'bg-emerald-100 text-emerald-900 border-emerald-300', dot: 'bg-emerald-500' },
  { id: 'Lost', label: 'Lost', color: 'bg-rose-100 text-rose-900 border-rose-300', dot: 'bg-rose-500' },
];

export const CRM_SOURCES = ['Website', 'WhatsApp', 'Instagram', 'Facebook', 'Walk-in', 'Referral'];
export const CRM_PRIORITIES = ['High', 'Medium', 'Low'];
export const CRM_AGENTS = ['Unassigned', 'Aarav K.', 'Sita M.', 'Rohan S.', 'Priya T.'];
export const VISA_DOC_STATUSES = ['Pending', 'Received', 'Verified', 'Submitted'];

export const DEFAULT_VISA_CHECKLIST = [
  { id: 'doc-passport', label: 'Original Passport (6+ months validity)', status: 'Pending' },
  { id: 'doc-bank', label: 'Bank Statement (6 months) & Balance Cert', status: 'Pending' },
  { id: 'doc-tax', label: 'Tax Clearance / Income Proof', status: 'Pending' },
  { id: 'doc-noc', label: 'NOC / Employment or Business Reg.', status: 'Pending' },
  { id: 'doc-photo', label: 'Visa Size Photographs', status: 'Pending' },
  { id: 'doc-itinerary', label: 'Flight & Hotel Booking Itinerary', status: 'Pending' },
  { id: 'doc-insurance', label: 'Travel Medical Insurance', status: 'Pending' },
];

export const WHATSAPP_TEMPLATES = [
  {
    id: 'greeting',
    label: 'Initial Greeting',
    build: (lead) =>
      `Namaste ${lead.name}, thank you for contacting Suvayatra Holidays (Koteshwor-32, Kathmandu)! Regarding your ${lead.destination || 'travel'} enquiry for ${lead.travelers || 1} traveler(s), how may we assist you today?`,
  },
  {
    id: 'quote',
    label: 'Quote Sent',
    build: (lead) =>
      `Namaste ${lead.name}, we have prepared your ${lead.destination} package quotation of ${formatNPR(lead.estimatedValue)} for ${lead.travelers || 1} traveler(s). Please let us know if you would like any hotel or flight adjustments.`,
  },
  {
    id: 'visa-docs',
    label: 'Visa Docs Request',
    build: (lead) =>
      `Namaste ${lead.name}, to proceed with your ${lead.destination} visa application, please share clear scans of your Passport, 6-month Bank Statement, Tax Clearance, and Photo on WhatsApp or visit our Koteshwor-32 office.`,
  },
  {
    id: 'vfs-reminder',
    label: 'VFS / Embassy Reminder',
    build: (lead) =>
      `Namaste ${lead.name}, reminder for your upcoming ${lead.destination} visa appointment${lead.visaInfo?.appointmentDate ? ` on ${lead.visaInfo.appointmentDate}` : ''}. Please carry all original documents and arrive 20 minutes early.`,
  },
  {
    id: 'pre-departure',
    label: 'Pre-Departure / Bon Voyage',
    build: (lead) =>
      `Namaste ${lead.name}, wishing you a wonderful journey to ${lead.destination}${lead.travelDate ? ` on ${lead.travelDate}` : ''}! Your e-tickets and hotel vouchers are ready. Call/WhatsApp +977 980-3997680 anytime during your trip.`,
  },
];

export function formatNPR(amount) {
  const num = Number(amount) || 0;
  return `NPR ${num.toLocaleString('en-NP')}`;
}

export function getPriorityBadge(priority) {
  if (priority === 'High') return 'bg-rose-50 text-rose-700 border-rose-200';
  if (priority === 'Low') return 'bg-slate-100 text-slate-600 border-slate-200';
  return 'bg-amber-50 text-amber-800 border-amber-200';
}

export function getStageMeta(stageId) {
  return CRM_STAGES.find((s) => s.id === stageId) || CRM_STAGES[0];
}

export function isPassportExpiringSoon(expiryDate) {
  if (!expiryDate) return false;
  const exp = new Date(expiryDate);
  const sixMonthsFromNow = new Date();
  sixMonthsFromNow.setMonth(sixMonthsFromNow.getMonth() + 6);
  return exp <= sixMonthsFromNow;
}

export const DEFAULT_CRM_LEADS = [
  {
    id: 'crm-101',
    name: 'Bikash & Anjali Gurung',
    phone: '+977 9841234567',
    email: 'bikash.gurung@gmail.com',
    destination: 'Bali Honeymoon Escape',
    travelDate: '2027-02-14',
    travelers: 2,
    estimatedValue: 290000,
    supplierCost: 238000,
    paidAmount: 100000,
    stage: 'Booked',
    priority: 'High',
    source: 'Instagram',
    assignedTo: 'Priya T.',
    followUpDate: '2026-12-18',
    tags: ['Honeymoon', 'Visa'],
    createdAt: '2026-12-10',
    flightInfo: {
      airline: 'Malaysia Airlines',
      route: 'KTM → KUL → DPS → KTM',
      pnr: 'MH8K2P',
      ticketStatus: 'Issued',
      baggage: '30kg + 7kg',
    },
    visaInfo: {
      passportExpiry: '2029-08-12',
      appointmentDate: '',
      visaStatus: 'Approved (VOA / e-Visa)',
      checklist: DEFAULT_VISA_CHECKLIST.map((d) => ({ ...d, status: 'Verified' })),
    },
    notes: [
      { id: 'n-1', type: 'WhatsApp', text: 'Shared 6D/5N Ubud + Seminyak pool villa quote in NPR.', timestamp: '2026-12-10 11:20' },
      { id: 'n-2', type: 'Payment', text: 'Received NPR 100,000 booking advance via bank transfer.', timestamp: '2026-12-11 16:05' },
    ],
    tasks: [
      { id: 't-1', title: 'Confirm Malaysian Airlines flight seats', dueDate: '2026-12-15', done: true },
      { id: 't-2', title: 'Send final hotel vouchers & airport pickup details', dueDate: '2026-12-18', done: false },
    ],
  },
  {
    id: 'crm-102',
    name: 'Prakash Adhikari Family',
    phone: '+977 9851098765',
    email: 'prakash.adhikari@yahoo.com',
    destination: 'Switzerland & Paris Family',
    travelDate: '2027-04-05',
    travelers: 4,
    estimatedValue: 1380000,
    supplierCost: 1140000,
    paidAmount: 200000,
    stage: 'Visa / Docs',
    priority: 'High',
    source: 'Walk-in',
    assignedTo: 'Aarav K.',
    followUpDate: '2026-12-13',
    tags: ['Family', 'Schengen Visa'],
    createdAt: '2026-12-08',
    flightInfo: {
      airline: 'Qatar Airways',
      route: 'KTM → DOH → ZRH / CDG → KTM',
      pnr: 'QR49XM',
      ticketStatus: 'Hold / Reserved',
      baggage: '30kg + 7kg',
    },
    visaInfo: {
      passportExpiry: '2028-11-20',
      appointmentDate: '2026-12-22',
      visaStatus: 'VFS Appointment Scheduled',
      checklist: DEFAULT_VISA_CHECKLIST.map((d, idx) => ({
        ...d,
        status: idx < 4 ? 'Verified' : idx === 4 ? 'Received' : 'Pending',
      })),
    },
    notes: [
      { id: 'n-3', type: 'Meeting', text: 'Visited Koteshwor-32 office. Reviewed bank balance & tax clearance checklist.', timestamp: '2026-12-08 14:30' },
    ],
    tasks: [
      { id: 't-3', title: 'Book VFS Schengen biometric appointment', dueDate: '2026-12-13', done: false },
    ],
  },
  {
    id: 'crm-103',
    name: 'Nisha Maharjan',
    phone: '+977 9808112233',
    email: 'nisha.m@outlook.com',
    destination: 'Dubai Shopping & Desert',
    travelDate: '2026-12-24',
    travelers: 3,
    estimatedValue: 375000,
    supplierCost: 315000,
    paidAmount: 0,
    stage: 'Quoted',
    priority: 'Medium',
    source: 'Facebook',
    assignedTo: 'Sita M.',
    followUpDate: '2026-12-13',
    tags: ['Family', 'UAE e-Visa'],
    createdAt: '2026-12-11',
    flightInfo: {
      airline: 'FlyDubai',
      route: 'KTM → DXB → KTM',
      pnr: '',
      ticketStatus: 'Not Issued',
      baggage: '20kg + 7kg',
    },
    visaInfo: {
      passportExpiry: '2027-04-10',
      appointmentDate: '',
      visaStatus: 'Documents Requested',
      checklist: DEFAULT_VISA_CHECKLIST.map((d) => ({ ...d, status: 'Pending' })),
    },
    notes: [
      { id: 'n-4', type: 'Call', text: 'Prefers FlyDubai direct flight and Marina 4-star hotel.', timestamp: '2026-12-11 10:15' },
    ],
    tasks: [
      { id: 't-4', title: 'Follow up on Dubai quote approval', dueDate: '2026-12-13', done: false },
    ],
  },
  {
    id: 'crm-104',
    name: 'Himalayan Tech Pvt. Ltd.',
    phone: '+977 9803445566',
    email: 'hr@himalayantech.com.np',
    destination: 'Thailand Bangkok & Phuket',
    travelDate: '2027-03-10',
    travelers: 12,
    estimatedValue: 1020000,
    supplierCost: 860000,
    paidAmount: 0,
    stage: 'Contacted',
    priority: 'High',
    source: 'WhatsApp',
    assignedTo: 'Rohan S.',
    followUpDate: '2026-12-15',
    tags: ['Corporate', 'Group'],
    createdAt: '2026-12-12',
    flightInfo: {
      airline: 'Thai Airways / Nepal Airlines',
      route: 'KTM → BKK → HKT → KTM',
      pnr: '',
      ticketStatus: 'Not Issued',
      baggage: '30kg + 7kg',
    },
    visaInfo: {
      passportExpiry: '',
      appointmentDate: '',
      visaStatus: 'Group e-Visa Required',
      checklist: DEFAULT_VISA_CHECKLIST.map((d) => ({ ...d, status: 'Pending' })),
    },
    notes: [
      { id: 'n-5', type: 'WhatsApp', text: 'Requested group airfare + 4-star Pattaya & Bangkok itinerary for 12 staff.', timestamp: '2026-12-12 17:40' },
    ],
    tasks: [
      { id: 't-5', title: 'Prepare corporate group NPR proposal', dueDate: '2026-12-15', done: false },
    ],
  },
  {
    id: 'crm-105',
    name: 'Suman Karki',
    phone: '+977 9813778899',
    email: 'suman.karki@gmail.com',
    destination: 'Kathmandu – Sydney Flight',
    travelDate: '2027-01-28',
    travelers: 1,
    estimatedValue: 165000,
    supplierCost: 148000,
    paidAmount: 0,
    stage: 'New',
    priority: 'Medium',
    source: 'Website',
    assignedTo: 'Unassigned',
    followUpDate: '2026-12-13',
    tags: ['Flight', 'Student'],
    createdAt: '2026-12-13',
    flightInfo: {
      airline: 'Singapore Airlines',
      route: 'KTM → SIN → SYD',
      pnr: '',
      ticketStatus: 'Not Issued',
      baggage: '40kg Student Fare',
    },
    visaInfo: {
      passportExpiry: '2030-01-15',
      appointmentDate: '',
      visaStatus: 'Student Visa Granted',
      checklist: DEFAULT_VISA_CHECKLIST.map((d) => ({ ...d, status: 'Pending' })),
    },
    notes: [
      { id: 'n-6', type: 'System', text: 'Looking for student fare with extra baggage allowance.', timestamp: '2026-12-13 09:10' },
    ],
    tasks: [],
  },
];
