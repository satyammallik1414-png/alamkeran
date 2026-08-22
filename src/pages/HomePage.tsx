import React from 'react';
import { Hero } from '../sections/Hero';
import { HelpCategories } from '../sections/HelpCategories';
import { PopularServices } from '../sections/PopularServices';
import { WhyChooseAbout } from '../sections/WhyChooseAbout';
import { ProductCollection } from '../sections/ProductCollection';
import { Testimonials } from '../sections/Testimonials';
import { FinalCTA } from '../sections/FinalCTA';
import { InteractiveToolsBar } from '../sections/InteractiveToolsBar';

export const HomePage: React.FC = () => {
  return (
    <div>
      <Hero />
      <HelpCategories />
      <PopularServices />
      <WhyChooseAbout />
      <ProductCollection />
      <Testimonials />
      <FinalCTA />
      <InteractiveToolsBar />
    </div>
  );
};


