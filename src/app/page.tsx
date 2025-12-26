import Categories from "./_sections/categories";
import CTA from "./_sections/cta";
import Features from "./_sections/features";
import Footer from "./_sections/footer";
import Hero from "./_sections/hero";
import Header from "./_sections/landing-header";

export default function Page() {
  return (
    <div className="min-h-screen min-w-screen">
      <Header />
      <main>
        <Hero />
        <Features />
        <Categories />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
