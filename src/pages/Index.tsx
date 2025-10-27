import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogCard from "@/components/BlogCard";
import { Button } from "@/components/ui/button";
import { BookOpen, Sparkles } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";

// Blog posts will be added by authorized users
const blogPosts: any[] = [];

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--gradient-hero)] opacity-90" />
        <img 
          src={heroBanner} 
          alt="EIE Department Hero"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
        />
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-6 animate-fade-in">
              <Sparkles className="h-6 w-6 text-accent" />
              <span className="text-accent font-semibold text-lg">Welcome to</span>
            </div>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6 animate-fade-in drop-shadow-lg">
              Department of Electronics & Instrumentation Engineering
            </h1>
            <p className="text-xl text-foreground/90 mb-4 leading-relaxed animate-fade-in font-medium">
              SRM Valliammai Engineering College
            </p>
            <p className="text-lg text-foreground/80 mb-8 leading-relaxed animate-fade-in max-w-2xl">
              An Autonomous Institution | AICTE Approved | Anna University Affiliated | ISO 9001:2015 Certified
            </p>
            <p className="text-base text-foreground/75 mb-8 leading-relaxed animate-fade-in max-w-2xl">
              Explore insights, research, and innovations in measurement, control systems, process instrumentation, and industrial automation.
            </p>
            <Button size="lg" variant="secondary" className="shadow-lg animate-fade-in">
              <BookOpen className="mr-2 h-5 w-5" />
              Explore Articles
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Latest Insights & Research
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base">
              Stay updated with cutting-edge research, innovations, and technological developments from the Department of Electronics & Instrumentation Engineering
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <BlogCard key={post.id} {...post} />
            ))}
          </div>
        </div>
      </section>

      {/* Department Highlights */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="text-center p-8 bg-card rounded-xl shadow-[var(--shadow-card)] border">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-serif font-bold text-xl mb-3 text-foreground">Research Excellence</h3>
              <p className="text-muted-foreground leading-relaxed">
                Pioneering research in process control, instrumentation, automation systems, and industrial IoT applications
              </p>
            </div>
            
            <div className="text-center p-8 bg-card rounded-xl shadow-[var(--shadow-card)] border">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-serif font-bold text-xl mb-3 text-foreground">Industry Connect</h3>
              <p className="text-muted-foreground leading-relaxed">
                Strong partnerships with leading industries providing internships, placements, and collaborative research opportunities
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Index;
