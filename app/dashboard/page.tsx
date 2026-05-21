"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Package,
  Truck,
  CheckCircle,
  TrendingUp,
  QrCode,
  Users,
  ArrowUpRight,
  Activity,
  MapPin,
} from "lucide-react";
import {
  dashboardStats,
  qrScanChartData,
  animalTypeDistribution,
  notifications,
  qurbanAnimals,
  trackingEvents,
} from "@/lib/mock-data";
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import Link from "next/link";

const statCards = [
  {
    title: "Total Active Qurban",
    value: dashboardStats.totalActiveQurban,
    icon: Package,
    change: "+12%",
    changeType: "positive" as const,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "Animals in Delivery",
    value: dashboardStats.animalsInDelivery,
    icon: Truck,
    change: "+5%",
    changeType: "positive" as const,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
  },
  {
    title: "Completed Slaughter",
    value: dashboardStats.completedSlaughter,
    icon: CheckCircle,
    change: "+18%",
    changeType: "positive" as const,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
  },
  {
    title: "Distribution Progress",
    value: `${dashboardStats.distributionProgress}%`,
    icon: TrendingUp,
    change: "+8%",
    changeType: "positive" as const,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here&apos;s your qurban tracking overview.
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/qurban">
            <QrCode className="mr-2 h-4 w-4" />
            Register New Qurban
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <Card key={stat.title} className="relative overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={`rounded-lg p-2.5 ${stat.bgColor}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <Badge variant="secondary" className="text-xs">
                  <ArrowUpRight className="mr-1 h-3 w-3" />
                  {stat.change}
                </Badge>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-7">
        {/* QR Scan Activity Chart */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle className="text-lg">QR Scan Activity</CardTitle>
            <CardDescription>Daily QR code scans this week</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={qrScanChartData}>
                <XAxis
                  dataKey="day"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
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

        {/* Animal Distribution Pie Chart */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="text-lg">Animal Distribution</CardTitle>
            <CardDescription>By type this season</CardDescription>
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
            <div className="mt-4 flex justify-center gap-6">
              {animalTypeDistribution.map((item) => (
                <div key={item.type} className="flex items-center gap-2">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: item.fill }}
                  />
                  <span className="text-sm text-muted-foreground">
                    {item.type} ({item.count})
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Tracking Activity */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Recent Tracking</CardTitle>
              <CardDescription>Latest tracking updates</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/tracking">View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {trackingEvents.slice(0, 4).map((event) => (
                <div
                  key={event.id}
                  className="flex items-start gap-4 rounded-lg border border-border p-3"
                >
                  <div className="rounded-full bg-primary/10 p-2">
                    <MapPin className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">{event.status}</p>
                      <Badge variant="secondary" className="text-xs">
                        {new Date(event.timestamp).toLocaleDateString()}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{event.description}</p>
                    <p className="text-xs text-muted-foreground">{event.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Notifications & Quick Stats */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-lg border border-border p-3">
                <div className="rounded-full bg-primary/10 p-2">
                  <Users className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-lg font-semibold">{dashboardStats.totalFarmers}</p>
                  <p className="text-xs text-muted-foreground">Active Farmers</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-border p-3">
                <div className="rounded-full bg-emerald-500/10 p-2">
                  <QrCode className="h-4 w-4 text-emerald-500" />
                </div>
                <div>
                  <p className="text-lg font-semibold">{dashboardStats.qrScansToday}</p>
                  <p className="text-xs text-muted-foreground">QR Scans Today</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Notifications */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Notifications</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard/notifications">View all</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {notifications.slice(0, 3).map((notif) => (
                  <div
                    key={notif.id}
                    className="flex items-start gap-3 rounded-lg border border-border p-3"
                  >
                    <Activity
                      className={`h-4 w-4 mt-0.5 ${
                        notif.type === "success"
                          ? "text-emerald-500"
                          : notif.type === "warning"
                          ? "text-amber-500"
                          : "text-blue-500"
                      }`}
                    />
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium">{notif.title}</p>
                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {notif.message}
                      </p>
                    </div>
                    {!notif.isRead && (
                      <div className="h-2 w-2 rounded-full bg-primary" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Active Animals Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Active Qurban Progress</CardTitle>
          <CardDescription>Track progress of active animals</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {qurbanAnimals.slice(0, 4).map((animal) => (
              <div key={animal.id} className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                  <Package className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{animal.qrCode}</p>
                    <Badge
                      variant={
                        animal.slaughterStatus === "distributed"
                          ? "default"
                          : animal.slaughterStatus === "slaughtered"
                          ? "secondary"
                          : "outline"
                      }
                    >
                      {animal.slaughterStatus}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <Progress value={animal.progress} className="h-2 flex-1" />
                    <span className="text-xs text-muted-foreground w-10">
                      {animal.progress}%
                    </span>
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
