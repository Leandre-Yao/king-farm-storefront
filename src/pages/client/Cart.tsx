import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { ChevronLeft, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Cart = () => {
  const { cart, removeFromCart, updateCartQuantity } = useApp();
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingFee = cart.length > 0 ? 2500 : 0;
  const total = subtotal + shippingFee;

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6 max-w-md mx-auto text-center">
        <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-6">
          <ShoppingBag size={48} className="text-muted-foreground opacity-50" />
        </div>
        <h2 className="text-xl font-bold mb-2">Votre panier est vide</h2>
        <p className="text-muted-foreground mb-8">Découvrez nos produits frais et reproducteurs de qualité.</p>
        <Button onClick={() => navigate('/shop')} className="w-full h-12 rounded-xl bg-primary">
          Commencer mes achats
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col max-w-md mx-auto min-h-screen pb-40">
      <div className="flex items-center gap-4 p-4 sticky top-0 bg-background z-30">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ChevronLeft size={24} />
        </Button>
        <h1 className="text-xl font-bold">Mon Panier ({cart.length})</h1>
      </div>

      <div className="flex flex-col gap-4 p-4">
        <AnimatePresence>
          {cart.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <Card className="overflow-hidden border-none shadow-sm">
                <CardContent className="p-3 flex gap-4">
                  <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0">
                    <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-between flex-1 py-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-sm line-clamp-2">{item.name}</h4>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-destructive"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                    <div className="flex justify-between items-end">
                      <span className="text-primary font-bold">{item.price.toLocaleString()} FCFA</span>
                      <div className="flex items-center gap-3 bg-muted rounded-lg p-1">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-7 w-7 rounded-md"
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus size={14} />
                        </Button>
                        <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-7 w-7 rounded-md"
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus size={14} />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Summary */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border p-6 z-50 md:hidden rounded-t-3xl shadow-[0_-10px_20px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col gap-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Sous-total</span>
            <span className="font-semibold">{subtotal.toLocaleString()} FCFA</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Livraison</span>
            <span className="font-semibold">{shippingFee.toLocaleString()} FCFA</span>
          </div>
          <div className="flex justify-between text-lg font-black mt-2 pt-2 border-t border-dashed">
            <span>Total</span>
            <span className="text-primary">{total.toLocaleString()} FCFA</span>
          </div>
        </div>
        <Button 
          className="w-full h-14 rounded-2xl bg-primary text-lg font-bold shadow-lg shadow-primary/20"
          onClick={() => navigate('/checkout')}
        >
          Commander
        </Button>
      </div>
    </div>
  );
};

export default Cart;
