
import React from 'react';
import { Branch } from '../types';

interface MapViewProps {
  branches: Branch[];
  selectedBranch: Branch | null;
  onMarkerClick: (id: string) => void;
}

const MapView: React.FC<MapViewProps> = ({ branches, selectedBranch, onMarkerClick }) => {
  return (
    <div className="absolute inset-0 bg-[#e5e7eb] overflow-hidden">
      {/* Visual Map Placeholder Background */}
      <div 
        className="absolute inset-0 opacity-40 mix-blend-multiply pointer-events-none"
        style={{
          backgroundImage: `url('https://picsum.photos/seed/egypt-map/1200/800')`,
          backgroundSize: 'cover'
        }}
      ></div>

      {/* Grid Lines Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(#007a3d 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }}></div>

      {/* Mock Map Marker Container */}
      <div className="relative w-full h-full">
        {branches.map((branch, idx) => {
          // Normalize coordinates for visual display (roughly around Cairo)
          const left = 20 + ((branch.lng - 31.2) * 200) + '%';
          const top = 30 + ((30.1 - branch.lat) * 200) + '%';
          
          const isSelected = selectedBranch?.id === branch.id;

          return (
            <div 
              key={branch.id}
              onClick={() => onMarkerClick(branch.id)}
              className={`absolute cursor-pointer transition-all duration-300 transform -translate-x-1/2 -translate-y-full hover:z-20 ${
                isSelected ? 'scale-125 z-10' : 'scale-100 z-0'
              }`}
              style={{ left, top }}
            >
              {isSelected && (
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-3 py-1.5 rounded-lg shadow-xl text-xs font-bold border border-slate-100 flex flex-col items-center animate-bounce">
                  {branch.name}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-white"></div>
                </div>
              )}
              <div className={`relative flex items-center justify-center w-10 h-10 ${isSelected ? 'text-[#f8c301]' : 'text-[#007a3d]'}`}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-full h-full drop-shadow-lg">
                  <path fillRule="evenodd" d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 3.58-3.14c1.719-1.992 2.783-4.189 2.783-6.202 0-4.425-3.575-8-8-8s-8 3.575-8 8c0 2.013 1.064 4.21 2.783 6.202a16.975 16.975 0 0 0 3.583 3.14ZM12 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          );
        })}
      </div>

      {/* Zoom Controls Mockup */}
      <div className="absolute bottom-8 right-8 flex flex-col gap-2">
        <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center text-slate-600 hover:text-[#007a3d] font-bold text-xl">+</button>
        <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center text-slate-600 hover:text-[#007a3d] font-bold text-xl">−</button>
      </div>

      {/* User Location Control */}
      <div className="absolute bottom-8 left-8">
        <button className="w-12 h-12 bg-[#007a3d] text-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#005a2d] transition-all active:scale-90">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>
        </button>
      </div>
    </div>
  );
};

export default MapView;
