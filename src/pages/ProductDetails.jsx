import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ArrowLeft, ShoppingCart, Star, Truck, Shield, RefreshCw } from "lucide-react";
import { fetchProductById, clearSelectedProduct } from "../store/productsSlice";
import { addToCart } from "../store/cartSlice";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedProduct, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProductById(id));

    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [dispatch, id]);

  const handleAddToCart = () => {
    if (selectedProduct) {
      dispatch(addToCart(selectedProduct));
      toast.success("Produit ajouté au panier!", {
        description: selectedProduct.title.slice(0, 40) + "...",
      });
    }
  };

  if (loading) return <Loading message="Chargement du produit..." />;
  if (error) return <ErrorMessage message={error} onRetry={() => dispatch(fetchProductById(id))} />;
  if (!selectedProduct) return <ErrorMessage message="Produit non trouvé" />;

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-8 gap-2 hover:bg-primary/10"
        >
          <ArrowLeft className="w-5 h-5" />
          Retour
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <div className="card-moroccan p-8 bg-card">
            <div className="aspect-square flex items-center justify-center bg-secondary/20 rounded-lg overflow-hidden">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.title}
                className="w-full h-full object-contain p-8"
              />
            </div>
          </div>

          {/* Info Section */}
          <div className="space-y-6">
            {/* Category */}
            <span className="inline-block bg-accent text-accent-foreground text-sm font-medium px-4 py-1.5 rounded-full capitalize">
              {selectedProduct.category}
            </span>

            {/* Title */}
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight">
              {selectedProduct.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(selectedProduct.rating?.rate || 4)
                        ? "fill-gold text-gold"
                        : "text-muted"
                    }`}
                  />
                ))}
              </div>
              <span className="text-muted-foreground">
                {selectedProduct.rating?.rate || 4.5} ({selectedProduct.rating?.count || 0} avis)
              </span>
            </div>

            {/* Price */}
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Prix</p>
              <p className="text-4xl font-bold text-gradient-moroccan">
                {selectedProduct.price.toFixed(2)} MAD
              </p>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h3 className="font-serif text-lg font-bold text-foreground">Description</h3>
              <p className="text-muted-foreground leading-relaxed">
                {selectedProduct.description}
              </p>
            </div>

            {/* Add to Cart */}
            <div className="pt-4">
              <Button
                variant="moroccan"
                size="lg"
                onClick={handleAddToCart}
                className="w-full md:w-auto gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Ajouter au panier
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-border">
              <div className="flex items-center gap-3 text-sm">
                <Truck className="w-5 h-5 text-accent" />
                <span className="text-muted-foreground">Livraison gratuite</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Shield className="w-5 h-5 text-accent" />
                <span className="text-muted-foreground">Garantie qualité</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <RefreshCw className="w-5 h-5 text-accent" />
                <span className="text-muted-foreground">Retour sous 14j</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
