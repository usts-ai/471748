import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ServiceCard from '../components/ServiceCard';
import BlogCard from '../components/BlogCard';
import ContactForm from '../components/ContactForm';

const HomePage: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const heroRef = useRef<HTMLDivElement>(null);
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const services = [
    {
      id: 1,
      title: 'Comptabilité Générale',
      description: 'Tenue de comptabilité complète avec Odoo, suivi des écritures, rapprochements bancaires et états financiers.',
      icon: '📊',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80'
    },
    {
      id: 2,
      title: 'Déclarations Fiscales',
      description: 'Préparation et dépôt de toutes vos déclarations fiscales (TVA, IS, CFE) avec un accompagnement personnalisé.',
      icon: '📋',
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80'
    },
    {
      id: 3,
      title: 'Paie & Social',
      description: 'Gestion complète de la paie, déclarations sociales et conseils en droit du travail pour vos équipes.',
      icon: '👥',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80'
    },
    {
      id: 4,
      title: 'Conseil & Accompagnement',
      description: 'Expertise comptable stratégique pour optimiser votre fiscalité et développer votre activité.',
      icon: '💼',
      image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80'
    },
    {
      id: 5,
      title: 'Audit & Contrôle',
      description: 'Révision comptable, contrôle interne et audit pour garantir la fiabilité de vos comptes.',
      icon: '🔍',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80'
    },
    {
      id: 6,
      title: 'Intégration Odoo',
      description: 'Mise en place et formation sur Odoo pour digitaliser votre gestion comptable et administrative.',
      icon: '⚙️',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80'
    }
  ];

  const blogPosts = [
    {
      id: 1,
      title: 'Les nouveautés fiscales 2024',
      excerpt: 'Découvrez les principales réformes fiscales qui impactent votre entreprise cette année.',
      date: '15 Mars 2024',
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&q=80',
      category: 'Fiscalité'
    },
    {
      id: 2,
      title: 'Optimiser sa gestion avec Odoo',
      excerpt: 'Comment Odoo peut transformer votre gestion comptable et améliorer votre productivité.',
      date: '8 Mars 2024',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
      category: 'Technologie'
    },
    {
      id: 3,
      title: 'Guide de la déclaration TVA',
      excerpt: 'Tout ce que vous devez savoir pour remplir correctement votre déclaration de TVA.',
      date: '1 Mars 2024',
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80',
      category: 'Fiscalité'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section avec Parallax */}
      <section id="home" ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ y, opacity }}
          className="absolute inset-0 z-0"
        >
          <img
            src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1920&q=80"
            alt="Bureau comptable"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#002D62]/90 to-[#002D62]/70"></div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 md:px-8"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
          >
            Expertise Comptable
            <br />
            <span className="text-[#00AEEF]">avec Odoo</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto"
          >
            Votre partenaire de confiance pour une gestion comptable moderne et efficace
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <a
              href="#contact"
              className="inline-block px-8 py-4 bg-[#00AEEF] text-white font-semibold rounded-lg shadow-lg hover:bg-[#0099d6] transition-all duration-300 transform hover:scale-105"
            >
              Demander un devis gratuit
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
        >
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </section>

      {/* Section Services */}
      <section id="services" className="py-20 px-4 md:px-8 bg-gradient-to-b from-white to-gray-50">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#002D62] mb-4">
              Nos Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Des solutions comptables complètes adaptées à vos besoins
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </motion.div>
      </section>

      {/* Section Pourquoi Nous */}
      <section className="py-20 px-4 md:px-8 bg-[#002D62] text-white">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Pourquoi Choisir Notre Expertise ?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center p-6 bg-white/10 rounded-lg backdrop-blur-sm"
            >
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold mb-3">Expertise Reconnue</h3>
              <p className="text-gray-200">
                Plus de 15 ans d'expérience dans l'expertise comptable et la gestion d'entreprise
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center p-6 bg-white/10 rounded-lg backdrop-blur-sm"
            >
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-2xl font-bold mb-3">Technologie Moderne</h3>
              <p className="text-gray-200">
                Utilisation d'Odoo pour une gestion digitale performante et en temps réel
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center p-6 bg-white/10 rounded-lg backdrop-blur-sm"
            >
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-2xl font-bold mb-3">Accompagnement Personnalisé</h3>
              <p className="text-gray-200">
                Un conseiller dédié pour vous accompagner dans toutes vos démarches
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Section Blog */}
      <section id="blog" className="py-20 px-4 md:px-8 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#002D62] mb-4">
              Actualités & Conseils
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Restez informé des dernières actualités fiscales et comptables
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <BlogCard key={post.id} post={post} index={index} />
            ))}
          </div>
        </motion.div>
      </section>

      {/* Section Contact */}
      <section id="contact" className="py-20 px-4 md:px-8 bg-gradient-to-b from-gray-50 to-white">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#002D62] mb-4">
              Contactez-Nous
            </h2>
            <p className="text-xl text-gray-600">
              Une question ? Un projet ? N'hésitez pas à nous contacter
            </p>
          </div>

          <ContactForm />
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
