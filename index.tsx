import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Phone, 
  Menu, 
  X, 
  CheckCircle, 
  Clock, 
  ShieldCheck, 
  Wrench, 
  Droplets, 
  Flame, 
  Hammer, 
  Star,
  ArrowRight,
  MapPin,
  MessageSquare,
  Zap,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-accent-500 selection:text-white overflow-x-hidden">
      
      {/* Floating Modern Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-2' : 'py-4'}`}>
        <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 transition-all duration-300`}>
          <div className={`backdrop-blur-xl border border-white/20 shadow-xl rounded-full px-6 transition-all duration-300 ${scrolled ? 'bg-slate-900/90 py-2' : 'bg-slate-900/80 py-3'}`}>
            <div className="flex justify-between items-center">
              {/* Logo */}
              <div className="flex items-center cursor-pointer" onClick={() => window.scrollTo(0,0)}>
                <h1 className="text-xl font-display font-bold text-white tracking-tight">Flowstyle Plumbing</h1>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-1">
                <NavLink onClick={() => scrollToSection('services')}>Services</NavLink>
                <NavLink onClick={() => scrollToSection('process')}>How it Works</NavLink>
                <NavLink onClick={() => scrollToSection('reviews')}>Reviews</NavLink>
                <span className="mx-2 h-4 w-px bg-slate-700"></span>
                <a 
                  href="tel:0424811879" 
                  className="flex items-center bg-accent-500 hover:bg-accent-600 text-white px-5 py-2 rounded-full font-bold font-display text-sm transition-all transform hover:scale-105 shadow-lg shadow-accent-500/20"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  0424 811 879
                </a>
              </div>

              {/* Mobile Menu Button */}
              <div className="md:hidden flex items-center">
                <button onClick={toggleMenu} className="text-white p-1">
                  {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 p-4 animate-fade-up">
             <div className="bg-slate-900/95 backdrop-blur-xl border border-slate-700 rounded-2xl shadow-2xl p-4 space-y-2">
              <MobileNavLink onClick={() => scrollToSection('services')}>Services</MobileNavLink>
              <MobileNavLink onClick={() => scrollToSection('process')}>How It Works</MobileNavLink>
              <MobileNavLink onClick={() => scrollToSection('reviews')}>Reviews</MobileNavLink>
              <div className="pt-2">
                <a href="tel:0424811879" className="flex items-center justify-center w-full bg-accent-500 text-white font-bold font-display py-3 rounded-xl">
                  <Phone className="h-5 w-5 mr-2" /> Call 24/7
                </a>
              </div>
             </div>
          </div>
        )}
      </nav>

      {/* Unique Dark Hero Section */}
      <section className="relative bg-slate-900 min-h-[90vh] flex items-center pt-20 pb-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-900"></div>
          <img 
            src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&q=80&w=2000" 
            alt="Background" 
            className="w-full h-full object-cover opacity-20 mix-blend-overlay"
          />
          {/* Animated Blob */}
          <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-brand-500/20 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            <div className="text-center lg:text-left animate-fade-up">
              <div className="inline-flex items-center bg-slate-800/80 border border-slate-700 rounded-full px-4 py-1.5 mb-8 backdrop-blur-sm">
                <span className="flex h-3 w-3 relative mr-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-accent-500"></span>
                </span>
                <span className="text-accent-400 text-xs font-bold tracking-widest uppercase">On Call 24/7</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-display font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
                Go With <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-200">The Flow.</span>
              </h1>
              
              <p className="text-lg text-slate-400 mb-10 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
                Expert local plumbing without the hassle. Fast response, upfront pricing, and the job done right the first time.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a 
                  href="tel:0424811879" 
                  className="flex justify-center items-center bg-accent-500 hover:bg-accent-600 text-white text-lg font-bold font-display px-8 py-4 rounded-full transition-all shadow-[0_0_40px_-10px_rgba(249,115,22,0.5)] hover:shadow-[0_0_60px_-15px_rgba(249,115,22,0.6)] transform hover:-translate-y-1"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Emergency Call
                </a>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="flex justify-center items-center bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 text-white text-lg font-bold font-display px-8 py-4 rounded-full transition-all"
                >
                  Get a Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="mt-12 flex flex-wrap justify-center lg:justify-start gap-6 text-slate-500 text-sm font-medium">
                <div className="flex items-center"><ShieldCheck className="w-5 h-5 mr-2 text-brand-500"/> Fully Licensed</div>
                <div className="flex items-center"><Clock className="w-5 h-5 mr-2 text-brand-500"/> Fast Response</div>
                <div className="flex items-center"><Star className="w-5 h-5 mr-2 text-brand-500"/> 5-Star Rated</div>
              </div>
            </div>

            {/* Hero Image Component */}
            <div className="hidden lg:block relative">
               <div className="relative z-10 rounded-3xl overflow-hidden border-4 border-slate-800 shadow-2xl transform rotate-2 hover:rotate-0 transition duration-500">
                  <img 
                    src="https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=1000" 
                    alt="Plumber at work" 
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900 to-transparent h-32"></div>
                  <div className="absolute bottom-6 left-6 flex items-center bg-white/90 backdrop-blur px-4 py-2 rounded-xl shadow-lg">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                    <span className="font-bold text-slate-900 text-sm">Satisfaction Guaranteed</span>
                  </div>
               </div>
               {/* Decorative Element */}
               <div className="absolute -bottom-10 -right-10 w-full h-full border-2 border-slate-700 rounded-3xl -z-10"></div>
            </div>

          </div>
        </div>
      </section>

      {/* How It Works - "The Flow" */}
      <section id="process" className="py-24 bg-slate-50 relative">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <span className="text-accent-500 font-bold tracking-widest uppercase text-xs">Seamless Service</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mt-3 mb-6">How We Flow</h2>
              <div className="w-20 h-1.5 bg-brand-500 mx-auto rounded-full"></div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-12 relative">
              {/* Connected Dashed Line */}
              <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 border-t-2 border-dashed border-slate-300 -z-0"></div>
              
              <ProcessStep 
                step="01"
                title="Book It"
                desc="Call or book online. We dispatch the nearest expert to your location immediately."
                icon={<Phone className="h-6 w-6" />}
              />
              <ProcessStep 
                step="02"
                title="Fix It"
                desc="We assess the issue, give a clear quote, and get to work with zero fuss."
                icon={<Wrench className="h-6 w-6" />}
              />
              <ProcessStep 
                step="03"
                title="Forget It"
                desc="Problem solved. We clean up, you pay easily, and life goes back to normal."
                icon={<CheckCircle className="h-6 w-6" />}
              />
            </div>
         </div>
      </section>

      {/* Services Section - "Grid Pattern" */}
      <section id="services" className="py-24 bg-white relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-2xl">
               <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">Complete Coverage</h2>
               <p className="text-slate-600 text-lg">From the roof to the sewer line, we handle every drop.</p>
            </div>
            <button className="hidden md:flex items-center text-brand-600 font-bold hover:text-brand-700 transition mt-4 md:mt-0">
              View full price list <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard 
              icon={<Zap className="h-7 w-7" />} 
              title="Emergency Repairs" 
              desc="24/7 Rapid response for burst pipes and disasters."
              accent="orange"
            />
            <ServiceCard 
              icon={<Droplets className="h-7 w-7" />} 
              title="Blocked Drains" 
              desc="High-pressure jet blasting to clear any clog."
              accent="blue"
            />
            <ServiceCard 
              icon={<Flame className="h-7 w-7" />} 
              title="Hot Water" 
              desc="System repairs and replacements same day."
              accent="blue"
            />
            <ServiceCard 
              icon={<Wrench className="h-7 w-7" />} 
              title="Leaking Taps" 
              desc="Stop the drip and save on your water bill."
              accent="blue"
            />
            <ServiceCard 
              icon={<CheckCircle className="h-7 w-7" />} 
              title="Gas Fitting" 
              desc="Safe, licensed gas leak detection and install."
              accent="blue"
            />
            <ServiceCard 
              icon={<Hammer className="h-7 w-7" />} 
              title="Renovations" 
              desc="Rough-ins and fit-offs for bathrooms & kitchens."
              accent="blue"
            />
          </div>
        </div>
      </section>

      {/* Social Proof - "Reviews" */}
      <section id="reviews" className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-brand-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="text-center mb-16">
              <div className="flex justify-center mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} className="h-6 w-6 text-accent-500 fill-current" />)}
              </div>
              <h2 className="text-4xl font-display font-bold mb-4">Locals Love The Flow</h2>
              <p className="text-slate-400">Don't just take our word for it.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <ReviewCard 
                name="Sarah J." 
                role="Local Resident"
                text="Saved us on a Sunday night! Arrived in 30 mins, fixed the burst pipe quickly. The best plumber I've used in years."
              />
              <ReviewCard 
                name="Mike T." 
                role="Cafe Owner"
                text="Flowstyle handles all the plumbing for my business. Professional, clean, and always fair with the pricing."
              />
              <ReviewCard 
                name="Elena R." 
                role="Homeowner"
                text="Finally a tradie who turns up on time! Great communication and they left the bathroom spotless."
              />
            </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold text-slate-900 mb-8 text-center">Common Questions</h2>
          <div className="space-y-4">
            <AccordionItem q="Do you charge a call-out fee?">
              For standard business hours (7am-5pm), we offer free quotes. For after-hours emergency call-outs, a standard dispatch fee applies which we will agree on before attending.
            </AccordionItem>
            <AccordionItem q="How quickly can you arrive?">
              We aim to be at your property within 60 minutes for all emergency calls in our local service area. For non-emergencies, we book a specific time window.
            </AccordionItem>
            <AccordionItem q="Are your plumbers licensed?">
              Yes, absolutely. All our plumbers are fully licensed and we carry comprehensive public liability insurance ($20M) for your peace of mind.
            </AccordionItem>
          </div>
        </div>
      </section>

      {/* Footer / CTA - "The Deep Dive" */}
      <section id="contact" className="bg-slate-950 pt-20 pb-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-brand-600 rounded-3xl p-8 md:p-16 text-center md:text-left shadow-2xl mb-20 flex flex-col md:flex-row items-center justify-between overflow-hidden relative group">
             {/* Abstract Circles on CTA */}
             <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white opacity-10 rounded-full group-hover:scale-110 transition duration-700"></div>
             
             <div className="relative z-10 mb-8 md:mb-0 max-w-lg">
               <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Ready to fix it?</h2>
               <p className="text-brand-100 text-lg">Send us a message or give us a call. We're ready when you are.</p>
             </div>
             
             <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                <a href="tel:0424811879" className="bg-white text-brand-600 hover:bg-slate-100 font-bold font-display py-4 px-8 rounded-full text-center shadow-lg transition transform hover:-translate-y-1">
                  Call 0424 811 879
                </a>
                <button className="bg-brand-700 text-white hover:bg-brand-800 font-bold font-display py-4 px-8 rounded-full shadow-lg border border-brand-500 transition">
                  Book Online
                </button>
             </div>
          </div>

          <div className="grid md:grid-cols-4 gap-12 text-slate-400 text-sm border-t border-slate-900 pt-12">
            <div className="col-span-1 md:col-span-1">
              <div className="mb-6">
                <span className="text-xl font-display font-bold text-white">Flowstyle Plumbing</span>
              </div>
              <p className="mb-6">Modern plumbing solutions for the modern home. Fast, digital, and reliable.</p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Services</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-brand-500 transition">Emergency</a></li>
                <li><a href="#" className="hover:text-brand-500 transition">Blocked Drains</a></li>
                <li><a href="#" className="hover:text-brand-500 transition">Hot Water</a></li>
                <li><a href="#" className="hover:text-brand-500 transition">Renovations</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-brand-500 transition">About</a></li>
                <li><a href="#" className="hover:text-brand-500 transition">Reviews</a></li>
                <li><a href="#" className="hover:text-brand-500 transition">Contact</a></li>
                <li><a href="#" className="hover:text-brand-500 transition">Privacy</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Contact</h4>
              <ul className="space-y-3">
                <li className="flex items-center"><Phone className="h-4 w-4 mr-2 text-accent-500"/> 0424 811 879</li>
                <li className="flex items-center"><MapPin className="h-4 w-4 mr-2 text-accent-500"/> Local & Surrounds</li>
                <li className="flex items-center"><MessageSquare className="h-4 w-4 mr-2 text-accent-500"/> info@flowstyle.com</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 text-center text-xs text-slate-600">
            &copy; {new Date().getFullYear()} Flowstyle Plumbing. Designed with flow.
          </div>
        </div>
      </section>

      {/* Floating Action Button (Mobile) */}
      <div className="fixed bottom-6 right-6 md:hidden z-40">
        <a 
          href="tel:0424811879" 
          className="flex items-center justify-center bg-accent-500 text-white h-14 w-14 rounded-full shadow-2xl animate-bounce hover:bg-accent-600 transition border-2 border-white/20"
          aria-label="Call Now"
        >
          <Phone className="h-6 w-6" />
        </a>
      </div>
    </div>
  );
};

