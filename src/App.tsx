import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Historia } from "./components/Historia";
import { Valores } from "./components/Valores";
import { Grados } from "./components/Grados";
import { Inscripcion } from "./components/Inscripcion";
import { Docentes } from "./components/Docentes";
import { Contacto } from "./components/Contacto";
import { Footer } from "./components/Footer";
import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    document.title = "UEM Dr. Angel Felicisimo";
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Historia />
        <Valores />
        <Grados />
        <Inscripcion />
        <Docentes />
        <Contacto />
      </main>
      <Footer />
    </div>
  );
}