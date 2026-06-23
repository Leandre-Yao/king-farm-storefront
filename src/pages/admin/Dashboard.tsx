import { Routes, Route, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { 
  Shield, 
  Users, 
  ShoppingBag, 
  BarChart3, 
  ChevronLeft,
  FileText,
  CheckCircle2,
  XCircle,
  AlertCircle
} from 'lucide-react';

const AdminHome = () => {
  const { products, orders } = useApp();
  
  const stats = [
    { label: 'C.A. Global', value: '2,840,000 FCFA', icon: BarChart3, color: 'text-primary' },
    { label: 'Total Commandes', value: '154', icon: ShoppingBag, color: 'text-blue-600' },
    { label: 'Éleveurs Actifs', value: '12', icon: Users, color: 'text-orange-600' },
    { label: 'Produits', value: products.length.toString(), icon: Shield, color: 'text-green-600' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold">Administration</h2>
        <p className="text-sm text-muted-foreground">Vue d'ensemble de la plateforme</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-sm">
            <CardContent className="p-4 flex flex-col gap-2">
              <div className={`${stat.color}`}>
                <stat.icon size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">{stat.label}</span>
                <span className="text-lg font-black">{stat.value}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Seller Validation Queue */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold flex items-center gap-2">
            Attente de validation
            <Badge className="bg-orange-500 text-white h-5 px-1.5 rounded-full">3</Badge>
          </h3>
          <Button variant="link" size="sm" className="text-primary text-xs font-bold">Voir tout</Button>
        </div>
        
        <div className="flex flex-col gap-3">
          {[
            { name: 'Ferme Kouassi', type: 'Lapins & Volailles', location: 'Yamoussoukro' },
            { name: 'Élevage du Nord', type: 'Bœufs & Moutons', location: 'Korhogo' },
          ].map((seller, i) => (
            <Card key={i} className="border-none shadow-sm">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-bold text-muted-foreground">
                    {seller.name.charAt(0)}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-sm">{seller.name}</span>
                    <span className="text-[10px] text-muted-foreground">{seller.type} • {seller.location}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" className="h-8 w-8 rounded-full border-green-200 text-green-600">
                    <CheckCircle2 size={16} />
                  </Button>
                  <Button variant="outline" size="icon" className="h-8 w-8 rounded-full border-red-200 text-red-600">
                    <XCircle size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Recent Global Activity */}
      <section>
        <h3 className="font-bold mb-4">Dernières Activités</h3>
        <Card className="border-none shadow-sm">
          <CardContent className="p-0">
            {[
              { text: "Nouvelle commande de Jean D. (Abidjan)", time: "il y a 5 min", icon: ShoppingBag, color: "text-blue-600" },
              { text: "Paiement reçu de 45,000 FCFA", time: "il y a 12 min", icon: CheckCircle2, color: "text-green-600" },
              { text: "Alerte stock: Viande fumée (Ferme King)", time: "il y a 45 min", icon: AlertCircle, color: "text-orange-600" },
            ].map((activity, i) => (
              <div key={i} className={`p-4 flex gap-4 items-center ${i < 2 ? 'border-b border-muted' : ''}`}>
                <div className={activity.color}>
                  <activity.icon size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{activity.text}</span>
                  <span className="text-[10px] text-muted-foreground">{activity.time}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { setRole } = useApp();

  return (
    <div className="flex flex-col max-w-md mx-auto min-h-screen bg-muted/20 pb-20">
      {/* Top Bar */}
      <div className="bg-primary p-4 flex items-center justify-between sticky top-0 z-50 text-white">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" onClick={() => { setRole('client'); navigate('/'); }}>
            <ChevronLeft size={24} />
          </Button>
          <span className="font-black flex items-center gap-2">
            <Shield size={20} className="text-accent" />
            ADMIN <span className="text-xs font-normal opacity-70">KING FARM</span>
          </span>
        </div>
        <div className="w-8 h-8 rounded-full bg-white/20 border border-white/30 flex items-center justify-center overflow-hidden">
          <Users size={16} />
        </div>
      </div>

      <div className="p-4">
        <Routes>
          <Route path="/" element={<AdminHome />} />
          <Route path="/sellers" element={<div>Gestion des vendeurs</div>} />
          <Route path="/content" element={<div>Gestion du contenu</div>} />
        </Routes>
      </div>

      {/* Admin Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border px-8 py-3 flex justify-between items-center z-50 md:hidden">
        <Button variant="ghost" className="flex flex-col items-center gap-1 h-auto py-0 text-primary">
          <BarChart3 size={24} />
          <span className="text-[10px] font-bold">Dashboard</span>
        </Button>
        <Button variant="ghost" className="flex flex-col items-center gap-1 h-auto py-0 text-muted-foreground">
          <Users size={24} />
          <span className="text-[10px] font-bold">Vendeurs</span>
        </Button>
        <Button variant="ghost" className="flex flex-col items-center gap-1 h-auto py-0 text-muted-foreground">
          <FileText size={24} />
          <span className="text-[10px] font-bold">Contenu</span>
        </Button>
      </nav>
    </div>
  );
};

export default AdminDashboard;
