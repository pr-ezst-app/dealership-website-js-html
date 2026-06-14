import { useState } from "react";
import Icon from "@/components/ui/icon";

const HERO_IMG = "https://cdn.ezst.app/projects/d648badf-9a57-4e77-885c-102b1e824038/files/36eef301-8176-45cf-8ebf-ad16b1d3ed75.jpg";

const cars = [
  {
    id: 1,
    brand: "Mercedes-Benz",
    model: "S-Class",
    year: 2024,
    price: "$112,000",
    fuel: "Hybrid",
    power: "429 hp",
    color: "Obsidian Black",
    badge: "New",
  },
  {
    id: 2,
    brand: "Mercedes-Benz",
    model: "G-Class",
    year: 2024,
    price: "$158,000",
    fuel: "Petrol",
    power: "577 hp",
    color: "Polar White",
    badge: "In Stock",
  },
  {
    id: 3,
    brand: "Mercedes-Benz",
    model: "EQS 580",
    year: 2024,
    price: "$134,000",
    fuel: "Electric",
    power: "523 hp",
    color: "High-Tech Silver",
    badge: "Electric",
  },
  {
    id: 4,
    brand: "BMW",
    model: "7 Series",
    year: 2024,
    price: "$98,000",
    fuel: "Hybrid",
    power: "375 hp",
    color: "Mineral White",
    badge: "New",
  },
  {
    id: 5,
    brand: "BMW",
    model: "X7 xDrive",
    year: 2024,
    price: "$122,000",
    fuel: "Petrol",
    power: "523 hp",
    color: "Carbon Black",
    badge: "In Stock",
  },
  {
    id: 6,
    brand: "BMW",
    model: "i7 M70",
    year: 2024,
    price: "$185,000",
    fuel: "Electric",
    power: "650 hp",
    color: "Frozen Black",
    badge: "Electric",
  },
];

const navItems = ["Home", "Models", "About"];

