import { Calendar, MapPin, Users } from "lucide-react";
import { Card, CardContent } from "./ui/card";

export function Historia() {
  return (
    <section id="historia" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-primary mb-4">Nuestra Historia</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Una trayectoria de más de dos décadas al servicio de la educación en nuestra comunidad
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-primary/10">
            <h3 className="text-primary mb-4">Historia Institucional</h3>
            <p className="text-muted-foreground leading-relaxed">
              La Escuela de Educación Básica Municipal Dr. Ángel Felicísimo Rojas, ubicada en el barrio Colinas de Belén, 
              fue creada en el año 2000 iniciando con 3 años de educación básica (primero, segundo y tercero). En el año 2002 
              se autorizó el funcionamiento de cuarto a séptimo año de educación básica; en el año 2009-2010 se autorizó la 
              creación y funcionamiento de octavo, noveno y décimo año de educación básica, esto estuvo en vigencia algunos años, 
              y en el 2013 volvió a funcionar hasta 7mo año. En el año 2023 la dirección distrital de educación autorizó la 
              renovación de la oferta académica de octavo, noveno y décimo año de educación básica.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-8 border border-primary/20">
            <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Calendar className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-primary mb-3">Misión</h3>
            <p className="text-muted-foreground">
              La institución educativa fue creada para el servicio y beneficio de los sectores rurales de la ciudad de Loja, 
              que educa para impulsar el desarrollo del pensamiento, la ciencia, la investigación y el espíritu comunitario 
              mediante el modelo constructivista, con el fin de formar hombres y mujeres en valores humanos para la vida y la sociedad.
            </p>
          </div>

          <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-2xl p-8 border border-secondary/20">
            <div className="bg-secondary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="text-secondary mb-3">Visión</h3>
            <p className="text-muted-foreground">
              Brindar una educación de calidad, tomando en cuenta el desarrollo de capacidades con la aplicación 
              de destrezas con el criterio de desempeño y los estándares de calidad.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="border-primary/20 hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-primary mb-3">Fundación</h3>
              <p className="text-muted-foreground">
                Establecida en el año 2000, nuestra institución nació con el compromiso 
                de brindar educación de calidad a la comunidad.
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="bg-secondary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-secondary mb-3">Ubicación</h3>
              <p className="text-muted-foreground">
                Situada en el Barrio Colinas de Belén, servimos a múltiples sectores de la zona, 
                convirtiéndonos en un pilar educativo de la comunidad.
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-primary mb-3">Comunidad</h3>
              <p className="text-muted-foreground">
                Atendemos a estudiantes desde Inicial II hasta 10° grado, ofreciendo una educación 
                integral con el apoyo de 19 docentes especializados.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}