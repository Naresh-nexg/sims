/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { About } from "./components/About";
import { Departments } from "./components/Departments";
import { Doctors } from "./components/Doctors";
import { Facilities } from "./components/Facilities";
import { Services } from "./components/Services";
import { FAQ } from "./components/FAQ";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Departments />
      <Doctors />
      <Facilities />
      <Services />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
