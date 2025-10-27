import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import valliammaiLogo from "@/assets/valliammai-logo.jpg";
import srmLogo from "@/assets/srm-logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b shadow-sm">
      <div className="container mx-auto px-4">
        {/* Top bar with accreditations */}
        <div className="flex items-center justify-between py-2 text-xs border-b border-border/50">
          <div className="flex items-center gap-4 text-muted-foreground">
            <span className="font-semibold">An Autonomous Institution</span>
            <span>|</span>
            <span>AICTE Approved</span>
            <span className="hidden md:inline">|</span>
            <span className="hidden md:inline">Anna University Affiliated</span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-muted-foreground">
            <span className="font-semibold text-accent">ISO 9001:2015 Certified</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between py-4">
          {/* Left Logo - Valliammai */}
          <Link to="/" className="flex-shrink-0">
            <img 
              src={valliammaiLogo} 
              alt="Valliammai Engineering College Logo" 
              className="h-16 w-16 md:h-20 md:w-20 object-contain transition-transform hover:scale-105"
            />
          </Link>

          {/* Center - College and Department Names */}
          <Link to="/" className="flex-1 text-center px-4">
            <div className="flex flex-col items-center">
              <span className="font-bold text-sm sm:text-base md:text-lg lg:text-xl text-foreground leading-tight">
                SRM VALLIAMMAI ENGINEERING COLLEGE
              </span>
              <span className="text-xs sm:text-sm md:text-base text-muted-foreground mt-1">
                Department of Electronics & Instrumentation Engineering
              </span>
            </div>
          </Link>

          {/* Right Logo - SRM */}
          <Link to="/" className="flex-shrink-0">
            <img 
              src={srmLogo} 
              alt="SRM Logo" 
              className="h-16 w-16 md:h-20 md:w-20 object-contain transition-transform hover:scale-105"
            />
          </Link>
        </div>

        {/* Desktop Menu - Below logos */}
        <div className="hidden lg:flex items-center justify-center gap-8 py-3 border-t bg-gradient-to-r from-muted/30 via-muted/50 to-muted/30">
          <Link to="/" className="nav-link group">
            <span className="relative">
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full"></span>
            </span>
          </Link>
          <Link to="/about" className="nav-link group">
            <span className="relative">
              About
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full"></span>
            </span>
          </Link>
          <Button variant="default" asChild className="shadow-md hover:shadow-lg transition-shadow">
            <Link to="/new-post">Write Post</Link>
          </Button>
        </div>

        {/* Mobile Menu Button and Menu */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="absolute right-4 top-20 p-2 rounded-lg hover:bg-muted transition-colors z-10"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {isOpen && (
            <div className="py-4 space-y-3 border-t">
              <Link to="/" className="block nav-link" onClick={() => setIsOpen(false)}>
                Home
              </Link>
              <Link to="/about" className="block nav-link" onClick={() => setIsOpen(false)}>
                About
              </Link>
              <Button variant="default" asChild className="w-full">
                <Link to="/new-post" onClick={() => setIsOpen(false)}>Write Post</Link>
              </Button>
            </div>
          )}
        </div>

      </div>

      <style>{`
        .nav-link {
          @apply text-foreground/80 hover:text-foreground font-medium transition-colors;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
