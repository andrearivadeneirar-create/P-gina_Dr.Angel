import { Users, BookOpen, Palette, Music, Heart } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Docentes() {
  const areas = [
    {
      icon: BookOpen,
      titulo: "Docentes de Aula",
      descripcion: "Profesionales especializados en cada nivel educativo",
    },
    {
      icon: Palette,
      titulo: "Educación Artística",
      descripcion: "Desarrollo de habilidades creativas y expresivas",
    },
    {
      icon: Music,
      titulo: "Educación Musical",
      descripcion: "Formación en apreciación y práctica musical",
    },
    {
      icon: Heart,
      titulo: "Educación Física",
      descripcion: "Promoción del desarrollo físico y hábitos saludables",
    },
  ];

  return (
    <section id="docentes" className="py-16 bg-gradient-to-br from-muted/30 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-primary mb-4">Nuestro Equipo Docente</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Un equipo comprometido de profesionales dedicados a la formación integral de nuestros estudiantes
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-secondary/10 rounded-full blur-2xl"></div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1739249327281-e918124ac540?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVycyUyMHN0dWRlbnRzJTIwZWR1Y2F0aW9ufGVufDF8fHx8MTc2MjYwODA1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Docentes trabajando con estudiantes"
              className="rounded-2xl shadow-xl relative z-10 w-full h-auto object-cover"
            />
          </div>

          <div className="order-1 lg:order-2">
            <div className="bg-gradient-to-br from-primary to-secondary text-white p-8 rounded-2xl shadow-xl mb-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-white/20 p-3 rounded-full">
                  <Users className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-4xl">19</p>
                  <p className="text-white/80">Docentes Especializados</p>
                </div>
              </div>
              <p className="text-white/90">
                Nuestro equipo incluye docentes de aula y profesionales especializados en áreas 
                complementarias, garantizando una educación integral y de calidad.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {areas.map((area, index) => (
                <div
                  key={index}
                  className="bg-white p-4 rounded-xl border border-primary/10 hover:shadow-md transition-all"
                >
                  <area.icon className="w-8 h-8 text-primary mb-2" />
                  <h4 className="text-primary mb-1">{area.titulo}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-muted/50 p-8 rounded-2xl text-center">
          <h3 className="text-primary mb-3">Áreas Complementarias</h3>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Además de la educación académica tradicional, contamos con docentes especializados en 
            áreas complementarias que enriquecen la formación integral de nuestros estudiantes, 
            promoviendo el desarrollo de habilidades artísticas, musicales y físicas.
          </p>
        </div>
      </div>
    </section>
  );
}