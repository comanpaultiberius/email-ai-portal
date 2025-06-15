
import { Key } from "lucide-react";
import { Card } from "@/components/ui/card";

const RateLimit = () => (
  <div>
    <h1 className="text-2xl font-bold mb-5 flex items-center gap-2">
      <Key className="w-6 h-6" /> API Rate Limits
    </h1>
    <Card className="p-6 max-w-xl mb-6">
      <div className="text-lg font-semibold mb-2">Current Plan: <span className="text-primary">Pro</span></div>
      <div>API Calls/Day: <span className="font-bold text-lg">10,000</span></div>
      <div>Next Reset: <span className="font-semibold">2025-06-30</span></div>
      <div className="mt-4 text-muted-foreground text-sm">
        To increase your API quota upgrade your plan in <a className="underline" href="/billing">Billing</a>.
      </div>
    </Card>
    <Card className="p-4 bg-muted text-muted-foreground max-w-xl">
      <div>Note: Rate limits help ensure the platform stays stable for everyone.</div>
    </Card>
  </div>
);

export default RateLimit;
