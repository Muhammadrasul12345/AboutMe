import React from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

const App = () => {
  return (
    <div>
      <Header />
      <Home />
      <About />
      <Contact />
    </div>
  );
}

export default App;
