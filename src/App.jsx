import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import TopProducts from "./components/TopProducts";
import FeatureSection from "./components/FeatureSection";
import Footer from "./components/Footer";

const App = () => {
  return  (
  <div>
    <Navbar />
    <HeroSection />
    <TopProducts />
    <div className="flex flex-col w-full lg:w-[80%] m-auto">
      <FeatureSection 
      title="Why Choose Us?" 
      description="We make online shopping simple, safe and rewarding with premium products, fast delivery and customer-first service." 
      ctaTitle="Learn More" 
      srcImg="/assets/first-feature.png" />

      <FeatureSection 
      classNames="flex-row-reverse"
      title="Why Choose Us" 
      description="We make online shopping simple, safe and rewarding with premium products, fast delivery and customer-first service." 
      ctaTitle="More" 
      srcImg="/assets/second.png"/>

      <FeatureSection 
      title="Why Choose Us" 
      description="We make online shopping simple, safe and rewarding with premium products, fast delivery and customer-first service." 
      ctaTitle="Learn More" 
      srcImg="/assets/third.png"/>

      <FeatureSection 
      classNames="flex-row-reverse"
      title="Why Choose Us" 
      description="We make online shopping simple, safe and rewarding with premium products, fast delivery and customer-first service." 
      ctaTitle="More" 
      srcImg="/assets/four.png"/>

      <FeatureSection 
      title="Why Choose Us" 
      description="We make online shopping simple, safe and rewarding with premium products, fast delivery and customer-first service." 
      ctaTitle="Learn More" 
      srcImg="/assets/five.png"/>

      <Footer />
    </div>
  </div>
  );
};

export default App;