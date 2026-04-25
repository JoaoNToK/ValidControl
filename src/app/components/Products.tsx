import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Label } from "./ui/label";
import { Plus, Search, Calendar, Package2, AlertCircle } from "lucide-react";
import { format, differenceInDays } from "date-fns";
import { ptBR } from "date-fns/locale";

interface Product {
  id: number;
  name: string;
  category: string;
  quantity: number;
  expiryDate: string;
  addedDate: string;
  status: "ok" | "warning" | "critical";
}

const mockProducts: Product[] = [
  {
    id: 1,
    name: "Leite Integral 1L",
    category: "Laticínios",
    quantity: 45,
    expiryDate: "2026-03-25",
    addedDate: "2026-03-01",
    status: "warning",
  },
  {
    id: 2,
    name: "Iogurte Natural",
    category: "Laticínios",
    quantity: 30,
    expiryDate: "2026-03-21",
    addedDate: "2026-03-10",
    status: "critical",
  },
  {
    id: 3,
    name: "Pão Integral",
    category: "Padaria",
    quantity: 20,
    expiryDate: "2026-04-15",
    addedDate: "2026-03-15",
    status: "ok",
  },
  {
    id: 4,
    name: "Queijo Minas",
    category: "Laticínios",
    quantity: 15,
    expiryDate: "2026-03-28",
    addedDate: "2026-03-05",
    status: "ok",
  },
  {
    id: 5,
    name: "Presunto Fatiado",
    category: "Frios",
    quantity: 25,
    expiryDate: "2026-03-22",
    addedDate: "2026-03-08",
    status: "warning",
  },
];

export function Products() {
  const [products] = useState<Product[]>(mockProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getDaysUntilExpiry = (expiryDate: string) => {
    return differenceInDays(new Date(expiryDate), new Date());
  };

  const getStatusBadge = (status: string, expiryDate: string) => {
    const days = getDaysUntilExpiry(expiryDate);
    
    if (status === "critical") {
      return <Badge variant="destructive">Vence em {days} dias</Badge>;
    } else if (status === "warning") {
      return <Badge className="bg-yellow-500 text-white">Vence em {days} dias</Badge>;
    }
    return <Badge variant="secondary">Vence em {days} dias</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="mb-2">Produtos</h2>
          <p className="text-muted-foreground">
            Gerencie os produtos e suas validades
          </p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Adicionar Produto
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Adicionar Novo Produto</DialogTitle>
              <DialogDescription>
                Preencha os dados do produto para adicionar ao sistema
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome do Produto</Label>
                <Input id="name" placeholder="Ex: Leite Integral 1L" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Categoria</Label>
                <Input id="category" placeholder="Ex: Laticínios" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantidade</Label>
                  <Input id="quantity" type="number" placeholder="0" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expiry">Data de Validade</Label>
                  <Input id="expiry" type="date" />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={() => setIsDialogOpen(false)}>Adicionar</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Buscar produtos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Products Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <Card key={product.id} className="hover:bg-accent/50 transition-colors">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <Package2 className="h-5 w-5 text-primary" />
                  <CardTitle className="text-base">{product.name}</CardTitle>
                </div>
                {product.status === "critical" && (
                  <AlertCircle className="h-5 w-5 text-destructive" />
                )}
              </div>
              <CardDescription>{product.category}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Quantidade:</span>
                <span className="font-medium">{product.quantity} unidades</span>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Validade:</span>
                <span className="font-medium">
                  {format(new Date(product.expiryDate), "dd/MM/yyyy", { locale: ptBR })}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Adicionado em:</span>
                <span className="font-medium">
                  {format(new Date(product.addedDate), "dd/MM/yyyy", { locale: ptBR })}
                </span>
              </div>

              <div className="pt-2">
                {getStatusBadge(product.status, product.expiryDate)}
              </div>
              
              {(product.status === "warning" || product.status === "critical") && (
                <Button className="w-full mt-2" variant="outline" size="sm">
                  Disponibilizar para Doação
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
