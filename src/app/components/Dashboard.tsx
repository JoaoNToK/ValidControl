import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Package, AlertTriangle, Gift, TrendingUp } from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line 
} from "recharts";

const statsData = [
  {
    title: "Produtos Monitorados",
    value: "1,234",
    change: "+12% este mês",
    icon: Package,
    color: "text-blue-500",
  },
  {
    title: "Próximos do Vencimento",
    value: "87",
    change: "Próximos 7 dias",
    icon: AlertTriangle,
    color: "text-yellow-500",
  },
  {
    title: "Doações Realizadas",
    value: "456",
    change: "+23% este mês",
    icon: Gift,
    color: "text-green-500",
  },
  {
    title: "Taxa de Aproveitamento",
    value: "94%",
    change: "+5% este mês",
    icon: TrendingUp,
    color: "text-purple-500",
  },
];

const weeklyData = [
  { day: "Seg", produtos: 45, doacoes: 12 },
  { day: "Ter", produtos: 52, doacoes: 18 },
  { day: "Qua", produtos: 38, doacoes: 15 },
  { day: "Qui", produtos: 61, doacoes: 22 },
  { day: "Sex", produtos: 55, doacoes: 19 },
  { day: "Sáb", produtos: 42, doacoes: 16 },
  { day: "Dom", produtos: 35, doacoes: 11 },
];

const recentActivities = [
  {
    id: 1,
    type: "edit",
    description: "Produto 'Leite Integral 1L' atualizado",
    timestamp: "Há 5 minutos",
    user: "Ana Silva",
  },
  {
    id: 2,
    type: "analysis",
    description: "Análise automática identificou 12 produtos próximos ao vencimento",
    timestamp: "Há 15 minutos",
    user: "Sistema",
  },
  {
    id: 3,
    type: "donation",
    description: "Loja 'Mercado Bom Preço' inscrita para 8 produtos",
    timestamp: "Há 1 hora",
    user: "Mercado Bom Preço",
  },
  {
    id: 4,
    type: "edit",
    description: "Lote de iogurtes adicionado ao sistema",
    timestamp: "Há 2 horas",
    user: "João Santos",
  },
  {
    id: 5,
    type: "donation",
    description: "Doação confirmada: 15 produtos para 'Instituto Esperança'",
    timestamp: "Há 3 horas",
    user: "Maria Costa",
  },
];

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2">Dashboard</h2>
        <p className="text-muted-foreground">
          Visão geral do controle de validade e doações
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statsData.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">{stat.title}</CardTitle>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.change}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Produtos por Dia</CardTitle>
            <CardDescription>Últimos 7 dias</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="day" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))' 
                  }} 
                />
                <Bar dataKey="produtos" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Doações por Dia</CardTitle>
            <CardDescription>Últimos 7 dias</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="day" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))' 
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="doacoes" 
                  stroke="hsl(var(--chart-2))" 
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--chart-2))" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <CardTitle>Atividades Recentes</CardTitle>
          <CardDescription>Últimas análises e edições no sistema</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-4 rounded-lg border border-border p-4 transition-colors hover:bg-accent"
              >
                <div
                  className={`mt-0.5 h-2 w-2 rounded-full ${
                    activity.type === "edit"
                      ? "bg-blue-500"
                      : activity.type === "analysis"
                      ? "bg-yellow-500"
                      : "bg-green-500"
                  }`}
                />
                <div className="flex-1 space-y-1">
                  <p className="text-sm text-foreground">{activity.description}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{activity.user}</span>
                    <span>•</span>
                    <span>{activity.timestamp}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
