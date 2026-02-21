import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background moroccan-pattern flex items-center justify-center py-20 px-4">
      <div className="text-center space-y-6 max-w-md">
        {/* 404 */}
        <div className="relative">
          <h1 className="font-serif text-9xl font-bold text-gradient-moroccan">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 blur-2xl" />
          </div>
        </div>

        <h2 className="font-serif text-3xl font-bold text-foreground">
          Page Non Trouvée
        </h2>

        <p className="text-muted-foreground">
          Oups! La page que vous recherchez semble s'être perdue dans le souk.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link to="/">
            <Button variant="moroccan" size="lg" className="gap-2">
              <Home className="w-5 h-5" />
              Retour à l'accueil
            </Button>
          </Link>
          <Button
            variant="outline"
            size="lg"
            onClick={() => window.history.back()}
            className="gap-2"
          >
            <ArrowLeft className="w-5 h-5" />
            Page précédente
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
