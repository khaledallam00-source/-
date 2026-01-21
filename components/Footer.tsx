
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1 space-y-6">
          <img src="https://egyptpost.gov.eg/img/Logo.png" alt="Egypt Post" className="h-16 invert opacity-80" />
          <div className="flex gap-4">
            {['facebook', 'twitter', 'instagram', 'linkedin', 'youtube'].map(s => (
              <a key={s} href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#007a3d] transition-colors">
                <span className="sr-only">{s}</span>
                <div className="w-4 h-4 bg-white/50 rounded-sm"></div>
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-white font-bold text-lg mb-6">عن الهيئة</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">تاريخنا</a></li>
            <li><a href="#" className="hover:text-white transition-colors">عن البريد</a></li>
            <li><a href="#" className="hover:text-white transition-colors">حدد موقعنا</a></li>
            <li><a href="#" className="hover:text-white transition-colors">تواصل معنا</a></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-white font-bold text-lg mb-6">الخدمات</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">خدمات بريدية</a></li>
            <li><a href="#" className="hover:text-white transition-colors">خدمات مالية</a></li>
            <li><a href="#" className="hover:text-white transition-colors">خدمات حكومية</a></li>
            <li><a href="#" className="hover:text-white transition-colors">خدمات أخرى</a></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-white font-bold text-lg mb-6">اتصل بنا</h4>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#007a3d]/20 text-[#007a3d] rounded-xl flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </span>
              <div>
                <p className="text-xs text-slate-500 font-bold">الخط الساخن</p>
                <p className="text-white font-bold">16789</p>
              </div>
            </div>
            <p className="text-xs leading-relaxed opacity-60">جميع الحقوق محفوظة للبريد المصري © 2024</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
