"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Filter,
  Package,
  QrCode,
  MapPin,
  Scale,
  Heart,
  Plus,
} from "lucide-react";
import { qurbanAnimals } from "@/lib/mock-data";

const statusColors = {
  registered: "bg-slate-500",
  "in-transit": "bg-amber-500",
  arrived: "bg-blue-500",
  slaughtered: "bg-emerald-500",
  distributed: "bg-primary",
};

const healthColors = {
  healthy: "text-emerald-500",
  checked: "text-blue-500",
  pending: "text-amber-500",
};

export default function QurbanPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [activeTab, setActiveTab] = useState("all");

  const filteredAnimals = qurbanAnimals.filter((animal) => {
    const matchesSearch =
      animal.qrCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      animal.farmerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      animal.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = typeFilter === "all" || animal.type === typeFilter;

    const matchesTab =
      activeTab === "all" ||
      (activeTab === "active" && animal.slaughterStatus !== "distributed") ||
      (activeTab === "completed" && animal.slaughterStatus === "distributed");

    return matchesSearch && matchesType && matchesTab;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Qurban</h1>
          <p className="text-muted-foreground">
            Manage and track your registered qurban animals
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Register New Animal
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by QR code, farmer, location..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Animal Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="cow">Cow</SelectItem>
            <SelectItem value="goat">Goat</SelectItem>
            <SelectItem value="sheep">Sheep</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All ({qurbanAnimals.length})</TabsTrigger>
          <TabsTrigger value="active">
            Active ({qurbanAnimals.filter((a) => a.slaughterStatus !== "distributed").length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({qurbanAnimals.filter((a) => a.slaughterStatus === "distributed").length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          {filteredAnimals.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Package className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium">No animals found</h3>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your search or filter criteria
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAnimals.map((animal) => (
                <Card
                  key={animal.id}
                  className="group relative overflow-hidden transition-all hover:border-primary/50 hover:shadow-lg"
                >
                  {/* Status Indicator */}
                  <div
                    className={`absolute right-0 top-0 h-20 w-20 translate-x-8 -translate-y-8 rounded-full opacity-20 ${
                      statusColors[animal.slaughterStatus]
                    }`}
                  />

                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                          <QrCode className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-base">{animal.qrCode}</CardTitle>
                          <p className="text-sm text-muted-foreground capitalize">
                            {animal.type}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant={
                          animal.slaughterStatus === "distributed"
                            ? "default"
                            : "secondary"
                        }
                        className="capitalize"
                      >
                        {animal.slaughterStatus.replace("-", " ")}
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Details Grid */}
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2">
                        <Scale className="h-4 w-4 text-muted-foreground" />
                        <span>{animal.weight} kg</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Heart className={`h-4 w-4 ${healthColors[animal.healthStatus]}`} />
                        <span className="capitalize">{animal.healthStatus}</span>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-start gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{animal.location}</span>
                      </div>
                      <p className="text-sm">
                        <span className="text-muted-foreground">Farmer:</span>{" "}
                        {animal.farmerName}
                      </p>
                    </div>

                    {/* Progress */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{animal.progress}%</span>
                      </div>
                      <Progress value={animal.progress} className="h-2" />
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between border-t border-border pt-4">
                      <span className="text-sm text-muted-foreground">Price</span>
                      <span className="font-semibold text-primary">
                        Rp {animal.price.toLocaleString("id-ID")}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        View Details
                      </Button>
                      <Button variant="default" size="sm" className="flex-1">
                        Track
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
