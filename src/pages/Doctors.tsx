import { doctors } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Phone, Mail, Clock, IndianRupee } from "lucide-react";

const Doctors = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-foreground">Doctors</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {doctors.map((doc) => (
          <Card key={doc.id} className="border-2 border-stat-border">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{doc.name}</CardTitle>
                <Badge variant={doc.available ? "default" : "secondary"}>
                  {doc.available ? "Available" : "Unavailable"}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{doc.specialization}</p>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone size={14} /> {doc.phone}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail size={14} /> {doc.email}
              </div>
              {doc.experience && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock size={14} /> {doc.experience} years experience
                </div>
              )}
              {doc.consultationFee && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <IndianRupee size={14} /> ₹{doc.consultationFee} / consultation
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Doctors;
