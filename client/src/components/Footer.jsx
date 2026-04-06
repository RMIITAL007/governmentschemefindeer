import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="text-white font-bold mb-4">About Us</h4>
            <p className="text-sm">Government Scheme Finder helps Indians discover and apply for government schemes they are eligible for.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="text-sm space-y-2">
              <li><a href="#" className="hover:text-white transition">Home</a></li>
              <li><a href="#" className="hover:text-white transition">Find Schemes</a></li>
              <li><a href="#" className="hover:text-white transition">Saved Schemes</a></li>
              <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <p className="text-sm">
              Email: info@govschemes.in<br/>
              Phone: 1800-180-1111<br/>
              Location: India
            </p>
          </div>
        </div>
        <hr className="border-gray-700 mb-8" />
        <div className="text-center text-sm">
          <p>&copy; 2024 Government Scheme Finder. All rights reserved.</p>
          <p className="mt-2">Data sourced from official government websites</p>
        </div>
      </div>
    </footer>
  );
}
