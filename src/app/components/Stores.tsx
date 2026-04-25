import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Label } from "./ui/label";
import { Plus, Search, Store, MapPin, Phone, Mail } from "lucide-react";

interface StoreData {
  id: number;
  name: string;
  type: "market" | "ngo" | "institution";
  address: string;
  phone: string;
  email: string;
  registeredDate: string;
  totalDonations: number;
  status: "active" | "inactive";
}

const mockStores: StoreData[] = [
  {
    id: 1,
    name: "Mercado Bom Preço",
    type: "market",
    address: "Rua das Flores, 123 - Centro",
    phone: "(11) 98765-4321",
    email: "contato@mercadobompreco.com",
    registeredDate: "2026-01-15",
    totalDonations: 45,
    status: "active",
  },
  {
    id: 2,
    name: "Instituto Esperança",
    type: "ngo",
    address: "Av. Principal, 456 - Jardim Alegre",
    phone: "(11) 98765-1234",
    email: "instituto@esperanca.org",
    registeredDate: "2026-02-10",
    totalDonations: 78,
    status: "active",
  },
  {
    id: 3,
    name: "Lar dos Idosos",
    type: "institution",
    address: "Rua da Paz, 789 - Vila Nova",
    phone: "(11) 98765-5678",
    email: "contato@lardosidosos.org",
    registeredDate: "2026-01-20",
    totalDonations: 34,
    status: "active",
  },
  {
    id: 4,
    name: "ONG Alimentar",
    type: "ngo",
    address: "Rua do Bem, 321 - São Pedro",
    phone: "(11) 98765-9876",
    email: "contato@ongalimentar.org",
    registeredDate: "2026-03-05",
    totalDonations: 23,
    status: "active",
  },
  {
    id: 5,
    name: "Casa de Apoio São José",
    type: "institution",
    address: "Av. da Solidariedade, 567 - Centro",
    phone: "(11) 98765-4567",
    email: "casa@saojose.org",
    registeredDate: "2026-02-28",
    totalDonations: 56,
    status: "active",
  },
];

export function Stores() {
  const [stores] = useState<StoreData[]>(mockStores);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredStores = stores.filter((store) =>
    store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    store.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "market":
        return <Badge variant="secondary">Mercado</Badge>;
      case "ngo":
        return <Badge className="bg-green-500 text-white">ONG</Badge>;
      case "institution":
        return <Badge className="bg-blue-500 text-white">Instituição</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="mb-2">Lojas e Instituições</h2>
          <p className="text-muted-foreground">
            Gerencie as lojas e instituições cadastradas no sistema
          </p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Cadastrar Loja/Instituição
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Cadastrar Nova Loja/Instituição</DialogTitle>
              <DialogDescription>
                Preencha os dados para cadastrar no sistema
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="storeName">Nome</Label>
                <Input id="storeName" placeholder="Ex: Mercado Bom Preço" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="storeType">Tipo</Label>
                <select 
                  id="storeType" 
                  className="w-full rounded-md border border-input bg-background px-3 py-2"
                >
                  <option value="market">Mercado</option>
                  <option value="ngo">ONG</option>
                  <option value="institution">Instituição</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Endereço</Label>
                <Input id="address" placeholder="Rua, número - bairro" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefone</Label>
                  <Input id="phone" placeholder="(11) 98765-4321" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <Input id="email" type="email" placeholder="contato@exemplo.com" />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={() => setIsDialogOpen(false)}>Cadastrar</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Buscar lojas ou instituições..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Stores Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredStores.map((store) => (
          <Card key={store.id} className="hover:bg-accent/50 transition-colors">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <Store className="h-5 w-5 text-primary" />
                  <CardTitle className="text-base">{store.name}</CardTitle>
                </div>
                {getTypeBadge(store.type)}
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                <span className="text-muted-foreground">{store.address}</span>
              </div>
              
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{store.phone}</span>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{store.email}</span>
              </div>

              <div className="pt-2 border-t border-border">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Total de doações:</span>
                  <span className="font-medium text-primary">{store.totalDonations}</span>
                </div>
              </div>
              
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1">
                  Ver Histórico
                </Button>
                <Button size="sm" className="flex-1">
                  Ver Detalhes
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
