import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Building2, Bell, Shield, Palette } from "lucide-react";

const Settings = () => {
  const [clinic, setClinic] = useState({
    name: "RightMedNx Dental Clinic",
    address: "123, MG Road, Bangalore - 560001",
    phone: "080-12345678",
    email: "info@rightmednx.com",
    gst: "29ABCDE1234F1Z5",
  });
  const [notifications, setNotifications] = useState({
    sms: true,
    email: true,
    reminder: true,
    followUp: true,
  });

  const handleSaveClinicChanges = () => {
    alert("Clinic information saved successfully!");
  };

  const handleSaveNotifications = () => {
    alert("Notification preferences saved successfully!");
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-3xl font-bold text-foreground">Settings</h1>

      {/* Clinic Info */}
      <Card className="border-2 border-stat-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Building2 size={18} className="text-primary" />
            Clinic Information
          </CardTitle>
          <CardDescription>Update your clinic details</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label>Clinic Name</Label>
            <Input value={clinic.name} onChange={(e) => setClinic({ ...clinic, name: e.target.value })} />
          </div>
          <div className="grid gap-2">
            <Label>Address</Label>
            <Input value={clinic.address} onChange={(e) => setClinic({ ...clinic, address: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Phone</Label>
              <Input value={clinic.phone} onChange={(e) => setClinic({ ...clinic, phone: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>Email</Label>
              <Input value={clinic.email} onChange={(e) => setClinic({ ...clinic, email: e.target.value })} />
            </div>
          </div>
          <div className="grid gap-2">
            <Label>GST Number</Label>
            <Input value={clinic.gst} onChange={(e) => setClinic({ ...clinic, gst: e.target.value })} />
          </div>
          <Button className="w-fit" onClick={handleSaveClinicChanges}>Save Changes</Button>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="border-2 border-stat-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Bell size={18} className="text-primary" />
            Notification Preferences
          </CardTitle>
          <CardDescription>Configure how you receive alerts</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { key: "sms" as const, label: "SMS Notifications", desc: "Send SMS to patients for appointments" },
            { key: "email" as const, label: "Email Notifications", desc: "Email confirmations and receipts" },
            { key: "reminder" as const, label: "Appointment Reminders", desc: "Auto-remind patients 24h before" },
            { key: "followUp" as const, label: "Follow-up Alerts", desc: "Notify doctors about pending follow-ups" },
          ].map((item, i) => (
            <div key={item.key}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <Switch
                  checked={notifications[item.key]}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, [item.key]: checked })}
                />
              </div>
              {i < 3 && <Separator className="mt-4" />}
            </div>
          ))}
          <Button className="w-fit mt-4 bg-black text-white hover:bg-gray-800" onClick={handleSaveNotifications}>
            Save Preferences
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;
