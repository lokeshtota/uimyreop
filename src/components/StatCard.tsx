interface StatCardProps {
  label: string;
  value: string | number;
}

const StatCard = ({ label, value }: StatCardProps) => (
  <div className="border-2 border-stat-border rounded-xl p-5 min-w-[120px] bg-card">
    <p className="text-sm text-muted-foreground mb-1">{label}</p>
    <p className="text-2xl font-bold text-foreground">{value}</p>
  </div>
);

export default StatCard;
