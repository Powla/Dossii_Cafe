import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  component: Home,
});

type NavLink = { label: string; href: string };
type StatItem = { value: string; suffix?: string; label: string };
type AboutCard = { icon: string; title: string; description: string };
type MenuItem = { icon: string; name: string; price: string; description: string };
type Testimonial = { name: string; role: string; text: string; rating: number };

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const STATS: StatItem[] = [
  { value: "50", suffix: "+", label: "Coffee Blends" },
  { value: "5", suffix: "K+", label: "Happy Guests" },
  { value: "100", suffix: "%", label: "Arabica Beans" },
];

const ABOUT_CARDS: AboutCard[] = [
  {
    icon: "🌱",
    title: "Ethically Sourced",
    description:
      "Every bean is carefully selected from sustainable farms that practice fair trade, ensuring quality from seed to cup.",
  },
  {
    icon: "☕",
    title: "Hand-Crafted",
    description:
      "Our master baristas artfully prepare each drink with precision, from perfectly tamped espresso to latte art.",
  },
  {
    icon: "🤝",
    title: "Community First",
    description:
      "We're more than a coffee shop — we're a gathering place where neighbors connect, ideas bloom, and memories are made.",
  },
  {
    icon: "♻️",
    title: "Sustainable Practices",
    description:
      "From compostable packaging to energy-efficient equipment, we're committed to brewing a better future.",
  },
];

const MENU_ITEMS: MenuItem[] = [
  {
    icon: "☕",
    name: "Signature Lattes",
    price: "$5.50",
    description: "Velvety espresso with steamed milk — try our caramel or vanilla.",
  },
  {
    icon: "🧊",
    name: "Cold Brew",
    price: "$4.75",
    description: "Slow-steeped 20 hours for a smooth, bold, low-acid finish.",
  },
  {
    icon: "🥐",
    name: "Artisan Pastries",
    price: "$4.00",
    description: "Freshly baked croissants, danishes, and muffins made in-house daily.",
  },
  {
    icon: "🍳",
    name: "Breakfast & Brunch",
    price: "$9.00",
    description: "Hearty avocado toast, breakfast bowls, and gourmet sandwiches.",
  },
  {
    icon: "🫖",
    name: "Tea & Wellness",
    price: "$3.75",
    description: "Premium loose-leaf teas, matcha, turmeric lattes, and elixirs.",
  },
  {
    icon: "🍰",
    name: "Desserts",
    price: "$6.00",
    description: "Decadent cakes, tarts, and seasonal sweet treats to satisfy any craving.",
  },
];

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah Mitchell",
    role: "Regular Guest",
    rating: 5,
    text: "The best coffee in town! Dossii's signature latte is absolutely divine, and the ambiance makes it my go-to workspace. The baristas remember my order every time.",
  },
  {
    name: "James Chen",
    role: "Remote Worker",
    rating: 5,
    text: "As someone who works remotely, I've tried every cafe in the city. Dossii has the perfect balance — great Wi-Fi, incredible coffee, and a vibe that keeps me productive all day.",
  },
  {
    name: "Maria Garcia",
    role: "Coffee Enthusiast",
    rating: 5,
    text: "Finally, a coffee shop that takes its craft seriously. The single-origin pour-overs are exceptional, and the barista team's knowledge is world-class. A true gem.",
  },
];

