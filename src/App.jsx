import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Publications from './components/Publications';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Publications />
      </main>
      <Footer />
    </div>
  );
}

export default App;
