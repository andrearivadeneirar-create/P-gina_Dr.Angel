import { Heart, Handshake, Users, Shield, Target, Clock } from "lucide-react";

export function Valores() {
  const valores = [
    {
      nombre: "Honestidad",
      icon: Shield,
      descripcion: "Actuamos con transparencia y verdad en todas nuestras acciones",
    },
    {
      nombre: "Respeto",
      icon: Heart,
      descripcion: "Valoramos la dignidad de cada persona en nuestra comunidad",
    },
    {
      nombre: "Tolerancia",
      icon: Users,
      descripcion: "Aceptamos y apreciamos la diversidad en todas sus formas",
    },
    {
      nombre: "Solidaridad",
      icon: Handshake,
      descripcion: "Apoyamos y nos comprometemos con nuestros compañeros",
    },
    {
      nombre: "Compromiso",
      icon: Target,
      descripcion: "Nos dedicamos con responsabilidad a nuestras metas",
    },
    {
      nombre: "Puntualidad",
      icon: Clock,
      descripcion: "Respetamos el tiempo propio y el de los demás",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-primary mb-4">Valores Institucionales</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Los principios que guían nuestra labor educativa y formativa
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {valores.map((valor, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-primary/5 to-transparent rounded-2xl p-6 border border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-bl-full"></div>
              <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <valor.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-primary mb-2">{valor.nombre}</h3>
              <p className="text-muted-foreground text-sm">{valor.descripcion}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 max-w-4xl mx-auto bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-2xl p-8 border border-secondary/20">
          <h3 className="text-secondary mb-4">Metodología de Enseñanza</h3>
          <p className="text-muted-foreground leading-relaxed">
            Nuestro modelo pedagógico constructivista, que permite al estudiante ser creador de sus propios aprendizajes, 
            permitiéndole desenvolverse en cualquier campo del convivir social.
          </p>
        </div>
      </div>
    </section>
  );
}
