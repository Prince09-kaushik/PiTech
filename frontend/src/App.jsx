import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Jobs from "./components/Jobs";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ApplyForm from "./pages/ApplyForm";
import Form from "./components/Form";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Stats />
            <Jobs />
            <Form/>
            <About />
            <Contact />
          </>
        } />
        <Route path="/apply" element={<ApplyForm />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;