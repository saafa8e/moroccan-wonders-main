import { Loader2 } from "lucide-react";

const Loading = ({ message = "Chargement..." }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-secondary rounded-full animate-spin border-t-primary" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-gold rounded-full animate-pulse" />
        </div>
      </div>
      <p className="text-muted-foreground font-medium animate-pulse">{message}</p>
    </div>
  );
};

export default Loading;
