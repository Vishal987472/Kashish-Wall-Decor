import "./App.css";

import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import useReveal from "./hooks/useReveal";
import Hero from "./components/sections/Hero/Hero";
import About from "./components/sections/About/About";
import Services from "./components/sections/Services/Services";
import Gallery from "./components/sections/Gallery/Gallery";
import WhyChooseUs from "./components/sections/WhyChooseUs/WhyChooseUs";
import Testimonials from "./components/sections/Testimonials/Testimonials";
import Contact from "./components/sections/Contact/Contact";

function App() {
    useReveal();
    return (
        <div className="App">
            <Header />

            <Hero />

            <About />

            <Services />

            <Gallery />

            <WhyChooseUs />

            <Testimonials />

            <Contact />

            <Footer />
        </div>
    );
}

export default App;