import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { removeFromCart, updateQuantity, clearCart } from "../store/cartSlice";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const Cart = () => {
  const dispatch = useDispatch();
  const { items, totalQuantity, totalPrice } = useSelector((state) => state.cart);

  const handleRemove = (id, title) => {
    dispatch(removeFromCart(id));
    toast.info("Produit retiré du panier", {
      description: title.slice(0, 30) + "...",
    });
  };

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity >= 1) {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  const handleClearCart = () => {
    dispatch(clearCart());
    toast.success("Panier vidé avec succès");
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background moroccan-pattern flex items-center justify-center py-20">
        <div className="text-center space-y-6 max-w-md mx-auto px-4">
          <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
            <ShoppingBag className="w-12 h-12 text-primary" />
          </div>
          <h2 className="font-serif text-3xl font-bold text-foreground">
            Votre panier est vide
          </h2>
          <p className="text-muted-foreground">
            Découvrez nos produits et ajoutez vos favoris au panier.
          </p>
          <Link to="/products">
            <Button variant="moroccan" size="lg" className="gap-2">
              Parcourir les produits
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="font-serif text-4xl font-bold text-foreground mb-2">
              Votre <span className="text-gradient-moroccan">Panier</span>
            </h1>
            <p className="text-muted-foreground">
              {totalQuantity} article{totalQuantity !== 1 ? "s" : ""} dans votre panier
            </p>
          </div>
          <Button
            variant="outline"
            onClick={handleClearCart}
            className="mt-4 md:mt-0 gap-2 text-destructive border-destructive/30 hover:bg-destructive/10"
          >
            <Trash2 className="w-4 h-4" />
            Vider le panier
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="card-moroccan p-4 flex flex-col sm:flex-row gap-4"
              >
                {/* Image */}
                <Link to={`/products/${item.id}`} className="shrink-0">
                  <div className="w-24 h-24 bg-secondary/30 rounded-lg overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain p-2"
                    />
                  </div>
                </Link>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/products/${item.id}`}
                    className="font-medium text-foreground hover:text-primary transition-colors line-clamp-2"
                  >
                    {item.title}
                  </Link>
                  <p className="text-sm text-muted-foreground capitalize mt-1">
                    {item.category}
                  </p>
                  <p className="text-lg font-bold text-primary mt-2">
                    {item.price.toFixed(2)} MAD
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                  {/* Quantity */}
                  <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-8 h-8"
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-8 h-8"
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Remove */}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemove(item.id, item.title)}
                    className="text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="card-moroccan p-6 sticky top-24 space-y-6">
              <h3 className="font-serif text-xl font-bold text-foreground">
                Résumé de la commande
              </h3>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Sous-total</span>
                  <span className="font-medium">{totalPrice.toFixed(2)} MAD</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Livraison</span>
                  <span className="font-medium text-accent">Gratuit</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">TVA (20%)</span>
                  <span className="font-medium">{(totalPrice * 0.2).toFixed(2)} MAD</span>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-foreground">Total</span>
                  <span className="text-2xl font-bold text-gradient-moroccan">
                    {(totalPrice * 1.2).toFixed(2)} MAD
                  </span>
                </div>
              </div>

              <Button variant="moroccan" size="lg" className="w-full gap-2">
                Procéder au paiement
                <ArrowRight className="w-5 h-5" />
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Paiement 100% sécurisé. Satisfait ou remboursé.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
