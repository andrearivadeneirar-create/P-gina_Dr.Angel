import { Mail, MapPin, Clock, Facebook } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";

export function Contacto() {
  return (
    <section id="contacto" className="py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-primary mb-4">Contáctanos</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Estamos aquí para responder tus preguntas y brindarte toda la información que necesites
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-primary/20 hover:shadow-lg transition-all">
            <CardContent className="p-6 text-center">
              <div className="bg-secondary/10 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="text-secondary mb-2">Correo Electrónico</h3>
              <a
                href="mailto:uemdafr1@gmail.com"
                className="text-muted-foreground hover:text-secondary transition-colors text-sm break-all"
              >
                uemdafr1@gmail.com
              </a>
            </CardContent>
          </Card>

          <Card className="border-primary/20 hover:shadow-lg transition-all">
            <CardContent className="p-6 text-center">
              <div className="bg-primary/10 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-primary mb-2">Dirección</h3>
              <p className="text-muted-foreground text-sm">
                Barrio Colinas de Belén
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 hover:shadow-lg transition-all">
            <CardContent className="p-6 text-center">
              <div className="bg-secondary/10 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="text-secondary mb-2">Horario</h3>
              <p className="text-muted-foreground text-sm">
                Lunes a Viernes<br />
                07:15 - 12:30
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 hover:shadow-lg transition-all">
            <CardContent className="p-6 text-center">
              <div className="bg-primary/10 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                <Facebook className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-primary mb-2">Facebook</h3>
              <a
                href="https://www.facebook.com/uem.dr.angel.felicisimo.rojas/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                Síguenos
              </a>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8 border border-primary/10">
          <h3 className="text-primary text-center mb-4">Directora</h3>
          <p className="text-center text-muted-foreground mb-2">
            Mgtr. Dora Bernardina Paltín Morocho
          </p>
          <p className="text-center text-sm text-muted-foreground mb-6">
            <a href="mailto:paltindora77@gmail.com" className="hover:text-primary transition-colors">
              paltindora77@gmail.com
            </a>
          </p>
          
          <div className="border-t border-primary/10 pt-6 mt-6">
            <h4 className="text-center text-secondary mb-4">¿Interesado en matricular a tu hijo/a?</h4>
            <p className="text-muted-foreground text-center mb-6">
              Comunícate con nosotros para obtener información sobre el proceso de matrícula, 
              requisitos y disponibilidad de cupos para el próximo año lectivo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                className="bg-primary hover:bg-primary/90"
                onClick={() => window.location.href = 'tel:72552317'}
              >
                <Mail className="w-4 h-4 mr-2" />
                Llamar Ahora
              </Button>
              <Button
                variant="outline"
                className="border-secondary text-secondary hover:bg-secondary hover:text-white"
                onClick={() => window.location.href = 'mailto:uemdafr1@gmail.com'}
              >
                <Mail className="w-4 h-4 mr-2" />
                Enviar Correo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}