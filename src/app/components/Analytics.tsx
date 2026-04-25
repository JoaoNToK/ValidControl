import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend
} from "recharts";
import { TrendingUp, Package, Gift, AlertTriangle } from "lucide-react";

const monthlyData = [
  { month: "Set", produtos: 234, doacoes: 89, desperdicados: 12 },
  { month: "Out", produtos: 312, doacoes: 124, desperdicados: 8 },
  { month: "Nov", produtos: 289, doacoes: 156, desperdicados: 5 },
  { month: "Dez", produtos: 401, doacoes: 198, desperdicados: 7 },
  { month: "Jan", produtos: 378, doacoes: 234, desperdicados: 4 },
  { month: "Fev", produtos: 445, doacoes: 267, desperdicados: 6 },
  { month: "Mar", produtos: 512, doacoes: 312, desperdicados: 3 },
];

const categoryData = [
  { name: "Laticínios", value: 345, color: "hsl(var(--chart-1))" },
  { name: "Padaria", value: 234, color: "hsl(var(--chart-2))" },
  { name: "Frios", value: 189, color: "hsl(var(--chart-3))" },
  { name: "Frutas", value: 156, color: "hsl(var(--chart-4))" },
  { name: "Outros", value: 123, color: "hsl(var(--chart-5))" },
];

const efficiencyData = [
  { month: "Set", taxa: 82 },
  { month: "Out", taxa: 87 },
  { month: "Nov", taxa: 91 },
  { month: "Dez", taxa: 89 },
  { month: "Jan", taxa: 93 },
  { month: "Fev", taxa: 95 },
  { month: "Mar", taxa: 94 },
];

const topStores = [
  { name: "Instituto Esperança", donations: 78, trend: "+12%" },
  { name: "Casa de Apoio São José", donations: 56, trend: "+8%" },
  { name: "Mercado Bom Preço", donations: 45, trend: "+15%" },
  { name: "Lar dos Idosos", donations: 34, trend: "+5%" },
  { name: "ONG Alimentar", donations: 23, trend: "+20%" },
];

export function Analytics() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2">Analytics</h2>
        <p className="text-muted-foreground">
          Análises detalhadas e estatísticas do sistema
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Taxa de Aproveitamento</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94%</div>
            <p className="text-xs text-muted-foreground">+5% vs mês anterior</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Produtos</CardTitle>
            <Package className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,234</div>
            <p className="text-xs text-muted-foreground">+180 este mês</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Doações</CardTitle>
            <Gift className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">456</div>
            <p className="text-xs text-muted-foreground">+85 este mês</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Desperdiçados</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">73</div>
            <p className="text-xs text-muted-foreground">-12 vs mês anterior</p>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Trends */}
      <Card>
        <CardHeader>
          <CardTitle>Tendências Mensais</CardTitle>
          <CardDescription>Últimos 7 meses</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="month" className="text-xs" />
              <YAxis className="text-xs" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))', 
                  border: '1px solid hsl(var(--border))' 
                }} 
              />
              <Legend />
              <Bar dataKey="produtos" fill="hsl(var(--chart-1))" name="Produtos" radius={[4, 4, 0, 0]} />
              <Bar dataKey="doacoes" fill="hsl(var(--chart-2))" name="Doações" radius={[4, 4, 0, 0]} />
              <Bar dataKey="desperdicados" fill="hsl(var(--chart-5))" name="Desperdiçados" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Category Distribution & Efficiency */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Distribuição por Categoria</CardTitle>
            <CardDescription>Total de produtos por categoria</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))' 
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Taxa de Eficiência</CardTitle>
            <CardDescription>Evolução mensal da taxa de aproveitamento</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={efficiencyData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))' 
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="taxa" 
                  stroke="hsl(var(--chart-2))" 
                  strokeWidth={3}
                  dot={{ fill: "hsl(var(--chart-2))", r: 4 }}
                  name="Taxa (%)"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top Stores */}
      <Card>
        <CardHeader>
          <CardTitle>Lojas/Instituições Mais Ativas</CardTitle>
          <CardDescription>Ranking por número de doações recebidas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topStores.map((store, index) => (
              <div
                key={store.name}
                className="flex items-center justify-between rounded-lg border border-border p-4 hover:bg-accent transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium">{store.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {store.donations} doações recebidas
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-green-500">{store.trend}</p>
                  <p className="text-xs text-muted-foreground">vs mês anterior</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}