// --- Sub Components ---

const NavLink = ({ children, onClick }: { children?: React.ReactNode, onClick: () => void }) => (
  <button 
    onClick={onClick} 
    className="text-sm font-medium text-slate-300 hover:text-white px-4 py-2 rounded-full hover:bg-white/10 transition-colors"
  >
    {children}
  </button>
);

const MobileNavLink = ({ children, onClick }: { children?: React.ReactNode, onClick: () => void }) => (
  <button 
    onClick={onClick} 
    className="block w-full text-left text-slate-300 hover:text-white hover:bg-slate-800 px-4 py-3 rounded-lg transition-colors font-medium"
  >
    {children}
  </button>
);

const ServiceCard = ({ icon, title, desc, accent }: { icon: React.ReactNode, title: string, desc: string, accent: 'blue' | 'orange' }) => (
  <div className="group bg-slate-50 hover:bg-white p-8 rounded-3xl border border-slate-200 hover:border-brand-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-default relative overflow-hidden">
    <div className={`absolute top-0 right-0 w-24 h-24 bg-${accent === 'orange' ? 'accent' : 'brand'}-500 opacity-5 rounded-bl-full group-hover:scale-150 transition-transform duration-500`}></div>
    
    <div className={`inline-flex p-3 rounded-2xl mb-6 transition-colors duration-300 ${accent === 'orange' ? 'bg-accent-100 text-accent-600 group-hover:bg-accent-500 group-hover:text-white' : 'bg-brand-100 text-brand-600 group-hover:bg-brand-500 group-hover:text-white'}`}>
      {icon}
    </div>
    
    <h3 className="text-xl font-display font-bold text-slate-900 mb-2">{title}</h3>
    <p className="text-slate-600 leading-relaxed text-sm">{desc}</p>
    
    <div className="mt-6 flex items-center text-sm font-bold text-slate-400 group-hover:text-brand-600 transition-colors">
      Learn more <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
    </div>
  </div>
);

