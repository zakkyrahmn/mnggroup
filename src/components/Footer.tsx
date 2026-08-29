import { Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer id="contact" className="bg-black border-t border-white/10 pt-20 pb-10 px-6 md:px-12">
      <div className="w-full max-w-6xl mx-auto">
        <div className="flex flex-col items-center mb-20 text-center">
          {/* Brand Column */}
          <div className="flex flex-col items-center">
            <a href="#home" className="text-2xl font-heading font-bold tracking-tight text-white block mb-6">
              MNG <span className="text-xl">GROUP</span>
            </a>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm mb-8 text-center">
              A multidisciplinary ecosystem connecting media, gaming, commerce, and technology.
            </p>
            <div className="flex flex-col gap-4 w-full items-center">
              <a href="mailto:mnggroup.id@gmail.com" className="flex items-center gap-3 group cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                  <Mail className="text-white/50 group-hover:text-gold transition-colors" size={14} />
                </div>
                <span className="text-white/60 text-sm group-hover:text-white transition-colors">mnggroup.id@gmail.com</span>
              </a>
              <a href="https://wa.me/6285183341110" target="_blank" rel="noreferrer" className="flex items-center gap-3 group cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                  <Phone className="text-white/50 group-hover:text-gold transition-colors" size={14} />
                </div>
                <span className="text-white/60 text-sm group-hover:text-white transition-colors">+62 851-8334-1110</span>
              </a>
              <div className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                  <MapPin className="text-white/50" size={14} />
                </div>
                <span className="text-white/60 text-sm">SURABAYA | YOGYAKARTA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col items-center justify-center gap-4 text-center">
          <p className="text-white/40 text-xs">
            © 2024 MNG Group. All rights reserved.
          </p>
          {/* <p className="text-white/40 text-xs flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </p> */}
        </div>
      </div>
    </footer>
  );
};