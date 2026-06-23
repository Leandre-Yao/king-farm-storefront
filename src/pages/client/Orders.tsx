import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { ChevronLeft, Package, Clock, CheckCircle2, Truck, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const statusMap = {
  pending: { label: 'En attente', color: 'bg-yellow-500', icon: Clock },
  confirmed: { label: 'Confirmée', color: 'bg-blue-500', icon: CheckCircle2 },
  preparing: { label: 'En préparation', color: 'bg-purple-500', icon: Package },
  shipped: { label: 'Expédiée', color: 'bg-indigo-500', icon: Truck },
  delivered: { label: 'Livrée', color: 'bg-green-500', icon: CheckCircle2 },
  cancelled: { label: 'Annulée', color: 'bg-red-500', icon: AlertCircle },
};

const Orders = () => {
  const { orders } = useApp();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col max-w-md mx-auto min-h-screen">
      <div className="flex items-center gap-4 p-4 sticky top-0 bg-background z-30">
        <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
          <ChevronLeft size={24} />
        </Button>
        <h1 className="text-xl font-bold">Mes Commandes</h1>
      </div>

      <div className="flex flex-col gap-4 p-4">
        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground text-center">
            <Package size={64} className="mb-4 opacity-20" />
            <p className="mb-4">Vous n'avez pas encore de commande.</p>
            <Button variant="outline" onClick={() => navigate('/shop')}>Boutique</Button>
          </div>
        ) : (
          orders.map((order) => {
            const status = statusMap[order.status];
            return (
              <Card key={order.id} className="overflow-hidden border-none shadow-sm">
                <CardContent className="p-4 flex flex-col gap-3">
                  <div className="flex justify-between items-start">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-muted-foreground">#{order.id}</span>
                      <span className="text-xs text-muted-foreground">{new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>
                    <Badge className={`${status.color} text-white`}>
                      <status.icon size={12} className="mr-1" />
                      {status.label}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-2 overflow-x-auto py-2">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="w-12 h-12 rounded-lg bg-muted shrink-0 overflow-hidden border border-border">
                        <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-3 border-t border-border">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-muted-foreground">Montant Total</span>
                      <span className="font-bold text-primary">{order.total.toLocaleString()} FCFA</span>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-lg h-8 text-xs">
                      Détails
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Orders;
