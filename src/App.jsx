import Header from "./components/Header";
import Hero from "./components/Hero";
import Clients from "./components/Clients";
import WhyUs from "./components/WhyUs";
import About from "./components/About";
import Services from "./components/Services";
import Team from "./components/Team";
import Machinery from "./components/Machinery";
import Materials from "./components/Materials";
import Standards from "./components/Standards";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import useReveal from "./useReveal";

export default function App() {
  useReveal();

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Clients />
        <WhyUs />
        <About />
        <Services />
        <Team />
        <Machinery />
        <Materials />
        <Standards />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
