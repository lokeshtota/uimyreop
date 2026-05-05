import { appointments, invoices, treatments, patients } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, LineChart, Line,
} from "recharts";

const COLORS = ["hsl(270, 60%, 40%)", "#ffffff", "hsl(0, 84%, 60%)", "hsl(38, 92%, 50%)"];
const PAYMENT_COLORS = ["hsl(270, 60%, 50%)", "hsl(38, 92%, 50%)", "hsl(0, 84%, 60%)"];

const Reports = () => {
  // Appointment status breakdown
  const appointmentStats = [
    { name: "Scheduled", value: appointments.filter((a) => a.status === "Scheduled").length },
    { name: "Completed", value: appointments.filter((a) => a.status === "Completed").length },
    { name: "Cancelled", value: appointments.filter((a) => a.status === "Cancelled").length },
  ];

  // Revenue by treatment type
  const revenueByTreatment = treatments.reduce<Record<string, number>>((acc, t) => {
    const key = t.treatmentType.length > 20 ? t.treatmentType.slice(0, 18) + "..." : t.treatmentType;
    acc[key] = (acc[key] || 0) + t.cost;
    return acc;
  }, {});
  const revenueData = Object.entries(revenueByTreatment).map(([name, value]) => ({ name, value }));

  // Payment status
  const paymentStats = [
    { name: "Paid", value: invoices.filter((i) => i.status === "Paid").length },
    { name: "Partial", value: invoices.filter((i) => i.status === "Partial").length },
    { name: "Unpaid", value: invoices.filter((i) => i.status === "Unpaid").length },
  ];

  // Patients by age group
  const ageGroups = [
    { name: "20-30", value: patients.filter((p) => p.age >= 20 && p.age < 30).length },
    { name: "30-40", value: patients.filter((p) => p.age >= 30 && p.age < 40).length },
    { name: "40-50", value: patients.filter((p) => p.age >= 40 && p.age < 50).length },
    { name: "50+", value: patients.filter((p) => p.age >= 50).length },
  ];

  // Monthly revenue trend (mock)
  const monthlyRevenue = [
    { month: "Jan", revenue: 32000 },
    { month: "Feb", revenue: 28000 },
    { month: "Mar", revenue: 45000 },
    { month: "Apr", revenue: invoices.reduce((s, i) => s + i.total, 0) },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue by Treatment */}
        <Card className="border-2 border-stat-border">
          <CardHeader>
            <CardTitle className="text-base">Revenue by Treatment</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(value: number) => `₹${value.toLocaleString()}`} />
                <Bar dataKey="value" fill="hsl(270, 60%, 40%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Appointment Status */}
        <Card className="border-2 border-stat-border">
          <CardHeader>
            <CardTitle className="text-base">Appointment Status</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={appointmentStats} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
                  {appointmentStats.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Monthly Revenue Trend */}
        <Card className="border-2 border-stat-border">
          <CardHeader>
            <CardTitle className="text-base">Monthly Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value: number) => `₹${value.toLocaleString()}`} />
                <Line type="monotone" dataKey="revenue" stroke="hsl(270, 60%, 40%)" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Patient Age Distribution */}
        <Card className="border-2 border-stat-border">
          <CardHeader>
            <CardTitle className="text-base">Patient Age Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={ageGroups}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" fill="hsl(142, 70%, 45%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Payment Status */}
        <Card className="border-2 border-stat-border lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Payment Collection Status</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={paymentStats} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label>
                  {paymentStats.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={PAYMENT_COLORS[index % PAYMENT_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Reports;
