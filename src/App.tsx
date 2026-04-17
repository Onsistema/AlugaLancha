import { useState, useEffect } from 'react';
import { 
  Anchor, 
  Heart, 
  BadgeCheck, 
  MapPin, 
  Users, 
  Star, 
  Fuel, 
  Utensils, 
  Image as ImageIcon, 
  Snowflake, 
  Wifi, 
  Volume2, 
  Box, 
  Droplets, 
  Activity, 
  Zap, 
  Calendar, 
  ChevronDown, 
  Compass, 
  Ship, 
  Mail
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-surface selection:bg-primary/30 selection:text-primary">
      {/* TopAppBar */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-surface/80 backdrop-blur-xl py-3 border-b border-outline-variant/20' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <motion.button 
              whileHover={{ scale: 1.1, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
              className="text-primary p-2 bg-primary/10 rounded-full"
            >
              <Anchor size={24} />
            </motion.button>
            <h1 className="text-xl md:text-2xl font-bold font-headline tracking-tighter text-[#d2e4ff]">
              AlugaLancha
            </h1>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-[11px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
            {['Explorar', 'Salvos', 'Viagens', 'Mensagens'].map((item, i) => (
              <a 
                key={item} 
                href="#" 
                className={`hover:text-primary transition-colors relative group ${i === 0 ? 'text-primary' : ''}`}
              >
                {item}
                {i === 0 && <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary rounded-full" />}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary rounded-full transition-all group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/30 shadow-lg ring-4 ring-primary/5 transition-transform hover:scale-105 cursor-pointer">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJbPZUG-UqOWqch-UUxwJ1Kmfeqet-9ecaAOMt-G54naNwvydNQi2vY9Q6F6GVZYLz9WRSB9lVwSaXJrIFccO2qsxhzc4ljvbHJxcUzjcUOtQhBjIhwqTs9pgfMQbtuAtQZxteYu4qvsvx0YXBkWDK6pBcVOztihVtglULPm8FD0rU3VXN5qt4gpg9lFdTT1sfjbTB9lFoToqCbrY-O9kt2-TVyto0FL774fwum4lygIhxUo-a2HRkXWzw6RgQlsSbHeX2GZTER5I" 
                alt="Owner Profile"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="pt-[88px] pb-32">
        {/* Hero Gallery */}
        <section className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-4 grid-rows-2 gap-3 h-[450px] md:h-[600px] overflow-hidden rounded-3xl relative">
            {/* Main Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="col-span-4 lg:col-span-2 row-span-2 relative group overflow-hidden"
            >
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBeRlmXEX9L4Rfmh6HpILLEu3-KCf2XJBnj7_xoYQLBYmBv_W5qofMH9IO8gqH3xG3Xxqt46z6JcsFqnY1IQfWeuqHA2uPj7u9EM0mxngmCIXrOBRYEhaxekQK0jbPPDc18Xhedzhj_77JwtyWyqUXASPhotVsJzbPjHtNUtpd7Oae1nYUoDENoRrA5qWY6ZIVK7wHf5MPkYzo4q4F3wjPMhtICS7HYhMNhJ_PoqYnCzS2q2lES9QMrxRdyOzwPU8EuBzVX1jf1e4" 
                alt="Luxury Azimut 60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 z-10">
                <button 
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`backdrop-blur-md p-3 rounded-full shadow-lg transition-all active:scale-90 ${isFavorite ? 'bg-primary text-on-primary' : 'bg-surface-dim/70 text-primary hover:bg-surface-dim'}`}
                >
                  <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
                </button>
              </div>
            </motion.div>

            {/* Secondary Images */}
            {[
              "https://lh3.googleusercontent.com/aida-public/AB6AXuDMiaqW3TD2zpZQ4ztiwnqI6d2ChudrvT77BYrcElBTotC4gi60NHebIIFpiZNJOmesFVvKiChczOc2MT7v3jTkUTtnEKh1X2YZrrERcAZER2MUEa1ntSUfnAknln8ULp0gP8BIm-kErxmCsoFhru-S8XwLryR4Ixp4yHtjx9pfUIAuVAX-R__qu1z5E2yZreO4qjCDd0Xjz-aWSGI2NLAuGjPxqsGreNarxChGxCgbaYB-D7WvxuVc6I_RWRATkdridpvMV04omf4",
              "https://lh3.googleusercontent.com/aida-public/AB6AXuCmpvDVISHUi1eN2haJyb_ZYq8CsCmZimaC0wfPVGNbuV_5r1cewaiMt7AfnEubxm3zXNmRgROr7dmgsT7nbaTJ5TdyIN8HfcutXfSqH1Voy9QWXCc5lWTOXZfoVuMAFWdnKLIYufCRMke68vCwL8UGK58UjpOzi30UFLTjwcrK7ni9i4fS9KCUFoYi74pKLhD9pJ1j2sZ2taNtxWwjs-SW7h89r72u4a2aybCtHhJerfRsaSLNjNWiKrv_q1jJkcG1QH_AFZoHijE",
              "https://lh3.googleusercontent.com/aida-public/AB6AXuCBo35FoHoge939g7wI_biO1mDdehaiL3xGFt2QeNoz6c1LGxXl95BvUxIeDM8NwAJaeglrtJC3x3c-xlxIMnkksNCAlB2oVxqOrkgs0av0qw852zovXW6OKcmC-HcHTBKOh19_e3P-fPbrm90j2pFTdOEnXiQ5w9tFilge-UL5WdcjDtoRdIASTByX_mm05-yqtXC4dAjwQFxT7TRBvt2a70pVfSU_DEdGZVsE_yPzKfPokVJdR-jghA-54ADy8U1fcmM2IlwSEac"
            ].map((src, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className={`hidden lg:block overflow-hidden group relative ${i === 2 ? 'col-span-2' : 'col-span-1'}`}
              >
                <img 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  src={src} 
                  alt="Gallery image"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}

            <button className="absolute bottom-6 right-6 flex items-center gap-2 bg-surface-dim/80 backdrop-blur-md px-5 py-2.5 rounded-full shadow-xl text-sm font-semibold hover:bg-primary hover:text-on-primary transition-all border border-outline-variant/30">
              <ImageIcon size={16} />
              Ver fotos
            </button>
          </div>
        </section>

        {/* Content Section */}
        <div className="max-w-7xl mx-auto px-6 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Details */}
          <div className="lg:col-span-8 space-y-16">
            <section>
              <div className="flex items-center gap-2 text-primary font-bold text-[10px] tracking-[0.2em] uppercase mb-4">
                <BadgeCheck size={14} className="fill-primary/20" />
                Seleção Premium
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold font-headline text-primary leading-[1.1] mb-6">
                Iate de Luxo <span className="text-white">Azimut 60</span>
              </h1>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-on-surface-variant font-medium">
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-secondary" />
                  Angra dos Reis, RJ
                </div>
                <div className="flex items-center gap-2">
                  <Users size={18} className="text-secondary" />
                  Até 12 hóspedes
                </div>
                <div className="flex items-center gap-2">
                  <Star size={18} className="text-secondary fill-secondary" />
                  4.9 (48 avaliações)
                </div>
              </div>
            </section>

            {/* Features Cards */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "Capitão Incluído", desc: "Skipper local experiente incluído em todas as reservas.", icon: Users },
                { title: "Combustível Incluído", desc: "Sem taxas ocultas. Tanque cheio para rotas padrão.", icon: Fuel },
                { title: "Área Gourmet", desc: "Cozinha externa equipada com churrasqueira premium.", icon: Utensils }
              ].map((feat, i) => (
                <div key={i} className="bg-surface-container-lowest/40 border border-outline-variant/10 p-8 rounded-[2rem] hover:bg-surface-container-lowest transition-colors group">
                  <div className="w-12 h-12 bg-primary-container/20 rounded-2xl flex items-center justify-center text-primary mb-6 transition-transform group-hover:scale-110">
                    <feat.icon size={24} />
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-white">{feat.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </section>

            {/* Description */}
            <article className="max-w-2xl">
              <h2 className="text-2xl font-headline font-bold text-primary mb-8 border-l-4 border-primary pl-4">A Experiência</h2>
              <div className="space-y-6 text-lg text-on-surface-variant leading-relaxed">
                <p>
                  Experimente o epítome do luxo náutico a bordo do Azimut 60. Esta obra-prima italiana combina design sofisticado com desempenho estimulante. Perfeito para cruzeiros ao pôr do sol, escapadas de fim de semana ou entretenimento corporativo.
                </p>
                <p>
                  O espaçoso flybridge oferece vistas panorâmicas, enquanto o interior possui três cabines elegantes e um salão moderno com acabamentos sob medida.
                </p>
              </div>
            </article>

            {/* Amenities */}
            <section>
              <h2 className="text-2xl font-headline font-bold text-primary mb-10">Comodidades a Bordo</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-8 gap-x-4">
                {[
                  { label: "Ar Condicionado", icon: Snowflake },
                  { label: "Wi-Fi Starlink", icon: Wifi },
                  { label: "Som JBL", icon: Volume2 },
                  { label: "Frigobar", icon: Box },
                  { label: "Ducha Convés", icon: Droplets },
                  { label: "Snorkel", icon: Activity },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-on-surface group">
                    <div className="w-10 h-10 bg-surface-container rounded-xl flex items-center justify-center text-secondary transition-colors group-hover:bg-secondary group-hover:text-on-secondary">
                      <item.icon size={20} />
                    </div>
                    <span className="font-medium text-sm">{item.label}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right: Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            {/* Desktop Booking Card */}
            <div className="hidden lg:block sticky top-28 bg-surface-container-lowest p-8 rounded-[2.5rem] shadow-2xl border border-outline-variant/10">
              <div className="flex justify-between items-end mb-10">
                <div>
                  <span className="text-4xl font-black text-primary">R$ 1.500</span>
                  <span className="text-on-surface-variant font-medium">/hora</span>
                </div>
                <div className="flex items-center text-xs font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
                  <Zap size={14} className="mr-1 fill-primary" />
                  Instantâneo
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 mb-10">
                <div className="p-5 bg-surface-container rounded-3xl border border-outline-variant/10 cursor-pointer hover:border-primary/30 transition-all">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-primary mb-2">Check-in</label>
                  <div className="flex justify-between items-center text-white">
                    <span className="font-semibold">24 de Out, 2026</span>
                    <Calendar size={18} className="text-primary" />
                  </div>
                </div>
                <div className="p-5 bg-surface-container rounded-3xl border border-outline-variant/10 cursor-pointer hover:border-primary/30 transition-all">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-primary mb-2">Hóspedes</label>
                  <div className="flex justify-between items-center text-white">
                    <span className="font-semibold">4 Hóspedes</span>
                    <ChevronDown size={18} className="text-primary" />
                  </div>
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-primary to-[#d19e52] text-on-primary py-5 rounded-2xl font-black text-lg shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all active:scale-[0.98] cursor-pointer">
                Reservar Agora
              </button>
              <p className="text-center text-[10px] text-on-surface-variant mt-6 uppercase tracking-[0.1em] font-bold">
                * Reserva sujeita a confirmação
              </p>
            </div>

            {/* Host Profile */}
            <section className="bg-surface-container-low p-8 rounded-[2.5rem] border border-outline-variant/5">
              <div className="flex items-center gap-5 mb-8">
                <div className="relative">
                  <img 
                    className="w-20 h-20 rounded-full object-cover border-2 border-primary ring-8 ring-primary/5" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAB8SuVbZGDJcoeotAQyHfUJer71O6nAPo9JTo93txU4KCBu6XylC_NV1-IFTZ8kcQkJ5HU9728tpd0InuqYT72U3PoKbyfljQp4TCRmuxDe65u17jCv6wNV1s4U4zUd8_QbcAePJDqleDB6-eXBJppM7p7w1oG0I-au_n_b2XsrZIBYG4fpZ0xXrKBeuI_6YTAl2EG6kX1Rg0W_W2k-L9uM5UPkWnwRFR-knGtjywW_otHlgvfmrhU0vSeWH0WYtPzwFwX_DqbgDE" 
                    alt="Host"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-primary text-on-primary rounded-full p-2 border-4 border-surface-container-low shadow-lg">
                    <BadgeCheck size={14} className="fill-current" />
                  </div>
                </div>
                <div>
                  <h4 className="font-black text-xl text-primary">Marco Silva</h4>
                  <p className="text-sm text-on-surface-variant font-medium">Super Host • Desde 2019</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { val: "4.9", lab: "Nota" },
                  { val: "150+", lab: "Tours" },
                  { val: "15m", lab: "Resposta" }
                ].map((stat, i) => (
                  <div key={i} className="text-center bg-surface/40 py-3 rounded-2xl">
                    <p className="text-lg font-black text-primary leading-tight">{stat.val}</p>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-on-surface-variant">{stat.lab}</p>
                  </div>
                ))}
              </div>

              <p className="text-sm text-on-surface-variant leading-relaxed mb-8 italic">
                "Nascido em Angra, conheço cada segredo desta costa. Meu compromisso é sua segurança e felicidade máximo mar."
              </p>
              
              <button className="w-full border-2 border-primary/30 text-primary py-4 rounded-xl font-black text-sm hover:bg-primary hover:text-on-primary transition-all flex items-center justify-center gap-2">
                <Mail size={16} />
                Mensagem ao Anfitrião
              </button>
            </section>
          </aside>
        </div>
      </main>

      {/* Mobile Sticky CTA */}
      <AnimatePresence>
        {isScrolled && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="lg:hidden fixed bottom-16 left-0 w-full bg-surface/90 backdrop-blur-2xl border-t border-outline-variant/20 px-6 py-4 flex items-center justify-between z-40 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]"
          >
            <div>
              <p className="text-2xl font-black text-primary leading-none mb-1">R$ 1.500<span className="text-xs text-on-surface-variant font-normal">/h</span></p>
              <p className="text-[10px] font-bold text-secondary underline decoration-2 underline-offset-4 uppercase tracking-widest">Ver calendário</p>
            </div>
            <button className="bg-primary text-on-primary px-8 py-3.5 rounded-2xl font-black shadow-xl shadow-primary/20 active:scale-95 transition-transform">
              Reservar
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation (Mobile) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-4 pt-3 bg-surface-dim/95 backdrop-blur-xl z-50 border-t border-outline-variant/10">
        {[
          { icon: Compass, label: "Explorar" },
          { icon: Heart, label: "Salvos" },
          { icon: Ship, label: "Viagens" },
          { icon: Mail, label: "Chat" }
        ].map((item, i) => (
          <button key={i} className={`flex flex-col items-center gap-1 py-1 transition-all ${i === 0 ? 'text-primary' : 'text-on-surface-variant opacity-60'}`}>
            <item.icon size={20} fill={i === 1 && isFavorite ? "currentColor" : "none"} />
            <span className="text-[9px] font-bold uppercase tracking-wider">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
