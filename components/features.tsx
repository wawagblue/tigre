import {
    Database,
    Search,
    BarChart3,
    Shield,
  } from "lucide-react";
  
  const features = [
    {
      icon: Database,
      title: "Banco de Dados",
      text: "Estrutura relacional organizada.",
    },
    {
      icon: Search,
      title: "Consultas",
      text: "Pesquisas rápidas e inteligentes.",
    },
    {
      icon: BarChart3,
      title: "Estatísticas",
      text: "Visualização de indicadores.",
    },
    {
      icon: Shield,
      title: "Segurança",
      text: "Informações centralizadas.",
    },
  ];
  
  export function Features() {
    return (
      <section id="funcionalidades" className="mx-auto max-w-7xl px-6 py-24">
  
        <h2 className="mb-12 text-center text-4xl font-bold">
          Funcionalidades
        </h2>
  
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
  
          {features.map((feature) => {
            const Icon = feature.icon;
  
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-border bg-card p-8 transition hover:border-primary"
              >
                <Icon className="mb-5 text-primary" size={40} />
  
                <h3 className="mb-3 text-xl font-bold">
                  {feature.title}
                </h3>
  
                <p className="text-muted-foreground">
                  {feature.text}
                </p>
              </div>
            );
          })}
  
        </div>
  
      </section>
    );
  }