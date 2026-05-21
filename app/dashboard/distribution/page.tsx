"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Truck,
  MapPin,
  Users,
  CheckCircle,
  Clock,
  Package,
  ArrowRight,
} from "lucide-react";
import { distributionRecords, dashboardStats } from "@/lib/mock-data";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const statusConfig = {
  pending: { label: "Pending", color: "text-slate-500", bg: "bg-slate-500/10" },
  "in-progress": { label: "In Progress", color: "text-blue-500", bg: "bg-blue-500/10" },
  completed: { label: "Completed", color: "text-emerald-500", bg: "bg-emerald-500/10" },
};

const regionChartData = [
  { region: "Klaten", delivered: 150, total: 150 },
  { region: "Surabaya", delivered: 75, total: 200 },
  { region: "Purwokerto", delivered: 0, total: 80 },
  { region: "Semarang", delivered: 120, total: 150 },
];

export default function DistributionPage() {
  const totalRecipients = distributionRecords.reduce((sum, r) => sum + r.recipientCount, 0);
  const totalDelivered = distributionRecords.reduce((sum, r) => sum + r.deliveredCount, 0);
  const overallProgress = Math.round((totalDelivered / totalRecipients) * 100);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Meat Distribution</h1>
          <p className="text-muted-foreground">
            Track meat distribution to recipients across regions
          </p>
        </div>
        <Button>
          <MapPin className="mr-2 h-4 w-4" />
          View Distribution Map
        </Button>
      </div>

      {/* Overall Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Recipients</p>
                <p className="text-3xl font-bold">{totalRecipients}</p>
              </div>
              <div className="rounded-lg bg-primary/10 p-3">
                <Users className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Delivered</p>
                <p className="text-3xl font-bold">{totalDelivered}</p>
              </div>
              <div className="rounded-lg bg-emerald-500/10 p-3">
                <CheckCircle className="h-6 w-6 text-emerald-500" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-3xl font-bold">{totalRecipients - totalDelivered}</p>
              </div>
              <div className="rounded-lg bg-amber-500/10 p-3">
                <Clock className="h-6 w-6 text-amber-500" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Overall Progress</p>
                <span className="text-2xl font-bold">{overallProgress}%</span>
              </div>
              <Progress value={overallProgress} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts & Map Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Regional Distribution Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Regional Distribution</CardTitle>
            <CardDescription>Delivery progress by region</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={regionChartData} layout="vertical">
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis
                  dataKey="region"
                  type="category"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  width={80}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="delivered" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Map Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Distribution Map</CardTitle>
            <CardDescription>Geographic overview of distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative h-[250px] overflow-hidden rounded-xl border border-border bg-secondary/30">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="mx-auto h-12 w-12 text-primary/50" />
                  <p className="mt-3 text-sm text-muted-foreground">
                    Interactive distribution map
                  </p>
                  <Button variant="outline" size="sm" className="mt-3">
                    Open Full Map
                  </Button>
                </div>
              </div>
              {/* Decorative dots */}
              <div className="absolute top-1/4 left-1/4 h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
              <div className="absolute top-1/3 right-1/3 h-3 w-3 rounded-full bg-primary animate-pulse" />
              <div className="absolute bottom-1/4 right-1/4 h-3 w-3 rounded-full bg-amber-500 animate-pulse" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Distribution Records */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Distribution Records</CardTitle>
          <CardDescription>Detailed tracking of meat distribution</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {distributionRecords.map((record) => {
              const progress = Math.round(
                (record.deliveredCount / record.recipientCount) * 100
              );

              return (
                <div
                  key={record.id}
                  className="flex flex-col gap-4 rounded-lg border border-border p-4 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`rounded-lg ${statusConfig[record.status].bg} p-3`}>
                      <Truck className={`h-5 w-5 ${statusConfig[record.status].color}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{record.region}</h4>
                        <Badge
                          variant={record.status === "completed" ? "default" : "secondary"}
                          className="capitalize"
                        >
                          {statusConfig[record.status].label}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Delivery Date: {record.deliveryDate}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <p className="text-2xl font-bold">{record.deliveredCount}</p>
                      <p className="text-xs text-muted-foreground">Delivered</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    <div className="text-center">
                      <p className="text-2xl font-bold">{record.recipientCount}</p>
                      <p className="text-xs text-muted-foreground">Total</p>
                    </div>
                    <div className="w-32 space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span>{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                  </div>

                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Real-time Updates */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Real-time Updates</CardTitle>
          <CardDescription>Latest distribution activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { region: "Klaten City", time: "2 min ago", count: 5, status: "Delivered" },
              { region: "Surabaya East", time: "5 min ago", count: 8, status: "In Transit" },
              { region: "Semarang", time: "12 min ago", count: 12, status: "Delivered" },
              { region: "Purwokerto", time: "15 min ago", count: 3, status: "Preparing" },
            ].map((update, index) => (
              <div
                key={index}
                className="flex items-start gap-3 rounded-lg border border-border p-3"
              >
                <div className="rounded-full bg-primary/10 p-1.5">
                  <Package className="h-3 w-3 text-primary" />
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium">{update.region}</p>
                  <p className="text-xs text-muted-foreground">
                    {update.count} packages - {update.status}
                  </p>
                  <p className="text-xs text-muted-foreground">{update.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
