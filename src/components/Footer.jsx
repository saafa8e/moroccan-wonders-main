import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border moroccan-pattern">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-gold flex items-center justify-center">
                <span className="text-primary-foreground font-serif font-bold text-lg">م</span>
              </div>
              <span className="font-serif text-xl font-bold text-gradient-moroccan">
                Souk Digital
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Votre destination pour des produits authentiques inspirés de la tradition marocaine.
              Qualité et artisanat au cœur de notre mission.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-bold text-foreground">
              Liens Rapides
            </h4>
            <nav className="flex flex-col gap-2">
              <NavLink
                to="/"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Accueil
              </NavLink>
              <NavLink
                to="/products"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Produits
              </NavLink>
              <NavLink
                to="/cart"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Panier
              </NavLink>
              <NavLink
                to="/login"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Connexion
              </NavLink>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-bold text-foreground">
              Contact
            </h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>📍 Rabat, Maroc</p>
              <p>📧 contact@soukdigital.ma</p>
              <p>📞 +212 5XX-XXXXXX</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-border/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2025 Souk Digital. Tous droits réservés.
            </p>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Fait avec</span>
              <span className="text-primary">❤️</span>
              <span className="text-sm text-muted-foreground">au Maroc</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
