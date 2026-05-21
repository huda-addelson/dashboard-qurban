"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  QrCode,
  MapPin,
  Clock,
  CheckCircle,
  Circle,
  Truck,
  Search,
  ScanLine,
  Activity,
} from "lucide-react";
import { trackingEvents, qurbanAnimals } from "@/lib/mock-data";

const trackingSteps = [
  { id: 1, label: "Registered", status: "completed" },
  { id: 2, label: "Farm Validation", status: "completed" },
  { id: 3, label: "Health Checked", status: "completed" },
  { id: 4, label: "Delivery Process", status: "completed" },
  { id: 5, label: "Arrived at Slaughterhouse", status: "completed" },
  { id: 6, label: "Slaughtered", status: "current" },
  { id: 7, label: "Distribution Completed", status: "pending" },
];

export default function TrackingPage() {
  const [selectedAnimal, setSelectedAnimal] = useState(qurbanAnimals[0]);
  const [searchQuery, setSearchQuery] = useState("");

  const animalEvents = trackingEvents.filter(
    (event) => event.animalId === selectedAnimal.id
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Qurban Tracking</h1>
          <p className="text-muted-foreground">
            Real-time tracking and monitoring of qurban animals
          </p>
        </div>
      </div>

      {/* QR Scanner & Search Section */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* QR Scanner Placeholder */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <ScanLine className="h-5 w-5" />
              QR Code Scanner
            </CardTitle>
            <CardDescription>Scan QR code to track animal</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="relative flex h-48 w-48 items-center justify-center rounded-xl border-2 border-dashed border-primary/30 bg-secondary/30">
                <div className="absolute inset-4 rounded-lg border border-primary/50" />
                <QrCode className="h-16 w-16 text-primary/50" />
              </div>
              <Button className="w-full">
                <ScanLine className="mr-2 h-4 w-4" />
                Start Scanning
              </Button>
              <div className="text-center text-sm text-muted-foreground">
                Or enter QR code manually below
              </div>
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Enter QR code..."
                  className="pl-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Animal Selection & Info */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Selected Animal</CardTitle>
              <Select
                value={selectedAnimal.id}
                onValueChange={(value) =>
                  setSelectedAnimal(qurbanAnimals.find((a) => a.id === value)!)
                }
              >
                <SelectTrigger className="w-[200px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {qurbanAnimals.map((animal) => (
                    <SelectItem key={animal.id} value={animal.id}>
                      {animal.qrCode}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2">
              {/* Animal Info */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10">
                    <QrCode className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{selectedAnimal.qrCode}</h3>
                    <p className="text-sm text-muted-foreground capitalize">
                      {selectedAnimal.type} - {selectedAnimal.weight}kg
                    </p>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Farmer</span>
                    <span>{selectedAnimal.farmerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Location</span>
                    <span>{selectedAnimal.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Health Status</span>
                    <Badge variant="secondary" className="capitalize">
                      {selectedAnimal.healthStatus}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Current Status</span>
                    <Badge className="capitalize">
                      {selectedAnimal.slaughterStatus.replace("-", " ")}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="relative h-48 overflow-hidden rounded-xl border border-border bg-secondary/30">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="mx-auto h-8 w-8 text-primary/50" />
                    <p className="mt-2 text-sm text-muted-foreground">
                      Map Preview
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {selectedAnimal.location}
                    </p>
                  </div>
                </div>
                {/* Decorative grid */}
                <div className="absolute inset-0 opacity-10">
                  <div className="grid h-full grid-cols-8 grid-rows-6">
                    {Array.from({ length: 48 }).map((_, i) => (
                      <div key={i} className="border border-foreground/20" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tracking Timeline */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Visual Timeline */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Tracking Timeline</CardTitle>
            <CardDescription>Step-by-step progress tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative space-y-0">
              {trackingSteps.map((step, index) => (
                <div key={step.id} className="relative flex gap-4 pb-8 last:pb-0">
                  {/* Vertical Line */}
                  {index < trackingSteps.length - 1 && (
                    <div
                      className={`absolute left-[15px] top-8 h-full w-0.5 ${
                        step.status === "completed" || step.status === "current"
                          ? "bg-primary"
                          : "bg-border"
                      }`}
                    />
                  )}

                  {/* Icon */}
                  <div
                    className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      step.status === "completed"
                        ? "bg-primary text-primary-foreground"
                        : step.status === "current"
                        ? "bg-primary/20 text-primary ring-2 ring-primary ring-offset-2 ring-offset-background"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {step.status === "completed" ? (
                      <CheckCircle className="h-4 w-4" />
                    ) : step.status === "current" ? (
                      <Activity className="h-4 w-4" />
                    ) : (
                      <Circle className="h-4 w-4" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <div className="flex items-center justify-between">
                      <h4
                        className={`font-medium ${
                          step.status === "pending" ? "text-muted-foreground" : ""
                        }`}
                      >
                        {step.label}
                      </h4>
                      {step.status === "current" && (
                        <Badge variant="outline" className="text-xs">
                          In Progress
                        </Badge>
                      )}
                    </div>
                    {step.status !== "pending" && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {step.status === "completed" ? "Completed" : "Processing..."}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Event History */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Event History</CardTitle>
            <CardDescription>Detailed tracking events</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {animalEvents.length > 0 ? (
                animalEvents.map((event) => (
                  <div
                    key={event.id}
                    className="rounded-lg border border-border p-4 transition-colors hover:bg-secondary/30"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className="rounded-full bg-primary/10 p-2">
                          <CheckCircle className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">{event.status}</h4>
                          <p className="text-sm text-muted-foreground">
                            {event.description}
                          </p>
                        </div>
                      </div>
                      <Badge variant="secondary" className="shrink-0">
                        {new Date(event.timestamp).toLocaleDateString()}
                      </Badge>
                    </div>
                    <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {event.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(event.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                    {event.validator && (
                      <div className="mt-2 text-sm">
                        <span className="text-muted-foreground">Validator:</span>{" "}
                        {event.validator}
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <Truck className="h-12 w-12 text-muted-foreground mb-3" />
                  <h3 className="font-medium">No events yet</h3>
                  <p className="text-sm text-muted-foreground">
                    Tracking events will appear here
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Live Activity Feed */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Live Activity Feed</CardTitle>
          <CardDescription>Real-time updates from all animals</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {trackingEvents.slice(0, 4).map((event) => (
              <div
                key={event.id}
                className="flex items-start gap-3 rounded-lg border border-border p-3"
              >
                <div className="rounded-full bg-primary/10 p-1.5">
                  <Activity className="h-3 w-3 text-primary" />
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium">{event.status}</p>
                  <p className="text-xs text-muted-foreground line-clamp-1">
                    {event.location}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(event.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
