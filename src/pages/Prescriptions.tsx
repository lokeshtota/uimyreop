import { useState } from "react";
import { prescriptions as initialPrescriptions, Prescription } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Pill, User, Calendar, FileText } from "lucide-react";

const Prescriptions = () => {
  const [search, setSearch] = useState("");
  const prescriptions = initialPrescriptions;

  const filtered = prescriptions.filter(
    (p) =>
      p.patientName.toLowerCase().includes(search.toLowerCase()) ||
      p.doctorName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Prescriptions</h1>
        <div className="relative w-64">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search prescriptions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((rx) => (
          <Card key={rx.id} className="border-2 border-stat-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <FileText size={16} className="text-primary" />
                  {rx.id}
                </CardTitle>
                <Badge variant="outline">{rx.date}</Badge>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <User size={14} className="text-primary" />
                  {rx.patientName}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={14} />
                  {rx.doctorName}
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="bg-muted/50 rounded-lg p-3 space-y-2">
                {rx.medicines.map((med, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <Pill size={14} className="text-primary mt-0.5 shrink-0" />
                    <div className="text-sm">
                      <span className="font-medium text-foreground">{med.name}</span>
                      <span className="text-muted-foreground"> — {med.dosage}</span>
                      <span className="text-muted-foreground"> ({med.duration})</span>
                    </div>
                  </div>
                ))}
              </div>
              {rx.notes && (
                <p className="text-sm text-muted-foreground italic">📝 {rx.notes}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Prescriptions;
