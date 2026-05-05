import { useState } from "react";
import { invoices as initialInvoices, Invoice } from "@/data/mockData";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { IndianRupee, CreditCard, AlertTriangle, CheckCircle } from "lucide-react";

const statusColors: Record<string, string> = {
  Paid: "status-paid",
  Unpaid: "bg-destructive text-destructive-foreground",
  Partial: "bg-warning text-warning-foreground",
};

const Billing = () => {
  const [invoices] = useState<Invoice[]>(initialInvoices);
  const [filter, setFilter] = useState<string>("all");

  const filtered = filter === "all" ? invoices : invoices.filter((inv) => inv.status === filter);

  const totalRevenue = invoices.reduce((sum, inv) => sum + inv.total, 0);
  const paidAmount = invoices.filter((inv) => inv.status === "Paid").reduce((sum, inv) => sum + inv.total, 0);
  const pendingAmount = invoices.filter((inv) => inv.status !== "Paid").reduce((sum, inv) => sum + inv.total, 0);
  const totalDiscount = invoices.reduce((sum, inv) => sum + inv.discount, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Billing & Invoices</h1>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Filter" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="Paid">Paid</SelectItem>
            <SelectItem value="Unpaid">Unpaid</SelectItem>
            <SelectItem value="Partial">Partial</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-2 border-stat-border">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="p-2 rounded-lg bg-primary/10">
              <IndianRupee className="text-primary" size={20} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Billed</p>
              <p className="text-xl font-bold text-foreground">₹{totalRevenue.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-2 border-stat-border">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="p-2 rounded-lg bg-success/10">
              <CheckCircle className="text-success" size={20} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Collected</p>
              <p className="text-xl font-bold text-foreground">₹{paidAmount.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-2 border-stat-border">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="p-2 rounded-lg bg-warning/10">
              <AlertTriangle className="text-warning" size={20} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Pending</p>
              <p className="text-xl font-bold text-foreground">₹{pendingAmount.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-2 border-stat-border">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="p-2 rounded-lg bg-destructive/10">
              <CreditCard className="text-destructive" size={20} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Discounts Given</p>
              <p className="text-xl font-bold text-foreground">₹{totalDiscount.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="bg-card rounded-xl border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice #</TableHead>
              <TableHead>Patient</TableHead>
              <TableHead>Treatment</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Discount</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((inv) => (
              <TableRow key={inv.id}>
                <TableCell className="font-mono text-sm">{inv.id}</TableCell>
                <TableCell className="font-medium">{inv.patientName}</TableCell>
                <TableCell>{inv.treatmentType}</TableCell>
                <TableCell>{inv.date}</TableCell>
                <TableCell>₹{inv.amount.toLocaleString()}</TableCell>
                <TableCell className="text-destructive">-₹{inv.discount.toLocaleString()}</TableCell>
                <TableCell className="font-semibold">₹{inv.total.toLocaleString()}</TableCell>
                <TableCell>{inv.paymentMethod || "—"}</TableCell>
                <TableCell>
                  <Badge className={statusColors[inv.status]}>{inv.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Billing;
