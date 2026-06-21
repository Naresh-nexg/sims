import { Link, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-surface-lowest border-t border-outline-variant pt-24 pb-12">
      <div className="px-6 md:px-12 max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 mb-24">
          <div className="md:col-span-1">
            <div className="text-2xl font-medium tracking-tighter text-primary mb-6">
              SIMS Healthcare
            </div>
            <p className="text-base text-secondary leading-relaxed max-w-sm">
              Redefining regional healthcare through advanced clinical precision and compassionate human care.
            </p>
          </div>
          
          <div>
            <h5 className="text-[13px] font-semibold text-primary uppercase tracking-widest mb-8">
              Navigation
            </h5>
            <ul className="space-y-4">
              <li><a href="#" className="text-base text-secondary hover:text-primary transition-colors">About Clinic</a></li>
              <li><a href="#" className="text-base text-secondary hover:text-primary transition-colors">Specialists</a></li>
              <li><a href="#" className="text-base text-secondary hover:text-primary transition-colors">Facilities</a></li>
              <li><a href="#" className="text-base text-secondary hover:text-primary transition-colors">Admissions</a></li>
            </ul>
          </div>
          
          <div>
            <h5 className="text-[13px] font-semibold text-primary uppercase tracking-widest mb-8">
              Legal
            </h5>
            <ul className="space-y-4">
              <li><a href="#" className="text-base text-secondary hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-base text-secondary hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-base text-secondary hover:text-primary transition-colors">Patient Rights</a></li>
            </ul>
          </div>
          
          <div>
            <h5 className="text-[13px] font-semibold text-primary uppercase tracking-widest mb-8">
              Connect
            </h5>
            <div className="flex gap-4 mb-8">
              <a href="#" className="w-10 h-10 border border-outline-variant rounded-full flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all">
                <Link className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 border border-outline-variant rounded-full flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all">
                <Mail className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 border border-outline-variant rounded-full flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all">
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-outline-variant flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-secondary text-center md:text-left">
            © {new Date().getFullYear()} SIMS Healthcare (Sainath Institute of Medical Sciences). All rights reserved.
          </p>
          <div className="flex gap-8">
            <span className="text-sm text-primary font-medium cursor-pointer hover:text-primary">English</span>
            <span className="text-sm text-secondary cursor-pointer hover:text-primary">Telugu</span>
            <span className="text-sm text-secondary cursor-pointer hover:text-primary">Hindi</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
