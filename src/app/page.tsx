"use client"
import React, { useState, useEffect } from 'react';
import { Search, ArrowRight, CheckCircle, Clock, Package, Award, MapPin, Mail, Phone, Calendar, Filter } from 'lucide-react';

// Mock Data
const mockItems = [
  {
    id: "1",
    category: "student-id",
    title: "Student ID Card",
    ownerName: "J.K.",
    idNumberMasked: "SC***45",
    locationFound: "Library Ground Floor",
    dateFound: "2024-12-10",
    state: "listed"
  },
  {
    id: "2",
    category: "national-id",
    title: "National ID",
    ownerName: "M.W.",
    idNumberMasked: "345***89",
    locationFound: "Cafeteria",
    dateFound: "2024-12-12",
    state: "claimed"
  },
  {
    id: "3",
    category: "atm-card",
    title: "ATM Card",
    ownerName: "S.M.",
    idNumberMasked: "****1234",
    locationFound: "Engineering Block",
    dateFound: "2024-12-15",
    state: "listed"
  }
];

const itemTypeLabel = {
  "student-id": "Student ID",
  "staff-id": "Staff ID",
  "national-id": "National ID",
  "passport": "Passport",
  "atm-card": "ATM Card",
  "academic-doc": "Academic Document",
  "other": "Other",
};