const TRUST_BADGES = [
  { icon: "🫘", label: "100% Arabica" },
  { icon: "👨‍🍳", label: "Barista Certified" },
  { icon: "🌿", label: "Eco-Friendly" },
  { icon: "📶", label: "Free Wi-Fi" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = NAV_LINKS.map((l) => l.href.slice(1));
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#FFF8F0]/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl flex items-center justify-between px-4 sm:px-8 py-4">
        <a
          href="#hero"
          className="font-['DM_Serif_Display'] text-xl sm:text-2xl tracking-tight text-[#2C1810]"
        >
          Dossii<span className="text-[#C8914E]">.</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-all duration-200 hover:text-[#C8914E] ${
                activeSection === link.href.slice(1)
                  ? "text-[#C8914E]"
                  : "text-[#3D2B1F]/80"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-[#2C1810] px-5 py-2 text-sm font-medium text-[#FFF8F0] transition-all duration-300 hover:bg-[#4A2C22] hover:shadow-lg"
          >
            Book a Table
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden relative z-50 flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-6 bg-[#2C1810] transition-all duration-300 ${
              isOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-[#2C1810] transition-all duration-300 ${
              isOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-[#2C1810] transition-all duration-300 ${
              isOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>

        {/* Mobile menu */}
        <div
          className={`fixed inset-0 bg-[#2C1810]/98 backdrop-blur-lg flex flex-col items-center justify-center gap-8 transition-all duration-500 ${
            isOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        >
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`text-2xl font-['DM_Serif_Display'] text-[#FFF8F0] transition-all duration-300 hover:text-[#C8914E] ${
                isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className={`mt-4 rounded-full border-2 border-[#C8914E] px-8 py-3 text-lg font-medium text-[#C8914E] transition-all duration-300 hover:bg-[#C8914E] hover:text-[#2C1810] ${
              isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: `${NAV_LINKS.length * 80}ms` }}
          >
            Book a Table
          </a>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  const [counts, setCounts] = useState<number[]>([0, 0, 0]);

  useEffect(() => {
    const targets = [50, 5, 100];
    const duration = 2000;
    const start = Date.now();

    const animate = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCounts(targets.map((t) => Math.floor(t * eased)));

      if (progress < 1) requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    const el = document.getElementById("hero");
    if (el) observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-dvh flex items-center justify-center overflow-hidden"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2C1810] via-[#3D2B1F] to-[#4A2C22] animate-gradient" />

      {/* Decorative overlays */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-[#C8914E] blur-[100px] animate-float" />
        <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-[#A6733A] blur-[120px] animate-float" style={{ animationDelay: "-3s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#D4A574] blur-[140px] opacity-60" />
      </div>

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #FFF8F0 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-8 text-center">
        <div className="animate-fade-in-up stagger-1">
          <span className="inline-block rounded-full border border-[#C8914E]/30 bg-[#C8914E]/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#D4A574] mb-6">
            Premium Coffee Experience
          </span>
        </div>

        <h1 className="animate-fade-in-up stagger-2 text-4xl sm:text-5xl md:text-7xl font-['DM_Serif_Display'] text-[#FFF8F0] leading-tight mb-6">
          Where Every Cup
          <br />
          <span className="text-[#C8914E]">Tells a Story</span>
        </h1>

        <p className="animate-fade-in-up stagger-3 mx-auto max-w-2xl text-base sm:text-lg text-[#D4A574]/80 leading-relaxed mb-10">
          Discover Dossii Cafe — where ethically sourced specialty coffee meets
          artisanal pastries and warm community spirit. Your perfect moment is
          just a sip away.
        </p>

        <div className="animate-fade-in-up stagger-4 flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#contact"
            className="group w-full sm:w-auto rounded-full bg-[#C8914E] px-8 py-3.5 text-sm font-semibold text-[#2C1810] transition-all duration-300 hover:bg-[#D4A574] hover:shadow-xl hover:shadow-[#C8914E]/25"
          >
            Visit Us Today
            <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
          <a
            href="#menu"
            className="group w-full sm:w-auto rounded-full border-2 border-[#C8914E]/40 bg-transparent px-8 py-3.5 text-sm font-medium text-[#FFF8F0] transition-all duration-300 hover:bg-[#C8914E]/10 hover:border-[#C8914E]"
          >
            Explore Our Menu
          </a>
        </div>

        {/* Stats counter */}
        <div className="animate-fade-in-up stagger-5 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-['DM_Serif_Display'] text-[#C8914E]">
                {counts[i]}
                {stat.suffix}
              </div>
              <div className="text-xs sm:text-sm text-[#D4A574]/70 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#C8914E"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
        </svg>
      </div>
    </section>
  );
}

function AboutSection() {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.15 }
    );

    cardsRef.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="relative py-20 sm:py-32 bg-[#FFF8F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block rounded-full bg-[#C8914E]/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#C8914E] mb-4">
            Our Story
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-['DM_Serif_Display'] text-[#2C1810] leading-tight mb-4">
            More Than Just Great Coffee
          </h2>
          <p className="mx-auto max-w-2xl text-[#3D2B1F]/70 leading-relaxed">
            At Dossii, we believe every cup has the power to spark connection,
            inspire creativity, and create moments worth savoring.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ABOUT_CARDS.map((card, i) => (
            <div
              key={card.title}
              ref={(el) => {
                cardsRef.current[i] = el;
              }}
              className="reveal group rounded-2xl bg-white p-6 sm:p-8 shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="mb-5 text-4xl transition-transform duration-300 group-hover:scale-110">
                {card.icon}
              </div>
              <h3 className="text-lg font-['DM_Serif_Display'] text-[#2C1810] mb-3">
                {card.title}
              </h3>
              <p className="text-sm text-[#3D2B1F]/70 leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MenuSection() {
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.15 }
    );

    itemsRef.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="menu" className="relative py-20 sm:py-32 bg-[#FDF6EE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block rounded-full bg-[#C8914E]/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#C8914E] mb-4">
            Our Menu
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-['DM_Serif_Display'] text-[#2C1810] leading-tight mb-4">
            Crafted to Perfection
          </h2>
          <p className="mx-auto max-w-2xl text-[#3D2B1F]/70 leading-relaxed">
            From hand-pulled espresso to flaky pastries, every item is made with
            passion and the finest ingredients.
          </p>
        </div>

        {/* Menu grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MENU_ITEMS.map((item, i) => (
            <div
              key={item.name}
              ref={(el) => {
                itemsRef.current[i] = el;
              }}
              className="reveal group rounded-2xl bg-white p-6 sm:p-8 shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="text-3xl transition-transform duration-300 group-hover:scale-110">
                  {item.icon}
                </div>
                <span className="text-lg font-['DM_Serif_Display'] text-[#C8914E]">
                  {item.price}
                </span>
              </div>
              <h3 className="text-lg font-['DM_Serif_Display'] text-[#2C1810] mb-2">
                {item.name}
              </h3>
              <p className="text-sm text-[#3D2B1F]/70 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-[#2C1810] px-8 py-3.5 text-sm font-semibold text-[#FFF8F0] transition-all duration-300 hover:bg-[#4A2C22] hover:shadow-xl"
          >
            View Full Menu
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.15 }
    );

    cardsRef.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="testimonials" className="relative py-20 sm:py-32 bg-[#2C1810]">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #FFF8F0 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block rounded-full bg-[#C8914E]/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#D4A574] mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-['DM_Serif_Display'] text-[#FFF8F0] leading-tight mb-4">
            Loved by Our Community
          </h2>
          <p className="mx-auto max-w-2xl text-[#D4A574]/70 leading-relaxed">
            Don&apos;t just take our word for it — hear what our guests have to say.
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {TESTIMONIALS.map((testimonial, i) => (
            <div
              key={testimonial.name}
              ref={(el) => {
                cardsRef.current[i] = el;
              }}
              className="reveal rounded-2xl bg-[#3D2B1F]/50 p-6 sm:p-8 backdrop-blur-sm transition-all duration-500 hover:bg-[#3D2B1F]/80 hover:-translate-y-1"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, s) => (
                  <svg
                    key={s}
                    className="w-5 h-5 text-[#C8914E]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-[#FFF8F0]/80 text-sm leading-relaxed mb-6 italic">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-[#C8914E]/20 flex items-center justify-center text-[#C8914E] font-semibold text-sm">
                  {testimonial.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <div className="text-sm font-medium text-[#FFF8F0]">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-[#D4A574]/60">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="reveal flex flex-wrap justify-center gap-4 sm:gap-8">
          {TRUST_BADGES.map((badge) => (
            <div
              key={badge.label}
              className="flex items-center gap-2 rounded-full bg-[#3D2B1F]/30 px-4 py-2 text-sm text-[#D4A574]/80"
            >
              <span>{badge.icon}</span>
              <span>{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    guests: "2",
    requests: "",
  });
  const [formStatus, setFormStatus] = useState<"idle" | "success" | "error">("idle");
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      setFormStatus("error");
      return;
    }

    // Simulate form submission
    setFormStatus("success");
    setFormData({ name: "", email: "", phone: "", guests: "2", requests: "" });
    setTimeout(() => setFormStatus("idle"), 5000);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-32 bg-[#FFF8F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block rounded-full bg-[#C8914E]/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#C8914E] mb-4">
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-['DM_Serif_Display'] text-[#2C1810] leading-tight mb-4">
            Reserve Your Experience
          </h2>
          <p className="mx-auto max-w-2xl text-[#3D2B1F]/70 leading-relaxed">
            Whether you&apos;re planning a quiet morning or a gathering with friends,
            we&apos;d love to have you.
          </p>
        </div>

        <div
          ref={sectionRef}
          className="reveal grid lg:grid-cols-2 gap-12 lg:gap-16 items-start"
        >
          {/* Contact form */}
          <div className="rounded-2xl bg-white p-6 sm:p-10 shadow-sm">
            <h3 className="text-xl font-['DM_Serif_Display'] text-[#2C1810] mb-6">
              Book a Table
            </h3>

            {formStatus === "success" ? (
              <div className="rounded-xl bg-green-50 border border-green-200 p-6 text-center">
                <div className="text-4xl mb-3">✅</div>
                <p className="text-green-800 font-medium">
                  Your reservation request has been received! We&apos;ll confirm
                  shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-[#3D2B1F] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#3D2B1F]/20 bg-[#FFF8F0] px-4 py-3 text-sm text-[#2C1810] placeholder-[#3D2B1F]/40 transition-all duration-200 focus:border-[#C8914E] focus:outline-none focus:ring-2 focus:ring-[#C8914E]/20"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-[#3D2B1F] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#3D2B1F]/20 bg-[#FFF8F0] px-4 py-3 text-sm text-[#2C1810] placeholder-[#3D2B1F]/40 transition-all duration-200 focus:border-[#C8914E] focus:outline-none focus:ring-2 focus:ring-[#C8914E]/20"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-[#3D2B1F] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#3D2B1F]/20 bg-[#FFF8F0] px-4 py-3 text-sm text-[#2C1810] placeholder-[#3D2B1F]/40 transition-all duration-200 focus:border-[#C8914E] focus:outline-none focus:ring-2 focus:ring-[#C8914E]/20"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="guests"
                      className="block text-sm font-medium text-[#3D2B1F] mb-1.5"
                    >
                      Number of Guests
                    </label>
                    <select
                      id="guests"
                      value={formData.guests}
                      onChange={(e) =>
                        setFormData({ ...formData, guests: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#3D2B1F]/20 bg-[#FFF8F0] px-4 py-3 text-sm text-[#2C1810] transition-all duration-200 focus:border-[#C8914E] focus:outline-none focus:ring-2 focus:ring-[#C8914E]/20"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="requests"
                    className="block text-sm font-medium text-[#3D2B1F] mb-1.5"
                  >
                    Special Requests
                  </label>
                  <textarea
                    id="requests"
                    rows={3}
                    value={formData.requests}
                    onChange={(e) =>
                      setFormData({ ...formData, requests: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#3D2B1F]/20 bg-[#FFF8F0] px-4 py-3 text-sm text-[#2C1810] placeholder-[#3D2B1F]/40 transition-all duration-200 focus:border-[#C8914E] focus:outline-none focus:ring-2 focus:ring-[#C8914E]/20 resize-none"
                    placeholder="Any preferences or special occasions?"
                  />
                </div>

                {formStatus === "error" && (
                  <p className="text-red-500 text-sm">
                    Please fill in your name and email address.
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#2C1810] px-8 py-3.5 text-sm font-semibold text-[#FFF8F0] transition-all duration-300 hover:bg-[#4A2C22] hover:shadow-xl"
                >
                  Send Reservation
                </button>
              </form>
            )}
          </div>

          {/* Contact info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-['DM_Serif_Display'] text-[#2C1810] mb-6">
                Visit Us
              </h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="mt-1 h-10 w-10 rounded-xl bg-[#C8914E]/10 flex items-center justify-center text-[#C8914E] text-lg shrink-0">
                    📍
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#2C1810]">Location</p>
                    <p className="text-sm text-[#3D2B1F]/70">
                      123 Coffee Lane, Suite 100
                      <br />
                      San Francisco, CA 94102
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1 h-10 w-10 rounded-xl bg-[#C8914E]/10 flex items-center justify-center text-[#C8914E] text-lg shrink-0">
                    🕐
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#2C1810]">Hours</p>
                    <p className="text-sm text-[#3D2B1F]/70">
                      Mon – Fri: 7:00 AM – 7:00 PM
                      <br />
                      Sat – Sun: 8:00 AM – 6:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1 h-10 w-10 rounded-xl bg-[#C8914E]/10 flex items-center justify-center text-[#C8914E] text-lg shrink-0">
                    📞
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#2C1810]">Phone</p>
                    <p className="text-sm text-[#3D2B1F]/70">(555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1 h-10 w-10 rounded-xl bg-[#C8914E]/10 flex items-center justify-center text-[#C8914E] text-lg shrink-0">
                    ✉️
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#2C1810]">Email</p>
                    <p className="text-sm text-[#3D2B1F]/70">hello@dossiicafe.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div>
              <h3 className="text-lg font-['DM_Serif_Display'] text-[#2C1810] mb-4">
                Follow Us
              </h3>
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/dossiicafe/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 rounded-xl bg-[#2C1810] px-5 py-3 text-sm font-medium text-[#FFF8F0] transition-all duration-300 hover:bg-[#4A2C22] hover:shadow-lg"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                  Instagram
                </a>
                <a
                  href="https://www.facebook.com/thelilhutcafe/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 rounded-xl bg-[#2C1810] px-5 py-3 text-sm font-medium text-[#FFF8F0] transition-all duration-300 hover:bg-[#4A2C22] hover:shadow-lg"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2C1810] text-[#FFF8F0]">
      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="text-2xl font-['DM_Serif_Display'] mb-4">
              Dossii<span className="text-[#C8914E]">.</span>
            </div>
            <p className="text-sm text-[#D4A574]/70 leading-relaxed max-w-xs">
              Where every cup tells a story. Premium coffee, artisanal pastries,
              and a warm community space crafted for you.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#C8914E] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#D4A574]/70 transition-colors duration-200 hover:text-[#C8914E]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#C8914E] mb-4">
              Hours
            </h4>
            <ul className="space-y-2.5">
              <li className="flex justify-between text-sm text-[#D4A574]/70">
                <span>Mon – Fri</span>
                <span>7 AM – 7 PM</span>
              </li>
              <li className="flex justify-between text-sm text-[#D4A574]/70">
                <span>Sat – Sun</span>
                <span>8 AM – 6 PM</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#C8914E] mb-4">
              Connect
            </h4>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/dossiicafe/"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-xl bg-[#3D2B1F] flex items-center justify-center text-[#D4A574] transition-all duration-300 hover:bg-[#C8914E] hover:text-[#2C1810]"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/thelilhutcafe/"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-xl bg-[#3D2B1F] flex items-center justify-center text-[#D4A574] transition-all duration-300 hover:bg-[#C8914E] hover:text-[#2C1810]"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#3D2B1F]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#D4A574]/50">
            &copy; {new Date().getFullYear()} Dossii Cafe. All rights reserved.
          </p>
          <p className="text-xs text-[#D4A574]/50">
            Crafted with love and exceptional coffee.
          </p>
        </div>
      </div>
    </footer>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <button
      onClick={() =>
        document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" })
      }
      className={`fixed bottom-6 right-6 z-40 h-12 w-12 rounded-full bg-[#C8914E] text-[#2C1810] shadow-lg flex items-center justify-center transition-all duration-300 hover:bg-[#D4A574] hover:shadow-xl ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
      aria-label="Back to top"
    >
      <svg
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.5}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
}

function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <MenuSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
      <BackToTop />
    </main>
  );
}
