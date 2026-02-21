import { NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { ShoppingCart, User, Menu, X } from "lucide-react";
import { useState } from "react";
import useAuth from "../hooks/useAuth";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { totalQuantity } = useSelector((state) => state.cart);
  const { isAuthenticated, user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const navLinks = [
    { path: "/", label: "Accueil" },
    { path: "/products", label: "Produits" },
    { path: "/cart", label: "Panier" },
  ];

  const handleLogout = () => {
    logoutUser();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border zellige-decoration">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-gold flex items-center justify-center">
              <span className="text-primary-foreground font-serif font-bold text-lg">م</span>
            </div>
            <span className="font-serif text-xl font-bold text-gradient-moroccan">
              Souk Digital
            </span>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `relative font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-primary"
                      : "text-foreground hover:text-primary"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {link.path === "/cart" && totalQuantity > 0 && (
                      <span className="absolute -top-2 -right-4 bg-accent text-accent-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {totalQuantity}
                      </span>
                    )}
                    {isActive && (
                      <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-gold rounded-full" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Auth Section */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">
                  Marhaba, <span className="text-primary font-medium">{user?.name}</span>
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="border-primary/30 hover:bg-primary/10"
                >
                  Déconnexion
                </Button>
              </div>
            ) : (
              <NavLink to="/login">
                <Button variant="moroccan" size="sm">
                  <User className="w-4 h-4 mr-2" />
                  Connexion
                </Button>
              </NavLink>
            )}

            <NavLink to="/cart" className="relative">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="w-5 h-5" />
                {totalQuantity > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {totalQuantity}
                  </span>
                )}
              </Button>
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `font-medium py-2 px-4 rounded-lg transition-colors ${
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-foreground hover:bg-muted"
                    }`
                  }
                >
                  {link.label}
                  {link.path === "/cart" && totalQuantity > 0 && (
                    <span className="ml-2 bg-accent text-accent-foreground text-xs rounded-full px-2 py-0.5">
                      {totalQuantity}
                    </span>
                  )}
                </NavLink>
              ))}

              {isAuthenticated ? (
                <Button
                  variant="outline"
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="mx-4"
                >
                  Déconnexion
                </Button>
              ) : (
                <NavLink to="/login" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="moroccan" className="mx-4 w-[calc(100%-2rem)]">
                    <User className="w-4 h-4 mr-2" />
                    Connexion
                  </Button>
                </NavLink>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
