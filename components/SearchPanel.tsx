
import React from 'react';
import { ServiceType } from '../types';

interface SearchPanelProps {
  onSearch: (query: string) => void;
  onToggleService: (service: ServiceType) => void;
  activeServices: ServiceType[];
}

const SearchPanel: React.FC<SearchPanelProps> = ({ onSearch, onToggleService, activeServices }) => {
  const serviceLabels = [
    { type: ServiceType.POSTAL, label: 'خدمات بريدية', icon: '📦' },
    { type: ServiceType.ATM, label: 'صراف آلي', icon: '💳' },
    { type: ServiceType.GOVERNMENT, label: 'خدمات حكومية', icon: '🏛️' },
    { type: ServiceType.REAL_ESTATE, label: 'شهر عقاري', icon: '🏠' },
  ];

  return (
    <div className="space-y-4">
      {/* Search Input */}
      <div className="relative group">
        <input 
          type="text" 
          placeholder="ابحث بالمنطقة أو اسم المكتب..." 
          onChange={(e) => onSearch(e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pr-11 pl-4 focus:ring-2 focus:ring-[#007a3d]/20 focus:border-[#007a3d] outline-none transition-all"
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#007a3d] transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </span>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-2">
        {serviceLabels.map((s) => (
          <button
            key={s.type}
            onClick={() => onToggleService(s.type)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
              activeServices.includes(s.type)
                ? 'bg-[#007a3d] text-white border-[#007a3d]'
                : 'bg-white text-slate-600 border-slate-200 hover:border-[#007a3d] hover:text-[#007a3d]'
            }`}
          >
            <span>{s.icon}</span>
            {s.label}
          </button>
        ))}
      </div>
      
      <button 
        onClick={() => {
          if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((pos) => {
              console.log('Location obtained:', pos.coords.latitude, pos.coords.longitude);
              // Logic to filter by proximity could go here
            });
          }
        }}
        className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-bold text-[#007a3d] bg-[#007a3d]/10 rounded-xl hover:bg-[#007a3d]/20 transition-all active:scale-[0.98]"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>
        الفروع القريبة مني
      </button>
    </div>
  );
};

export default SearchPanel;
