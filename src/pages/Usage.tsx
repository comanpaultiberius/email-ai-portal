
import { ChartBar } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useMemo } from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

function generateFakeUsage() {
  const days = 30;
  const usage = [];
  for (let i = 0; i < days; i++) {
    usage.push({
      date: new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      value: Math.round(1000 + 500 * Math.random()),
    });
  }
  return usage;
}

const Usage = () => {
  const data = useMemo(() => generateFakeUsage(), []);

  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-5 flex items-center gap-2">
        <ChartBar className="w-6 h-6" /> API Usage Stats
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 max-w-5xl">
        <Card className="p-6 flex flex-col items-start">
          <div className="text-muted-foreground text-xs mb-1">Total this month</div>
          <div className="text-2xl font-bold">{total} calls</div>
        </Card>
        <Card className="p-6 flex flex-col items-start">
          <div className="text-muted-foreground text-xs mb-1">Usage Today</div>
          <div className="text-2xl font-bold">{data[data.length - 1].value} calls</div>
        </Card>
        <Card className="p-6 flex flex-col items-start">
          <div className="text-muted-foreground text-xs mb-1">Plan Quota</div>
          <div className="text-2xl font-bold">10,000/day</div>
        </Card>
      </div>
      <Card className="p-8 max-w-5xl">
        <ResponsiveContainer width="100%" height={360}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#355FFD" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};

export default Usage;
