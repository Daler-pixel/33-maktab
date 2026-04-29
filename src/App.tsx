/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Users, 
  Calendar, 
  Award, 
  MessageCircle, 
  Phone, 
  Mail, 
  MapPin, 
  Search, 
  Menu, 
  X, 
  ChevronRight,
  GraduationCap,
  Library,
  Trophy,
  Clock,
  ArrowUpRight,
  Gamepad2,
  Sparkles
} from 'lucide-react';

// --- Types ---
interface NavLinkProps {
  href: string;
  children: React.ReactNode;
}

interface StatCardProps {
  icon: React.ReactNode;
  value: string;
  label: string;
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  image: string;
  onClick: () => void;
}

interface TeacherCardProps {
  name: string;
  role: string;
  image: string;
}

// --- Components ---

const NavLink = ({ href, children }: NavLinkProps) => (
  <a 
    href={href} 
    className="text-gray-600 hover:text-school-blue font-medium transition-colors duration-200"
  >
    {children}
  </a>
);

const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-12 text-center">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-4xl font-bold serif-header text-gray-900 mb-4"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-gray-600 max-w-2xl mx-auto"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const FeatureCard = ({ icon, title, description, color, image, onClick }: FeatureCardProps) => (
  <motion.div 
    whileHover={{ y: -5 }}
    onClick={onClick}
    className="relative group overflow-hidden rounded-2xl shadow-sm border border-gray-100 flex flex-col items-start gap-4 aspect-[4/3] md:aspect-auto md:h-72 cursor-pointer"
  >
    {/* Background Image with Overlay */}
    <div className="absolute inset-0 z-0">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className={`absolute inset-0 opacity-80 group-hover:opacity-90 transition-opacity bg-gradient-to-br ${
        color === 'bg-blue-600' ? 'from-blue-900 to-blue-800/80' :
        color === 'bg-green-600' ? 'from-green-900 to-green-800/80' :
        color === 'bg-orange-600' ? 'from-orange-900 to-orange-800/80' :
        color === 'bg-purple-600' ? 'from-purple-900 to-purple-800/80' :
        color === 'bg-pink-600' ? 'from-pink-900 to-pink-800/80' :
        color === 'bg-cyan-600' ? 'from-cyan-900 to-cyan-800/80' :
        color === 'bg-indigo-900' ? 'from-indigo-950 to-indigo-800/80' :
        'from-gray-900 to-gray-800/80'
      }`}></div>
    </div>

    {/* Content */}
    <div className="relative z-10 p-8 h-full flex flex-col justify-end text-white">
      <div className={`p-3 rounded-xl bg-white/20 backdrop-blur-md text-white mb-4 w-fit`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-white/80 text-sm leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

const FeatureDetailModal = ({ feature, onClose }: { feature: any, onClose: () => void }) => {
  if (!feature) return null;
  
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-black/20 hover:bg-black/40 rounded-full text-white transition-colors"
        >
          <X size={20} />
        </button>

        <div className="h-64 relative">
          <img 
            src={feature.image} 
            alt={feature.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
            <div className="flex items-center gap-4">
               <div className={`p-3 rounded-xl bg-white/20 backdrop-blur-md text-white`}>
                 {feature.icon}
               </div>
               <h3 className="text-3xl font-bold text-white serif-header">{feature.title}</h3>
            </div>
          </div>
        </div>

        <div className="p-8">
          <p className="text-gray-600 mb-8 leading-relaxed text-lg">
            {feature.description}
          </p>
          
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Library size={18} className="text-school-blue" /> Taqdim etiladigan manbalar:
            </h4>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {feature.resources}
            </p>
          </div>

          <div className="mt-8 flex gap-4">
            <button className="flex-1 bg-school-blue text-white py-4 rounded-xl font-bold hover:bg-blue-800 transition-colors">
              Manbalarni yuklab olish
            </button>
            <button className="flex-1 border border-gray-200 text-gray-700 py-4 rounded-xl font-bold hover:bg-gray-50 transition-colors">
              Batafsil ma'lumot
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const TeacherCard = ({ name, role, image }: TeacherCardProps) => (
  <motion.div 
    whileHover={{ scale: 1.02 }}
    className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
  >
    <div className="aspect-[3/4] overflow-hidden">
      <img 
        src={image} 
        alt={name} 
        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        referrerPolicy="no-referrer"
      />
    </div>
    <div className="p-6 text-center">
      <h4 className="text-lg font-bold text-gray-900">{name}</h4>
      <p className="text-school-blue text-sm font-medium">{role}</p>
    </div>
  </motion.div>
);

// --- Main App ---

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState<any>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const featuresData = [
    {
      icon: <BookOpen size={24} />,
      title: "Sifatli ta'lim",
      description: "Zamonaviy o'quv dasturlari va malakali pedagoglar jamoasi.",
      color: "bg-blue-600",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop",
      resources: "• Fan olimpiadalari materiallari 2024\n• Maktab darsliklari ro'yxati\n• Qo'shimcha fan to'garaklari jadvali\n• Onlayn testlar va mashqlar to'plami"
    },
    {
      icon: <Library size={24} />,
      title: "Boy kutubxona",
      description: "10,000 dan ortiq badiiy va ilmiy kitoblar fondi.",
      color: "bg-green-600",
      image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=800&auto=format&fit=crop",
      resources: "• Badiiy adabiyotlar katalogi\n• Elektron kitoblar kutubxonasi (PDF)\n• Haftalik yangi kelgan kitoblar ro'yxati\n• Kutubxonaga onlayn a'zo bo'lish formasi"
    },
    {
      icon: <Award size={24} />,
      title: "Sport to'garaklari",
      description: "Futbol, basketbol, dzyudo va shaxmat bo'yicha maxsus mashg'ulotlar.",
      color: "bg-orange-600",
      image: "https://images.unsplash.com/photo-1517649763962-0c6234278a0b?q=80&w=800&auto=format&fit=crop",
      resources: "• Sport to'garaklari mashg'ulotlar jadvali\n• Maktab terma jamoasi a'zolari ro'yxati\n• Yutib olingan sovrinlar va sertifikatlar\n• Sport musobaqalari e'lonlari"
    },
    {
      icon: <MessageCircle size={24} />,
      title: "IT va Robototexnika",
      description: "Kelajak kasblarini bugundan o'rganish imkoniyati.",
      color: "bg-purple-600",
      image: "https://images.unsplash.com/photo-1517077304055-6e89abc91128?q=80&w=800&auto=format&fit=crop",
      resources: "• Scratch va Python darsliklari\n• Robototexnika loyihalari rejasi\n• Arduino bilan ishlash bo'yicha yo'riqnoma\n• Virtual laboratoriyalar ro'yxati"
    },
    {
      icon: <Gamepad2 size={24} />,
      title: "Kibersport",
      description: "Professional kiber-o'yinlar va strategik fikrlash klubi.",
      color: "bg-gray-800",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop",
      resources: "• Kiber-chempionatlar taqvimi\n• Strategik o'yinlar bo'yicha qo'llanmalar\n• Jamoaga qo'shilish tartibi\n• Turnirlar natijalari va statistikasi"
    },
    {
      icon: <Sparkles size={24} />,
      title: "Animeshniklar",
      description: "Anime san'ati, madaniyati va ijodiyotini o'rganuvchi yoshlar klubi.",
      color: "bg-indigo-900",
      image: "https://images.unsplash.com/photo-1578632738980-23055589e471?q=80&w=800&auto=format&fit=crop",
      resources: "• Anime janrlari bo'yicha tavsiyalar\n• Yapon tili asoslari (Hiragana/Katakana)\n• Anime uslubida chizish master-klasslari\n• Madaniy tadbirlar va festivallar rejasi"
    },
    {
      icon: <Calendar size={24} />,
      title: "Musiqa va San'at",
      description: "Ijodiy salohiyatni namoyish etish uchun barcha sharoitlar.",
      color: "bg-pink-600",
      image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=800&auto=format&fit=crop",
      resources: "• Milliy cholg'u asboblarini o'rganish\n• Maktab ansambllari rejasi\n• Tasviriy san'at asarlaridan galereya\n• Konsert va ko'rgazmalar rejasi"
    },
    {
      icon: <Clock size={24} />,
      title: "Uzoq muddatli ta'lim",
      description: "Darsdan so'ng qo'shimcha to'garaklar va tayyorlov kurslari.",
      color: "bg-cyan-600",
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=800&auto=format&fit=crop",
      resources: "• Darsdan keyingi guruhlar ish rejasi\n• Repetitorlik xizmatlari ro'yxati\n• Uy vazifalarini bajarish bo'yicha maslahatlar\n• Individual rivojlanish rejalari"
    }
  ];

  return (
    <div className="min-h-screen bg-[#fafafa] selection:bg-school-accent selection:text-white">
      {/* Detail Modal */}
      <AnimatePresence>
        {selectedFeature && (
          <FeatureDetailModal 
            feature={selectedFeature} 
            onClose={() => setSelectedFeature(null)} 
          />
        )}
      </AnimatePresence>
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-school-blue rounded-lg flex items-center justify-center text-white font-bold text-xl">
              33
            </div>
            <span className={`text-xl font-bold tracking-tight ${isScrolled ? 'text-gray-900' : 'text-gray-900 md:text-white'}`}>
              MAKTAB
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <NavLink href="#main">Bosh sahifa</NavLink>
            <NavLink href="#about">Maktab haqida</NavLink>
            <NavLink href="#features">Imkoniyatlar</NavLink>
            <NavLink href="#teachers">O'qituvchilar</NavLink>
            <NavLink href="#contact">Aloqa</NavLink>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-school-blue text-white px-6 py-2 rounded-full font-semibold flex items-center gap-2 shadow-lg shadow-blue-900/20"
            >
              Kirish <ArrowUpRight size={16} />
            </motion.button>
          </div>

          <button 
            className="md:hidden text-gray-900"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[60] bg-white p-6 flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-2xl font-bold">33-MAKTAB</span>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col gap-6 text-2xl font-semibold">
              <a href="#main" onClick={() => setMobileMenuOpen(false)}>Bosh sahifa</a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)}>Maktab haqida</a>
              <a href="#features" onClick={() => setMobileMenuOpen(false)}>Imkoniyatlar</a>
              <a href="#teachers" onClick={() => setMobileMenuOpen(false)}>O'qituvchilar</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Aloqa</a>
            </div>
            <button className="mt-auto bg-school-blue text-white py-4 rounded-xl font-bold text-xl">
              Kirish
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="main" className="relative h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1920&auto=format&fit=crop" 
            alt="School Hero" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <span className="bg-school-accent text-white px-4 py-1 rounded-full text-sm font-bold mb-6 inline-block tracking-wider uppercase">
              Bilim - kuchdir
            </span>
            <h1 className="text-5xl md:text-7xl font-bold serif-header mb-6 leading-tight">
              33-sonli umumta'lim maktabiga xush kelibsiz!
            </h1>
            <p className="text-xl text-gray-200 mb-10 max-w-lg">
              Farzandlaringiz kelajagini bugun biz bilan birga quring. Sifatli ta'lim va zamonaviy yondashuv.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-school-accent hover:bg-yellow-600 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-colors flex items-center gap-2">
                Batafsil <ChevronRight size={20} />
              </button>
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-2xl font-bold text-lg transition-colors">
                Biz bilan bog'lanish
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: <Users size={32} />, value: "1,200+", label: "O'quvchilar" },
              { icon: <GraduationCap size={32} />, value: "85+", label: "Malakali o'qituvchilar" },
              { icon: <Award size={32} />, value: "50+", label: "Yillik tajriba" },
              { icon: <Trophy size={32} />, value: "150+", label: "G'alabalar" },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-school-blue mb-4 flex justify-center">{stat.icon}</div>
                <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-gray-500 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader 
            title="Bizning Imkoniyatlarimiz" 
            subtitle="O'quvchilarimiz har tomonlama rivojlanishi uchun barcha zamonaviy sharoitlarni yaratganmiz."
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuresData.map((feature, i) => (
              <FeatureCard 
                key={i}
                {...feature}
                onClick={() => setSelectedFeature(feature)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* platform highlights */}
      <section className="py-24 bg-school-blue text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold serif-header mb-8 leading-tight">
                Online O'quv Platformasi
              </h2>
              <div className="space-y-6">
                {[
                  "Onlayn dars jadvali",
                  "Elektron kundalik va reytinglar",
                  "Ota-onalar uchun mobil ilova",
                  "Video darslar arxivi"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-school-accent flex items-center justify-center text-xs font-bold text-school-blue">
                      ✓
                    </div>
                    <span className="text-lg font-medium opacity-90">{item}</span>
                  </div>
                ))}
              </div>
              <button className="mt-12 bg-white text-school-blue px-10 py-4 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-colors">
                Platformaga o'tish
              </button>
            </motion.div>
            <motion.div 
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="relative"
            >
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-[40px] shadow-2xl relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800&auto=format&fit=crop" 
                  alt="Platform Screen" 
                  className="rounded-2xl shadow-lg font-sans"
                />
              </div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-school-accent/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Teachers Section */}
      <section id="teachers" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader 
            title="Bizning Ustozlarimiz" 
            subtitle="Tajribali va fidoyi o'qituvchilarimiz o'quvchilarga bilim berishda zamonaviy pedagogik texnologiyalardan foydalanadilar."
          />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <TeacherCard 
              name="Akbarov Jamshed" 
              role="Maktab direktori" 
              image="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop" 
            />
            <TeacherCard 
              name="Sultanova Nilufar" 
              role="O'quv ishlari bo'yicha o'rinbosar" 
              image="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop" 
            />
            <TeacherCard 
              name="Karimov Aziz" 
              role="Matematika fani o'qituvchisi" 
              image="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop" 
            />
            <TeacherCard 
              name="Tursunova Mohira" 
              role="Informatika fani o'qituvchisi" 
              image="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop" 
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold serif-header mb-8 text-gray-900">Biz bilan bog'laning</h2>
              <p className="text-gray-600 mb-12">Savollaringiz bormi? Biz bilan bog'laning yoki maktabimizga tashrif buyuring.</p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-white rounded-2xl shadow-sm text-school-blue border border-gray-100">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Telefon</h4>
                    <p className="text-gray-600">+998 71 234 56 78</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-white rounded-2xl shadow-sm text-school-blue border border-gray-100">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Email</h4>
                    <p className="text-gray-600">info@33maktab.uz</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-white rounded-2xl shadow-sm text-school-blue border border-gray-100">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Manzil</h4>
                    <p className="text-gray-600">Toshkent shahri, Yunusobod tumani, 5-kvartal, 33-uy</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100">
              <form className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Ism sharifingiz</label>
                  <input type="text" className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-school-blue outline-none transition-all" placeholder="Daler Dadajonov" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Telefon raqamingiz</label>
                  <input type="tel" className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-school-blue outline-none transition-all" placeholder="+998" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Xabaringiz</label>
                  <textarea rows={4} className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-school-blue outline-none transition-all" placeholder="Xabaringizni yozing..."></textarea>
                </div>
                <button className="w-full bg-school-blue text-white py-5 rounded-2xl font-bold text-lg shadow-lg shadow-blue-900/20 hover:bg-blue-800 transition-colors">
                  Yuborish
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-8 h-8 bg-school-accent rounded-lg flex items-center justify-center text-school-blue font-bold text-lg">
                  33
                </div>
                <span className="text-xl font-bold tracking-tight">MAKTAB</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                33-sonli umumta'lim maktabi - kelajak avlodni bilimli va ma'naviyatli qilib tarbiyalash bizning asosiy maqsadimizdir.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-8 uppercase tracking-widest text-sm text-gray-500">Bo'limlar</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Maktab haqida</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Yangiliklar</a></li>
                <li><a href="#" className="hover:text-white transition-colors">O'qituvchilar</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Galereya</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-8 uppercase tracking-widest text-sm text-gray-500">Imkoniyatlar</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Elektron kundalik</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Kutubxona</a></li>
                <li><a href="#" className="hover:text-white transition-colors">To'garaklar</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Reyting</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-8 uppercase tracking-widest text-sm text-gray-500">Ijtimoiy tarmoqlar</h4>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-school-accent hover:text-school-blue transition-all cursor-pointer">
                  <span className="font-bold">F</span>
                </div>
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-school-accent hover:text-school-blue transition-all cursor-pointer">
                  <span className="font-bold">T</span>
                </div>
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-school-accent hover:text-school-blue transition-all cursor-pointer">
                  <span className="font-bold">I</span>
                </div>
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-school-accent hover:text-school-blue transition-all cursor-pointer">
                  <span className="font-bold">Y</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 text-center text-gray-500 text-sm">
            <p>© 2026 33-sonli umumta'lim maktabi. Barcha huquqlar himoyalangan.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
