import { motion, useScroll, useTransform, useInView } from "motion/react";
import { useRef, useState, useEffect } from "react";
import {
  ArrowRight,
  Clock,
  Zap,
  Brain,
  Navigation,
  RefreshCw,
  Users,
  Building2,
  Landmark,
  Mail,
  Activity,
  Smartphone,
  Globe
} from "lucide-react";
import navetraHome from "@/assets/navetra-home.jpeg";
import navetraAnalysis from "@/assets/navetra-analysis.jpeg";
import navetraPlanning from "@/assets/navetra-planning.jpeg";
import navetraRoute from "@/assets/navetra-route.jpeg";

// Traffic Flow Animation Component
function TrafficFlowAnimation() {
  return (
    <div className="absolute inset-0 overflow-hidden opacity-30">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 1000">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF3B3B" stopOpacity="0" />
            <stop offset="50%" stopColor="#FF3B3B" stopOpacity="1" />
            <stop offset="100%" stopColor="#FF3B3B" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[...Array(12)].map((_, i) => (
          <motion.path
            key={i}
            d={`M${i * 100},0 Q${i * 100 + 50},500 ${i * 100},1000`}
            stroke="url(#lineGradient)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: [0, 1, 0],
              opacity: [0, 0.6, 0]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "linear"
            }}
          />
        ))}
      </svg>
    </div>
  );
}

