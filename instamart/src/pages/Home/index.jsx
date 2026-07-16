import MainLayout from "@/components/layout/MainLayout";

import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Features from "@/components/home/Features";

const Home = () => {
  return (
    <MainLayout>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <Features />
    </MainLayout>
  );
};

export default Home;