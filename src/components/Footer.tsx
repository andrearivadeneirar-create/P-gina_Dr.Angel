import { GraduationCap, Heart, Facebook } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-primary to-secondary text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo y Descripción */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-white/20 rounded-full p-2">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3>Escuela Municipal</h3>
                <p className="text-sm text-white/80">"Dr. Ángel Felicísimo Rojas"</p>
              </div>
            </div>
            <p className="text-white/80 text-sm mb-4">
              "Inculcando valores formamos para la vida"
            </p>
            <p className="text-white/80 text-sm">
              Formando líderes del mañana con excelencia educativa desde el año 2000.
            </p>
          </div>

          {/* Enlaces Rápidos */}
          <div>
            <h4 className="mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#inicio" className="text-white/80 hover:text-white transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#historia" className="text-white/80 hover:text-white transition-colors">
                  Nuestra Historia
                </a>
              </li>
              <li>
                <a href="#grados" className="text-white/80 hover:text-white transition-colors">
                  Niveles Educativos
                </a>
              </li>
              <li>
                <a href="#docentes" className="text-white/80 hover:text-white transition-colors">
                  Equipo Docente
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-white/80 hover:text-white transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Información de Contacto */}
          <div>
            <h4 className="mb-4">Información de Contacto</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>Barrio Colinas de Belén, Loja</li>
              <li>Teléfono: 72552317</li>
              <li>Email: uemdafr1@gmail.com</li>
              <li className="pt-2">
                <a 
                  href="https://www.facebook.com/uem.dr.angel.felicisimo.rojas/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                  Síguenos en Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="border-t border-white/20 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-white/80 text-center md:text-left">
              © {currentYear} Escuela Municipal "Dr. Ángel Felicísimo Rojas". Todos los derechos reservados.
            </p>
            <a 
              href="https://ueesonlineproyectovinculacionloja.figma.site/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/80 hover:text-white transition-colors"
            >
              UEES Online - Proyecto de Vinculación con la Sociedad
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}