import { BookOpen, Baby, School, GraduationCap } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import AlumnosAngelF from './Images/AlumnosAngelF.png';

export function Grados() {
  const niveles = [
    {
      nombre: "Subnivel Inicial II y Preparatoria",
      descripcion: "Desarrollo temprano y preparación para la educación básica",
      icon: Baby,
      color: "primary",
    },
    {
      nombre: "Básica Elemental",
      descripcion: "2do, 3er y 4to grado - Fundamentos académicos sólidos",
      icon: BookOpen,
      color: "secondary",
    },
    {
      nombre: "Básica Media",
      descripcion: "5to, 6to y 7mo grado - Desarrollo de habilidades intermedias",
      icon: School,
      color: "primary",
    },
    {
      nombre: "Básica Superior",
      descripcion: "8vo, 9no y 10mo grado - Preparación para la educación media",
      icon: GraduationCap,
      color: "secondary",
    },
  ];

  return (
    <section id="grados" className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-primary mb-4">Niveles Educativos</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ofrecemos educación integral desde los primeros años hasta la educación básica media
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            {niveles.map((nivel, index) => (
              <div
                key={index}
                className="flex gap-4 p-6 rounded-xl bg-white border border-primary/10 hover:shadow-lg transition-all"
              >
                <div
                  className={`${
                    nivel.color === "primary" ? "bg-primary" : "bg-secondary"
                  } w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0`}
                >
                  <nivel.icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3
                    className={
                      nivel.color === "primary" ? "text-primary mb-2" : "text-secondary mb-2"
                    }
                  >
                    {nivel.nombre}
                  </h3>
                  <p className="text-muted-foreground">{nivel.descripcion}</p>
                </div>
              </div>
            ))}

            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-6 rounded-xl">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <h4 className="text-primary">Horario y Jornada</h4>
              </div>
              <div className="space-y-2 text-muted-foreground">
                <p><span className="text-primary">Jornada:</span> Matutino</p>
                <p><span className="text-primary">Horario:</span> 07:15 a 12:30</p>
                <p className="text-sm mt-4">
                  <span className="text-secondary">Oferta curricular adicional:</span> Educación Cultural y Artística (Música), 
                  Computación, Inglés, Educación Física, Educación Vial, equipo DECE (1 Psicóloga - Trabajador Social) y personal de Apoyo.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondary/20 rounded-full blur-2xl"></div>
            <ImageWithFallback
              src={AlumnosAngelF}
              alt="Estudiantes en el aula"
              className="rounded-2xl shadow-xl relative z-10 w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}