import React from 'react';
import Hero from './components/Hero';
import DigitalMarketing from './components/DigitalMarketing';
import WebServices from './components/WebServices';
import Portfolio from './components/Portfolio';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Hero />
      <DigitalMarketing />
      <WebServices />
      <Portfolio />
      <Footer />
    </div>
  );
}

export default App;
