import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo.png";

const links = [
  { label: "Venue", href: "/venue" },
  { label: "Amenities", href: "/amenities" },
  { label: "Pricing", href: "/pricing" },
  { label: "Gallery", href: "/gallery" },
  { label: "Events", href: "/events" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    window.location.href = href;
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-background/97 backdrop-blur-xl shadow-[0_2px_30px_-10px_rgba(0,0,0,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-8 py-5 lg:px-12">
        <Link to="/">
          <img src={logo} alt="Lotus Pointe Executive Venue" className="h-20" />
        </Link>

        <div className="hidden items-center gap-10 lg:flex">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => handleNav(l.href)}
              className="text-[13px] font-medium tracking-[0.15em] uppercase text-foreground/70 transition-colors duration-300 hover:text-primary"
            >
              {l.label}
            </button>
          ))}
          <Link to="/tour">
            <Button className="gold-gradient text-primary-foreground hover:opacity-90 rounded-full px-8 py-5 text-[13px] tracking-widest uppercase font-medium shadow-[0_4px_20px_-4px_hsl(30_33%_57%/0.4)] transition-all duration-300 hover:shadow-[0_6px_28px_-4px_hsl(30_33%_57%/0.5)]">
              Book a Tour
            </Button>
          </Link>
        </div>

        <button
          className="lg:hidden text-foreground"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="lg:hidden bg-background/98 backdrop-blur-xl border-t border-border/50 px-8 pb-8 pt-4">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => handleNav(l.href)}
              className="block w-full text-left py-3.5 text-foreground/70 hover:text-primary font-medium text-sm tracking-wider uppercase transition-colors"
            >
              {l.label}
            </button>
          ))}
          <Link to="/tour" onClick={() => setOpen(false)}>
            <Button className="mt-4 w-full gold-gradient text-primary-foreground rounded-full py-5 tracking-widest uppercase text-sm">
              Book a Tour
            </Button>
          </Link>
        </div>
      )}
    </nav>
  );
}
