import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { 
  LayoutDashboard, 
  Package, 
  TrendingUp, 
  Plus, 
  Search, 
  ChevronLeft,
  Store,
  Settings,
  AlertTriangle
} from 'lucide-react';
import { toast } from 'sonner';

const BreederHome = () => {
  const { products, user } = useApp();
  const breederProducts = products.filter(p => p.breederId === 'breeder1'); // Filter for current breeder
  
  const stats = [
    { label: 'Ventes du mois', value: '450,000 FCFA', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Commandes actives', value: '12', icon: Package, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Produits en ligne', value: breederProducts.length.toString(), icon: Store, color: 'text-orange-600', bg: 'bg-orange-100' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold">Tableau de bord</h2>
        <p className="text-sm text-muted-foreground">Bienvenue sur votre espace éleveur, {user?.name}</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, i) => (
          <Card key={i} className={`border-none shadow-sm ${i === 0 ? 'col-span-2' : ''}`}>
            <CardContent className="p-4 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
                <stat.icon size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">{stat.label}</span>
                <span className="text-lg font-black">{stat.value}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Stock Alert */}
      <div className="bg-orange-50 border border-orange-100 p-4 rounded-2xl flex items-start gap-3">
        <AlertTriangle className="text-orange-600 shrink-0" size={20} />
        <div className="flex flex-col gap-1">
          <span className="text-sm font-bold text-orange-900">Alerte Stock Faible</span>
          <p className="text-xs text-orange-800/80">
            3 produits sont presque en rupture de stock. Pensez à mettre à jour vos quantités.
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold">Mes Produits</h3>
          <Button size="sm" className="h-8 rounded-lg bg-primary gap-1">
            <Plus size={16} /> Ajouter
          </Button>
        </div>
        
        <div className="flex flex-col gap-3">
          {breederProducts.map(p => (
            <Card key={p.id} className="border-none shadow-sm overflow-hidden">
              <CardContent className="p-3 flex gap-3">
                <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col justify-between flex-1 py-0.5">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-sm line-clamp-1">{p.name}</h4>
                    <Badge variant={p.stock > 10 ? 'outline' : 'destructive'} className="text-[10px] h-5">
                      Stock: {p.stock}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-primary">{p.price.toLocaleString()} FCFA</span>
                    <Button variant="ghost" size="sm" className="h-6 text-[10px] font-bold">Modifier</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

const BreederDashboard = () => {
  const navigate = useNavigate();
  const { setRole } = useApp();

  return (
    <div className="flex flex-col max-w-md mx-auto min-h-screen bg-muted/20 pb-20">
      {/* Top Bar */}
      <div className="bg-white border-b border-border p-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => { setRole('client'); navigate('/'); }}>
            <ChevronLeft size={24} />
          </Button>
          <span className="font-black text-primary flex items-center gap-2">
            <Store size={20} />
            KING FARM <span className="text-xs font-medium text-muted-foreground">Vendeur</span>
          </span>
        </div>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Settings size={20} />
        </Button>
      </div>

      <div className="p-4">
        <Routes>
          <Route path="/" element={<BreederHome />} />
          <Route path="/products" element={<div>Gestion des produits</div>} />
          <Route path="/orders" element={<div>Gestion des commandes</div>} />
        </Routes>
      </div>

      {/* Bottom Nav for Breeder */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border px-8 py-3 flex justify-between items-center z-50 md:hidden">
        <Link to="/breeder" className="flex flex-col items-center gap-1 text-primary">
          <LayoutDashboard size={24} />
          <span className="text-[10px] font-bold">Dashboard</span>
        </Link>
        <Link to="/breeder/products" className="flex flex-col items-center gap-1 text-muted-foreground">
          <Package size={24} />
          <span className="text-[10px] font-bold">Produits</span>
        </Link>
        <Link to="/breeder/orders" className="flex flex-col items-center gap-1 text-muted-foreground">
          <TrendingUp size={24} />
          <span className="text-[10px] font-bold">Ventes</span>
        </Link>
      </nav>
    </div>
  );
};

export default BreederDashboard;
