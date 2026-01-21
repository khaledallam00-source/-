
import React from 'react';
import { Branch, ServiceType } from '../types';

interface BranchListProps {
  branches: Branch[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const BranchList: React.FC<BranchListProps> = ({ branches, selectedId, onSelect }) => {
  if (branches.length === 0) {
    return (
      <div className="py-12 text-center">
        <div className="text-4xl mb-3">📍</div>
        <p className="text-slate-500 font-medium">لم يتم العثور على نتائج</p>
        <p className="text-slate-400 text-sm">حاول البحث بكلمات أخرى أو تغيير الفلاتر</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-12">
      {branches.map((branch) => (
        <div 
          key={branch.id}
          onClick={() => onSelect(branch.id)}
          className={`p-4 rounded-2xl cursor-pointer transition-all border-2 ${
            selectedId === branch.id 
              ? 'border-[#007a3d] bg-[#007a3d]/5 shadow-sm' 
              : 'border-transparent bg-white hover:bg-slate-50 border-slate-100 hover:border-slate-200'
          }`}
        >
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-bold text-slate-800 text-lg leading-tight">{branch.name}</h3>
            {branch.isClosed && (
              <span className="bg-red-100 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded-full">مغلق مؤقتاً</span>
            )}
          </div>
          
          <p className="text-slate-500 text-sm flex items-center gap-2 mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            {branch.address}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {branch.services.map(s => (
               <span key={s} className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded capitalize">
                 {s === ServiceType.POSTAL ? 'بريد' : s === ServiceType.ATM ? 'صراف' : s === ServiceType.GOVERNMENT ? 'حكومي' : 'عقاري'}
               </span>
            ))}
          </div>

          {selectedId === branch.id && (
            <div className="pt-3 mt-3 border-t border-slate-200 grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">مواعيد العمل</p>
                <p className="text-xs text-slate-700 font-semibold">{branch.hours}</p>
              </div>
              <div className="flex items-end justify-end gap-2">
                 <button className="p-2 bg-[#f8c301] text-white rounded-lg hover:brightness-105 shadow-sm transition-all active:scale-95">
                   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
                 </button>
                 <button className="px-4 py-2 bg-[#007a3d] text-white rounded-lg text-xs font-bold hover:bg-[#005a2d] transition-all active:scale-95 shadow-sm">
                   الاتجاهات
                 </button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default BranchList;
