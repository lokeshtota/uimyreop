import StatCard from "@/components/StatCard";
import { patients, doctors, appointments, invoices, treatments } from "@/data/mockData";
import { Clock, User, TrendingUp, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Dashboard = () => {
  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay() + 1);

  const weekDays = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    return d;
  });

  const formatDate = (d: Date) =>
    d.toLocaleDateString("en-IN", { weekday: "short", day: "2-digit", month: "short" });

  const formatRange = () => {
    const end = new Date(weekStart);
    end.setDate(weekStart.getDate() + 6);
    return `${weekStart.toLocaleDateString("en-IN")} - ${end.toLocaleDateString("en-IN")}`;
  };

  const getAppointmentsForDate = (date: Date) => {
    const dateStr = date.toISOString().split("T")[0];
    return appointments.filter((a) => a.date === dateStr);
  };

  const revenue = invoices.filter((i) => i.status === "Paid").reduce((sum, i) => sum + i.total, 0);
  const pendingAmount = invoices.filter((i) => i.status !== "Paid").reduce((sum, i) => sum + i.total, 0);
  const activePatients = patients.length;
  const activeTreatments = treatments.filter((t) => t.status === "In Progress").length;
  const todayAppointments = appointments.filter((a) => a.status === "Scheduled").length;

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        <StatCard label="Total Patients" value={activePatients} />
        <StatCard label="Doctors" value={doctors.length} />
        <StatCard label="Appointments" value={appointments.length} />
        <StatCard label="Active Treatments" value={activeTreatments} />
        <StatCard label="Revenue Collected" value={`₹${revenue.toLocaleString()}`} />
        <StatCard label="Pending Dues" value={`₹${pendingAmount.toLocaleString()}`} />
      </div>

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-2 border-stat-border">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="p-3 rounded-lg bg-success/10">
              <TrendingUp className="text-success" size={24} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Today's Scheduled</p>
              <p className="text-2xl font-bold text-foreground">{todayAppointments}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-2 border-stat-border">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="p-3 rounded-lg bg-warning/10">
              <AlertTriangle className="text-warning" size={24} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Unpaid Invoices</p>
              <p className="text-2xl font-bold text-foreground">{invoices.filter((i) => i.status === "Unpaid").length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-2 border-stat-border">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="p-3 rounded-lg bg-primary/10">
              <Clock className="text-primary" size={24} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Pending Follow-ups</p>
              <p className="text-2xl font-bold text-foreground">5</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="border-t-2 border-primary" />

      <div>
        <h2 className="text-2xl font-bold text-foreground mb-1">Weekly Schedule</h2>
        <p className="text-sm text-muted-foreground mb-4">{formatRange()}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {weekDays.map((day) => {
            const dayAppts = getAppointmentsForDate(day);
            return (
              <div
                key={day.toISOString()}
                className="border-2 border-schedule-border rounded-xl p-4 min-h-[140px] bg-card"
              >
                <p className="font-semibold text-foreground mb-2">{formatDate(day)}</p>
                {dayAppts.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No appointments</p>
                ) : (
                  dayAppts.map((appt) => (
                    <div key={appt.id} className="space-y-1 mb-2">
                      <div className="flex items-center gap-1 text-sm">
                        <Clock size={14} className="text-destructive" />
                        <span>{appt.time}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <User size={14} className="text-primary" />
                        <span>{appt.patientName}</span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {appt.status}
                      </Badge>
                    </div>
                  ))
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