const ProcessStep = ({ step, title, desc, icon }: { step: string, title: string, desc: string, icon: React.ReactNode }) => (
  <div className="relative bg-white p-8 rounded-3xl border border-slate-100 shadow-lg md:shadow-none md:border-none md:bg-transparent z-10 text-center group">
    <div className="w-16 h-16 mx-auto bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-xl mb-6 group-hover:scale-110 group-hover:rotate-3 transition duration-300 relative">
      {icon}
      <div className="absolute -top-3 -right-3 bg-accent-500 text-white text-xs font-bold w-8 h-8 flex items-center justify-center rounded-full border-2 border-white">
        {step}
      </div>
    </div>
    <h3 className="text-xl font-display font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-slate-600 leading-relaxed text-sm px-2">{desc}</p>
  </div>
);

const ReviewCard = ({ name, role, text }: { name: string, role: string, text: string }) => (
  <div className="bg-slate-800/50 backdrop-blur border border-slate-700 p-8 rounded-3xl relative">
    <div className="text-brand-500 mb-4">
      <MessageSquare className="h-8 w-8 opacity-20" />
    </div>
    <p className="text-slate-300 italic mb-6 leading-relaxed">"{text}"</p>
    <div className="flex items-center">
      <div className="w-10 h-10 bg-gradient-to-br from-brand-400 to-accent-400 rounded-full flex items-center justify-center font-bold text-white text-sm">
        {name.charAt(0)}
      </div>
      <div className="ml-3">
        <p className="font-bold text-white text-sm">{name}</p>
        <p className="text-xs text-slate-500 uppercase tracking-wide">{role}</p>
      </div>
    </div>
  </div>
);

const AccordionItem = ({ q, children }: { q: string, children?: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-6 text-left"
      >
        <span className="font-bold text-slate-900 font-display text-lg">{q}</span>
        {isOpen ? <ChevronUp className="h-5 w-5 text-brand-500" /> : <ChevronDown className="h-5 w-5 text-slate-400" />}
      </button>
      {isOpen && (
        <div className="px-6 pb-6 text-slate-600 leading-relaxed text-sm animate-fade-up">
          {children}
        </div>
      )}
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);