export default function Index() {
  const [activeNav, setActiveNav] = useState("Home");
  const [activeBrand, setActiveBrand] = useState<"All" | "Mercedes-Benz" | "BMW">("All");
  const [menuOpen, setMenuOpen] = useState(false);

  const filtered = activeBrand === "All" ? cars : cars.filter(c => c.brand === activeBrand);

  const scrollTo = (section: string) => {
    setActiveNav(section);
    setMenuOpen(false);
    if (section === "Home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(section.toLowerCase());
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--dark)", color: "#EDE8DF" }}>

      {/* NAV */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5"
        style={{ background: "linear-gradient(to bottom, rgba(13,13,13,0.95), transparent)" }}
      >
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ border: "1px solid var(--gold)" }}>
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--gold)" }} />
          </div>
          <span className="font-display text-xl tracking-widest" style={{ color: "var(--gold)" }}>
            AutoElite
          </span>
        </div>

        <div className="hidden md:flex items-center gap-10">
          {navItems.map(item => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className="nav-link text-xs tracking-[0.2em] uppercase transition-colors"
              style={{ color: activeNav === item ? "var(--gold)" : "#EDE8DF" }}
            >
              {item}
            </button>
          ))}
        </div>

        <button
          className="hidden md:block text-xs tracking-[0.2em] uppercase px-6 py-2.5 transition-all"
          style={{ border: "1px solid var(--gold)", color: "var(--gold)" }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--gold)";
            (e.currentTarget as HTMLButtonElement).style.color = "var(--dark)";
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
            (e.currentTarget as HTMLButtonElement).style.color = "var(--gold)";
          }}
        >
          Contact Us
        </button>

        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          <Icon name={menuOpen ? "X" : "Menu"} size={22} />
        </button>
      </nav>

      {menuOpen && (
        <div
          className="fixed top-0 left-0 right-0 bottom-0 z-40 flex flex-col items-center justify-center gap-8"
          style={{ backgroundColor: "var(--dark)" }}
        >
          {navItems.map(item => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className="font-display text-4xl tracking-widest"
              style={{ color: activeNav === item ? "var(--gold)" : "#EDE8DF" }}
            >
              {item}
            </button>
          ))}
          <button
            className="mt-4 text-xs tracking-[0.2em] uppercase px-8 py-3"
            style={{ border: "1px solid var(--gold)", color: "var(--gold)" }}
            onClick={() => setMenuOpen(false)}
          >
            Contact Us
          </button>
        </div>
      )}

      {/* HERO */}
      <section className="relative h-screen w-full overflow-hidden">
        <img
          src={HERO_IMG}
          alt="Luxury Showroom"
          className="absolute inset-0 w-full h-full object-cover animate-fade-in"
          style={{ objectPosition: "center 30%" }}
        />
        <div className="hero-gradient absolute inset-0" />

        <div className="absolute inset-0 flex flex-col justify-end pb-24 px-8 md:px-20">
          <div className="max-w-3xl">
            <p className="animate-fade-up text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "var(--gold)" }}>
              — Premium Dealership
            </p>
            <h1 className="font-display animate-fade-up-delay-1 text-6xl md:text-8xl font-light leading-none mb-6">
              Drive the<br />
              <em style={{ color: "var(--gold)" }}>Extraordinary</em>
            </h1>
            <p className="animate-fade-up-delay-2 text-sm tracking-widest font-light mb-10 max-w-md" style={{ color: "#A09880" }}>
              Authorized dealer of Mercedes-Benz & BMW. Experience luxury, performance, and elegance — in every detail.
            </p>
            <div className="animate-fade-up-delay-3 flex flex-wrap gap-4">
              <button
                className="text-xs tracking-[0.2em] uppercase px-8 py-4 font-medium transition-all"
                style={{ backgroundColor: "var(--gold)", color: "var(--dark)" }}
                onClick={() => scrollTo("Models")}
              >
                Explore Models
              </button>
              <button
                className="text-xs tracking-[0.2em] uppercase px-8 py-4 transition-all"
                style={{ border: "1px solid rgba(201,169,110,0.5)", color: "#EDE8DF" }}
              >
                Book a Test Drive
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 flex flex-col items-center gap-2 opacity-50">
          <span className="text-xs tracking-[0.2em] uppercase" style={{ writingMode: "vertical-rl" }}>Scroll</span>
          <div className="w-px h-12" style={{ backgroundColor: "var(--gold)" }} />
        </div>
      </section>

      {/* STATS BAR */}
      <div style={{ backgroundColor: "var(--dark-2)", borderTop: "1px solid rgba(201,169,110,0.2)", borderBottom: "1px solid rgba(201,169,110,0.2)" }}>
        <div className="max-w-6xl mx-auto px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { val: "15+", label: "Years of Excellence" },
            { val: "2,400+", label: "Cars Delivered" },
            { val: "98%", label: "Client Satisfaction" },
            { val: "2", label: "Premium Brands" },
          ].map(s => (
            <div key={s.label} className="text-center">
              <div className="font-display text-4xl font-light mb-1" style={{ color: "var(--gold)" }}>{s.val}</div>
              <div className="text-xs tracking-widest uppercase" style={{ color: "#7A7060" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* MODELS SECTION */}
      <section id="models" className="py-24 px-8 md:px-16 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "var(--gold)" }}>— Our Fleet</p>
            <h2 className="font-display text-5xl md:text-6xl font-light">Available Models</h2>
          </div>

          <div className="flex gap-1 p-1" style={{ border: "1px solid var(--border)", backgroundColor: "var(--dark-2)" }}>
            {(["All", "Mercedes-Benz", "BMW"] as const).map(b => (
              <button
                key={b}
                onClick={() => setActiveBrand(b)}
                className="text-xs tracking-[0.15em] uppercase px-5 py-2.5 transition-all"
                style={{
                  backgroundColor: activeBrand === b ? "var(--gold)" : "transparent",
                  color: activeBrand === b ? "var(--dark)" : "#7A7060",
                }}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(car => (
            <div
              key={car.id}
              className="car-card group cursor-pointer"
              style={{ backgroundColor: "var(--dark-2)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="relative overflow-hidden h-52">
                <img
                  src={HERO_IMG}
                  alt={`${car.brand} ${car.model}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 50%, var(--dark-2) 100%)" }} />
                <span
                  className="absolute top-4 right-4 text-xs tracking-[0.15em] uppercase px-3 py-1"
                  style={{
                    backgroundColor: car.badge === "Electric" ? "rgba(100,200,150,0.15)" : "rgba(201,169,110,0.15)",
                    color: car.badge === "Electric" ? "#80C8A0" : "var(--gold)",
                    border: `1px solid ${car.badge === "Electric" ? "rgba(100,200,150,0.3)" : "rgba(201,169,110,0.3)"}`,
                  }}
                >
                  {car.badge}
                </span>
                <span
                  className="absolute top-4 left-4 text-xs tracking-[0.1em] font-medium px-2 py-0.5"
                  style={{ color: "#6080A0", backgroundColor: "rgba(60,80,120,0.2)", border: "1px solid rgba(60,80,120,0.3)" }}
                >
                  {car.brand === "Mercedes-Benz" ? "MB" : "BMW"}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-xs tracking-widest uppercase mb-1" style={{ color: "#7A7060" }}>{car.brand}</p>
                    <h3 className="font-display text-2xl font-light">{car.model}</h3>
                    <p className="text-xs mt-0.5" style={{ color: "#5A5040" }}>{car.year} · {car.color}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-2xl" style={{ color: "var(--gold)" }}>{car.price}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="flex items-center gap-2">
                    <Icon name="Zap" size={13} style={{ color: "var(--gold)" }} />
                    <span className="text-xs" style={{ color: "#7A7060" }}>{car.power}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="Fuel" size={13} style={{ color: "var(--gold)" }} />
                    <span className="text-xs" style={{ color: "#7A7060" }}>{car.fuel}</span>
                  </div>
                </div>

                <div
                  className="transition-all duration-500 group-hover:w-full mb-0"
                  style={{ width: "40px", height: "1px", backgroundColor: "var(--gold)" }}
                />

                <button
                  className="mt-4 w-full text-xs tracking-[0.2em] uppercase py-3 transition-all opacity-0 group-hover:opacity-100"
                  style={{ border: "1px solid rgba(201,169,110,0.3)", color: "var(--gold)" }}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 px-8 md:px-16" style={{ backgroundColor: "var(--dark-2)" }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "var(--gold)" }}>— About AutoElite</p>
            <h2 className="font-display text-5xl md:text-6xl font-light leading-tight mb-8">
              Redefining<br />
              <em style={{ color: "var(--gold)" }}>Luxury</em><br />
              Since 2009
            </h2>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "#7A7060" }}>
              AutoElite was founded with a singular vision: to deliver not just automobiles, but experiences. As an authorized dealer of both Mercedes-Benz and BMW, we curate only the finest vehicles, backed by world-class service and unparalleled expertise.
            </p>
            <p className="text-sm leading-relaxed mb-10" style={{ color: "#7A7060" }}>
              Our team of certified specialists ensures every client finds their perfect match — from understated elegance to raw performance. We believe the journey begins long before you turn the key.
            </p>

            <div className="flex flex-col gap-4">
              {[
                { icon: "Award", text: "Authorized Mercedes-Benz & BMW Dealer" },
                { icon: "Shield", text: "Full Warranty & After-Sales Support" },
                { icon: "Clock", text: "White-Glove Concierge Delivery" },
              ].map(item => (
                <div key={item.text} className="flex items-center gap-4">
                  <div
                    className="w-9 h-9 flex items-center justify-center flex-shrink-0"
                    style={{ border: "1px solid rgba(201,169,110,0.3)" }}
                  >
                    <Icon name={item.icon} size={15} style={{ color: "var(--gold)" }} />
                  </div>
                  <span className="text-sm" style={{ color: "#A09880" }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src={HERO_IMG}
              alt="Our Showroom"
              className="w-full object-cover"
              style={{ height: "520px", filter: "brightness(0.7)" }}
            />
            <div
              className="absolute -bottom-6 -left-6 p-8"
              style={{ backgroundColor: "var(--dark)", border: "1px solid rgba(201,169,110,0.2)" }}
            >
              <p className="font-display text-5xl font-light" style={{ color: "var(--gold)" }}>15</p>
              <p className="text-xs tracking-[0.2em] uppercase mt-1" style={{ color: "#7A7060" }}>Years of Trust</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-24 px-8 text-center" style={{ backgroundColor: "var(--dark)" }}>
        <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "var(--gold)" }}>— Ready to Drive?</p>
        <h2 className="font-display text-5xl md:text-6xl font-light mb-6">
          Find Your Perfect Car
        </h2>
        <p className="text-sm max-w-md mx-auto mb-10" style={{ color: "#7A7060" }}>
          Book a private appointment and experience your dream car firsthand. No pressure — just pure luxury.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            className="text-xs tracking-[0.2em] uppercase px-10 py-4 font-medium transition-all"
            style={{ backgroundColor: "var(--gold)", color: "var(--dark)" }}
          >
            Schedule a Visit
          </button>
          <button
            className="text-xs tracking-[0.2em] uppercase px-10 py-4 transition-all"
            style={{ border: "1px solid rgba(201,169,110,0.4)", color: "var(--gold)" }}
          >
            Call Us Now
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="px-8 md:px-16 py-12"
        style={{ borderTop: "1px solid rgba(201,169,110,0.15)", backgroundColor: "var(--dark-2)" }}
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ border: "1px solid var(--gold)" }}>
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--gold)" }} />
            </div>
            <span className="font-display text-xl tracking-widest" style={{ color: "var(--gold)" }}>AutoElite</span>
          </div>

          <p className="text-xs text-center" style={{ color: "#5A5040" }}>
            © 2024 AutoElite Dealership · Mercedes-Benz & BMW · All rights reserved
          </p>

          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Contact"].map(l => (
              <button key={l} className="text-xs tracking-widest uppercase nav-link" style={{ color: "#7A7060" }}>{l}</button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}