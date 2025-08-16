import React from 'react';
import Navbar from '../components/Nabvar.jsx';
import HeroSection from '../components/HeroSection.jsx';
import ServicesGrid from '../components/ServicesGrid.jsx';
import NewsSection from '../components/NewsSection.jsx';
import ContactForm from '../components/ContactForm.jsx';
import Footer from '../components/Footer.jsx';
import PatentesSection from '../components/PatentesSection.jsx';

const Home = () => {
  return (
    <>
      <Navbar />
      <HeroSection />
      <ServicesGrid />
      <NewsSection />
      <PatentesSection/>
      <ContactForm />
      <Footer />
    </>
  );
};

export default Home;