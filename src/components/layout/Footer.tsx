import { Leaf, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Leaf className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl">
                GeoSatt<span className="text-primary">Hub</span> AI
              </span>
            </div>
            <p className="text-secondary-foreground/80 mb-4 max-w-md">
              Empowering smallholder farmers with climate-smart insights, crop recommendations, 
              and insurance solutions powered by satellite data and AI.
            </p>
            <div className="flex items-center gap-2 text-sm text-secondary-foreground/60">
              <MapPin className="w-4 h-4" />
              <span>Nairobi, Kenya</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-secondary-foreground/80 hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/select-aoi" className="text-secondary-foreground/80 hover:text-primary transition-colors">
                  Select AOI
                </Link>
              </li>
              <li>
                <Link to="/analysis" className="text-secondary-foreground/80 hover:text-primary transition-colors">
                  Climate Analysis
                </Link>
              </li>
              <li>
                <Link to="/summary" className="text-secondary-foreground/80 hover:text-primary transition-colors">
                  Reports
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-secondary-foreground/80">
                <Mail className="w-4 h-4" />
                <span>info@geosatthub.ai</span>
              </li>
              <li className="flex items-center gap-2 text-secondary-foreground/80">
                <Phone className="w-4 h-4" />
                <span>+254 700 000 000</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 mt-8 pt-8 text-center text-secondary-foreground/60 text-sm">
          <p>© {new Date().getFullYear()} GeoSatt Hub AI. All rights reserved.</p>
          <p className="mt-1">Powered by Google Earth Engine & Satellite Data</p>
        </div>
      </div>
    </footer>
  );
};
