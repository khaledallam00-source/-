
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 md:h-20 bg-white shadow-sm z-50 px-4 md:px-8 flex items-center justify-between border-b border-slate-100">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2">
          <img src="https://egyptpost.gov.eg/img/nav-logo.svg" alt="Egypt Post Logo" className="h-10 md:h-12" />
        </div>
        
        <nav className="hidden lg:flex items-center gap-6">
          <a href="#" className="text-slate-700 font-medium hover:text-[#007a3d] transition-colors">عن الهيئة</a>
          <a href="#" className="text-[#007a3d] font-bold border-b-2 border-[#007a3d] pb-1">خدماتنا</a>
          <a href="#" className="text-slate-700 font-medium hover:text-[#007a3d] transition-colors">المركز الإعلامي</a>
          <a href="#" className="text-slate-700 font-medium hover:text-[#007a3d] transition-colors">تواصل معنا</a>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 text-[#007a3d] font-bold">
          <span className="text-sm">الخط الساخن</span>
          <span className="text-lg">16789</span>
        </div>
        
        <button className="bg-[#007a3d] text-white px-5 py-2 rounded-full font-bold hover:bg-[#005a2d] transition-all shadow-md active:scale-95">
          دخول
        </button>
        
        <button className="lg:hidden p-2 text-slate-600">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
