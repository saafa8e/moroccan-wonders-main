import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

const ErrorMessage = ({ message = "Une erreur s'est produite", onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-6 p-8">
      <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center">
        <AlertCircle className="w-10 h-10 text-destructive" />
      </div>
      <div className="text-center space-y-2">
        <h3 className="font-serif text-xl font-bold text-foreground">Oups!</h3>
        <p className="text-muted-foreground max-w-md">{message}</p>
      </div>
      {onRetry && (
        <Button variant="outline" onClick={onRetry} className="gap-2">
          <RefreshCw className="w-4 h-4" />
          Réessayer
        </Button>
      )}
    </div>
  );
};

export default ErrorMessage;