// Section Wrapper with Scroll Animation
function Section({ children, className = "", id = "" }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      id={id}
      className={`py-24 relative ${className}`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}

// Feature Card Component
function FeatureCard({ icon: Icon, title, description, delay = 0 }: {
  icon: any;
  title: string;
  description: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className="relative p-8 rounded-lg bg-gradient-to-br from-[#0f2a58] to-[#0A1F44] border border-white/10 hover:border-[#FF3B3B]/50 transition-all duration-300 group"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ scale: 1.02, y: -5 }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#FF3B3B]/0 to-[#FF3B3B]/0 group-hover:from-[#FF3B3B]/10 group-hover:to-[#FF3B3B]/5 rounded-lg transition-all duration-300" />
      <div className="relative">
        <div className="w-14 h-14 rounded-lg bg-[#FF3B3B]/10 flex items-center justify-center mb-4 group-hover:bg-[#FF3B3B]/20 transition-colors">
          <Icon className="w-7 h-7 text-[#FF3B3B]" />
        </div>
        <h3 className="text-xl mb-3 text-white">{title}</h3>
        <p className="text-[#a0b3d0] leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A1F44] text-white overflow-x-hidden">
      {/* Sticky Navigation */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-[#0A1F44]/95 backdrop-blur-lg border-b border-white/10" : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            className="text-2xl tracking-tight"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-white">Navetra</span>
            <span className="text-[#FF3B3B]">.</span>
          </motion.div>
          <div className="flex items-center gap-8">
            <a href="#solution" className="text-sm text-[#a0b3d0] hover:text-white transition-colors">Solution</a>
            <a href="#product" className="text-sm text-[#a0b3d0] hover:text-white transition-colors">Product</a>
            <motion.a
              href="#contact"
              className="px-5 py-2 bg-[#FF3B3B] rounded-lg text-sm hover:bg-[#FF3B3B]/90 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Us
            </motion.a>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <TrafficFlowAnimation />

        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1566321315180-f9fee386cbaf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwdHJhZmZpYyUyMGFlcmlhbCUyMG5pZ2h0JTIwbGlnaHRzfGVufDF8fHx8MTc3NjA2MDc5OXww&ixlib=rb-4.1.0&q=80&w=1080')"
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h1
              className="text-7xl md:text-8xl mb-6 tracking-tight"
              style={{ opacity }}
            >
              The Future of Mobility
              <br />
              <span className="text-[#FF3B3B]">is Predictive</span>
            </motion.h1>
          </motion.div>

          <motion.p
            className="text-xl text-[#a0b3d0] max-w-3xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Navetra predicts traffic congestion 60+ minutes ahead — optimizing routes and departure time before gridlock happens.
          </motion.p>

          <motion.div
            className="flex items-center justify-center gap-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.button
              className="px-8 py-4 bg-[#FF3B3B] rounded-lg flex items-center gap-2 hover:bg-[#FF3B3B]/90 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Early Access
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.button
              className="px-8 py-4 bg-white/5 border border-white/20 rounded-lg hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Demo
            </motion.button>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="p-6 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="text-4xl mb-2 text-[#FF3B3B]">80–150</div>
              <div className="text-sm text-[#a0b3d0]">Hours lost per driver yearly</div>
            </div>
            <div className="p-6 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="text-4xl mb-2 text-[#FF3B3B]">$1T+</div>
              <div className="text-sm text-[#a0b3d0]">Global congestion cost</div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <motion.div
              className="w-1.5 h-1.5 bg-white rounded-full"
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Problem Section */}
      <Section id="problem" className="bg-gradient-to-b from-[#0A1F44] to-[#0f2a58]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl mb-4">Traffic is predictable — yet never prevented</h2>
            <p className="text-xl text-[#a0b3d0] max-w-2xl mx-auto">
              Every day, millions lose time and money to congestion that could have been avoided.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={Users}
              title="Daily Commuters"
              description="Wasted hours in gridlock, stress, and unpredictability affecting quality of life and productivity."
              delay={0}
            />
            <FeatureCard
              icon={Building2}
              title="Logistics & Fleets"
              description="Billions lost in fuel costs, delayed deliveries, and inefficient route planning at scale."
              delay={0.1}
            />
            <FeatureCard
              icon={Landmark}
              title="Cities & Governments"
              description="Rising emissions, infrastructure strain, and growing urban congestion with limited solutions."
              delay={0.2}
            />
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-4xl mb-2 text-[#FF3B3B]">68%</div>
              <div className="text-sm text-[#a0b3d0]">Urban population by 2050</div>
            </div>
            <div>
              <div className="text-4xl mb-2 text-[#FF3B3B]">4B</div>
              <div className="text-sm text-[#a0b3d0]">Tons of CO₂ annually</div>
            </div>
            <div>
              <div className="text-4xl mb-2 text-[#FF3B3B]">$166B</div>
              <div className="text-sm text-[#a0b3d0]">US congestion cost (2023)</div>
            </div>
            <div>
              <div className="text-4xl mb-2 text-[#FF3B3B]">99M</div>
              <div className="text-sm text-[#a0b3d0]">Hours lost daily</div>
            </div>
          </div>
        </div>
      </Section>

      {/* Solution Section */}
      <Section id="solution" className="bg-[#0f2a58]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl mb-4">One Platform. Four Superpowers.</h2>
            <p className="text-xl text-[#a0b3d0] max-w-2xl mx-auto">
              Advanced AI that doesn't just react to traffic — it predicts and prevents it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FeatureCard
              icon={Brain}
              title="AI Prediction Engine"
              description="Graph Neural Networks and time-series models forecast congestion 60+ minutes ahead with exceptional accuracy."
              delay={0}
            />
            <FeatureCard
              icon={Navigation}
              title="Route Optimization"
              description="Dynamic pathfinding that adapts in real-time to predicted traffic patterns and conditions."
              delay={0.1}
            />
            <FeatureCard
              icon={Clock}
              title="Departure Timing"
              description="Revolutionary feature that tells you when to leave — not just which route to take. Unique to Navetra."
              delay={0.2}
            />
            <FeatureCard
              icon={RefreshCw}
              title="Continuous Learning"
              description="Reinforcement learning that improves predictions with every trip, adapting to local patterns."
              delay={0.3}
            />
          </div>
        </div>
      </Section>

      {/* How It Works */}
      <Section className="bg-gradient-to-b from-[#0f2a58] to-[#0A1F44]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl mb-4">How It Works</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Activity, title: "Data Ingestion", desc: "GPS, weather, sensors, events" },
              { icon: Brain, title: "AI Prediction", desc: "GNN + time-series forecasting" },
              { icon: Zap, title: "Optimization", desc: "Route & timing algorithms" },
              { icon: Smartphone, title: "User Interface", desc: "Mobile & dashboard delivery" }
            ].map((step, i) => (
              <motion.div
                key={i}
                className="relative text-center"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#FF3B3B] to-[#FF3B3B]/60 flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-10 h-10 text-white" />
                </div>
                <div className="text-2xl mb-2">{i + 1}</div>
                <h3 className="text-xl mb-2">{step.title}</h3>
                <p className="text-sm text-[#a0b3d0]">{step.desc}</p>
                {i < 3 && (
                  <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-[#FF3B3B] to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Product Section — Navetra mobile app screens */}
      <Section id="product" className="bg-[#0A1F44]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-5xl mb-4">The Product</h2>
            <p className="text-xl text-[#a0b3d0] max-w-2xl mx-auto">
              Navetra mobile app — smart routing, planning, and analytics in one flow.
            </p>
          </div>

          <div className="flex gap-4 md:gap-5 lg:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory md:overflow-visible md:pb-0 scrollbar-thin [-webkit-overflow-scrolling:touch]">
            {(
              [
                { src: navetraHome, label: "Home", caption: "Ana Sayfa — routes & traffic map" },
                { src: navetraAnalysis, label: "Analysis", caption: "Analiz — weekly insights" },
                { src: navetraPlanning, label: "Planning", caption: "Planlama — AI departure timing" },
                { src: navetraRoute, label: "Navigation", caption: "Live route on the map" },
              ] as const
            ).map((screen, i) => (
              <motion.figure
                key={screen.label}
                className="shrink-0 w-[42vw] max-w-[220px] sm:max-w-[240px] md:w-0 md:min-w-0 md:flex-1 md:max-w-none snap-center first:pl-1 last:pr-1 md:first:pl-0 md:last:pr-0"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                viewport={{ once: true, margin: "-40px" }}
              >
                <div className="rounded-[1.75rem] overflow-hidden border border-white/15 bg-[#0f2a58] shadow-2xl shadow-black/50 ring-1 ring-white/5">
                  <img
                    src={screen.src}
                    alt={`Navetra app — ${screen.label}`}
                    className="w-full h-auto object-cover object-top block"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-3 text-center">
                  <span className="text-sm font-medium text-white">{screen.label}</span>
                  <span className="block text-xs text-[#a0b3d0] mt-0.5 leading-snug">{screen.caption}</span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </Section>

      {/* Final CTA Section */}
      <Section id="contact" className="bg-gradient-to-b from-[#0A1F44] to-[#0f2a58]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.h2
            className="text-6xl mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Join the Future of
            <br />
            <span className="text-[#FF3B3B]">Predictive Mobility</span>
          </motion.h2>

          <motion.p
            className="text-xl text-[#a0b3d0] mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Be part of the revolution that turns traffic prediction into prevention.
          </motion.p>

          <motion.div
            className="flex items-center justify-center gap-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <motion.button
              className="px-8 py-4 bg-[#FF3B3B] rounded-lg flex items-center gap-2 hover:bg-[#FF3B3B]/90 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail className="w-5 h-5" />
              Contact Us
            </motion.button>
            <motion.button
              className="px-8 py-4 bg-white/5 border border-white/20 rounded-lg hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Request Demo
            </motion.button>
          </motion.div>

          <motion.div
            className="flex flex-col items-center gap-4 text-[#a0b3d0]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5" />
              <a href="mailto:invest@navetra.ai" className="hover:text-white transition-colors">
                invest@navetra.ai
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              <a href="https://navetra.ai" className="hover:text-white transition-colors">
                www.navetra.ai
              </a>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-[#0A1F44] border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-2xl mb-4">
                <span className="text-white">Navetra</span>
                <span className="text-[#FF3B3B]">.</span>
              </div>
              <p className="text-sm text-[#a0b3d0]">
                Predictive traffic intelligence for a smarter future.
              </p>
            </div>

            <div>
              <h4 className="mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-[#a0b3d0]">
                <li><a href="#solution" className="hover:text-white transition-colors">Solution</a></li>
                <li><a href="#product" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-[#a0b3d0]">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Team</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Investors</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-[#a0b3d0]">
                <li><a href="mailto:invest@navetra.ai" className="hover:text-white transition-colors">invest@navetra.ai</a></li>
                <li><a href="mailto:hello@navetra.ai" className="hover:text-white transition-colors">hello@navetra.ai</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 text-center text-sm text-[#a0b3d0]">
            <p>© 2026 Navetra (RoutiGate). All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
