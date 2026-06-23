import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { RadioGroup, RadioGroupItem } from '../../components/ui/radio-group';
import { Card, CardContent } from '../../components/ui/card';
import { ChevronLeft, MapPin, CreditCard, Truck, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const Checkout = () => {
  const { cart, user, addOrder } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const [shippingInfo, setShippingInfo] = useState({
    address: user?.address || '',
    city: user?.city || 'Abidjan',
    details: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<'orange' | 'mtn' | 'moov' | 'wave' | 'cod'>('orange');

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingFee = 2500;
  const total = subtotal + shippingFee;

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newOrder = {
      id: `ORD-${Math.floor(Math.random() * 100000)}`,
      userId: user?.id || 'guest',
      items: cart,
      total,
      status: 'pending' as const,
      createdAt: new Date().toISOString(),
      paymentMethod,
      address: shippingInfo.address,
      city: shippingInfo.city,
      shippingFee,
    };

    addOrder(newOrder);
    setIsProcessing(false);
    setStep(3); // Success step
  };

  if (step === 3) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6 max-w-md mx-auto text-center bg-white">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mb-6 text-green-600"
        >
          <CheckCircle2 size={64} />
        </motion.div>
        <h2 className="text-2xl font-bold mb-2">Commande confirmée !</h2>
        <p className="text-muted-foreground mb-8">
          Votre commande a été enregistrée avec succès. Vous recevrez une notification dès qu'elle sera en cours de préparation.
        </p>
        <div className="w-full flex flex-col gap-3">
          <Button onClick={() => navigate('/orders')} className="w-full h-12 rounded-xl bg-primary">
            Suivre ma commande
          </Button>
          <Button variant="outline" onClick={() => navigate('/')} className="w-full h-12 rounded-xl">
            Retour à l'accueil
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col max-w-md mx-auto min-h-screen pb-40">
      <div className="flex items-center gap-4 p-4 sticky top-0 bg-background z-30">
        <Button variant="ghost" size="icon" onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)}>
          <ChevronLeft size={24} />
        </Button>
        <h1 className="text-xl font-bold">Paiement</h1>
      </div>

      {/* Progress */}
      <div className="flex px-8 py-4 gap-2">
        <div className={`h-1.5 flex-1 rounded-full ${step >= 1 ? 'bg-primary' : 'bg-muted'}`} />
        <div className={`h-1.5 flex-1 rounded-full ${step >= 2 ? 'bg-primary' : 'bg-muted'}`} />
      </div>

      <div className="p-4 flex flex-col gap-6">
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-6"
            >
              <div className="flex items-center gap-2 text-primary font-bold">
                <MapPin size={20} />
                <h3>Adresse de livraison</h3>
              </div>
              
              <div className="flex flex-col gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">Ville</Label>
                  <select 
                    id="city"
                    className="flex h-12 w-full rounded-xl border border-input bg-white px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    value={shippingInfo.city}
                    onChange={(e) => setShippingInfo({...shippingInfo, city: e.target.value})}
                  >
                    <option>Abidjan</option>
                    <option>Bouaké</option>
                    <option>Yamoussoukro</option>
                    <option>Korhogo</option>
                    <option>San-Pédro</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="address">Quartier / Adresse précise</Label>
                  <Input 
                    id="address" 
                    placeholder="Ex: Cocody Angré 7ème Tranche" 
                    className="h-12 rounded-xl"
                    value={shippingInfo.address}
                    onChange={(e) => setShippingInfo({...shippingInfo, address: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="details">Indications complémentaires (Optionnel)</Label>
                  <Input 
                    id="details" 
                    placeholder="Ex: Maison bleue à côté de la pharmacie" 
                    className="h-12 rounded-xl"
                    value={shippingInfo.details}
                    onChange={(e) => setShippingInfo({...shippingInfo, details: e.target.value})}
                  />
                </div>
              </div>

              <div className="bg-muted/50 p-4 rounded-2xl flex items-center gap-3">
                <Truck className="text-primary" />
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground">Délai de livraison estimé</span>
                  <span className="font-bold text-sm">24h - 48h</span>
                </div>
              </div>

              <Button 
                onClick={() => setStep(2)} 
                className="w-full h-14 rounded-2xl bg-primary text-lg font-bold mt-4"
                disabled={!shippingInfo.address}
              >
                Continuer vers le paiement
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-6"
            >
              <div className="flex items-center gap-2 text-primary font-bold">
                <CreditCard size={20} />
                <h3>Méthode de paiement</h3>
              </div>

              <RadioGroup value={paymentMethod} onValueChange={(val: any) => setPaymentMethod(val)}>
                <div className="grid gap-3">
                  {[
                    { id: 'orange', name: 'Orange Money', color: 'bg-[#FF6600]' },
                    { id: 'mtn', name: 'MTN Mobile Money', color: 'bg-[#FFCC00]' },
                    { id: 'wave', name: 'Wave', color: 'bg-[#1DB9F0]' },
                    { id: 'moov', name: 'Moov Money', color: 'bg-[#005BAB]' },
                    { id: 'cod', name: 'Paiement à la livraison', color: 'bg-primary' },
                  ].map((method) => (
                    <Label
                      key={method.id}
                      htmlFor={method.id}
                      className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all cursor-pointer ${
                        paymentMethod === method.id ? 'border-primary bg-primary/5' : 'border-border'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg ${method.color} flex items-center justify-center text-white font-black text-[10px]`}>
                          {method.id.toUpperCase()}
                        </div>
                        <span className="font-bold">{method.name}</span>
                      </div>
                      <RadioGroupItem value={method.id} id={method.id} />
                    </Label>
                  ))}
                </div>
              </RadioGroup>

              <div className="flex flex-col gap-3 p-4 bg-muted/30 rounded-2xl">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total à payer</span>
                  <span className="font-black text-lg text-primary">{total.toLocaleString()} FCFA</span>
                </div>
              </div>

              <Button 
                onClick={handlePlaceOrder} 
                className="w-full h-14 rounded-2xl bg-primary text-lg font-bold mt-4"
                disabled={isProcessing}
              >
                {isProcessing ? 'Traitement en cours...' : 'Confirmer la commande'}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Summary sticky for step 1 */}
      {step === 1 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border p-6 z-40 md:hidden">
          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">Total</span>
              <span className="text-xl font-black text-primary">{total.toLocaleString()} FCFA</span>
            </div>
            <Button size="sm" variant="ghost" className="text-primary font-bold">Détails</Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
