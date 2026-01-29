import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Phone, MessageCircle, Paintbrush, Grid3X3, Layers, Home, Wrench } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import PortfolioCard from "@/components/PortfolioCard";
import WhyUsSection from "@/components/WhyUsSection";
import HomeCalculator from "@/components/HomeCalculator";
import FinalCTA from "@/components/FinalCTA";
import heroImage from "@/assets/hero-renovation.jpg";
import portfolioScariLed from "@/assets/portfolio-scari-led.jpg";
import portfolioMarmura from "@/assets/portfolio-marmura.jpg";
import portfolioTavanLed from "@/assets/portfolio-tavan-led.jpg";

const services = [
  { icon: Paintbrush, title: "Zugrăveli interioare profesionale" },
  { icon: Layers, title: "Glet pereți și tavane" },
  { icon: Home, title: "Renovări apartamente" },
  { icon: Wrench, title: "Placări rigips și tavane false" },
  { icon: Grid3X3, title: "Gresie și faianță" },
];

const Index = () => {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/+40757211551?text=Bună ziua! Aș dori o ofertă pentru lucrări de renovare.", '_blank', 'noopener,noreferrer');
  };

  return (
    <Layout>
      {/* Hero Section - Compact for Mobile */}
      <section className="relative min-h-[60vh] md:min-h-[75vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Renovare interioară profesională Suceava"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/50" />
        </div>

        <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block bg-accent/20 text-accent px-3 py-1.5 rounded-full text-sm font-semibold mb-4"
            >
              📍 Suceava – Rădăuți – Vicovu de Sus
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground mb-4 leading-tight"
            >
              Zugrăveli, glet și renovări interioare în Suceava
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base md:text-lg text-primary-foreground/90 mb-6 leading-relaxed"
            >
              Executăm finisaje interioare pentru apartamente și case. Lucrări curate, termene respectate, preț corect. Răspundem rapid.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Button asChild variant="hero" size="lg">
                <a href="tel:0757211551">
                  <Phone className="w-5 h-5" />
                  Sună acum
                </a>
              </Button>
              <Button 
                onClick={handleWhatsAppClick}
                variant="hero-outline" 
                size="lg"
                className="bg-[#25D366] hover:bg-[#1da851] border-[#25D366] text-white"
              >
                <MessageCircle className="w-5 h-5" />
                Scrie pe WhatsApp
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Calculator - Main Conversion Element on Mobile */}
      <HomeCalculator />

      {/* Why Us Section - No buttons */}
      <WhyUsSection />

      {/* Services Section - Short and Clear */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <SectionHeading
            subtitle="Servicii"
            title="Serviciile noastre"
          />

          <div className="max-w-2xl mx-auto">
            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="space-y-3"
            >
              {services.map((service, index) => (
                <motion.li
                  key={service.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 p-3 bg-card rounded-lg border border-border"
                >
                  <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <service.icon className="w-4 h-4 text-accent" />
                  </div>
                  <span className="text-base font-medium text-foreground">{service.title}</span>
                </motion.li>
              ))}
            </motion.ul>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }}
              className="text-center text-muted-foreground text-sm mt-4"
            >
              Ne ocupăm de lucrări cap-coadă, pentru persoane fizice și firme.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Portfolio Section - No big button on mobile */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <SectionHeading
            subtitle="Portofoliu"
            title="Lucrări realizate de Mihai Construct"
            description="Finisaje interioare executate în Suceava și împrejurimi."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <PortfolioCard
              image={portfolioScariLed}
              title="Scări cu LED și Piatră"
              category="Finisaje Complete"
              index={0}
            />
            <PortfolioCard
              image={portfolioMarmura}
              title="Glafuri din Granit"
              category="Finisaje Interioare"
              index={1}
            />
            <PortfolioCard
              image={portfolioTavanLed}
              title="Tavan cu Panouri LED"
              category="Rigips și Tavane"
              index={2}
            />
          </div>

          {/* Hidden on mobile, visible on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-6 hidden md:block"
          >
            <Link 
              to="/portofoliu"
              className="text-accent hover:text-accent/80 font-medium transition-colors"
            >
              Vezi toate lucrările →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <FinalCTA />
    </Layout>
  );
};

export default Index;
