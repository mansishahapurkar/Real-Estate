import { Home, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Home className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-foreground">DreamHome</span>
            </div>
            <p className="text-muted-foreground">
              Your trusted partner in finding the perfect home.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 text-left"
                >
                  Properties
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 text-left"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Services</h3>
            <ul className="space-y-2">
              <li className="text-muted-foreground">Property Sales</li>
              <li className="text-muted-foreground">Property Rentals</li>
              <li className="text-muted-foreground">Real Estate Consultation</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <button 
                onClick={() => window.open('https://facebook.com', '_blank')}
                className="bg-muted p-2 rounded-lg hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110"
                aria-label="Visit our Facebook page"
              >
                <Facebook className="w-5 h-5" />
              </button>
              <button 
                onClick={() => window.open('https://twitter.com', '_blank')}
                className="bg-muted p-2 rounded-lg hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110"
                aria-label="Visit our Twitter page"
              >
                <Twitter className="w-5 h-5" />
              </button>
              <button 
                onClick={() => window.open('https://instagram.com', '_blank')}
                className="bg-muted p-2 rounded-lg hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110"
                aria-label="Visit our Instagram page"
              >
                <Instagram className="w-5 h-5" />
              </button>
              <button 
                onClick={() => window.open('https://linkedin.com', '_blank')}
                className="bg-muted p-2 rounded-lg hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110"
                aria-label="Visit our LinkedIn page"
              >
                <Linkedin className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
          <p>&copy; 2025 DreamHome Real Estate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
