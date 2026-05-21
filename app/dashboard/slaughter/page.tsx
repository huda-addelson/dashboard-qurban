"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Beef,
  Clock,
  CheckCircle,
  Play,
  QrCode,
  Video,
  Users,
  Calendar,
  MapPin,
} from "lucide-react";
import { slaughterRecords } from "@/lib/mock-data";

const statusConfig = {
  waiting: { label: "Waiting", color: "text-amber-500", bg: "bg-amber-500/10", icon: Clock },
  "in-progress": { label: "In Progress", color: "text-blue-500", bg: "bg-blue-500/10", icon: Play },
  completed: { label: "Completed", color: "text-emerald-500", bg: "bg-emerald-500/10", icon: CheckCircle },
};

export default function SlaughterPage() {
  const waitingCount = slaughterRecords.filter((r) => r.status === "waiting").length;
  const inProgressCount = slaughterRecords.filter((r) => r.status === "in-progress").length;
  const completedCount = slaughterRecords.filter((r) => r.status === "completed").length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Slaughter Monitoring</h1>
          <p className="text-muted-foreground">
            Track and monitor slaughter process in real-time
          </p>
        </div>
        <Badge variant="outline" className="w-fit">
          <div className="mr-2 h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          Live Monitoring Active
        </Badge>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Waiting</p>
                <p className="text-3xl font-bold">{waitingCount}</p>
              </div>
              <div className="rounded-lg bg-amber-500/10 p-3">
                <Clock className="h-6 w-6 text-amber-500" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">In Progress</p>
                <p className="text-3xl font-bold">{inProgressCount}</p>
              </div>
              <div className="rounded-lg bg-blue-500/10 p-3">
                <Play className="h-6 w-6 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-3xl font-bold">{completedCount}</p>
              </div>
              <div className="rounded-lg bg-emerald-500/10 p-3">
                <CheckCircle className="h-6 w-6 text-emerald-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Live Process Cards */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Live Process</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
          {slaughterRecords.map((record) => {
            const StatusIcon = statusConfig[record.status].icon;
            const progressValue =
              record.status === "completed" ? 100 : record.status === "in-progress" ? 60 : 20;

            return (
              <Card key={record.id} className="overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`rounded-lg ${statusConfig[record.status].bg} p-2`}>
                        <Beef className={`h-5 w-5 ${statusConfig[record.status].color}`} />
                      </div>
                      <div>
                        <CardTitle className="text-base">{record.animalCode}</CardTitle>
                        <CardDescription>{record.slaughterhouseName}</CardDescription>
                      </div>
                    </div>
                    <Badge
                      variant={record.status === "completed" ? "default" : "secondary"}
                      className="capitalize"
                    >
                      <StatusIcon className="mr-1 h-3 w-3" />
                      {statusConfig[record.status].label}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Progress */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span>{progressValue}%</span>
                    </div>
                    <Progress value={progressValue} className="h-2" />
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">
                        {new Date(record.scheduledTime).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">
                        {new Date(record.scheduledTime).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 col-span-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground line-clamp-1">
                        {record.assignedCommittee}
                      </span>
                    </div>
                  </div>

                  {/* QR & Video Status */}
                  <div className="flex items-center justify-between border-t border-border pt-4">
                    <div className="flex items-center gap-2">
                      <QrCode
                        className={`h-4 w-4 ${
                          record.qrScanned ? "text-emerald-500" : "text-muted-foreground"
                        }`}
                      />
                      <span className="text-sm">
                        {record.qrScanned ? "QR Scanned" : "Awaiting Scan"}
                      </span>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Video className="mr-2 h-4 w-4" />
                      {record.status === "completed" ? "View Proof" : "Live View"}
                    </Button>
                  </div>

                  {/* Completed Time */}
                  {record.completedTime && (
                    <div className="flex items-center justify-between border-t border-border pt-3">
                      <span className="text-sm text-muted-foreground">Completed at</span>
                      <Badge variant="outline" className="text-emerald-500 border-emerald-500">
                        {new Date(record.completedTime).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </Badge>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Slaughterhouse List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Registered Slaughterhouses</CardTitle>
          <CardDescription>Active slaughter locations for this season</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[...new Set(slaughterRecords.map((r) => r.slaughterhouseName))].map(
              (name, index) => (
                <div
                  key={name}
                  className="flex items-center gap-3 rounded-lg border border-border p-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{name}</p>
                    <p className="text-sm text-muted-foreground">
                      {slaughterRecords.filter((r) => r.slaughterhouseName === name).length} animals
                    </p>
                  </div>
                </div>
              )
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
