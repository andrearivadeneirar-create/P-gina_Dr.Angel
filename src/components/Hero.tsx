import { ImageWithFallback } from "./figma/ImageWithFallback";
import PortadaAngelD from './Images/PortadaAngelF.png';

export function Hero() {
  return (
    <section id="inicio" className="relative bg-gradient-to-r from-[#C66619] to-[#1A4D8F] text-white">
      <div className="container mx-auto px-4 pt-8 pb-20 md:pt-12 md:pb-32 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
              <p className="text-sm">Fundada en el año 2000</p>
            </div>
            <h1 className="text-4xl md:text-5xl mb-4">
              Bienvenidos a la Escuela Municipal<br />
              "Dr. Ángel Felicísimo Rojas"
            </h1>
            <p className="text-xl md:text-2xl mb-6 text-white/95 italic">
              "Inculcando valores formamos para la vida"
            </p>
            <p className="text-lg mb-8 text-white/90">
              Formando líderes del mañana con excelencia educativa y valores comunitarios desde hace más de 24 años.
            </p>
          </div>
          <div className="hidden md:block">
            <ImageWithFallback
  src={PortadaAngelD}
  alt="Escuela Municipal Dr. Ángel Felicísimo Rojas"
  className="rounded-2xl shadow-2xl w-full h-auto object-cover"
/>
          </div>
        </div>
      </div>
    </section>
  );
}