// Hero Carousel Component
const HeroCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = [
    {
      id: "core",
      badge: "JKUAT Central Lost & Found",
      title: "FindMyID – Your Campus Recovery Hub",
      subtitle: "Recover lost identification cards, documents, and valuables quickly and securely through our centralized system.",
      gradient: "from-emerald-600 to-teal-700"
    },
    {
      id: "process",
      badge: "JKUSA Managed Process",
      title: "Clear, Accountable Recovery",
      subtitle: "Items are registered, tracked, and published transparently so you can claim them with confidence.",
      gradient: "from-blue-600 to-emerald-600"
    },
    {
      id: "benefit",
      badge: "Student Welfare First",
      title: "Save Time, Money & Stress",
      subtitle: "Check our central database before paying for replacements. Efficient, transparent, student-focused.",
      gradient: "from-teal-600 to-cyan-600"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const active = slides[activeIndex];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-600/20 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-grid-white/[0.02]" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="max-w-4xl space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-400/20 backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              {active.badge}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            <span className={`bg-gradient-to-r ${active.gradient} bg-clip-text text-transparent`}>
              {active.title}
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed">
            {active.subtitle}
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button className="group inline-flex items-center gap-2 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-semibold rounded-full transition-all hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/50">
              <Search className="w-5 h-5" />
              Search Lost Items
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold rounded-full backdrop-blur-sm transition-all">
              How It Works
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 pt-6 text-sm">
            <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <MapPin className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-white mb-1">Central Collection</div>
                <div className="text-slate-400">JKUSA Offices, JKUAT Main Campus</div>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <Award className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-white mb-1">Fees & Rewards</div>
                <div className="text-slate-400">KES 200 recovery • KES 50 finder reward</div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-4">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 rounded-full transition-all ${
                  index === activeIndex 
                    ? 'w-12 bg-emerald-400' 
                    : 'w-1.5 bg-slate-600 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Quick Search Component
const QuickSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [itemType, setItemType] = useState('');
  const [dateFound, setDateFound] = useState('');

  return (
    <section className="relative overflow-hidden bg-white rounded-3xl shadow-xl border border-slate-200">
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-50 rounded-full blur-3xl opacity-30 -z-0" />
      
      <div className="relative p-8 lg:p-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <div className="flex-1">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold uppercase tracking-wider mb-3">
              <Search className="w-3.5 h-3.5" />
              Quick Search
            </span>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              Find Your Lost Item
            </h2>
            <p className="text-slate-600 text-lg">
              Enter details about your item to check if it's been registered
            </p>
          </div>
          <button className="inline-flex items-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full transition-colors">
            Advanced Search
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid lg:grid-cols-[2fr,1fr] gap-6">
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-slate-700">
              Search Terms
            </label>
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Enter item type, name, or reference number..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none transition-all"
                />
              </div>
              <button className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl transition-colors flex-shrink-0">
                Search
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-slate-700">
                Item Type
              </label>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select
                  value={itemType}
                  onChange={(e) => setItemType(e.target.value)}
                  className="w-full pl-10 pr-4 py-3.5 bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none transition-all appearance-none"
                >
                  <option value="">Any</option>
                  <option value="student-id">Student ID</option>
                  <option value="national-id">National ID</option>
                  <option value="atm-card">ATM Card</option>
                </select>
              </div>
            </div>
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-slate-700">
                Date Found
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="date"
                  value={dateFound}
                  onChange={(e) => setDateFound(e.target.value)}
                  className="w-full pl-10 pr-4 py-3.5 bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none transition-all"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// How It Works Component
const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "Item Found",
      description: "An item is discovered within JKUAT campus by a student, staff member, or visitor.",
      icon: Package,
      color: "emerald"
    },
    {
      number: "02",
      title: "Deliver to JKUSA",
      description: "Finder brings the item to JKUSA office where staff receive and verify it.",
      icon: MapPin,
      color: "blue",
      reward: "KES 50 finder reward"
    },
    {
      number: "03",
      title: "Item Registered",
      description: "Details are securely recorded and published on FindMyID with sensitive data masked.",
      icon: CheckCircle,
      color: "purple"
    },
    {
      number: "04",
      title: "Owner Collects",
      description: "Owner searches online, submits claim, pays KES 200 fee, and collects after verification.",
      icon: Award,
      color: "teal"
    }
  ];

  return (
    <section className="py-4">
      <div className="bg-gradient-to-br from-slate-50 to-emerald-50/30 rounded-3xl p-8 lg:p-12">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-4">
            <Clock className="w-3.5 h-3.5" />
            How It Works
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Simple Recovery Process
          </h2>
          <p className="text-lg text-slate-600">
            Every item follows a clear, accountable workflow managed by JKUSA to ensure fairness and security
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="relative group">
                <div className="bg-white rounded-2xl p-6 h-full border-2 border-slate-200 hover:border-emerald-400 hover:shadow-xl transition-all duration-300">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-${step.color}-100 text-${step.color}-600 mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Step {step.number}
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {step.title}
                  </h3>
                  
                  <p className="text-slate-600 leading-relaxed mb-3">
                    {step.description}
                  </p>
                  
                  {step.reward && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full">
                      <Award className="w-3.5 h-3.5" />
                      {step.reward}
                    </div>
                  )}
                </div>
                
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-emerald-300 to-transparent" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Latest Items Component
const LatestItems = () => {
  const getStatusColor = (state) => {
    switch (state) {
      case 'listed': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'claimed': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'paid': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'retrieved': return 'bg-slate-100 text-slate-700 border-slate-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <section className="py-4">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8 lg:p-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-3">
              <Package className="w-3.5 h-3.5" />
              Latest Registrations
            </span>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              Recently Found Items
            </h2>
            <p className="text-slate-600 text-lg">
              See how items appear once received at JKUSA office
            </p>
          </div>
          <button className="inline-flex items-center gap-2 px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-full transition-colors">
            View All
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockItems.map((item) => (
            <article key={item.id} className="group bg-slate-50 hover:bg-white border-2 border-slate-200 hover:border-emerald-400 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg">
              <div className="flex items-start justify-between mb-4">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  {itemTypeLabel[item.category]}
                </span>
                <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${getStatusColor(item.state)}`}>
                  Available
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">
                {item.title}
              </h3>

              <div className="space-y-2 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-700">Owner:</span>
                  <span>{item.ownerName}</span>
                </div>
                {item.idNumberMasked && (
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-700">Ref:</span>
                    <span className="font-mono">{item.idNumberMasked}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <span>{item.locationFound}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>{item.dateFound}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section Component
const ContactSection = () => {
  return (
    <section className="py-4">
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl p-8 lg:p-10 text-white">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-semibold uppercase tracking-wider mb-4">
            <MapPin className="w-3.5 h-3.5" />
            Visit Us
          </span>
          <h2 className="text-3xl font-bold mb-4">
            Collection & Enquiries
          </h2>
          <p className="text-emerald-50 text-lg mb-8">
            Plan your collection or seek clarification from JKUSA
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold mb-1">Office Location</div>
                <div className="text-emerald-50">JKUSA Offices, JKUAT Main Campus, Juja</div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold mb-1">Office Hours</div>
                <div className="text-emerald-50">Mon – Fri, 9:00am – 4:30pm</div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold mb-1">Email</div>
                <div className="text-emerald-50">jkusa-findmyid@jkuat.ac.ke</div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold mb-1">Phone</div>
                <div className="text-emerald-50">+254 7xx xxx xxx</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl border-2 border-slate-200 p-8 lg:p-10">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold uppercase tracking-wider mb-4">
            Important Notes
          </span>
          <h3 className="text-2xl font-bold text-slate-900 mb-6">
            Before You Collect
          </h3>

          <div className="space-y-4">
            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
              <div>
                <div className="font-semibold text-slate-900 mb-1">Valid Identification</div>
                <p className="text-slate-600">Carry official ID matching the details on your claimed item</p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
              <div>
                <div className="font-semibold text-slate-900 mb-1">Recovery Fee</div>
                <p className="text-slate-600">KES 200 per item payable at JKUSA office</p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
              <div>
                <div className="font-semibold text-slate-900 mb-1">Additional Procedures</div>
                <p className="text-slate-600">Some items may require statutory or institutional procedures</p>
              </div>
            </div>
          </div>

          <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-xl">
            <p className="text-sm text-blue-900">
              <strong>Tip:</strong> Search our database before visiting to confirm your item is registered
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main App Component
export default function FindMyIDPlatform() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50/20">
      <div className="space-y-12 pb-16">
        <HeroCarousel />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <QuickSearch />
          <HowItWorks />
          <LatestItems />
          <ContactSection />
        </div>
      </div>
    </div>
  );
}