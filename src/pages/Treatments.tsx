import { useState } from "react";
import { treatments as initialTreatments, Treatment } from "@/data/mockData";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Stethoscope, IndianRupee, Clock, CheckCircle } from "lucide-react";

const statusColors: Record<string, string> = {
  "In Progress": "bg-warning text-warning-foreground",
  Completed: "status-completed",
  Planned: "status-planned",
};

const Treatments = () => {
  const [treatments] = useState<Treatment[]>(initialTreatments);
  const [filter, setFilter] = useState<string>("all");

  const filtered = filter === "all" ? treatments : treatments.filter((t) => t.status === filter);

  const totalCost = treatments.reduce((sum, t) => sum + t.cost, 0);
  const completedCount = treatments.filter((t) => t.status === "Completed").length;
  const inProgressCount = treatments.filter((t) => t.status === "In Progress").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Treatment Plans</h1>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Filter" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="Planned">Planned</SelectItem>
            <SelectItem value="In Progress">In Progress</SelectItem>
            <SelectItem value="Completed">Completed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-2 border-stat-border">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="p-2 rounded-lg bg-primary/10">
              <Stethoscope className="text-primary" size={20} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Treatments</p>
              <p className="text-xl font-bold text-foreground">{treatments.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-2 border-stat-border">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="p-2 rounded-lg bg-success/10">
              <CheckCircle className="text-success" size={20} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Completed</p>
              <p className="text-xl font-bold text-foreground">{completedCount}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-2 border-stat-border">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="p-2 rounded-lg bg-warning/10">
              <IndianRupee className="text-warning" size={20} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Value</p>
              <p className="text-xl font-bold text-foreground">₹{totalCost.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="bg-card rounded-xl border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Patient</TableHead>
              <TableHead>Doctor</TableHead>
              <TableHead>Treatment</TableHead>
              <TableHead>Start Date</TableHead>
              <TableHead>Cost</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Notes</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((t) => (
              <TableRow key={t.id}>
                <TableCell className="font-mono text-sm">{t.id}</TableCell>
                <TableCell className="font-medium">{t.patientName}</TableCell>
                <TableCell>{t.doctorName}</TableCell>
                <TableCell>{t.treatmentType}</TableCell>
                <TableCell>{t.startDate}</TableCell>
                <TableCell className="font-semibold">₹{t.cost.toLocaleString()}</TableCell>
                <TableCell>
                  <Badge className={statusColors[t.status]}>{t.status}</Badge>
                </TableCell>
                <TableCell className="max-w-[200px] truncate text-muted-foreground text-sm">{t.notes}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Treatments;
