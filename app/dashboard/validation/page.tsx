"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ShieldCheck,
  FileCheck,
  Syringe,
  Stethoscope,
  BookOpen,
  CheckCircle,
  Clock,
  XCircle,
  Upload,
  Eye,
} from "lucide-react";
import { validationRecords } from "@/lib/mock-data";

const validationTypes = [
  { type: "dental", label: "Dental Age", icon: Stethoscope, color: "text-blue-500" },
  { type: "veterinary", label: "Veterinary", icon: Syringe, color: "text-emerald-500" },
  { type: "pmk", label: "PMK-Free", icon: ShieldCheck, color: "text-amber-500" },
  { type: "health", label: "Health Check", icon: FileCheck, color: "text-purple-500" },
  { type: "syariah", label: "Syariah", icon: BookOpen, color: "text-primary" },
];

const statusConfig = {
  approved: { icon: CheckCircle, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  pending: { icon: Clock, color: "text-amber-500", bg: "bg-amber-500/10" },
  rejected: { icon: XCircle, color: "text-red-500", bg: "bg-red-500/10" },
};

export default function ValidationPage() {
  const approvedCount = validationRecords.filter((r) => r.status === "approved").length;
  const pendingCount = validationRecords.filter((r) => r.status === "pending").length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Health & Syariah Validation</h1>
          <p className="text-muted-foreground">
            Manage health inspections and syariah compliance certifications
          </p>
        </div>
        <Button>
          <Upload className="mr-2 h-4 w-4" />
          Upload Certificate
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {validationTypes.map((vType) => {
          const count = validationRecords.filter((r) => r.type === vType.type).length;
          return (
            <Card key={vType.type}>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`rounded-lg bg-secondary p-2`}>
                    <vType.icon className={`h-5 w-5 ${vType.color}`} />
                  </div>
                  <div>
                    <p className="text-xl font-bold">{count}</p>
                    <p className="text-xs text-muted-foreground">{vType.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Validation Tabs */}
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All ({validationRecords.length})</TabsTrigger>
          <TabsTrigger value="approved">Approved ({approvedCount})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({pendingCount})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {validationRecords.map((record) => {
              const typeConfig = validationTypes.find((v) => v.type === record.type);
              const StatusIcon = statusConfig[record.status].icon;

              return (
                <Card key={record.id} className="overflow-hidden">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`rounded-lg bg-secondary p-2`}>
                          {typeConfig && (
                            <typeConfig.icon className={`h-5 w-5 ${typeConfig.color}`} />
                          )}
                        </div>
                        <div>
                          <CardTitle className="text-base">{record.animalCode}</CardTitle>
                          <CardDescription className="capitalize">
                            {record.type.replace("-", " ")} Validation
                          </CardDescription>
                        </div>
                      </div>
                      <Badge
                        variant={record.status === "approved" ? "default" : "secondary"}
                        className="capitalize"
                      >
                        <StatusIcon className="mr-1 h-3 w-3" />
                        {record.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Validator</span>
                        <span>{record.validatorName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Date</span>
                        <span>{new Date(record.timestamp).toLocaleDateString()}</span>
                      </div>
                      {record.notes && (
                        <div className="pt-2 border-t border-border">
                          <p className="text-muted-foreground text-xs">{record.notes}</p>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="mr-2 h-3 w-3" />
                        View Certificate
                      </Button>
                      {record.status === "pending" && (
                        <Button size="sm" className="flex-1">
                          Approve
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="approved" className="mt-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {validationRecords
              .filter((r) => r.status === "approved")
              .map((record) => {
                const typeConfig = validationTypes.find((v) => v.type === record.type);
                return (
                  <Card key={record.id}>
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-3">
                        <div className={`rounded-lg bg-emerald-500/10 p-2`}>
                          <CheckCircle className="h-5 w-5 text-emerald-500" />
                        </div>
                        <div>
                          <CardTitle className="text-base">{record.animalCode}</CardTitle>
                          <CardDescription className="capitalize">
                            {typeConfig?.label} - Approved
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Validated by</span>
                          <span>{record.validatorName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Date</span>
                          <span>{new Date(record.timestamp).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
          </div>
        </TabsContent>

        <TabsContent value="pending" className="mt-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {validationRecords
              .filter((r) => r.status === "pending")
              .map((record) => {
                const typeConfig = validationTypes.find((v) => v.type === record.type);
                return (
                  <Card key={record.id}>
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-3">
                        <div className={`rounded-lg bg-amber-500/10 p-2`}>
                          <Clock className="h-5 w-5 text-amber-500" />
                        </div>
                        <div>
                          <CardTitle className="text-base">{record.animalCode}</CardTitle>
                          <CardDescription className="capitalize">
                            {typeConfig?.label} - Pending
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Assigned to</span>
                          <span>{record.validatorName}</span>
                        </div>
                        {record.notes && (
                          <p className="text-muted-foreground text-xs">{record.notes}</p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          Assign Validator
                        </Button>
                        <Button size="sm" className="flex-1">
                          Approve
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
