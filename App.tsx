
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import SearchPanel from './components/SearchPanel';
import BranchList from './components/BranchList';
import MapView from './components/MapView';
import { MOCK_BRANCHES } from './data';
import { Branch, ServiceType, SearchFilters } from './types';

const App: React.FC = () => {
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    services: []
  });
  const [selectedBranchId, setSelectedBranchId] = useState<string | null>(null);

  const filteredBranches = useMemo(() => {
    return MOCK_BRANCHES.filter(branch => {
      const matchesQuery = branch.name.includes(filters.query) || 
                          branch.address.includes(filters.query);
      
      const matchesServices = filters.services.length === 0 || 
                             filters.services.every(s => branch.services.includes(s));

      return matchesQuery && matchesServices;
    });
  }, [filters]);

  const selectedBranch = useMemo(() => 
    MOCK_BRANCHES.find(b => b.id === selectedBranchId) || null
  , [selectedBranchId]);

  const handleSearch = (query: string) => {
    setFilters(prev => ({ ...prev, query }));
  };

  const handleToggleService = (service: ServiceType) => {
    setFilters(prev => {
      const exists = prev.services.includes(service);
      return {
        ...prev,
        services: exists 
          ? prev.services.filter(s => s !== service)
          : [...prev.services, service]
      };
    });
  };

  const handleSelectBranch = (id: string) => {
    setSelectedBranchId(id);
    // On mobile, maybe scroll to map?
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 overflow-hidden">
      <Header />
      
      <main className="flex-1 flex flex-col md:flex-row mt-16 md:mt-20">
        {/* Sidebar Panel */}
        <div className="w-full md:w-96 lg:w-[450px] bg-white border-l border-slate-200 flex flex-col shadow-xl z-10">
          <div className="p-4 md:p-6 border-b border-slate-100 bg-white">
            <h1 className="text-2xl font-bold text-slate-800 mb-2">حدد موقعنا</h1>
            <p className="text-slate-500 text-sm mb-4">ستجدنا بقربك أينما كنت، ابحث عن أقرب فرع إليك.</p>
            
            <SearchPanel 
              onSearch={handleSearch} 
              onToggleService={handleToggleService}
              activeServices={filters.services}
            />
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            <div className="p-4 md:px-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-semibold text-slate-600">نتائج البحث ({filteredBranches.length})</span>
              </div>
              <BranchList 
                branches={filteredBranches} 
                selectedId={selectedBranchId}
                onSelect={handleSelectBranch}
              />
            </div>
          </div>
        </div>

        {/* Map View */}
        <div className="flex-1 relative h-[400px] md:h-auto order-first md:order-last">
          <MapView 
            branches={filteredBranches} 
            selectedBranch={selectedBranch}
            onMarkerClick={handleSelectBranch}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
