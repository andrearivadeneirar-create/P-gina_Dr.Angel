import { FileText, UserPlus, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "./ui/card";

export function Inscripcion() {
  return (
    <section id="inscripcion" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-primary mb-4">Proceso de Inscripción</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Información sobre los requisitos y documentos necesarios para matricular a tu hijo/a
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Estudiantes Nuevos */}
          <Card className="border-primary/20 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center">
                  <UserPlus className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-primary">Para Estudiantes Nuevos</h3>
              </div>
              
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground text-sm">Evaluación del DECE y docente</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground text-sm">Solicitud en hoja membretada dirigida al director</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground text-sm">
                    Copias de cédula de identidad del estudiante, padres de familia y/o representante
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground text-sm">Llenar la ficha de matrícula</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground text-sm">4 fotos tamaño carnet</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground text-sm">
                    Factura de pago de matrícula y pensiones de septiembre y octubre
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground text-sm">
                    Carpeta membretada de la institución y carnet de vacunación
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Estudiantes Matriculados */}
          <Card className="border-secondary/20 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-secondary/10 w-12 h-12 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-secondary">Estudiantes Matriculados en Años Anteriores</h3>
              </div>
              
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground text-sm">
                    Solicitud de hoja membretada dirigida al director
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground text-sm">
                    Copias de cédula de identidad del estudiante, padres de familia y/o representante
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground text-sm">Llenar la ficha de matrícula</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground text-sm">4 fotos tamaño carnet</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground text-sm">
                    Factura de pago de matrícula y pensiones de septiembre y octubre
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 max-w-3xl mx-auto bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 border border-primary/20 text-center">
          <p className="text-muted-foreground mb-4">
            Para más información sobre el proceso de inscripción, horarios de atención y disponibilidad de cupos, 
            no dudes en contactarnos.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="tel:72552317"
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
            >
              Llamar al 72552317
            </a>
            <a
              href="mailto:uemdafr1@gmail.com"
              className="inline-flex items-center gap-2 bg-secondary text-white px-6 py-3 rounded-lg hover:bg-secondary/90 transition-colors"
            >
              Enviar Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
