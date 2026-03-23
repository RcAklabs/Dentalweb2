/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Products } from './components/Products';
import { Testimonials } from './components/Testimonials';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-[#0FB7B8] selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Products />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
