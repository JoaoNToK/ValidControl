import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Gift, Store, Calendar, Package } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface DonationRequest {
  id: number;
  productName: string;
  quantity: number;
  expiryDate: string;
  store: string;
  status: "pending" | "accepted" | "completed";
  requestDate: string;
}

const mockDonations: DonationRequest[] = [
  {
    id: 1,
    productName: "Leite Integral 1L",
    quantity: 15,
    expiryDate: "2026-03-25",
    store: "Mercado Bom Preço",
    status: "pending",
    requestDate: "2026-03-19",
  },
  {
    id: 2,
    productName: "Iogurte Natural",
    quantity: 20,
    expiryDate: "2026-03-21",
    store: "Instituto Esperança",
    status: "accepted",
    requestDate: "2026-03-18",
  },
  {
    id: 3,
    productName: "Pão Integral",
    quantity: 10,
    expiryDate: "2026-04-15",
    store: "Lar dos Idosos",
    status: "completed",
    requestDate: "2026-03-15",
  },
  {
    id: 4,
    productName: "Presunto Fatiado",
    quantity: 12,
    expiryDate: "2026-03-22",
    store: "ONG Alimentar",
    status: "pending",
    requestDate: "2026-03-19",
  },
  {
    id: 5,
    productName: "Queijo Minas",
    quantity: 8,
    expiryDate: "2026-03-28",
    store: "Casa de Apoio São José",
    status: "accepted",
    requestDate: "2026-03-17",
  },
];

interface AvailableProduct {
  id: number;
  name: string;
  quantity: number;
  expiryDate: string;
  requests: number;
}

const availableProducts: AvailableProduct[] = [
  {
    id: 1,
    name: "Leite Integral 1L",
    quantity: 30,
    expiryDate: "2026-03-25",
    requests: 3,
  },
  {
    id: 2,
    name: "Iogurte Natural",
    quantity: 10,
    expiryDate: "2026-03-21",
    requests: 5,
  },
  {
    id: 3,
    name: "Presunto Fatiado",
    quantity: 13,
    expiryDate: "2026-03-22",
    requests: 2,
  },
];

export function Donations() {
  const [donations] = useState<DonationRequest[]>(mockDonations);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="secondary">Pendente</Badge>;
      case "accepted":
        return <Badge className="bg-blue-500 text-white">Aceito</Badge>;
      case "completed":
        return <Badge className="bg-green-500 text-white">Concluído</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2">Doações</h2>
        <p className="text-muted-foreground">
          Gerencie as solicitações de doação e produtos disponíveis
        </p>
      </div>

      {/* Available Products for Donation */}
      <Card>
        <CardHeader>
          <CardTitle>Produtos Disponíveis para Doação</CardTitle>
          <CardDescription>
            Produtos próximos ao vencimento que podem ser doados
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {availableProducts.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between rounded-lg border border-border p-4 hover:bg-accent transition-colors"
              >
                <div className="flex items-center gap-4">
                  <Gift className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{product.quantity} unidades disponíveis</span>
                      <span>•</span>
                      <span>Vence em {format(new Date(product.expiryDate), "dd/MM/yyyy", { locale: ptBR })}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="outline">{product.requests} solicitações</Badge>
                  <Button size="sm">Ver Solicitações</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Donation Requests */}
      <Card>
        <CardHeader>
          <CardTitle>Solicitações de Doação</CardTitle>
          <CardDescription>
            Lojas e instituições que solicitaram produtos
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {donations.map((donation) => (
              <div
                key={donation.id}
                className="rounded-lg border border-border p-4 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-primary" />
                      <p className="font-medium">{donation.productName}</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Store className="h-4 w-4" />
                      <span>{donation.store}</span>
                    </div>
                  </div>
                  {getStatusBadge(donation.status)}
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Quantidade</p>
                    <p className="font-medium">{donation.quantity} unidades</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Validade</p>
                    <p className="font-medium">
                      {format(new Date(donation.expiryDate), "dd/MM/yyyy", { locale: ptBR })}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Solicitado em</p>
                    <p className="font-medium">
                      {format(new Date(donation.requestDate), "dd/MM/yyyy", { locale: ptBR })}
                    </p>
                  </div>
                </div>

                {donation.status === "pending" && (
                  <div className="flex gap-2 pt-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      Recusar
                    </Button>
                    <Button size="sm" className="flex-1">
                      Aceitar Solicitação
                    </Button>
                  </div>
                )}

                {donation.status === "accepted" && (
                  <Button size="sm" className="w-full">
                    Marcar como Retirado
                  </Button>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
