import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag, Truck, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-moroccan.jpg";

const Home = () => {
  const features = [
    {
      icon: ShoppingBag,
      title: "Produits Authentiques",
      description: "Découvrez notre sélection de produits de qualité supérieure.",
    },
    {
      icon: Truck,
      title: "Livraison Rapide",
      description: "Livraison partout au Maroc en 24-48 heures.",
    },
    {
      icon: Shield,
      title: "Paiement Sécurisé",
      description: "Vos transactions sont 100% sécurisées.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Souk Marocain"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
        </div>

        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-xl space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm text-primary-foreground px-4 py-2 rounded-full text-sm">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              Bienvenue au Souk Digital
            </div>

            <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary-foreground leading-tight">
              L'Art du{" "}
              <span className="text-gradient-moroccan bg-gradient-to-r from-gold to-primary bg-clip-text text-transparent">
                Commerce
              </span>{" "}
              Marocain
            </h1>

            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              Explorez notre collection unique de produits inspirés de la tradition 
              marocaine. Qualité, authenticité et service exceptionnel.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/products">
                <Button variant="moroccan" size="lg" className="group">
                  Découvrir nos produits
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/login">
                <Button
                  variant="outline"
                  size="lg"
                  className="bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20"
                >
                  Se connecter
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Pattern */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Features Section */}
      <section className="py-20 moroccan-pattern">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Pourquoi <span className="text-gradient-moroccan">Nous Choisir</span>?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Notre engagement envers l'excellence et la satisfaction client.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card-moroccan p-8 text-center group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-moroccan-terracotta">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Prêt à Explorer?
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Rejoignez des milliers de clients satisfaits et découvrez notre collection exclusive.
          </p>
          <Link to="/products">
            <Button
              variant="outline"
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 border-none"
            >
              Voir tous les produits
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
