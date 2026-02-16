
import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Footer: React.FC = () => {
  const navigate = useNavigate();

  return (
    <footer className="bg-stone-900 text-stone-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white text-lg font-bold mb-4">Kenya Wildlife Service</h3>
          <p className="text-sm leading-relaxed">
            Conserving and managing Kenya's wildlife for all Kenyans and the world. 
            Protecting our natural heritage through professional stewardship and community partnership.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm flex flex-col items-start">
            <li><button onClick={() => navigate('/parks')} className="hover:text-emerald-400 transition-colors">National Parks</button></li>
            <li><button onClick={() => navigate('/feedback')} className="hover:text-emerald-400 transition-colors">Visitor Feedback</button></li>
            <li><button onClick={() => navigate('/stories')} className="hover:text-emerald-400 transition-colors">Success Stories</button></li>
            <li><button className="hover:text-emerald-400 transition-colors text-left">Corporate Reports</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start space-x-2">
              <MapPin className="h-4 w-4 text-emerald-400 mt-1" />
              <span>Langata Rd, P.O. Box 40241 - 00100, Nairobi</span>
            </li>
            <li className="flex items-center space-x-2">
              <Phone className="h-4 w-4 text-emerald-400" />
              <span>+254 (20) 2379407</span>
            </li>
            <li className="flex items-center space-x-2">
              <Mail className="h-4 w-4 text-emerald-400" />
              <span>kws@kws.go.ke</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Connect</h4>
          <div className="flex space-x-4">
            <button className="bg-stone-800 p-2 rounded-full hover:bg-emerald-600 transition-colors">
              <Facebook className="h-5 w-5" />
            </button>
            <button className="bg-stone-800 p-2 rounded-full hover:bg-emerald-600 transition-colors">
              <Twitter className="h-5 w-5" />
            </button>
            <button className="bg-stone-800 p-2 rounded-full hover:bg-emerald-600 transition-colors">
              <Instagram className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
      
      <div className="mt-12 border-t border-stone-800 pt-8 text-center text-xs">
        <p>&copy; {new Date().getFullYear()} Kenya Wildlife Service. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
