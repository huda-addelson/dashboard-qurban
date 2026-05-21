"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BarChart3,
  Download,
  TrendingUp,
  Users,
  QrCode,
  Heart,
  MapPin,
  Calendar,
} from "lucide-react";
import { dashboardStats, qrScanChartData, animalTypeDistribution, regionalStats } from "@/lib/mock-data";
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const monthlyData = [
  { month: "Jan", qurban: 45, farmers: 12 },
  { month: "Feb", qurban: 52, farmers: 15 },
  { month: "Mar", qurban: 61, farmers: 18 },
  { month: "Apr", qurban: 78, farmers: 22 },
  { month: "May", qurban: 89, farmers: 28 },
  { month: "Jun", qurban: 156, farmers: 45 },
];

const satisfactionData = [
  { name: "Very Satisfied", value: 65, fill: "hsl(var(--chart-1))" },
  { name: "Satisfied", value: 25, fill: "hsl(var(--chart-2))" },
  { name: "Neutral", value: 8, fill: "hsl(var(--chart-3))" },
  { name: "Unsatisfied", value: 2, fill: "hsl(var(--chart-4))" },
];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Reports & Analytics</h1>
          <p className="text-muted-foreground">
            Comprehensive analytics and insights for qurban operations
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calendar className="mr-2 h-4 w-4" />
            Date Range
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Daily QR Scans</p>
                <p className="text-3xl font-bold">{dashboardStats.qrScansToday}</p>
                <p className="text-xs text-emerald-500 flex items-center mt-1">
                  <TrendingUp className="mr-1 h-3 w-3" />
                  +12% from yesterday
                </p>
              </div>
              <div className="rounded-lg bg-primary/10 p-3">
                <QrCode className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Farmers</p>
                <p className="text-3xl font-bold">{dashboardStats.totalFarmers}</p>
                <p className="text-xs text-emerald-500 flex items-center mt-1">
                  <TrendingUp className="mr-1 h-3 w-3" />
                  +5 this month
                </p>
              </div>
              <div className="rounded-lg bg-blue-500/10 p-3">
                <Users className="h-6 w-6 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Completion Rate</p>
                <p className="text-3xl font-bold">{dashboardStats.distributionProgress}%</p>
                <p className="text-xs text-emerald-500 flex items-center mt-1">
                  <TrendingUp className="mr-1 h-3 w-3" />
                  On track
                </p>
              </div>
              <div className="rounded-lg bg-emerald-500/10 p-3">
                <BarChart3 className="h-6 w-6 text-emerald-500" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
                <p className="text-3xl font-bold">{dashboardStats.satisfactionRate}%</p>
                <p className="text-xs text-emerald-500 flex items-center mt-1">
                  <Heart className="mr-1 h-3 w-3" />
                  Excellent
                </p>
              </div>
              <div className="rounded-lg bg-pink-500/10 p-3">
                <Heart className="h-6 w-6 text-pink-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* QR Scan Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">QR Scan Activity</CardTitle>
            <CardDescription>Weekly scan activity breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={qrScanChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="day"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="scans" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Monthly Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Monthly Growth</CardTitle>
            <CardDescription>Qurban registrations and farmer growth</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="month"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="qurban"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--primary))" }}
                />
                <Line
                  type="monotone"
                  dataKey="farmers"
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--chart-2))" }}
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 flex justify-center gap-6">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-primary" />
                <span className="text-sm text-muted-foreground">Qurban</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full" style={{ backgroundColor: "hsl(var(--chart-2))" }} />
                <span className="text-sm text-muted-foreground">Farmers</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Animal Type Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Animal Types</CardTitle>
            <CardDescription>Distribution by animal type</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={animalTypeDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="count"
                >
                  {animalTypeDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {animalTypeDistribution.map((item) => (
                <div key={item.type} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: item.fill }}
                    />
                    <span className="text-sm">{item.type}</span>
                  </div>
                  <span className="text-sm font-medium">{item.count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* User Satisfaction */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">User Satisfaction</CardTitle>
            <CardDescription>Based on user feedback</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={satisfactionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {satisfactionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {satisfactionData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: item.fill }}
                    />
                    <span className="text-sm">{item.name}</span>
                  </div>
                  <span className="text-sm font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Regional Statistics */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Regional Statistics</CardTitle>
            <CardDescription>Qurban distribution by region</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {regionalStats.map((region) => (
                <div key={region.region} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{region.region}</span>
                    </div>
                    <Badge variant="secondary">{region.count}</Badge>
                  </div>
                  <div className="h-2 rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{
                        width: `${(region.count / Math.max(...regionalStats.map((r) => r.count))) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Health Validation Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Health Validation Statistics</CardTitle>
          <CardDescription>Overview of health and syariah validation records</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { type: "Dental Age", approved: 45, pending: 3 },
              { type: "Veterinary", approved: 42, pending: 5 },
              { type: "PMK-Free", approved: 48, pending: 2 },
              { type: "Health Check", approved: 40, pending: 8 },
              { type: "Syariah", approved: 38, pending: 10 },
            ].map((stat) => (
              <div
                key={stat.type}
                className="rounded-lg border border-border p-4 text-center"
              >
                <p className="text-sm text-muted-foreground">{stat.type}</p>
                <p className="text-2xl font-bold text-primary mt-1">{stat.approved}</p>
                <p className="text-xs text-muted-foreground">
                  {stat.pending} pending
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
