
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Globe } from 'lucide-react';

export function Footer(){
  return (
    <footer className="bg-emerald-50 text-gray-700 py-12 border-t-4 border-emerald-600">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 text-sm">
          {/* Column 1 - Our Services */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4 uppercase tracking-wider">Our Services</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-emerald-600 transition">Gold Rates</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Digital Gold</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Various Payment Method</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Financing Options</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Gemlay Assurance</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Franchise Enquiry</a></li>
            </ul>
          </div>

          {/* Column 2 - Our Policies */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4 uppercase tracking-wider">Our Policies</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-emerald-600 transition">15-Day Returns</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Free Shipping</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Lifetime Exchange Policy</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Return and Refund Policy</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Terms & Conditions on Offers</a></li>
            </ul>
          </div>

          {/* Column 3 - Jewellery Knowledge */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4 uppercase tracking-wider">Jewellery Knowledge</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-emerald-600 transition">Gold Guide</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Diamond Guide</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Jewellery Guide</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Solitaire Diamond Guide</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Gemstone Guide</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Certification Guide</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Jewellery Gifting</a></li>
            </ul>
          </div>

          {/* Column 4 - About Us */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4 uppercase tracking-wider">About Us</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-emerald-600 transition">Our Vision</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Why Gemlay?</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Blog</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Our Story</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Our Process</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Our Team</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Reviews and Ratings</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition">Press Release</a></li>
            </ul>
          </div>

          {/* Column 5 - Contact Us */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4 uppercase tracking-wider">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-emerald-600 mt-0.5" />
                <div>
                  <a href="tel:+919888898866" className="font-semibold hover:text-emerald-600">
                    +91 98888 98866
                  </a>
                  <p className="text-xs text-red-600">(10am-8pm, 7 days a week)</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-emerald-600" />
                <a href="mailto:info@gemlay.com" className="hover:text-emerald-600">info@gemlay.com</a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-600 mt-0.5" />
                <p className="text-xs leading-relaxed">
                  Gemlay Jewels Private Limited<br />
                  Unit No 15, Ground Floor, Jubilee Junction, Mohali - 160062
                </p>
              </div>
            </div>

            {/* App Download */}
            <div className="mt-8">
              <p className="text-xs font-semibold mb-3">Download Our Application</p>
              <div className="flex gap-3">
                <a href="#">
                  <img src="/api/placeholder/120/40" alt="Google Play" className="h-10" />
                </a>
                <a href="#">
                  <img src="/api/placeholder/120/40" alt="App Store" className="h-10" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-gray-300">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <p className="text-sm font-semibold">Follow Us</p>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center text-white hover:bg-pink-700 transition">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white hover:bg-red-700 transition">
                  <Youtube className="w-5 h-5" />
                </a>
                {/* <a href="#" className="w-10 h-10 bg-red-700 rounded-full flex items-center justify-center text-white hover:bg-red-800 transition">
                  <Pinterest className="w-5 h-5" />
                </a> */}
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-black transition">
                  <Globe className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Legal Links */}
            <div className="text-xs text-center md:text-right">
              <a href="#" className="hover:text-emerald-600 mx-2">Site Map</a> | 
              <a href="#" className="hover:text-emerald-600 mx-2">Privacy Policy</a> | 
              <a href="#" className="hover:text-emerald-600 mx-2">Terms and Conditions</a> | 
              <a href="#" className="hover:text-emerald-600 mx-2">FAQs</a>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center mt-6 text-xs text-gray-500">
            © 2024 GEMLAY JEWELS PRIVATE LIMITED. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>
    </footer>
  );
};
