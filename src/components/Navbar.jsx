import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "../components/ThemeToggle";

const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [active, setActive] = useState("#hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);

      // the last section whose top has passed the upper third of the screen
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      const passed = navItems.filter((item) => {
        const section = document.querySelector(item.href);
        return section.getBoundingClientRect().top < window.innerHeight / 3;
      });
      const current = atBottom ? navItems.at(-1) : passed.at(-1);
      setActive(current?.href ?? "#hero");
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <nav
      className={cn(
        "fixed w-full z-40 transition-all duration-300",
        // backdrop-blur would trap the fixed mobile menu inside the navbar
        isScrolled && !isMenuOpen
          ? "py-3 bg-background/80 backdrop-blur-md shadow-xs"
          : "py-5"
      )}
    >
      <div className="container flex items-center justify-between">
        <a
          className="text-xl font-bold text-primary flex items-center"
          href="#hero"
        >
          <span className="relative z-10">
            <span className="text-glow text-foreground">Port</span>folio
          </span>
        </a>

        {/* desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item, key) => (
            <a
              key={key}
              href={item.href}
              aria-current={active === item.href ? "location" : undefined}
              className={cn(
                "hover:text-primary transition-colors duration-300",
                active === item.href ? "text-primary" : "text-foreground/80"
              )}
            >
              {item.name}
            </a>
          ))}
          <div className="pt-1">
            <ThemeToggle />
          </div>
        </div>

        {/* mobile nav */}

        <button
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="md:hidden p-2 text-foreground z-50"
          aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}{" "}
        </button>

        <div
          className={cn(
            "fixed inset-0 bg-background/95 backdrop-blur-md z-40 flex flex-col items-center justify-center",
            "transition-all duration-300 md:hidden",
            isMenuOpen
              ? "opacity-100 visible"
              : "opacity-0 invisible"
          )}
        >
          <div className="flex flex-col space-y-8 text-xl">
            {navItems.map((item, key) => (
              <a
                key={key}
                href={item.href}
                className="text-foreground/80 hover:text-primary transition-colors duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};
