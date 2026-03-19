import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'Shop', id: 'categories' },
    { label: 'Tracks', id: 'featured' },
    { label: 'Parts', id: 'undercarriage' },
    { label: 'Attachments', id: 'attachments' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0B0C0E]/95 backdrop-blur-sm border-b border-white/10' 
          : 'bg-transparent'
      }`}>
        <div className="w-full px-6 lg:px-12">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button 
              onClick={() => scrollToSection('hero')}
              className="flex items-center gap-2 group"
            >
              <div className="w-8 h-8 bg-[#D13B3B] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">TC</span>
              </div>
              <span className="text-white font-bold text-lg tracking-tight group-hover:text-[#D13B3B] transition-colors">
                Terra Cut Supply
              </span>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-[#A9ADB3] hover:text-white text-sm font-medium transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <a 
                href="tel:1-800-561-5414"
                className="flex items-center gap-2 text-white hover:text-[#D13B3B] transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm font-medium">1-800-561-5414</span>
              </a>
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-[#D13B3B] hover:bg-[#b22a2a] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors"
              >
                Get a Quote
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-white p-2"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-[#0B0C0E]/98 border-t border-white/10">
            <div className="px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block w-full text-left text-[#A9ADB3] hover:text-white py-2 transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <a 
                href="tel:1-800-561-5414"
                className="flex items-center gap-2 text-white py-2"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm font-medium">1-800-561-5414</span>
              </a>
              <button 
                onClick={() => scrollToSection('contact')}
                className="w-full bg-[#D13B3B] hover:bg-[#b22a2a] text-white px-5 py-3 rounded-xl text-sm font-semibold transition-colors"
              >
                Get a Quote
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Sticky Call Button (Mobile) */}
      <a
        href="tel:1-800-561-5414"
        className="lg:hidden fixed bottom-4 right-4 z-50 bg-[#D13B3B] hover:bg-[#b22a2a] text-white p-4 rounded-full shadow-lg transition-colors"
      >
        <Phone className="w-6 h-6" />
      </a>
    </>
  );
};

export default Navigation;
