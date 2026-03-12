/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Bolt, 
  ArrowRight, 
  Briefcase, 
  GraduationCap, 
  Mail, 
  Linkedin, 
  Zap, 
  Settings, 
  BarChart3, 
  Globe,
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "À propos", href: "#about" },
    { name: "Expérience", href: "#experience" },
    { name: "Projets", href: "#projects" },
    { name: "Compétences", href: "#skills" },
  ];

  return (
    <nav className={`fixed top-0 z-50 w-full transition-all duration-300 ${isScrolled ? "bg-white/80 backdrop-blur-md border-b border-slate-200 py-4 shadow-sm" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-primary text-white p-1.5 rounded-lg">
            <Bolt className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-primary">Henri Baillon</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href} 
              className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView()}
            className="bg-primary text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
          >
            Contactez-moi
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-slate-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 p-6 flex flex-col gap-4 shadow-xl"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href} 
              className="text-lg font-semibold text-slate-600"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => {
              document.getElementById('contact')?.scrollIntoView();
              setIsMobileMenuOpen(false);
            }}
            className="bg-primary text-white px-6 py-3 rounded-lg text-lg font-bold"
          >
            Contactez-moi
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 pb-20 overflow-hidden bg-background-light">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Disponible pour nouveaux projets
          </div>
          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl font-black tracking-tighter leading-[1.1] text-slate-900">
              Henri <span className="text-primary">Baillon</span>
            </h1>
            <p className="text-2xl font-medium text-slate-600">
              Ingénieur Électrique
            </p>
            <p className="text-lg text-slate-500 max-w-lg leading-relaxed">
              Spécialisé dans la conception d'infrastructures électriques complexes et le pilotage de projets énergétiques durables de grande envergure.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="bg-primary text-white px-8 py-4 rounded-xl font-bold hover:shadow-xl hover:shadow-primary/30 transition-all flex items-center gap-2 group">
              Découvrir mes projets
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="bg-white border border-slate-200 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all text-slate-900">
              Me contacter
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative group"
        >
          <div className="absolute -inset-4 bg-primary/10 rounded-[2rem] blur-2xl group-hover:bg-primary/20 transition-all"></div>
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl bg-slate-200">
            <img 
              alt="Henri Baillon professional portrait" 
              className="w-full h-full object-cover" 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-6">À propos</h2>
          <h3 className="text-4xl font-bold mb-8 text-slate-900">Expertise & Vision</h3>
          <p className="text-xl leading-relaxed text-slate-600">
            Ingénieur passionné par les défis énergétiques et les infrastructures complexes. Fort d'une expérience solide en ingénierie électrique, je mets mon expertise au service de projets innovants et durables. Mon approche combine rigueur technique, gestion de projets multidisciplinaires et vision stratégique pour la transition énergétique.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const Experience = () => {
  const experiences = [
    {
      date: "2022 - Présent",
      title: "Ingénieur d'études électriques",
      company: "IKOS GROUP",
      type: "CDI",
      description: "Mission pour le projet EOLE (RER E) - Modernisation des infrastructures et supervision des systèmes de distribution BT/HTA.",
      icon: <Briefcase className="w-5 h-5" />
    },
    {
      date: "2021 - 2022",
      title: "Apprenti Ingénieur Courants Forts",
      company: "setec bâtiment",
      description: "Conception des installations électriques pour des bâtiments tertiaires de grande envergure et Data Centers.",
      icon: <Settings className="w-5 h-5" />
    },
    {
      date: "2020",
      title: "Stagiaire Ingénieur Énergie",
      company: "Innergex",
      description: "Étude de faisabilité et analyse de performance pour des parcs éoliens et hydroélectriques au Canada.",
      icon: <Zap className="w-5 h-5" />
    }
  ];

  return (
    <section id="experience" className="py-24 bg-background-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Parcours Professionnel</h2>
          <h3 className="text-4xl font-bold text-slate-900">Expériences clés</h3>
        </div>

        <div className="relative space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex items-center justify-between md:justify-normal ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} group`}
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-primary text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                {exp.icon}
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-8 rounded-2xl bg-white border border-slate-200 shadow-sm group-hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-2">
                  <time className="font-bold text-primary">{exp.date}</time>
                  {exp.type && <span className="text-xs font-semibold px-2 py-1 bg-slate-100 rounded text-slate-500">{exp.type}</span>}
                </div>
                <h4 className="text-xl font-bold mb-1 text-slate-900">{exp.title}</h4>
                <p className="text-lg font-semibold text-slate-700 mb-4">{exp.company}</p>
                <p className="text-slate-600">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "Gare RER E - CNIT",
      description: "Pilotage de la conception des armoires de distribution et supervision des raccordements haute tension.",
      tags: ["Infrastructure", "BT/HTA"],
      image: "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Modernisation Réseau RTE",
      description: "Analyse d'impact pour l'intégration de nouvelles sources d'énergie renouvelables sur le réseau haute tension.",
      tags: ["Smart Grid", "Analyse"],
      image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Simulation Hydrogène",
      description: "Développement de modèles de simulation pour la production d'hydrogène vert via électrolyse.",
      tags: ["Simulation", "R&D"],
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Portfolio</h2>
          <h3 className="text-4xl font-bold text-slate-900">Projets Majeurs</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-200"
            >
              <div className="aspect-video relative overflow-hidden">
                <img 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  src={project.image}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold mb-2 text-slate-900">{project.title}</h4>
                <p className="text-slate-500 mb-4 line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold px-2 py-1 bg-slate-100 rounded uppercase text-slate-600">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skillGroups = [
    {
      title: "Engineering Électrique",
      icon: <Zap className="w-8 h-8 text-primary" />,
      items: ["Conception BT/HTA/HTB", "Bilan de puissances", "Sélectivité des protections", "Dimensionnement câbles"]
    },
    {
      title: "Gestion de Projet",
      icon: <BarChart3 className="w-8 h-8 text-primary" />,
      items: ["Planification (MS Project)", "Gestion budgétaire", "Coordination MOA/MOE", "Reporting technique"]
    },
    {
      title: "Analyse & Simulation",
      icon: <Settings className="w-8 h-8 text-primary" />,
      items: ["AutoCAD / CANECO BT", "MATLAB / Simulink", "Modélisation de réseaux", "Analyse de données (Python)"]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-background-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Compétences</h2>
          <h3 className="text-4xl font-bold text-slate-900">Expertises Techniques</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {skillGroups.map((group, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-white border border-slate-200 text-center hover:shadow-lg transition-all"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                {group.icon}
              </div>
              <h4 className="text-xl font-bold mb-4 text-slate-900">{group.title}</h4>
              <ul className="space-y-3 text-slate-500">
                {group.items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Education = () => {
  return (
    <section id="education" className="py-24 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-bold uppercase tracking-widest text-sm mb-4 text-white/70">Formation académique</h2>
            <h3 className="text-4xl font-bold mb-8">Un parcours d'excellence en ingénierie</h3>
            <p className="text-lg text-white/80 leading-relaxed mb-8">
              Double cursus international spécialisé dans les systèmes énergétiques et la gestion d'infrastructures.
            </p>
          </motion.div>
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/10 hover:bg-white/15 transition-all"
            >
              <div className="flex items-start gap-4">
                <GraduationCap className="w-8 h-8" />
                <div>
                  <h4 className="font-bold text-xl">IMT Mines Alès</h4>
                  <p className="text-white/70">Diplôme d'Ingénieur - Systèmes Énergétiques</p>
                  <span className="text-sm font-medium mt-2 inline-block px-2 py-0.5 bg-white/20 rounded">2019 - 2022</span>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/10 hover:bg-white/15 transition-all"
            >
              <div className="flex items-start gap-4">
                <Globe className="w-8 h-8" />
                <div>
                  <h4 className="font-bold text-xl">UQAC (Canada)</h4>
                  <p className="text-white/70">Session Internationale - Génie Électrique</p>
                  <span className="text-sm font-medium mt-2 inline-block px-2 py-0.5 bg-white/20 rounded">2021</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-background-light">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-black mb-8 text-slate-900">Travaillons ensemble sur vos projets électriques</h2>
          <p className="text-xl text-slate-600 mb-12">
            Disponible pour échanger sur vos problématiques d'infrastructures, de réseaux intelligents ou de transition énergétique.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a href="mailto:contact@henribaillon.com" className="bg-primary text-white px-10 py-5 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-primary/30 transition-all flex items-center justify-center gap-3">
              <Mail className="w-6 h-6" />
              Envoyer un Email
            </a>
            <a href="#" className="bg-white border-2 border-slate-200 px-10 py-5 rounded-2xl font-bold text-lg hover:border-primary transition-all flex items-center justify-center gap-3 text-slate-900">
              <Linkedin className="w-6 h-6" />
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-3">
          <div className="bg-primary text-white p-1 rounded">
            <Bolt className="w-5 h-5" />
          </div>
          <span className="text-lg font-bold tracking-tight text-primary">Henri Baillon</span>
        </div>
        <p className="text-slate-500 text-sm">
          © 2024 Henri Baillon. Tous droits réservés. Ingénierie Électrique & Énergie.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Mentions Légales</a>
          <a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Confidentialité</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-background-light selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}
