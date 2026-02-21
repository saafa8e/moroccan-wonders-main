import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { ShoppingCart, Star } from "lucide-react";
import { addToCart } from "../store/cartSlice";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart(product));
    toast.success("Produit ajouté au panier!", {
      description: product.title.slice(0, 30) + "...",
    });
  };

  return (
    <Link to={`/products/${product.id}`}>
      <div className="card-moroccan group h-full">
        {/* Image Container */}
        <div className="relative aspect-square bg-secondary/30 overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-contain p-6 transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Category Badge */}
          <span className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs font-medium px-3 py-1 rounded-full capitalize">
            {product.category}
          </span>

          {/* Quick Add Button */}
          <Button
            variant="moroccan"
            size="sm"
            className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"
            onClick={handleAddToCart}
          >
            <ShoppingCart className="w-4 h-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-3">
          {/* Rating */}
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-gold text-gold" />
            <span className="text-sm font-medium text-foreground">
              {product.rating?.rate || 4.5}
            </span>
            <span className="text-sm text-muted-foreground">
              ({product.rating?.count || 0} avis)
            </span>
          </div>

          {/* Title */}
          <h3 className="font-medium text-foreground line-clamp-2 leading-tight group-hover:text-primary transition-colors">
            {product.title}
          </h3>

          {/* Price */}
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-primary">
              {product.price.toFixed(2)} MAD
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
