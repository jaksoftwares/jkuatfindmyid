"use client"
import React, { useState, useMemo } from 'react';
import { Search, Filter, X, Calendar, MapPin, Package, CheckCircle, Clock, ArrowRight, SlidersHorizontal, ChevronDown, AlertCircle, Info } from 'lucide-react';

// Extended Mock Data
const allItems = [
  {
    id: "1",
    category: "student-id",
    title: "Student ID Card",
    ownerName: "J.K.",
    idNumberMasked: "SC***45",
    locationFound: "Library Ground Floor",
    dateFound: "2024-12-10",
    state: "listed",
    description: "Blue student ID card found near study area"
  },
  {
    id: "2",
    category: "national-id",
    title: "National ID",
    ownerName: "M.W.",
    idNumberMasked: "345***89",
    locationFound: "Cafeteria",
    dateFound: "2024-12-12",
    state: "claimed",
    description: "National identification card"
  },
  {
    id: "3",
    category: "atm-card",
    title: "ATM Card - KCB",
    ownerName: "S.M.",
    idNumberMasked: "****1234",
    locationFound: "Engineering Block",
    dateFound: "2024-12-15",
    state: "listed",
    description: "KCB bank ATM card"
  },
  {
    id: "4",
    category: "student-id",
    title: "Student ID Card",
    ownerName: "A.N.",
    idNumberMasked: "SC***78",
    locationFound: "Main Gate",
    dateFound: "2024-12-08",
    state: "retrieved",
    description: "Student identification card"
  },
  {
    id: "5",
    category: "passport",
    title: "Passport",
    ownerName: "R.O.",
    idNumberMasked: "A***456",
    locationFound: "Administration Block",
    dateFound: "2024-12-14",
    state: "paid",
    description: "Kenyan passport document"
  },
  {
    id: "6",
    category: "academic-doc",
    title: "Academic Transcript",
    ownerName: "L.M.",
    idNumberMasked: "DOC***12",
    locationFound: "Lecture Hall 5",
    dateFound: "2024-12-13",
    state: "listed",
    description: "Official academic transcript"
  },
  {
    id: "7",
    category: "staff-id",
    title: "Staff ID Card",
    ownerName: "P.K.",
    idNumberMasked: "ST***89",
    locationFound: "Staff Parking",
    dateFound: "2024-12-11",
    state: "listed",
    description: "Staff identification badge"
  },
  {
    id: "8",
    category: "atm-card",
    title: "ATM Card - Equity",
    ownerName: "N.J.",
    idNumberMasked: "****5678",
    locationFound: "Sports Complex",
    dateFound: "2024-12-09",
    state: "claimed",
    description: "Equity Bank debit card"
  },
  {
    id: "9",
    category: "national-id",
    title: "National ID",
    ownerName: "T.W.",
    idNumberMasked: "289***45",
    locationFound: "Hostel Area",
    dateFound: "2024-12-16",
    state: "listed",
    description: "National identification document"
  },
  {
    id: "10",
    category: "student-id",
    title: "Student ID Card",
    ownerName: "B.M.",
    idNumberMasked: "SC***23",
    locationFound: "Computer Lab",
    dateFound: "2024-12-07",
    state: "listed",
    description: "Student ID with photo"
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

const stateLabels = {
  listed: "Available",
  claimed: "Claimed",
  paid: "Awaiting Collection",
  retrieved: "Retrieved",
  processing: "Processing"
};

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedState, setSelectedState] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('date-desc');
  const [selectedItem, setSelectedItem] = useState(null);

  // Unique locations for filter
  const locations = useMemo(() => {
    const locs = [...new Set(allItems.map(item => item.locationFound))];
    return locs.sort();
  }, []);

  // Filter and sort items
  const filteredItems = useMemo(() => {
    let filtered = allItems.filter(item => {
      // Search term
      if (searchTerm) {
        const search = searchTerm.toLowerCase();
        const matches = 
          item.title.toLowerCase().includes(search) ||
          item.ownerName.toLowerCase().includes(search) ||
          item.idNumberMasked.toLowerCase().includes(search) ||
          item.locationFound.toLowerCase().includes(search) ||
          item.description.toLowerCase().includes(search);
        if (!matches) return false;
      }

      // Category filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }

      // State filter
      if (selectedState !== 'all' && item.state !== selectedState) {
        return false;
      }

      // Location filter
      if (selectedLocation !== 'all' && item.locationFound !== selectedLocation) {
        return false;
      }

      // Date range filter
      if (dateFrom && item.dateFound < dateFrom) {
        return false;
      }
      if (dateTo && item.dateFound > dateTo) {
        return false;
      }

      return true;
    });

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date-desc':
          return b.dateFound.localeCompare(a.dateFound);
        case 'date-asc':
          return a.dateFound.localeCompare(b.dateFound);
        case 'title-asc':
          return a.title.localeCompare(b.title);
        case 'title-desc':
          return b.title.localeCompare(a.title);
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchTerm, selectedCategory, selectedState, dateFrom, dateTo, selectedLocation, sortBy]);

  const getStatusColor = (state) => {
    switch (state) {
      case 'listed': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'claimed': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'paid': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'retrieved': return 'bg-slate-100 text-slate-600 border-slate-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getCategoryIcon = (category) => {
    return <Package className="w-5 h-5" />;
  };

  const activeFiltersCount = [
    selectedCategory !== 'all',
    selectedState !== 'all',
    selectedLocation !== 'all',
    dateFrom,
    dateTo
  ].filter(Boolean).length;

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSelectedState('all');
    setSelectedLocation('all');
    setDateFrom('');
    setDateTo('');
    setSearchTerm('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/20">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-600/20 via-transparent to-transparent pointer-events-none" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-400/20 backdrop-blur-sm mb-6">
              <Search className="w-4 h-4 text-emerald-300" />
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                Search Database
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Find Your Lost Item
            </h1>
            <p className="text-lg text-slate-300">
              Search through {allItems.length} registered items in our centralized database
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar Section */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by item type, owner initials, reference number, or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none transition-all text-lg"
                />
              </div>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`relative inline-flex items-center gap-2 px-6 py-4 rounded-xl font-semibold transition-all ${
                  showFilters || activeFiltersCount > 0
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <SlidersHorizontal className="w-5 h-5" />
                Filters
                {activeFiltersCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-amber-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {activeFiltersCount}
                  </span>
                )}
              </button>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none pl-4 pr-10 py-4 bg-slate-100 border-2 border-slate-200 rounded-xl text-slate-700 font-semibold hover:bg-slate-200 focus:border-emerald-500 focus:outline-none transition-all cursor-pointer"
                >
                  <option value="date-desc">Newest First</option>
                  <option value="date-asc">Oldest First</option>
                  <option value="title-asc">Title A-Z</option>
                  <option value="title-desc">Title Z-A</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Active Filters Display */}
          {activeFiltersCount > 0 && (
            <div className="mt-4 flex flex-wrap gap-2 items-center">
              <span className="text-sm font-semibold text-slate-600">Active filters:</span>
              
              {selectedCategory !== 'all' && (
                <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                  {itemTypeLabel[selectedCategory]}
                  <button onClick={() => setSelectedCategory('all')} className="hover:bg-emerald-200 rounded-full p-0.5">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
              
              {selectedState !== 'all' && (
                <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  {stateLabels[selectedState]}
                  <button onClick={() => setSelectedState('all')} className="hover:bg-blue-200 rounded-full p-0.5">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}

              {selectedLocation !== 'all' && (
                <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                  {selectedLocation}
                  <button onClick={() => setSelectedLocation('all')} className="hover:bg-purple-200 rounded-full p-0.5">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}

              <button
                onClick={clearAllFilters}
                className="ml-2 text-sm text-slate-600 hover:text-slate-900 font-medium underline"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Advanced Filters Panel */}
        {showFilters && (
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-900">Advanced Filters</h3>
              <button
                onClick={() => setShowFilters(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Item Type */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Item Type
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none transition-all"
                >
                  <option value="all">All Types</option>
                  <option value="student-id">Student ID</option>
                  <option value="staff-id">Staff ID</option>
                  <option value="national-id">National ID</option>
                  <option value="passport">Passport</option>
                  <option value="atm-card">ATM Card</option>
                  <option value="academic-doc">Academic Document</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Status */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Status
                </label>
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none transition-all"
                >
                  <option value="all">All Statuses</option>
                  <option value="listed">Available</option>
                  <option value="claimed">Claimed</option>
                  <option value="paid">Awaiting Collection</option>
                  <option value="retrieved">Retrieved</option>
                </select>
              </div>

              {/* Location */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Location Found
                </label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none transition-all"
                >
                  <option value="all">All Locations</option>
                  {locations.map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              {/* Date Range */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Date Range
                </label>
                <div className="space-y-2">
                  <input
                    type="date"
                    value={dateFrom}
                    onChange={(e) => setDateFrom(e.target.value)}
                    placeholder="From"
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none transition-all text-sm"
                  />
                  <input
                    type="date"
                    value={dateTo}
                    onChange={(e) => setDateTo(e.target.value)}
                    placeholder="To"
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none transition-all text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results Section */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {filteredItems.length} {filteredItems.length === 1 ? 'Item' : 'Items'} Found
            </h2>
            <p className="text-slate-600 mt-1">
              {searchTerm && `Results for "${searchTerm}"`}
            </p>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-900">
            <strong>Privacy Notice:</strong> Sensitive information is masked for security. Full verification happens at the JKUSA office upon collection.
          </div>
        </div>

        {/* Results Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-12 text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No items found</h3>
            <p className="text-slate-600 mb-6">
              Try adjusting your search terms or filters to find what you're looking for.
            </p>
            <button
              onClick={clearAllFilters}
              className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full transition-colors"
            >
              Clear all filters
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="group bg-white hover:bg-slate-50 border-2 border-slate-200 hover:border-emerald-400 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                      {getCategoryIcon(item.category)}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                        {itemTypeLabel[item.category]}
                      </span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${getStatusColor(item.state)}`}>
                    {stateLabels[item.state]}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-600 mb-4">
                  {item.description}
                </p>

                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center gap-2 text-slate-700">
                    <span className="font-semibold min-w-[80px]">Owner:</span>
                    <span>{item.ownerName}</span>
                  </div>
                  
                  {item.idNumberMasked && (
                    <div className="flex items-center gap-2 text-slate-700">
                      <span className="font-semibold min-w-[80px]">Reference:</span>
                      <span className="font-mono text-xs bg-slate-100 px-2 py-1 rounded">{item.idNumberMasked}</span>
                    </div>
                  )}
                  
                  <div className="flex items-center gap-2 text-slate-600">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span className="text-xs">{item.locationFound}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-slate-600">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span className="text-xs">{item.dateFound}</span>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200">
                  <button className="w-full inline-flex items-center justify-center gap-2 text-emerald-600 font-semibold text-sm group-hover:gap-3 transition-all">
                    View Details
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Item Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between rounded-t-3xl">
              <h2 className="text-2xl font-bold text-slate-900">Item Details</h2>
              <button
                onClick={() => setSelectedItem(null)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-slate-600" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                    {getCategoryIcon(selectedItem.category)}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      {itemTypeLabel[selectedItem.category]}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {selectedItem.title}
                    </h3>
                  </div>
                </div>
                <span className={`px-4 py-2 text-sm font-semibold rounded-full border ${getStatusColor(selectedItem.state)}`}>
                  {stateLabels[selectedItem.state]}
                </span>
              </div>

              <div className="bg-slate-50 rounded-xl p-5 space-y-4">
                <div>
                  <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Description</div>
                  <div className="text-slate-900">{selectedItem.description}</div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Owner Initials</div>
                    <div className="text-slate-900 font-medium">{selectedItem.ownerName}</div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Reference Number</div>
                    <div className="text-slate-900 font-mono text-sm">{selectedItem.idNumberMasked}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Location Found</div>
                    <div className="flex items-center gap-2 text-slate-900">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      {selectedItem.locationFound}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Date Found</div>
                    <div className="flex items-center gap-2 text-slate-900">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      {selectedItem.dateFound}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-900">
                    <strong>Next Steps:</strong> To claim this item, visit the JKUSA office with valid identification that matches the owner details. A recovery fee of KES 200 is payable upon collection.
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl transition-colors">
                  Claim This Item
                </button>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}