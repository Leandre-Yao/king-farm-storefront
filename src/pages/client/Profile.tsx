import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { ChevronRight, User, Settings, Shield, Store, LogOut, MapPin, Phone, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const Profile = () => {
  const { user, role, setRole } = useApp();
  const navigate = useNavigate();

  const handleRoleSwitch = (newRole: 'client' | 'breeder' | 'admin') => {
    setRole(newRole);
    toast.success(`Mode ${newRole === 'client' ? 'Client' : newRole === 'breeder' ? 'Éleveur' : 'Admin'} activé`);
    if (newRole === 'breeder') navigate('/breeder');
    if (newRole === 'admin') navigate('/admin');
  };

  return (
    <div className="flex flex-col max-w-md mx-auto min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-primary p-8 pt-12 rounded-b-[40px] flex flex-col items-center gap-4 text-white">
        <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border-4 border-white/30 overflow-hidden">
          <User size={48} />
        </div>
        <div className="text-center">
          <h2 className="text-xl font-bold">{user?.name}</h2>
          <p className="text-sm opacity-80">{user?.email}</p>
        </div>
      </div>

      <div className="p-4 flex flex-col gap-6 -mt-6">
        {/* User Info */}
        <Card className="border-none shadow-sm rounded-2xl">
          <CardContent className="p-4 flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <MapPin size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Adresse</span>
                <span className="text-sm font-semibold">{user?.address}, {user?.city}</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Phone size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Téléphone</span>
                <span className="text-sm font-semibold">{user?.phone}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Prototype Controls (Switch Roles) */}
        <section className="flex flex-col gap-3">
          <h3 className="text-xs font-bold text-muted-foreground uppercase px-2">Espaces Spécialisés</h3>
          <div className="flex flex-col gap-2">
            <Button 
              variant="outline" 
              className={`h-16 justify-between rounded-2xl border-none shadow-sm bg-white ${role === 'breeder' ? 'ring-2 ring-primary' : ''}`}
              onClick={() => handleRoleSwitch('breeder')}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
                  <Store size={20} />
                </div>
                <div className="flex flex-col items-start text-left">
                  <span className="font-bold text-sm">Espace Éleveur</span>
                  <span className="text-[10px] text-muted-foreground">Gérer ma ferme et mes ventes</span>
                </div>
              </div>
              <ChevronRight size={18} className="text-muted-foreground" />
            </Button>

            <Button 
              variant="outline" 
              className={`h-16 justify-between rounded-2xl border-none shadow-sm bg-white ${role === 'admin' ? 'ring-2 ring-primary' : ''}`}
              onClick={() => handleRoleSwitch('admin')}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                  <Shield size={20} />
                </div>
                <div className="flex flex-col items-start text-left">
                  <span className="font-bold text-sm">Administration</span>
                  <span className="text-[10px] text-muted-foreground">Gestion globale King Farm</span>
                </div>
              </div>
              <ChevronRight size={18} className="text-muted-foreground" />
            </Button>
          </div>
        </section>

        {/* Menu */}
        <section className="flex flex-col gap-2">
          <h3 className="text-xs font-bold text-muted-foreground uppercase px-2">Paramètres</h3>
          <Card className="border-none shadow-sm rounded-2xl overflow-hidden">
            <CardContent className="p-0">
              <Button variant="ghost" className="w-full h-14 justify-between px-4 rounded-none border-b border-muted">
                <div className="flex items-center gap-3">
                  <Settings size={20} className="text-muted-foreground" />
                  <span className="text-sm font-medium">Paramètres du compte</span>
                </div>
                <ChevronRight size={18} className="text-muted-foreground" />
              </Button>
              <Button variant="ghost" className="w-full h-14 justify-between px-4 rounded-none text-destructive hover:text-destructive hover:bg-red-50">
                <div className="flex items-center gap-3">
                  <LogOut size={20} />
                  <span className="text-sm font-medium">Déconnexion</span>
                </div>
              </Button>
            </CardContent>
          </Card>
        </section>

        <p className="text-center text-[10px] text-muted-foreground py-4">
          King Farm App v1.0.0
        </p>
      </div>
    </div>
  );
};

export default Profile;
