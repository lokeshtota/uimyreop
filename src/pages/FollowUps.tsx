import { followUps } from "@/data/mockData";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const statusColors: Record<string, string> = {
  Pending: "bg-warning text-warning-foreground",
  Completed: "bg-success text-success-foreground",
  Overdue: "bg-destructive text-destructive-foreground",
};

const FollowUps = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-foreground">Follow-ups</h1>

      <div className="bg-card rounded-xl border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Patient</TableHead>
              <TableHead>Doctor</TableHead>
              <TableHead>Original Visit</TableHead>
              <TableHead>Follow-up Date</TableHead>
              <TableHead>Notes</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {followUps.map((f) => (
              <TableRow key={f.id}>
                <TableCell className="font-mono text-sm">{f.id}</TableCell>
                <TableCell className="font-medium">{f.patientName}</TableCell>
                <TableCell>{f.doctorName}</TableCell>
                <TableCell>{f.originalDate}</TableCell>
                <TableCell>{f.followUpDate}</TableCell>
                <TableCell className="max-w-[200px] truncate">{f.notes}</TableCell>
                <TableCell>
                  <Badge className={statusColors[f.status]}>{f.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default FollowUps;
