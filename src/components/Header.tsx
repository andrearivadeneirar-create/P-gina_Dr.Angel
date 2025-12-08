import { GraduationCap, Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="bg-gradient-to-r from-[#C66619] to-[#1A4D8F] shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo y Nombre */}
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-full p-2">
              <GraduationCap className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="text-white">Escuela Municipal</h1>
              <p className="text-sm text-white/90">"Dr. Ángel Felicísimo Rojas"</p>
            </div>
          </div>

          {/* Menú Desktop */}
          <nav className="hidden md:flex gap-6">
            <button
              onClick={() => scrollToSection("inicio")}
              className="text-white hover:text-white/80 transition-colors"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollToSection("historia")}
              className="text-white hover:text-white/80 transition-colors"
            >
              Nuestra Historia
            </button>
            <button
              onClick={() => scrollToSection("grados")}
              className="text-white hover:text-white/80 transition-colors"
            >
              Grados
            </button>
            <button
              onClick={() => scrollToSection("docentes")}
              className="text-white hover:text-white/80 transition-colors"
            >
              Docentes
            </button>
            <button
              onClick={() => scrollToSection("contacto")}
              className="text-white hover:text-white/80 transition-colors"
            >
              Contacto
            </button>
          </nav>

          {/* Botón Menú Mobile */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Menú Mobile */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 flex flex-col gap-3 pb-4">
            <button
              onClick={() => scrollToSection("inicio")}
              className="text-white hover:text-white/80 transition-colors text-left py-2"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollToSection("historia")}
              className="text-white hover:text-white/80 transition-colors text-left py-2"
            >
              Nuestra Historia
            </button>
            <button
              onClick={() => scrollToSection("grados")}
              className="text-white hover:text-white/80 transition-colors text-left py-2"
            >
              Grados
            </button>
            <button
              onClick={() => scrollToSection("docentes")}
              className="text-white hover:text-white/80 transition-colors text-left py-2"
            >
              Docentes
            </button>
            <button
              onClick={() => scrollToSection("contacto")}
              className="text-white hover:text-white/80 transition-colors text-left py-2"
            >
              Contacto
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}