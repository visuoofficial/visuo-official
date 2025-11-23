import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AIChatBot } from './components/AIChatBot';

function App() {
  return (
    <div className="bg-slate-950 text-slate-50 min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
      <AIChatBot />
    </div>
  );
}

export default App;