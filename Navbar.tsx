
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const menuItems = [
    { label: 'Home', href: '#home' },
    { label: 'Chi Siamo', href: '#chi-siamo' },
    { label: 'Servizi', href: '#servizi' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Certificazioni', href: '#certificazioni' },
    { label: 'Contatti', href: '#contatti' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
      scrolled ? 'bg-[#061626]/95 backdrop-blur-md py-4 shadow-xl border-b border-white/10' : 'bg-transparent py-8'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo (Left) */}
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-3 group shrink-0"
        >
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center p-1 overflow-hidden transition-transform group-hover:scale-105">
            <img 
              src="https://raw.githubusercontent.com/StackBlitz-User-Assets/geo-solutions/main/logo-gsg.png" 
              alt="GSG Logo" 
              className="w-full h-full object-contain"
              onError={(e) => {
                 (e.target as HTMLImageElement).src = "https://picsum.photos/200?grayscale";
              }}
            />
          </div>
          <div className="hidden sm:block">
            <span className="block text-white font-extrabold leading-none text-lg">GSG</span>
            <span className="text-amber-500 text-[10px] font-bold tracking-widest uppercase">Geo Solutions</span>
          </div>
        </a>

        {/* Menu Items + Action Button (Right, aligned and spaced) */}
        <div className="hidden lg:flex items-center gap-8">
          {menuItems.map((item) => (
            <a 
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-white hover:text-amber-500 text-sm font-medium transition-colors"
            >
              {item.label}
            </a>
          ))}
          
          <a 
            href="#contatti"
            onClick={(e) => handleNavClick(e, '#contatti')}
            className="bg-amber-500 hover:bg-amber-600 text-[#061626] font-bold py-2.5 px-6 rounded-lg transition-all transform hover:scale-105 shadow-lg shadow-amber-500/20 text-sm whitespace-nowrap"
          >
            Richiedi assistenza
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
